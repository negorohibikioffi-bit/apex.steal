import { Terrain, HALF } from './terrain';
import type { V3 } from '../core/math';

export type Mat = 'wall' | 'concrete' | 'metal' | 'accent' | 'floor' | 'crate' | 'rock' | 'hedge' | 'glass' | 'c1' | 'c2' | 'c3' | 'c4' | 'trunk' | 'bin';
export interface Box {
  minX: number; minY: number; minZ: number; maxX: number; maxY: number; maxZ: number;
  mat: Mat;
  /** 弾を止めるか(窓ガラスなどは false) */
  bullet: boolean;
  /** 描画しない(見えない壁) */
  hidden?: boolean;
  tag?: string;
  q?: number; // 内部: クエリ重複排除用
}

export interface Body {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  r: number; h: number;
  grounded: boolean;
  /** 直近の着地時の落下速度(正の値)。読み取り後 0 にする */
  landSpeed: number;
  /** 上昇方向にぶつかった */
  bonked: boolean;
}

export const STEP_MAX = 0.56;
export const GRAVITY = 24;
const CELL = 8;

export class World {
  boxes: Box[] = [];
  terrain = new Terrain();
  private grid = new Map<number, Box[]>();
  private stamp = 1;
  private key(cx: number, cz: number) { return (cx + 100) * 1000 + (cz + 100); }

  add(b: Box): Box {
    this.boxes.push(b);
    const x0 = Math.floor(b.minX / CELL), x1 = Math.floor(b.maxX / CELL);
    const z0 = Math.floor(b.minZ / CELL), z1 = Math.floor(b.maxZ / CELL);
    for (let cx = x0; cx <= x1; cx++) {
      for (let cz = z0; cz <= z1; cz++) {
        const k = this.key(cx, cz);
        let l = this.grid.get(k);
        if (!l) this.grid.set(k, (l = []));
        l.push(b);
      }
    }
    return b;
  }
  heightAt(x: number, z: number): number { return this.terrain.heightAt(x, z); }

  /** 矩形 (XZ) に触れる箱を列挙 */
  query(minX: number, minZ: number, maxX: number, maxZ: number, out: Box[] = []): Box[] {
    out.length = 0;
    const st = ++this.stamp;
    const x0 = Math.floor(minX / CELL), x1 = Math.floor(maxX / CELL);
    const z0 = Math.floor(minZ / CELL), z1 = Math.floor(maxZ / CELL);
    for (let cx = x0; cx <= x1; cx++) {
      for (let cz = z0; cz <= z1; cz++) {
        const l = this.grid.get(this.key(cx, cz));
        if (!l) continue;
        for (const b of l) {
          if (b.q === st) continue;
          b.q = st;
          if (b.maxX < minX || b.minX > maxX || b.maxZ < minZ || b.minZ > maxZ) continue;
          out.push(b);
        }
      }
    }
    return out;
  }

  private tmp: Box[] = [];

  /** 地面の高さ(地形 + 乗れる箱の上面) */
  groundAt(x: number, z: number, y: number, r: number, reach = STEP_MAX): number {
    let g = this.terrain.heightAt(x, z);
    const list = this.query(x - r, z - r, x + r, z + r, this.tmp);
    for (const b of list) {
      if (b.maxY <= y + reach + 0.001 && b.maxY > g) {
        // 円と矩形の重なり
        const cx = Math.max(b.minX, Math.min(x, b.maxX)), cz = Math.max(b.minZ, Math.min(z, b.maxZ));
        if ((cx - x) ** 2 + (cz - z) ** 2 <= r * r) g = b.maxY;
      }
    }
    return g;
  }

  /** 体を1ステップ進める: 水平衝突(滑り)・段差・重力・天井・地形 */
  stepBody(b: Body, dt: number): void {
    const speed = Math.hypot(b.vx, b.vz) + Math.abs(b.vy);
    const n = Math.max(1, Math.min(8, Math.ceil((speed * dt) / 0.28)));
    const h = dt / n;
    for (let i = 0; i < n; i++) this.sub(b, h);
    const lim = HALF + 4;
    if (b.x < -lim) { b.x = -lim; b.vx = Math.max(0, b.vx); }
    if (b.x > lim) { b.x = lim; b.vx = Math.min(0, b.vx); }
    if (b.z < -lim) { b.z = -lim; b.vz = Math.max(0, b.vz); }
    if (b.z > lim) { b.z = lim; b.vz = Math.min(0, b.vz); }
  }

