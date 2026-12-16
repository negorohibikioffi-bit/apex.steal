import { RNG } from '../core/rng';
import { lerp } from '../core/math';
import type { NavGrid } from './nav';

export interface ZonePhase { wait: number; shrink: number; r: number; dps: number }
export const ZONE_PHASES: ZonePhase[] = [
  { wait: 120, shrink: 60, r: 150, dps: 2 },
  { wait: 80, shrink: 55, r: 92, dps: 3 },
  { wait: 65, shrink: 50, r: 52, dps: 5 },
  { wait: 55, shrink: 45, r: 26, dps: 7 },
  { wait: 45, shrink: 38, r: 9, dps: 10 },
  { wait: 30, shrink: 30, r: 0.5, dps: 14 },
];
export const ZONE_START_R = 330;

/** 安全地帯: 待機 → 縮小を繰り返す。次の中心は到達可能な地形に限定する */
export class Zone {
  phase = -1;               // -1: 初期(未縮小)
  state: 'wait' | 'shrink' | 'done' = 'wait';
  timer: number;
  cx = 0; cz = 0; r = ZONE_START_R;           // 現在の円
  nx = 0; nz = 0; nr = ZONE_START_R;          // 次の円
  fx = 0; fz = 0; fr = ZONE_START_R;          // 縮小開始時の円
  dps = 1;
  constructor(private rng: RNG, private nav: NavGrid | null, private phases: ZonePhase[] = ZONE_PHASES, initialWait = 70) {
    this.timer = initialWait;
    this.chooseNext(0);
  }
  private score(x: number, z: number, r: number): number {
    if (!this.nav) return 1;
    let ok = 0, n = 0;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2, rr = r * 0.6;
      n++;
      if (this.nav.walkable(x + Math.cos(a) * rr, z + Math.sin(a) * rr)) ok++;
    }
    if (this.nav.walkable(x, z)) ok++; n++;
    return ok / n;
  }
  private chooseNext(i: number): void {
    const p = this.phases[Math.min(i, this.phases.length - 1)];
    this.nr = p.r;
    const maxOff = Math.max(0, this.r - p.r) * 0.85;
    let best = { x: this.cx, z: this.cz, s: -1 };
    for (let k = 0; k < 30; k++) {
      const a = this.rng.range(0, Math.PI * 2), d = Math.sqrt(this.rng.next()) * maxOff;
      const x = this.cx + Math.cos(a) * d, z = this.cz + Math.sin(a) * d;
      if (Math.hypot(x, z) + p.r > 255) continue;
      const s = this.score(x, z, p.r);
      if (s > best.s) best = { x, z, s };
      if (s >= 0.85) break;
    }
    this.nx = best.x; this.nz = best.z;
    if (this.nav && p.r > 4) {
      const w = this.nav.nearestWalkable(this.nx, this.nz, 30);
      if (w) { this.nx = w.x; this.nz = w.z; }
    }
  }
  get phaseDef(): ZonePhase | null { return this.phase >= 0 ? this.phases[this.phase] : null; }
  /** 次のイベントまでの残り秒数 */
  get remaining(): number { return Math.max(0, this.timer); }
  update(dt: number): void {
    if (this.state === 'done') return;
    this.timer -= dt;
    if (this.state === 'wait') {
      if (this.timer <= 0) {
        this.phase += 1;
        if (this.phase >= this.phases.length) { this.state = 'done'; return; }
        const p = this.phases[this.phase];
        this.state = 'shrink';
        this.timer = p.shrink;
        this.fx = this.cx; this.fz = this.cz; this.fr = this.r;
        this.dps = p.dps;
      }
    } else {
      const p = this.phases[this.phase];
      const k = 1 - Math.max(0, this.timer) / p.shrink;
      this.cx = lerp(this.fx, this.nx, k); this.cz = lerp(this.fz, this.nz, k); this.r = lerp(this.fr, this.nr, k);
      if (this.timer <= 0) {
        this.cx = this.nx; this.cz = this.nz; this.r = this.nr;
        if (this.phase + 1 >= this.phases.length) { this.state = 'done'; return; }
        this.state = 'wait';
        this.timer = this.phases[this.phase + 1].wait;
        this.chooseNext(this.phase + 1);
      }
    }
  }
  outside(x: number, z: number, margin = 0): boolean {
    return Math.hypot(x - this.cx, z - this.cz) > this.r - margin;
  }
  /** 現在の円と次の円の外側にいるか (AIの退避判定) */
  outsideNext(x: number, z: number, margin = 0): boolean {
    return Math.hypot(x - this.nx, z - this.nz) > this.nr - margin;
  }
}
