import { RNG } from '../core/rng';
import { World, type Box, type Mat } from './physics';
import { riftZ, type Pad, HALF, Terrain } from './terrain';

export interface LootSpawn { x: number; y: number; z: number; tier: 1 | 2 | 3; indoor: boolean }
export interface BinSpawn { x: number; y: number; z: number; tier: 1 | 2 | 3 }
export interface Deco { minX: number; minY: number; minZ: number; maxX: number; maxY: number; maxZ: number; color: number; glow: boolean }
export interface Prop {
  kind: 'cyl' | 'cone' | 'ring' | 'dome' | 'tree' | 'disc';
  x: number; y: number; z: number; r: number; h: number; color: number; glow?: boolean; r2?: number;
}
export interface Poi { id: string; name: string; x: number; z: number; r: number; tier: 1 | 2 | 3; desc: string }
export interface Landmark { name: string; x: number; y: number; z: number }
export interface MapData {
  world: World;
  pois: Poi[];
  loot: LootSpawn[];
  bins: BinSpawn[];
  deco: Deco[];
  props: Prop[];
  landmarks: Landmark[];
  bridges: { x: number; z0: number; z1: number; y: number }[];
  spawnPoints: { x: number; z: number }[];
  isTraining: boolean;
}

const T = 0.4;       // 壁厚
export const FH = 3.6;      // 階高
const DOOR_W = 3.4;
const STEP_H = 0.4;
const STEP_D = 0.5;

type Side = 'N' | 'S' | 'E' | 'W';
interface Door { side: Side; off?: number }
interface BuildingOpts {
  x: number; z: number; w: number; d: number; y: number; floors: number; doors: Door[];
  tier: 1 | 2 | 3; mat?: Mat; roofAccess?: boolean; roof?: boolean; loot?: number; windows?: boolean;
  partition?: boolean; bins?: number;
}
interface Op { a0: number; a1: number; y0: number; y1: number }
interface Rect { x0: number; x1: number; z0: number; z1: number }

class Builder {
  w: World;
  rng: RNG;
  loot: LootSpawn[] = [];
  bins: BinSpawn[] = [];
  deco: Deco[] = [];
  props: Prop[] = [];
  landmarks: Landmark[] = [];
  constructor(w: World, rng: RNG) { this.w = w; this.rng = rng; }