  private sub(b: Body, h: number): void {
    const terr = this.terrain;
    // --- 水平移動 ---
    let nx = b.x + b.vx * h, nz = b.z + b.vz * h;
    // 地形の急斜面は壁として扱う(接地時のみ)
    if (b.grounded || b.y - terr.heightAt(b.x, b.z) < 0.3) {
      const t = terr.heightAt(nx, nz);
      if (t > b.y + STEP_MAX) {
        const tx = terr.heightAt(nx, b.z), tz = terr.heightAt(b.x, nz);
        if (tx <= b.y + STEP_MAX) { nz = b.z; b.vz = 0; }
        else if (tz <= b.y + STEP_MAX) { nx = b.x; b.vx = 0; }
        else { nx = b.x; nz = b.z; b.vx = 0; b.vz = 0; }
      }
    }
    // 箱との円衝突
    for (let it = 0; it < 3; it++) {
      const list = this.query(nx - b.r, nz - b.r, nx + b.r, nz + b.r, this.tmp);
      let hit = false;
      for (const bx of list) {
        if (bx.maxY <= b.y + STEP_MAX || bx.minY >= b.y + b.h) continue;
        const cx = Math.max(bx.minX, Math.min(nx, bx.maxX));
        const cz = Math.max(bx.minZ, Math.min(nz, bx.maxZ));
        let dx = nx - cx, dz = nz - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= b.r * b.r) continue;
        hit = true;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          dx /= d; dz /= d;
          nx = cx + dx * b.r; nz = cz + dz * b.r;
        } else {
          // 中心が箱内: 最も近い辺へ押し出す
          const l = nx - bx.minX, r = bx.maxX - nx, t = nz - bx.minZ, bo = bx.maxZ - nz;
          const m = Math.min(l, r, t, bo);
          if (m === l) { nx = bx.minX - b.r; dx = -1; dz = 0; }
          else if (m === r) { nx = bx.maxX + b.r; dx = 1; dz = 0; }
          else if (m === t) { nz = bx.minZ - b.r; dx = 0; dz = -1; }
          else { nz = bx.maxZ + b.r; dx = 0; dz = 1; }
        }
        const vn = b.vx * dx + b.vz * dz;
        if (vn < 0) { b.vx -= vn * dx; b.vz -= vn * dz; }
      }
      if (!hit) break;
    }
    b.x = nx; b.z = nz;

    // --- 垂直移動 ---
    b.vy -= GRAVITY * h;
    if (b.vy < -70) b.vy = -70;
    let ny = b.y + b.vy * h;
    const ground = this.groundAt(b.x, b.z, b.y, b.r * 0.8);
    b.bonked = false;
    if (b.vy > 0) {
      // 天井
      const list = this.query(b.x - b.r, b.z - b.r, b.x + b.r, b.z + b.r, this.tmp);
      for (const bx of list) {
        if (bx.minY < b.y + b.h * 0.6) continue;
        const cx = Math.max(bx.minX, Math.min(b.x, bx.maxX)), cz = Math.max(bx.minZ, Math.min(b.z, bx.maxZ));
        if ((cx - b.x) ** 2 + (cz - b.z) ** 2 > b.r * b.r) continue;
        if (ny + b.h > bx.minY) { ny = bx.minY - b.h; b.vy = 0; b.bonked = true; }
      }
    }
    if (b.grounded && b.vy <= 0 && b.y - ground < 0.5 && b.y - ground > -STEP_MAX) {
      // 接地中の段差/坂への追従
      b.y = ground; b.vy = 0; b.grounded = true;
    } else if (ny <= ground + 0.0001 && b.vy <= 0) {
      if (!b.grounded && b.vy < -3) b.landSpeed = Math.max(b.landSpeed, -b.vy);
      b.y = ground; b.vy = 0; b.grounded = true;
    } else {
      b.y = ny; b.grounded = false;
    }
    // 箱の内部に埋まった場合の救済
    if (!b.grounded) this.unstick(b);
  }

  private unstick(b: Body): void {
    const list = this.query(b.x, b.z, b.x, b.z, this.tmp);
    for (const bx of list) {
      if (b.x > bx.minX && b.x < bx.maxX && b.z > bx.minZ && b.z < bx.maxZ && b.y + 0.05 < bx.maxY && b.y + b.h > bx.minY + 0.05 && b.y > bx.minY) {
        // 中心が箱内で足元が箱の中
        b.y = bx.maxY; b.vy = 0; b.grounded = true;
      }
    }
  }

  /** 空間が空いているか (円柱) */
  clearAt(x: number, y: number, z: number, r: number, h: number, ignore?: Box): boolean {
    const list = this.query(x - r, z - r, x + r, z + r, this.tmp);
    for (const bx of list) {
      if (bx === ignore) continue;
      if (bx.maxY <= y + 0.02 || bx.minY >= y + h) continue;
      const cx = Math.max(bx.minX, Math.min(x, bx.maxX)), cz = Math.max(bx.minZ, Math.min(z, bx.maxZ));
      if ((cx - x) ** 2 + (cz - z) ** 2 < r * r) return false;
    }
    return this.terrain.heightAt(x, z) <= y + 0.5;
  }

  // ---------------- レイキャスト ----------------
  /** 光線と静的物の最短交差距離。当たらなければ Infinity。terrainHit を使うと地形も判定 */
  raycast(o: V3, d: V3, maxDist: number, opts: { bulletOnly?: boolean; terrain?: boolean } = {}): { t: number; box?: Box; nx: number; ny: number; nz: number } {
    let best = maxDist, bestBox: Box | undefined;
    let nrm: [number, number, number] = [0, 1, 0];
    // 2D DDA
    const ex = o.x + d.x * maxDist, ez = o.z + d.z * maxDist;
    let cx = Math.floor(o.x / CELL), cz = Math.floor(o.z / CELL);
    const endX = Math.floor(ex / CELL), endZ = Math.floor(ez / CELL);
    const sx = d.x > 0 ? 1 : -1, sz = d.z > 0 ? 1 : -1;
    const tdx = d.x !== 0 ? Math.abs(CELL / d.x) : Infinity;
    const tdz = d.z !== 0 ? Math.abs(CELL / d.z) : Infinity;
    let tmx = d.x !== 0 ? ((d.x > 0 ? (cx + 1) * CELL - o.x : o.x - cx * CELL) / Math.abs(d.x)) : Infinity;
    let tmz = d.z !== 0 ? ((d.z > 0 ? (cz + 1) * CELL - o.z : o.z - cz * CELL) / Math.abs(d.z)) : Infinity;
    const st = ++this.stamp;
    let guard = 0;
    for (;;) {
      const l = this.grid.get(this.key(cx, cz));
      if (l) {
        for (const b of l) {
          if (b.q === st) continue;
          b.q = st;
          if (opts.bulletOnly && !b.bullet) continue;
          const r = rayBox(o, d, b, best);
          if (r && r.t < best) { best = r.t; bestBox = b; nrm = r.n; }
        }
      }
      if (Math.min(tmx, tmz) > best) break;
      if ((cx === endX && cz === endZ) || ++guard > 400) break;
      if (tmx < tmz) { tmx += tdx; cx += sx; } else { tmz += tdz; cz += sz; }
    }
    if (opts.terrain !== false) {
      // 地形マーチ
      const step = 1.5;
      const lim = Math.min(best, maxDist);
      let prevT = 0;
      let prevAbove = o.y - this.terrain.heightAt(o.x, o.z);
      for (let t = step; t <= lim + step; t += step) {
        const tt = Math.min(t, lim);
        const px = o.x + d.x * tt, py = o.y + d.y * tt, pz = o.z + d.z * tt;
        const above = py - this.terrain.heightAt(px, pz);
        if (above < 0 && prevAbove >= 0) {
          let lo = prevT, hi = tt;
          for (let k = 0; k < 8; k++) {
            const m = (lo + hi) / 2;
            const a = o.y + d.y * m - this.terrain.heightAt(o.x + d.x * m, o.z + d.z * m);
            if (a >= 0) lo = m; else hi = m;
          }
          if (hi < best) { best = hi; bestBox = undefined; nrm = [0, 1, 0]; }
          break;
        }
        prevT = tt; prevAbove = above;
        if (tt >= lim) break;
      }
    }
    return { t: best, box: bestBox, nx: nrm[0], ny: nrm[1], nz: nrm[2] };
  }

  /** 2点間の見通し (弾を通さない物がないか) */
  los(a: V3, b: V3): boolean {
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.01) return true;
    const d = { x: dx / len, y: dy / len, z: dz / len };
    const r = this.raycast(a, d, len - 0.05, { bulletOnly: true });
    return r.t >= len - 0.06;
  }
}

