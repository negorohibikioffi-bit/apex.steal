import { World } from './physics';
import { HALF } from './terrain';

/** 2Dナビグリッド (地上レイヤー)。AIの経路探索とゾーン中心の妥当性判定に使う。 */
export class NavGrid {
  readonly cs = 1.6;
  readonly n: number;
  readonly org: number;
  blocked: Uint8Array;
  pen: Uint8Array;
  private g: Float32Array;
  private from: Int32Array;
  private stamp: Uint32Array;
  private closed: Uint32Array;
  private curStamp = 1;
  private heap: number[] = [];

  constructor(public world: World) {
    this.n = Math.ceil((HALF + 6) * 2 / this.cs);
    this.org = -(HALF + 6);
    const N = this.n * this.n;
    this.blocked = new Uint8Array(N);
    this.pen = new Uint8Array(N);
    this.g = new Float32Array(N);
    this.from = new Int32Array(N);
    this.stamp = new Uint32Array(N);
    this.closed = new Uint32Array(N);
    this.build();
  }

  private build(): void {
    const { n, cs, org, world } = this;
    const h = cs / 2;
    for (let iz = 0; iz < n; iz++) {
      for (let ix = 0; ix < n; ix++) {
        const x = org + (ix + 0.5) * cs, z = org + (iz + 0.5) * cs;
        const idx = iz * n + ix;
        if (Math.abs(x) > HALF - 2 || Math.abs(z) > HALF - 2) { this.blocked[idx] = 1; continue; }
        const g = world.heightAt(x, z);
        const slope = Math.max(
          Math.abs(world.heightAt(x + cs, z) - g), Math.abs(world.heightAt(x - cs, z) - g),
          Math.abs(world.heightAt(x, z + cs) - g), Math.abs(world.heightAt(x, z - cs) - g));
        if (slope > 1.45) { this.blocked[idx] = 1; continue; }
        const list = world.query(x - h, z - h, x + h, z + h);
        for (const b of list) {
          if (b.maxY > g + 0.6 && b.minY < g + 1.8) { this.blocked[idx] = 1; break; }
        }
      }
    }
    // 孤立領域 (最大連結成分以外) を塞ぐ
    const comp = new Int32Array(n * n).fill(-1);
    const sizes: number[] = [];
    const stack: number[] = [];
    for (let s = 0; s < n * n; s++) {
      if (this.blocked[s] || comp[s] >= 0) continue;
      const id = sizes.length;
      let cnt = 0;
      stack.push(s);
      comp[s] = id;
      while (stack.length) {
        const c = stack.pop()!;
        cnt++;
        const cx = c % n, cz = (c / n) | 0;
        for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = cx + dx, nz = cz + dz;
          if (nx < 0 || nz < 0 || nx >= n || nz >= n) continue;
          const ni = nz * n + nx;
          if (this.blocked[ni] || comp[ni] >= 0) continue;
          comp[ni] = id;
          stack.push(ni);
        }
      }
      sizes.push(cnt);
    }
    let best = 0;
    for (let i = 1; i < sizes.length; i++) if (sizes[i] > sizes[best]) best = i;
    for (let i = 0; i < n * n; i++) if (!this.blocked[i] && comp[i] !== best) this.blocked[i] = 1;
    // 壁際ペナルティ
    for (let iz = 1; iz < n - 1; iz++) {
      for (let ix = 1; ix < n - 1; ix++) {
        const i = iz * n + ix;
        if (this.blocked[i]) continue;
        let near = 0;
        for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (this.blocked[i + dz * n + dx]) near++;
        this.pen[i] = near ? 2 : 0;
      }
    }
  }

  idx(x: number, z: number): number {
    const ix = Math.floor((x - this.org) / this.cs), iz = Math.floor((z - this.org) / this.cs);
    if (ix < 0 || iz < 0 || ix >= this.n || iz >= this.n) return -1;
    return iz * this.n + ix;
  }
  cx(i: number): number { return this.org + ((i % this.n) + 0.5) * this.cs; }
  cz(i: number): number { return this.org + (((i / this.n) | 0) + 0.5) * this.cs; }
  walkable(x: number, z: number): boolean {
    const i = this.idx(x, z);
    return i >= 0 && !this.blocked[i];
  }

  nearestWalkable(x: number, z: number, maxR = 20): { x: number; z: number } | null {
    if (this.walkable(x, z)) return { x, z };
    const i0 = this.idx(x, z);
    const ix0 = i0 >= 0 ? i0 % this.n : Math.floor((x - this.org) / this.cs);
    const iz0 = i0 >= 0 ? (i0 / this.n) | 0 : Math.floor((z - this.org) / this.cs);
    const R = Math.ceil(maxR / this.cs);
    for (let r = 1; r <= R; r++) {
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
          const ix = ix0 + dx, iz = iz0 + dz;
          if (ix < 0 || iz < 0 || ix >= this.n || iz >= this.n) continue;
          const i = iz * this.n + ix;
          if (!this.blocked[i]) return { x: this.cx(i), z: this.cz(i) };
        }
      }
    }
    return null;
  }

  /** 2点間をグリッド上で直進できるか */
  lineClear(ax: number, az: number, bx: number, bz: number): boolean {
    const d = Math.hypot(bx - ax, bz - az);
    const steps = Math.ceil(d / (this.cs * 0.5));
    for (let i = 0; i <= steps; i++) {
      const t = steps ? i / steps : 0;
      const i0 = this.idx(ax + (bx - ax) * t, az + (bz - az) * t);
      if (i0 < 0 || this.blocked[i0]) return false;
    }
    return true;
  }

  private push(f: number, i: number): void {
    const h = this.heap;
    h.push(f, i);
    let k = h.length / 2 - 1;
    while (k > 0) {
      const p = (k - 1) >> 1;
      if (h[p * 2] <= h[k * 2]) break;
      [h[p * 2], h[k * 2]] = [h[k * 2], h[p * 2]];
      [h[p * 2 + 1], h[k * 2 + 1]] = [h[k * 2 + 1], h[p * 2 + 1]];
      k = p;
    }
  }
  private pop(): number {
    const h = this.heap;
    const top = h[1];
    const li = h.pop()!, lf = h.pop()!;
    if (h.length) {
      h[0] = lf; h[1] = li;
      let k = 0;
      const len = h.length / 2;
      for (;;) {
        const l = k * 2 + 1, r = l + 1;
        let m = k;
        if (l < len && h[l * 2] < h[m * 2]) m = l;
        if (r < len && h[r * 2] < h[m * 2]) m = r;
        if (m === k) break;
        [h[m * 2], h[k * 2]] = [h[k * 2], h[m * 2]];
        [h[m * 2 + 1], h[k * 2 + 1]] = [h[k * 2 + 1], h[m * 2 + 1]];
        k = m;
      }
    }
    return top;
  }

  /** A* 経路探索。結果は直線化済みのウェイポイント列 (開始点を除く) */
  findPath(sx: number, sz: number, tx: number, tz: number, maxExpand = 14000): { x: number; z: number }[] | null {
    const ss = this.nearestWalkable(sx, sz, 6), tt = this.nearestWalkable(tx, tz, 24);
    if (!ss || !tt) return null;
    const s = this.idx(ss.x, ss.z), t = this.idx(tt.x, tt.z);
    if (s < 0 || t < 0) return null;
    if (s === t) return [{ x: tt.x, z: tt.z }];
    const n = this.n;
    const st = ++this.curStamp;
    this.heap.length = 0;
    this.g[s] = 0; this.stamp[s] = st; this.from[s] = -1;
    const tx_ = t % n, tz_ = (t / n) | 0;
    const hfn = (i: number) => {
      const dx = Math.abs((i % n) - tx_), dz = Math.abs(((i / n) | 0) - tz_);
      return (dx + dz + (1.414 - 2) * Math.min(dx, dz)) * 1.02;
    };
    this.push(hfn(s), s);
    let expanded = 0;
    let found = false;
    while (this.heap.length) {
      const c = this.pop();
      if (this.closed[c] === st) continue;
      this.closed[c] = st;
      if (c === t) { found = true; break; }
      if (++expanded > maxExpand) break;
      const cx = c % n, cz = (c / n) | 0;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dz) continue;
          const nx = cx + dx, nz = cz + dz;
          if (nx < 0 || nz < 0 || nx >= n || nz >= n) continue;
          const ni = nz * n + nx;
          if (this.blocked[ni] || this.closed[ni] === st) continue;
          if (dx && dz && (this.blocked[cz * n + nx] || this.blocked[nz * n + cx])) continue; // 斜めの角抜け禁止
          const ng = this.g[c] + (dx && dz ? 1.414 : 1) + this.pen[ni] * 0.4;
          if (this.stamp[ni] !== st || ng < this.g[ni]) {
            this.stamp[ni] = st; this.g[ni] = ng; this.from[ni] = c;
            this.push(ng + hfn(ni), ni);
          }
        }
      }
    }
    if (!found) return null;
    const raw: number[] = [];
    for (let c = t; c !== -1; c = this.from[c]) raw.push(c);
    raw.reverse();
    // 直線化 (string pulling)
    const pts = raw.map(i => ({ x: this.cx(i), z: this.cz(i) }));
    const out: { x: number; z: number }[] = [];
    let a = 0;
    while (a < pts.length - 1) {
      let b = pts.length - 1;
      while (b > a + 1 && !this.lineClear(pts[a].x, pts[a].z, pts[b].x, pts[b].z)) b--;
      out.push(pts[b]);
      a = b;
    }
    return out;
  }
}