  box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, mat: Mat, bullet = true, tag?: string): Box {
    return this.w.add({
      minX: Math.min(x0, x1), minY: Math.min(y0, y1), minZ: Math.min(z0, z1),
      maxX: Math.max(x0, x1), maxY: Math.max(y0, y1), maxZ: Math.max(z0, z1), mat, bullet, tag,
    });
  }
  /** 地形に埋め込む箱 (底を地面より下まで伸ばす) */
  groundBox(cx: number, cz: number, sx: number, h: number, sz: number, mat: Mat, baseY?: number): Box {
    const g = baseY ?? Math.max(this.w.heightAt(cx - sx / 2, cz - sz / 2), this.w.heightAt(cx + sx / 2, cz + sz / 2), this.w.heightAt(cx, cz));
    return this.box(cx - sx / 2, g - 2.5, cz - sz / 2, cx + sx / 2, g + h, cz + sz / 2, mat);
  }
  glow(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, color: number): void {
    this.deco.push({
      minX: Math.min(x0, x1), minY: Math.min(y0, y1), minZ: Math.min(z0, z1),
      maxX: Math.max(x0, x1), maxY: Math.max(y0, y1), maxZ: Math.max(z0, z1), color, glow: true,
    });
  }

  wallRun(alongX: boolean, f0: number, f1: number, a0: number, a1: number, yb: number, yt: number, ops: Op[], mat: Mat): void {
    ops.sort((p, q) => p.a0 - q.a0);
    let cur = a0;
    const mk = (s: number, e: number, y0: number, y1: number) => {
      if (e - s < 0.01 || y1 - y0 < 0.01) return;
      if (alongX) this.box(s, y0, f0, e, y1, f1, mat); else this.box(f0, y0, s, f1, y1, e, mat);
    };
    for (const o of ops) {
      mk(cur, o.a0, yb, yt);
      mk(o.a0, o.a1, yb, o.y0);
      mk(o.a0, o.a1, o.y1, yt);
      cur = o.a1;
    }
    mk(cur, a1, yb, yt);
  }

  slab(x0: number, z0: number, x1: number, z1: number, yTop: number, hole: Rect | null, mat: Mat = 'floor'): void {
    const y0 = yTop - T;
    const b = (a: number, b_: number, c: number, d: number) => { if (b_ - a > 0.01 && d - c > 0.01) this.box(a, y0, c, b_, yTop, d, mat); };
    if (!hole) { b(x0, x1, z0, z1); return; }
    b(x0, hole.x0, z0, z1);
    b(hole.x1, x1, z0, z1);
    b(hole.x0, hole.x1, z0, hole.z0);
    b(hole.x0, hole.x1, hole.z1, z1);
  }

  /** 階段: (sx0,sz0) 起点、dir=+1 で +X 方向に上昇、-1 で -X 方向。幅 1.9 (Z) */
  stairs(sx0: number, sz0: number, dir: 1 | -1, y0: number, rise: number): Rect {
    const n = Math.round(rise / STEP_H);
    const W = 1.9;
    for (let i = 0; i < n; i++) {
      const a = sx0 + dir * i * STEP_D, b = sx0 + dir * (i + 1) * STEP_D;
      this.box(Math.min(a, b), y0 - 0.3, sz0, Math.max(a, b), y0 + (i + 1) * STEP_H, sz0 + W, 'concrete');
    }
    const ex = sx0 + dir * n * STEP_D;
    return { x0: Math.min(sx0, ex), x1: Math.max(sx0, ex), z0: sz0, z1: sz0 + W };
  }

  building(o: BuildingOpts): void {
    const { x, z, w, d, y } = o;
    const mat = o.mat ?? 'wall';
    const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
    const ix0 = x0 + T, ix1 = x1 - T, iz0 = z0 + T, iz1 = z1 - T;
    const top = y + o.floors * FH;
    const stairRects: (Rect & { floor: number })[] = [];
    // 階段: 偶数階は北西コーナー(+X方向へ上昇)、奇数階は南東コーナー(-X方向へ上昇)
    const nStairFloors = o.floors - 1 + (o.roofAccess ? 1 : 0);
    for (let f = 0; f < nStairFloors; f++) {
      const fy = y + f * FH;
      if (f % 2 === 0) stairRects.push({ ...this.stairs(ix0 + 0.1, iz0 + 0.1, 1, fy, FH), floor: f });
      else stairRects.push({ ...this.stairs(ix1 - 0.1, iz1 - 0.1 - 1.9, -1, fy, FH), floor: f });
    }
    const sides: Record<Side, { alongX: boolean; f0: number; f1: number; a0: number; a1: number; c: number }> = {
      N: { alongX: true, f0: z0, f1: z0 + T, a0: x0, a1: x1, c: x },
      S: { alongX: true, f0: z1 - T, f1: z1, a0: x0, a1: x1, c: x },
      W: { alongX: false, f0: x0, f1: x0 + T, a0: z0 + T, a1: z1 - T, c: z },
      E: { alongX: false, f0: x1 - T, f1: x1, a0: z0 + T, a1: z1 - T, c: z },
    };
    for (let f = 0; f < o.floors; f++) {
      const fy = y + f * FH;
      const yb = f === 0 ? y - 2.5 : fy;
      for (const sd of ['N', 'S', 'W', 'E'] as Side[]) {
        const s = sides[sd];
        const ops: Op[] = [];
        if (f === 0) {
          for (const dr of o.doors) {
            if (dr.side !== sd) continue;
            const c = s.c + (dr.off ?? 0);
            ops.push({ a0: c - DOOR_W / 2, a1: c + DOOR_W / 2, y0: yb, y1: fy + 3.0 });
          }
        }
        if (o.windows !== false) {
          const len = s.a1 - s.a0;
          const n = Math.floor((len - 4) / 6.5);
          for (let i = 0; i < n; i++) {
            const c = s.a0 + len / 2 + (i - (n - 1) / 2) * 6.5;
            const wa0 = c - 1.0, wa1 = c + 1.0;
            if (ops.some(p => wa1 > p.a0 - 1.0 && wa0 < p.a1 + 1.0)) continue;
            if (wa0 < s.a0 + 1.2 || wa1 > s.a1 - 1.2) continue;
            ops.push({ a0: wa0, a1: wa1, y0: fy + 1.0, y1: fy + 2.9 });
          }
        }
        this.wallRun(s.alongX, s.f0, s.f1, s.a0, s.a1, yb, fy + FH, ops, mat);
      }
    }
    const holeOf = (st: Rect | undefined): Rect | null => {
      if (!st) return null;
      return st.x0 < x ? { x0: st.x0 + 1.5, x1: st.x1, z0: st.z0, z1: st.z1 } : { x0: st.x0, x1: st.x1 - 1.5, z0: st.z0, z1: st.z1 };
    };
    for (let f = 1; f < o.floors; f++) {
      this.slab(ix0, iz0, ix1, iz1, y + f * FH, holeOf(stairRects.find(r => r.floor === f - 1)));
    }
    if (o.roof !== false) {
      const st = o.roofAccess ? stairRects.find(r => r.floor === o.floors - 1) : undefined;
      this.slab(x0, z0, x1, z1, top, holeOf(st), 'concrete');
      if (o.roofAccess) {
        const ph = 1.1;
        this.box(x0, top, z0, x1, top + ph, z0 + 0.3, 'concrete');
        this.box(x0, top, z1 - 0.3, x1, top + ph, z1, 'concrete');
        this.box(x0, top, z0, x0 + 0.3, top + ph, z1, 'concrete');
        this.box(x1 - 0.3, top, z0, x1, top + ph, z1, 'concrete');
      }
    }
    const gc = o.tier === 3 ? 0x38e8ff : o.tier === 2 ? 0xffb347 : 0x9aa7bd;
    this.glow(x0 - 0.05, top - 0.25, z0 - 0.05, x1 + 0.05, top - 0.05, z0 + 0.02, gc);
    this.glow(x0 - 0.05, top - 0.25, z1 - 0.02, x1 + 0.05, top - 0.05, z1 + 0.05, gc);
    this.glow(x0 - 0.05, top - 0.25, z0, x0 + 0.02, top - 0.05, z1, gc);
    this.glow(x1 - 0.02, top - 0.25, z0, x1 + 0.05, top - 0.05, z1, gc);
    for (let f = 0; f < o.floors; f++) {
      const ly = y + (f + 1) * FH - T - 0.08;
      this.glow(x - Math.min(w / 2 - 1.5, 4), ly, z - 0.2, x + Math.min(w / 2 - 1.5, 4), ly + 0.06, z + 0.2, 0xd8f4ff);
    }
    if (o.partition && w >= 13) {
      for (let f = 0; f < o.floors; f++) {
        const fy = y + f * FH;
        const yb = f === 0 ? y - 2.5 : fy;
        this.wallRun(false, x - 0.15, x + 0.15, iz0, iz1, yb, fy + FH - T, [{ a0: z - DOOR_W / 2, a1: z + DOOR_W / 2, y0: yb, y1: fy + 2.8 }], 'wall');
      }
    }
    const per = o.loot ?? 3;
    const bx0 = ix0 + 0.8, bx1 = ix1 - 0.8, bz0 = iz0 + 0.8, bz1 = iz1 - 0.8;
    for (let f = 0; f < o.floors; f++) {
      const fy = y + f * FH;
      let placed = 0, tries = 0;
      while (placed < per && tries++ < 60) {
        const px = this.rng.range(bx0, bx1), pz = this.rng.range(bz0, bz1);
        if (stairRects.some(r => px > r.x0 - 1 && px < r.x1 + 1 && pz > r.z0 - 1 && pz < r.z1 + 1)) continue;
        if (o.partition && w >= 13 && Math.abs(px - x) < 0.8) continue;
        this.loot.push({ x: px, y: fy + 0.35, z: pz, tier: o.tier, indoor: true });
        placed++;
      }
    }
    for (let i = 0; i < (o.bins ?? 0); i++) {
      const f = this.rng.int(0, o.floors - 1);
      for (let k = 0; k < 40; k++) {
        const px = this.rng.range(bx0 + 0.6, bx1 - 0.6), pz = this.rng.range(bz0 + 0.6, bz1 - 0.6);
        if (stairRects.some(r => px > r.x0 - 1.5 && px < r.x1 + 1.5 && pz > r.z0 - 1.5 && pz < r.z1 + 1.5)) continue;
        if (o.partition && w >= 13 && Math.abs(px - x) < 1.2) continue;
        this.bin(px, y + f * FH, pz, o.tier);
        break;
      }
    }
  }

  bin(x: number, y: number, z: number, tier: 1 | 2 | 3): void {
    this.box(x - 0.5, y, z - 0.45, x + 0.5, y + 0.95, z + 0.45, 'bin', true, 'bin');
    this.bins.push({ x, y: y + 0.95, z, tier });
  }
  crate(x: number, z: number, s = 1.2, stack = 1): void {
    const g = this.w.heightAt(x, z);
    this.box(x - s / 2, g - 1, z - s / 2, x + s / 2, g + s * stack, z + s / 2, 'crate');
  }
  barrier(x: number, z: number, alongX = true, len = 3.2, h = 1.05): void {
    if (alongX) this.groundBox(x, z, len, h, 0.7, 'concrete'); else this.groundBox(x, z, 0.7, h, len, 'concrete');
  }
  tallWall(x: number, z: number, alongX: boolean, len = 4, h = 2.6): void {
    if (alongX) this.groundBox(x, z, len, h, 0.5, 'wall'); else this.groundBox(x, z, 0.5, h, len, 'wall');
  }
  rock(x: number, z: number): void {
    const r = this.rng;
    const sx = r.range(2.6, 5.2), sz = r.range(2.6, 5.2), h = r.range(1.6, 3.6);
    this.groundBox(x, z, sx, h, sz, 'rock');
    if (r.chance(0.6)) this.groundBox(x + r.range(-0.8, 0.8), z + r.range(-0.8, 0.8), sx * 0.6, h * 1.5, sz * 0.6, 'rock');
  }
  container(x: number, z: number, alongX: boolean, mat: Mat, y: number): void {
    const L = 12.2, Wd = 2.44, H = 2.6;
    const sx = alongX ? L : Wd, sz = alongX ? Wd : L;
    this.box(x - sx / 2, y - 2.5, z - sz / 2, x + sx / 2, y + H, z + sz / 2, mat);
    this.glow(x - sx / 2 + 0.05, y + H - 0.15, z - sz / 2 + 0.05, x + sx / 2 - 0.05, y + H - 0.05, z - sz / 2 + 0.12, 0xffffff);
  }
  /** 段差で表現した斜路 */
  ramp(x: number, z: number, dir: 'E' | 'W' | 'N' | 'S', rise: number, width = 3, baseY?: number): void {
    const g = baseY ?? this.w.heightAt(x, z);
    const n = Math.round(rise / 0.5);
    for (let i = 0; i < n; i++) {
      const a = i * 0.9, b = (i + 1) * 0.9;
      const h = g + (i + 1) * 0.5;
      if (dir === 'E') this.box(x + a, g - 1, z - width / 2, x + b, h, z + width / 2, 'concrete');
      else if (dir === 'W') this.box(x - b, g - 1, z - width / 2, x - a, h, z + width / 2, 'concrete');
      else if (dir === 'S') this.box(x - width / 2, g - 1, z + a, x + width / 2, h, z + b, 'concrete');
      else this.box(x - width / 2, g - 1, z - b, x + width / 2, h, z - a, 'concrete');
    }
  }
}