function rayBox(o: V3, d: V3, b: Box, maxT: number): { t: number; n: [number, number, number] } | null {
  let tmin = 0, tmax = maxT;
  let nx = 0, ny = 0, nz = 0;
  const axes: [number, number, number, number, 0 | 1 | 2][] = [
    [o.x, d.x, b.minX, b.maxX, 0], [o.y, d.y, b.minY, b.maxY, 1], [o.z, d.z, b.minZ, b.maxZ, 2],
  ];
  for (const [oo, dd, lo, hi, ax] of axes) {
    if (Math.abs(dd) < 1e-9) {
      if (oo < lo || oo > hi) return null;
      continue;
    }
    let t1 = (lo - oo) / dd, t2 = (hi - oo) / dd;
    let sign = -1;
    if (t1 > t2) { const t = t1; t1 = t2; t2 = t; sign = 1; }
    if (t1 > tmin) {
      tmin = t1;
      nx = ny = nz = 0;
      if (ax === 0) nx = sign; else if (ax === 1) ny = sign; else nz = sign;
    }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }
  if (tmin < 0 || tmin > maxT) return null;
  return { t: tmin, n: [nx, ny, nz] };
}

export function rayHitSphere(o: V3, d: V3, cx: number, cy: number, cz: number, r: number, maxT: number): number {
  const ox = o.x - cx, oy = o.y - cy, oz = o.z - cz;
  const b = ox * d.x + oy * d.y + oz * d.z;
  const c = ox * ox + oy * oy + oz * oz - r * r;
  const disc = b * b - c;
  if (disc < 0) return -1;
  const s = Math.sqrt(disc);
  let t = -b - s;
  if (t < 0) t = -b + s;
  if (t < 0 || t > maxT) return -1;
  return t;
}