function pad(t: Terrain, x: number, z: number, r: number, blend: number, h: number, name?: string): Pad {
  const p = { x, z, r, blend, h, name };
  t.pads.push(p);
  return p;
}

/** 本番マップ「エコー・リフト」を生成。決定的 (固定シード)。 */
export function buildMainMap(): MapData {
  const w = new World();
  const rng = new RNG(20240601);
  const b = new Builder(w, rng);
  const t = w.terrain;

  const SP = pad(t, 0, 0, 30, 22, 8, 'spire');
  const HB = pad(t, -150, -150, 44, 16, 2, 'harbor');
  const LB = pad(t, 140, -120, 40, 18, 5, 'lab');
  const ML = pad(t, -135, 115, 42, 16, 3, 'mill');
  const GD = pad(t, 150, 160, 40, 16, 4, 'garden');
  const GT = pad(t, 0, -175, 36, 16, 5, 'gate');
  const SG = pad(t, 0, 175, 40, 16, 2, 'stage');
  const outposts = [
    { id: 'A', x: -80, z: -80, tier: 1 as const }, { id: 'B', x: 75, z: -60, tier: 2 as const },
    { id: 'C', x: -70, z: 70, tier: 1 as const }, { id: 'D', x: 80, z: 30, tier: 2 as const },
    { id: 'E', x: -195, z: -20, tier: 1 as const }, { id: 'F', x: 195, z: -40, tier: 1 as const },
    { id: 'G', x: -70, z: 190, tier: 1 as const }, { id: 'H', x: 75, z: -175, tier: 1 as const },
  ];
  const outpostPads = outposts.map(o => pad(t, o.x, o.z, 14, 8, Math.round(t.heightAt(o.x, o.z) * 2) / 2));
  const bridgeX = [-90, 20, 125];
  const BH = 1.5;
  const bridges: MapData['bridges'] = [];
  for (const bx of bridgeX) {
    const zc = riftZ(bx);
    pad(t, bx, zc - 34, 8, 9, BH);
    pad(t, bx, zc + 34, 8, 9, BH);
    bridges.push({ x: bx, z0: zc - 34, z1: zc + 34, y: BH });
  }

  // ---- 橋 ----
  for (const br of bridges) {
    b.box(br.x - 3, br.y - 0.8, br.z0, br.x + 3, br.y, br.z1, 'metal');
    b.box(br.x - 3, br.y, br.z0, br.x - 2.8, br.y + 1.15, br.z1, 'accent');
    b.box(br.x + 2.8, br.y, br.z0, br.x + 3, br.y + 1.15, br.z1, 'accent');
    b.glow(br.x - 0.05, br.y + 0.01, br.z0, br.x + 0.05, br.y + 0.04, br.z1, 0x38e8ff);
    const zm = (br.z0 + br.z1) / 2;
    b.box(br.x - 1, -14, zm - 1, br.x + 1, br.y - 0.8, zm + 1, 'concrete');
    b.landmarks.push({ name: '橋', x: br.x, y: br.y, z: zm });
  }

  // ---- 拠点 1: コア・スパイア ----
  {
    const y = SP.h;
    b.building({ x: 0, z: 0, w: 14, d: 14, y, floors: 4, tier: 3, roofAccess: true, loot: 4, bins: 3,
      doors: [{ side: 'N' }, { side: 'S' }, { side: 'E' }, { side: 'W' }] });
    const top = y + 4 * FH;
    b.box(-0.9, top, -0.9, 0.9, top + 40, 0.9, 'metal');
    b.props.push({ kind: 'ring', x: 0, y: top + 30, z: 0, r: 5.5, h: 0.5, color: 0x38e8ff, glow: true });
    b.props.push({ kind: 'ring', x: 0, y: top + 22, z: 0, r: 3.6, h: 0.4, color: 0xff7ad9, glow: true });
    b.props.push({ kind: 'cone', x: 0, y: top + 40, z: 0, r: 1.2, h: 6, color: 0x38e8ff, glow: true });
    b.landmarks.push({ name: 'コアスパイア', x: 0, y: top + 40, z: 0 });
    for (const [sx, sz] of [[-26, -22], [26, -22], [-26, 22], [26, 22]] as [number, number][]) {
      b.building({ x: sx, z: sz, w: 12, d: 9, y, floors: 2, tier: 3, loot: 3, bins: 1,
        doors: [{ side: sx < 0 ? 'E' : 'W' }, { side: sz < 0 ? 'S' : 'N' }] });
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.2;
      const rx = Math.cos(a) * 15.5, rz = Math.sin(a) * 15.5;
      if (i % 3 === 0) b.tallWall(rx, rz, Math.abs(Math.cos(a)) < 0.7, 4);
      else b.barrier(rx, rz, Math.abs(Math.cos(a)) < 0.7);
    }
    for (let i = 0; i < 10; i++) b.loot.push({ x: rng.range(-22, 22), y: y + 0.35, z: rng.range(-18, 18), tier: 3, indoor: false });
  }

  // ---- 拠点 2: ハーバーヤード ----
  {
    const y = HB.h;
    const mats: Mat[] = ['c1', 'c2', 'c3', 'c4'];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        const cx = -150 + (col - 1.5) * 16.5, cz = -150 + (row - 1) * 11 + 6;
        if (rng.chance(0.15)) continue;
        b.container(cx, cz, true, rng.pick(mats), y);
        if (rng.chance(0.4)) { b.container(cx, cz, true, rng.pick(mats), y + 2.6); b.ramp(cx + 6.3, cz + 2.2, 'E', 2.6, 2.4, y); }
        b.loot.push({ x: cx, y: y + 0.35, z: cz + 3.2, tier: 2, indoor: false });
      }
    }
    b.building({ x: -150, z: -172, w: 30, d: 14, y, floors: 2, tier: 2, loot: 6, bins: 3, partition: true,
      doors: [{ side: 'S', off: -8 }, { side: 'S', off: 8 }, { side: 'E' }, { side: 'W' }] });
    b.building({ x: -120, z: -152, w: 10, d: 9, y, floors: 2, tier: 2, loot: 3, bins: 1, doors: [{ side: 'W' }, { side: 'S' }] });
    b.box(-196, y - 2, -126, -194, y + 30, -124, 'metal'); b.box(-196, y - 2, -112, -194, y + 30, -110, 'metal');
    b.box(-196, y + 28, -126, -128, y + 30.5, -124, 'accent');
    b.box(-196, y + 28, -112, -128, y + 30.5, -110, 'accent');
    b.glow(-196, y + 30.5, -126, -128, y + 30.7, -124, 0xffb347);
    b.landmarks.push({ name: 'ハーバークレーン', x: -195, y: y + 30, z: -118 });
    for (let i = 0; i < 8; i++) b.crate(-150 + rng.range(-30, 30), -116 + rng.range(-6, 6), 1.2, rng.int(1, 2));
  }

  // ---- 拠点 3: ミラージュ・ラボ ----
  {
    const y = LB.h;
    b.building({ x: 140, z: -120, w: 22, d: 14, y, floors: 2, tier: 3, loot: 5, bins: 2, partition: true, roofAccess: true,
      doors: [{ side: 'N' }, { side: 'S' }, { side: 'E' }, { side: 'W' }] });
    b.building({ x: 140, z: -144, w: 14, d: 10, y, floors: 2, tier: 3, loot: 3, bins: 1, doors: [{ side: 'S' }, { side: 'E' }] });
    b.building({ x: 140, z: -96, w: 14, d: 10, y, floors: 2, tier: 3, loot: 3, bins: 1, doors: [{ side: 'N' }, { side: 'W' }] });
    b.building({ x: 168, z: -120, w: 14, d: 14, y, floors: 1, tier: 3, loot: 4, bins: 1, roof: false, doors: [{ side: 'W' }, { side: 'N' }] });
    b.props.push({ kind: 'dome', x: 168, y: y + FH, z: -120, r: 7.2, h: 5, color: 0x9ae8ff });
    b.box(154, y - 1, -140, 155.2, y + 38, -138.8, 'metal');
    b.props.push({ kind: 'cone', x: 154.6, y: y + 38, z: -139.4, r: 0.8, h: 5, color: 0xff3b8d, glow: true });
    b.landmarks.push({ name: 'ラボアンテナ', x: 154.6, y: y + 38, z: -139.4 });
    b.props.push({ kind: 'disc', x: 115, y: y + 0.05, z: -100, r: 9, h: 0.1, color: 0x2ab8e8, glow: true });
    for (let i = 0; i < 8; i++) {
      const a = rng.range(0, Math.PI * 2), rr = rng.range(26, 34);
      if (i % 2) b.barrier(140 + Math.cos(a) * rr, -120 + Math.sin(a) * rr, rng.chance(0.5));
      else b.crate(140 + Math.cos(a) * rr, -120 + Math.sin(a) * rr);
    }
    for (let i = 0; i < 8; i++) b.loot.push({ x: 140 + rng.range(-30, 30), y: y + 0.35, z: -120 + rng.range(-28, 28), tier: 3, indoor: false });
  }

  // ---- 拠点 4: サイレント・ミル ----
  {
    const y = ML.h;
    b.building({ x: -135, z: 115, w: 36, d: 20, y, floors: 2, tier: 2, loot: 7, bins: 3, partition: true, roofAccess: true,
      doors: [{ side: 'N', off: -8 }, { side: 'N', off: 8 }, { side: 'S' }, { side: 'E' }, { side: 'W' }] });
    b.building({ x: -108, z: 138, w: 12, d: 9, y, floors: 2, tier: 2, loot: 3, bins: 1, doors: [{ side: 'N' }, { side: 'W' }] });
    for (const [cx, cz] of [[-168, 98], [-168, 132]] as [number, number][]) {
      b.box(cx - 2.4, y - 2.5, cz - 2.4, cx + 2.4, y + 44, cz + 2.4, 'concrete', true, 'chimney');
      b.props.push({ kind: 'cyl', x: cx, y, z: cz, r: 2.8, h: 44, color: 0x6b6f84, r2: 2.0 });
      b.props.push({ kind: 'ring', x: cx, y: y + 43, z: cz, r: 2.7, h: 0.3, color: 0xff6a3a, glow: true });
      b.landmarks.push({ name: 'ミルの煙突', x: cx, y: y + 44, z: cz });
    }
    for (let i = 0; i < 3; i++) {
      const cx = -105, cz = 88 + i * 11;
      b.box(cx - 3.4, y - 2.5, cz - 3.4, cx + 3.4, y + 12, cz + 3.4, 'metal');
      b.props.push({ kind: 'cyl', x: cx, y, z: cz, r: 3.9, h: 12.4, color: 0x8a93aa });
      b.loot.push({ x: cx - 6, y: y + 0.35, z: cz, tier: 2, indoor: false });
    }
    for (let i = 0; i < 10; i++) {
      const px = -135 + rng.range(-34, 34), pz = 115 + rng.range(-24, 24);
      if (Math.abs(px + 135) < 21 && Math.abs(pz - 115) < 13) continue;
      if (Math.abs(px + 108) < 9 && Math.abs(pz - 138) < 8) continue;
      if (i % 2) b.crate(px, pz, 1.3, rng.int(1, 2)); else b.barrier(px, pz, rng.chance(0.5));
    }
    for (let i = 0; i < 6; i++) b.loot.push({ x: -135 + rng.range(-34, 34), y: y + 0.35, z: 115 + rng.range(-26, 26), tier: 2, indoor: false });
  }

  // ---- 拠点 5: グラスガーデン ----
  {
    const y = GD.h;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const hx = 150 + Math.cos(a) * 26, hz = 160 + Math.sin(a) * 26;
      const side: Side = Math.abs(Math.cos(a)) > Math.abs(Math.sin(a)) ? (Math.cos(a) > 0 ? 'W' : 'E') : (Math.sin(a) > 0 ? 'N' : 'S');
      b.building({ x: hx, z: hz, w: 10, d: 9, y, floors: 2, tier: 2, loot: 3, bins: 1, doors: [{ side }, { side: side === 'N' || side === 'S' ? 'E' : 'N' }] });
    }
    b.box(147.5, y - 2, 157.5, 152.5, y + 0.9, 162.5, 'concrete');
    b.props.push({ kind: 'cyl', x: 150, y: y + 0.9, z: 160, r: 0.5, h: 3, color: 0x7affea, glow: true });
    b.props.push({ kind: 'disc', x: 150, y: y + 0.95, z: 160, r: 2.2, h: 0.1, color: 0x2ab8e8, glow: true });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      if (i % 2 === 0) b.groundBox(150 + Math.cos(a) * 13, 160 + Math.sin(a) * 13, 5.5, 1.1, 1.2, 'hedge');
      else b.groundBox(150 + Math.cos(a) * 13, 160 + Math.sin(a) * 13, 1.2, 1.1, 5.5, 'hedge');
    }
    for (let i = 0; i < 6; i++) b.loot.push({ x: 150 + rng.range(-16, 16), y: y + 0.35, z: 160 + rng.range(-16, 16), tier: 2, indoor: false });
    for (let i = 0; i < 18; i++) {
      const a = rng.range(0, Math.PI * 2), rr = rng.range(34, 52);
      const tx = 150 + Math.cos(a) * rr, tz = 160 + Math.sin(a) * rr;
      if (Math.abs(tx) > 232 || Math.abs(tz) > 232) continue;
      b.props.push({ kind: 'tree', x: tx, y: w.heightAt(tx, tz), z: tz, r: rng.range(2.5, 3.8), h: rng.range(5, 9), color: 0x2fd18b });
    }
  }

  // ---- 拠点 6: モノリス・ゲート ----
  {
    const y = GT.h;
    b.box(-17.5, y - 3, -178.5, -10.5, y + 24, -171.5, 'rock');
    b.box(10.5, y - 3, -178.5, 17.5, y + 24, -171.5, 'rock');
    b.box(-20, y + 19, -179, 20, y + 24, -171, 'rock');
    b.props.push({ kind: 'ring', x: 0, y: y + 12, z: -175, r: 6.5, h: 0.5, color: 0xb66bff, glow: true });
    b.glow(-10.4, y + 2, -178.5, -10.3, y + 18, -171.5, 0xb66bff);
    b.glow(10.3, y + 2, -178.5, 10.4, y + 18, -171.5, 0xb66bff);
    b.landmarks.push({ name: 'モノリスゲート', x: 0, y: y + 24, z: -175 });
    b.building({ x: 0, z: -150, w: 13, d: 11, y, floors: 1, tier: 3, loot: 4, bins: 2, doors: [{ side: 'N' }, { side: 'S' }], mat: 'concrete' });
    for (let i = 0; i < 14; i++) {
      const px = rng.range(-32, 32), pz = -175 + rng.range(-26, 26);
      if (Math.abs(px) < 22 && Math.abs(pz + 175) < 9) continue;
      if (Math.abs(px) < 9 && Math.abs(pz + 150) < 9) continue;
      b.groundBox(px, pz, rng.chance(0.5) ? rng.range(3, 7) : 0.7, rng.range(1.2, 2.8), rng.chance(0.5) ? rng.range(3, 7) : 0.7, 'rock');
    }
    for (let i = 0; i < 8; i++) b.loot.push({ x: rng.range(-28, 28), y: y + 0.35, z: -175 + rng.range(-24, 24), tier: 3, indoor: false });
  }

  // ---- 拠点 7: ノートステージ ----
  {
    const y = SG.h;
    b.building({ x: 0, z: 202, w: 26, d: 14, y, floors: 2, tier: 2, loot: 5, bins: 2, partition: true, roofAccess: true,
      doors: [{ side: 'N', off: -6 }, { side: 'N', off: 6 }, { side: 'E' }, { side: 'W' }] });
    for (let k = 0; k < 5; k++) {
      const zz = 182 - k * 3.2;
      b.box(-18, y - 1, zz - 1.6, 18, y + 0.5 * (k + 1), zz + 1.6, 'floor');
    }
    for (const sx of [-21, 21]) {
      b.box(sx - 1.5, y - 2, 190.5, sx + 1.5, y + 18, 193.5, 'metal');
      b.props.push({ kind: 'ring', x: sx, y: y + 17, z: 192, r: 2.2, h: 0.3, color: 0xff7ad9, glow: true });
      b.landmarks.push({ name: 'スピーカータワー', x: sx, y: y + 18, z: 192 });
    }
    for (let i = 0; i < 8; i++) b.loot.push({ x: rng.range(-24, 24), y: y + 0.35, z: 160 + rng.range(-8, 14), tier: 2, indoor: false });
    for (let i = 0; i < 6; i++) b.crate(rng.range(-30, 30), rng.range(140, 160), 1.2, rng.int(1, 2));
  }

  // ---- 小拠点 ----
  outposts.forEach((o, i) => {
    const y = outpostPads[i].h;
    b.building({ x: o.x, z: o.z, w: 9, d: 8, y, floors: o.tier === 2 ? 2 : 1, tier: o.tier, loot: 3, bins: 1,
      doors: [{ side: 'S' }, { side: 'E' }] });
    for (let k = 0; k < 5; k++) {
      const a = rng.range(0, Math.PI * 2), rr = rng.range(9, 14);
      const px = o.x + Math.cos(a) * rr, pz = o.z + Math.sin(a) * rr;
      if (k % 2) b.crate(px, pz, 1.2, rng.int(1, 2)); else b.barrier(px, pz, rng.chance(0.5));
    }
    for (let k = 0; k < 3; k++) b.loot.push({ x: o.x + rng.range(-12, 12), y: y + 0.35, z: o.z + rng.range(-12, 12), tier: o.tier, indoor: false });
  });

  // ---- 自然物: 岩と木 ----
  const nearPad = (x: number, z: number, extra = 6) => t.pads.some(p => Math.hypot(x - p.x, z - p.z) < p.r + p.blend + extra);
  let rocks = 0, tries = 0;
  while (rocks < 90 && tries++ < 3000) {
    const x = rng.range(-HALF + 10, HALF - 10), z = rng.range(-HALF + 10, HALF - 10);
    if (nearPad(x, z, 2)) continue;
    const d = Math.abs(z - riftZ(x));
    if (d < 10 && !rng.chance(0.2)) continue;
    b.rock(x, z); rocks++;
  }
  let trees = 0; tries = 0;
  while (trees < 170 && tries++ < 4000) {
    const x = rng.range(-HALF + 6, HALF - 6), z = rng.range(-HALF + 6, HALF - 6);
    if (nearPad(x, z, 3)) continue;
    if (Math.abs(z - riftZ(x)) < 24) continue;
    const h = rng.range(4.5, 9);
    const g = w.heightAt(x, z);
    b.box(x - 0.35, g - 1, z - 0.35, x + 0.35, g + 3.2, z + 0.35, 'trunk');
    b.props.push({ kind: 'tree', x, y: g, z, r: rng.range(2.0, 3.4), h, color: rng.chance(0.5) ? 0x2fd18b : 0x6ae0c4 });
    trees++;
  }
  tries = 0;
  let wild = 0;
  while (wild < 90 && tries++ < 1000) {
    const x = rng.range(-HALF + 14, HALF - 14), z = rng.range(-HALF + 14, HALF - 14);
    if (w.terrain.inRift(x, z) && rng.chance(0.7)) continue;
    b.loot.push({ x, y: w.heightAt(x, z) + 0.35, z, tier: 1, indoor: false });
    wild++;
  }
  for (let i = 0; i < 8; i++) {
    const x = rng.range(-200, 200);
    const z = riftZ(x) + rng.range(-3, 3);
    b.loot.push({ x, y: w.heightAt(x, z) + 0.35, z, tier: 2, indoor: false });
  }

  const pois: Poi[] = [
    { id: 'spire', name: 'コアスパイア', x: 0, z: 0, r: 46, tier: 3, desc: '中央の巨塔。高層戦と立体的な撃ち合い。' },
    { id: 'harbor', name: 'ハーバーヤード', x: -150, z: -150, r: 48, tier: 2, desc: 'コンテナの迷路。近距離戦が多発。' },
    { id: 'lab', name: 'ミラージュラボ', x: 140, z: -120, r: 46, tier: 3, desc: '研究施設群。物資が豊富で人気。' },
    { id: 'mill', name: 'サイレントミル', x: -135, z: 115, r: 46, tier: 2, desc: '巨大工場と煙突。屋内外が入り組む。' },
    { id: 'garden', name: 'グラスガーデン', x: 150, z: 160, r: 44, tier: 2, desc: '円形の住宅庭園。中距離の撃ち合い。' },
    { id: 'gate', name: 'モノリスゲート', x: 0, z: -175, r: 40, tier: 3, desc: '古代の巨大アーチと遺跡。高ティア物資。' },
    { id: 'stage', name: 'ノートステージ', x: 0, z: 175, r: 44, tier: 2, desc: '野外ステージと客席の段差。遠距離向き。' },
    ...outposts.map(o => ({ id: 'op' + o.id, name: `前哨 ${o.id}`, x: o.x, z: o.z, r: 16, tier: o.tier as 1 | 2 | 3, desc: '小さな前哨基地。' })),
  ];
  const spawnPoints = pois.map(p => ({ x: p.x + 10, z: p.z + 10 }));
  // 箱の内部・壁際にめり込んだ物資スポットを除外
  const inside = (x: number, y: number, z: number) => w.query(x - 0.5, z - 0.5, x + 0.5, z + 0.5).some(bx =>
    x > bx.minX - 0.5 && x < bx.maxX + 0.5 && z > bx.minZ - 0.5 && z < bx.maxZ + 0.5 && y + 0.2 > bx.minY && y - 0.3 < bx.maxY && bx.maxY - y > 0.0);
  b.loot = b.loot.filter(l => !inside(l.x, l.y, l.z));
  return { world: w, pois, loot: b.loot, bins: b.bins, deco: b.deco, props: b.props, landmarks: b.landmarks, bridges, spawnPoints, isTraining: false };
}

/** 射撃訓練場 (平坦な小アリーナ) */
export function buildTrainingMap(): MapData {
  const w = new World();
  w.terrain.flat = true;
  const rng = new RNG(77);
  const b = new Builder(w, rng);
  const E = 60;
  b.box(-E, -1, -E - 1, E, 14, -E, 'wall'); b.box(-E, -1, E, E, 14, E + 1, 'wall');
  b.box(-E - 1, -1, -E, -E, 14, E, 'wall'); b.box(E, -1, -E, E + 1, 14, E, 'wall');
  b.glow(-E, 12, -E + 0.1, E, 12.3, -E + 0.2, 0x38e8ff);
  b.glow(-E, 12, E - 0.2, E, 12.3, E - 0.1, 0x38e8ff);
  for (let i = -3; i <= 3; i++) b.groundBox(i * 8, 34, 2.0, 1.1, 0.6, 'concrete');
  // 乗り越えテスト (高さ 0.5 / 1.0 / 1.4 / 2.2)
  b.groundBox(-30, 20, 6, 0.5, 1, 'concrete');
  b.groundBox(-30, 12, 6, 1.0, 1, 'concrete');
  b.groundBox(-30, 4, 6, 1.4, 1, 'concrete');
  b.groundBox(-30, -4, 6, 2.2, 1, 'concrete');
  // 高台
  b.ramp(25, 20, 'E', 3.0, 4, 0);
  b.box(25 + 9, -1, 18, 25 + 20, 3.0, 22, 'metal');
  b.building({ x: 38, z: -20, w: 14, d: 10, y: 0, floors: 2, tier: 2, loot: 0, doors: [{ side: 'S' }, { side: 'W' }] });
  // スライド用スロープ
  for (let i = 0; i < 8; i++) b.box(-10 + i * 1.2, -1, 18, -10 + (i + 1) * 1.2, 0.3 * (i + 1), 22, 'concrete');
  for (const [x, z] of [[-12, 0], [0, -8], [12, 2], [20, -10], [-20, -12]] as [number, number][]) b.tallWall(x, z, rng.chance(0.5), 4, 2.4);
  for (const [x, z] of [[-6, 8], [8, 12], [16, 8]] as [number, number][]) b.crate(x, z, 1.2, 1);
  const loot: LootSpawn[] = [];
  for (let i = 0; i < 12; i++) loot.push({ x: -22 + i * 4, y: 0.35, z: 44, tier: 3, indoor: false });
  return {
    world: w, pois: [{ id: 'range', name: '射撃訓練場', x: 0, z: 0, r: 60, tier: 3, desc: '' }], loot, bins: [],
    deco: b.deco, props: b.props, landmarks: [], bridges: [], spawnPoints: [{ x: 0, z: 46 }], isTraining: true,
  };
}
