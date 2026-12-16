import { RNG } from '../core/rng';
import { clamp, DEG, wrapAngle, type V3 } from '../core/math';
import { WEAPONS, type WeaponClass } from '../data/weapons';
import { ATTACH_BY_ID } from '../data/attachments';
import { HEALS } from '../data/items';
import { newCmd, type Actor, type Cmd } from './actor';
import { ammoCap, healCap } from './gear';
import type { Match, GroundItem, BinState } from './match';

export type Difficulty = 'easy' | 'normal' | 'hard';
interface DiffParams { react: number; aimErr: number; turn: number; vision: number; hear: number; ability: number; burst: number }
const DIFF: Record<Difficulty, DiffParams> = {
  easy: { react: 0.75, aimErr: 4.6, turn: 4.2, vision: 70, hear: 0.7, ability: 0.45, burst: 0.7 },
  normal: { react: 0.42, aimErr: 2.5, turn: 6.8, vision: 90, hear: 1.0, ability: 0.8, burst: 1.0 },
  hard: { react: 0.22, aimErr: 1.2, turn: 10.5, vision: 110, hear: 1.25, ability: 1.0, burst: 1.3 },
};

const CLASS_SCORE: Record<WeaponClass, number> = { ar: 7, smg: 6, lmg: 6, sg: 5, dmr: 7, sniper: 6, energy: 7, pistol: 2 };
const CLASS_RANGE: Record<WeaponClass, [number, number]> = {
  sg: [2, 12], smg: [4, 26], pistol: [3, 22], ar: [10, 60], lmg: [12, 70], energy: [20, 90], dmr: [30, 130], sniper: [60, 300],
};

interface Mem { x: number; y: number; z: number; t: number; seen: number; firstSeen: number; vis: boolean }
type Mode = 'drop' | 'loot' | 'travel' | 'engage' | 'cover' | 'heal' | 'revive' | 'follow' | 'flee';

export class AIBrain {
  cmd: Cmd = newCmd();
  mode: Mode = 'loot';
  followLeaderDrop = false;
  reviveTarget: Actor | null = null;
  private d: DiffParams;
  private rng: RNG;
  private dropTarget: { x: number; z: number } | null = null;
  private jumpAt = 0;
  private path: { x: number; z: number }[] = [];
  private pathGoal = { x: 1e9, z: 1e9 };
  private pathT = 0;
  private wp = 0;
  private mem = new Map<number, Mem>();
  private target: Actor | null = null;
  private perceiveT: number;
  private lootT = 0;
  private lootGoal: GroundItem | BinState | null = null;
  private ignore = new Map<number, number>();
  private strafeDir = 1;
  private strafeT = 0;
  private burstT = 0;
  private burstOn = true;
  private aimEY = 0; private aimEP = 0; private aimT = 0;
  private prevFire = false; private prevJump = false; private prevCrouch = false;
  private stuckT = 0; private stuckX = 0; private stuckZ = 0; private stuckN = 0;
  private coverPt: { x: number; z: number } | null = null;
  private coverT = 0;
  private hideT = 0;
  private abilityT = 0;
  private noiseT = 0;
  private roamGoal: { x: number; z: number } | null = null;
  private pingGoal: { x: number; z: number; t: number } | null = null;
  private lastPingT = -99;
  private healWait = 0;
  private wpSwitchT = 0;
  private lastSeenAny = -99;
  private jumpT = 0;

  constructor(private a: Actor, private m: Match, diff: Difficulty) {
    this.d = DIFF[diff];
    this.rng = new RNG(m.cfg.seed * 31 + a.id * 977);
    this.perceiveT = this.rng.range(0, 0.2);
    this.lootT = this.rng.range(0, 1);
    this.followLeaderDrop = a.team === 0;
    this.strafeDir = this.rng.chance(0.5) ? 1 : -1;
    this.mode = 'loot';
  }

  setDrop(target: { x: number; z: number }, jumpAt: number): void {
    this.dropTarget = target; this.jumpAt = jumpAt;
  }
  shouldJump(progress: number, length: number): boolean {
    if (progress > length - 60) return true;
    if (this.a.team === 0) return false; // 味方はプレイヤーに追従して降下
    return progress >= this.jumpAt;
  }

  // ------------------------------------------------------------ メインループ
  think(dt: number): void {
    const a = this.a, m = this.m;
    const c = this.cmd;
    // 前フレームの入力を保存してリセット
    this.prevFire = c.fire; this.prevJump = c.jump; this.prevCrouch = c.crouch;
    c.moveX = c.moveZ = c.dyaw = c.dpitch = 0;
    c.jump = c.jumpPressed = false; c.crouch = c.crouchPressed = false; c.sprint = false;
    c.fire = c.firePressed = false; c.ads = false; c.reload = false; c.slot = -1;
    c.ability = c.ultimate = false; c.heal = null; c.interact = c.interactPressed = false;
    this.reviveTarget = null;
    if (a.state === 'dead' || a.phase === 'ship') return;
    if (a.state === 'down') { this.downBehaviour(dt); return; }
    if (a.phase === 'dive' || a.phase === 'chute') { this.dive(dt); return; }

    this.perceiveT -= dt;
    if (this.perceiveT <= 0) { this.perceiveT = 0.18 + this.rng.range(0, 0.08); this.perceive(); }
    this.listen();
    this.followPings();

    // 現在のターゲット
    const tgt = this.pickTarget();
    this.target = tgt;
    const seen = tgt ? this.mem.get(tgt.id) : null;
    const engaged = !!tgt && !!seen && m.time - seen.seen < 4.0 && (seen.vis || m.time - seen.seen < 2.5);
    const hpFrac = (a.hp + a.shield) / (a.maxHp + a.shieldMax + 1);

    // モード選択
    const tdist = seen ? Math.hypot(seen.x - a.x, seen.z - a.z) : 999;
    const zoneFar = this.outsideZone() && this.zoneMargin() > 12;
    if (zoneFar && (!engaged || !seen!.vis || tdist > 30) && !a.heal) {
      this.mode = 'travel';
    } else if (engaged && (!seen!.vis || tdist > 30) && this.pickLootNear(13, a) && this.lootScoreNow() >= 4) {
      this.mode = 'loot';
    } else if (engaged) {
      const knownVisible = seen!.vis && m.time - seen!.firstSeen >= this.d.react;
      if (!this.canShoot()) this.mode = this.lootScoreNow() >= 3 && this.pickLootNear(30, a) ? 'loot' : 'flee';
      else if (hpFrac < 0.32 && !this.canWin() && !(m.zone && m.zone.r < 25)) this.mode = 'flee';
      else if (this.shouldCover(hpFrac, knownVisible)) this.mode = 'cover';
      else this.mode = 'engage';
    } else if (this.needHeal() && this.safe()) this.mode = 'heal';
    else if (this.findReviveTarget()) this.mode = 'revive';
    else if (this.outsideZone()) this.mode = 'travel';
    else this.mode = this.idleMode();

    // 武器管理 (リロード/持ち替え)
    this.weaponMgmt(engaged);

    switch (this.mode) {
      case 'engage': this.doEngage(dt, tgt!, seen!); break;
      case 'cover': this.doCover(dt, tgt!, seen!); break;
      case 'flee': this.doFlee(dt, tgt!, seen!); break;
      case 'heal': this.doHeal(dt); break;
      case 'revive': this.doRevive(dt); break;
      case 'follow': this.doFollow(dt); break;
      case 'travel': this.doTravel(dt); break;
      default: this.doLoot(dt); break;
    }
    this.tryAbilities(dt, tgt, seen ?? null);
    this.stuckCheck(dt);
    this.applyAim(dt);
    c.firePressed = c.fire && !this.prevFire;
    c.jumpPressed = c.jump && !this.prevJump;
    c.crouchPressed = c.crouch && !this.prevCrouch;
  }

  // ------------------------------------------------------------ 降下
  private dive(dt: number): void {
    const a = this.a, c = this.cmd, m = this.m;
    let tx = this.dropTarget?.x ?? 0, tz = this.dropTarget?.z ?? 0;
    if (a.team === 0 && m.player.state !== 'dead' && m.player.phase !== 'ship') {
      // リーダー(プレイヤー)の近くへ
      tx = m.player.x + (a.id % 2 ? 8 : -8); tz = m.player.z + 6;
      if (m.player.phase === 'ground') { tx = m.player.x; tz = m.player.z; }
    }
    const dx = tx - a.x, dz = tz - a.z;
    const dist = Math.hypot(dx, dz);
    const want = Math.atan2(-dx, -dz);
    const dyaw = wrapAngle(want - a.yaw);
    c.dyaw = clamp(dyaw, -2.5 * dt, 2.5 * dt);
    const alt = a.y - m.world.heightAt(a.x, a.z);
    let pitchWant = -0.35;
    if (a.phase === 'dive') {
      const need = dist / Math.max(1, alt);
      pitchWant = need > 1.6 ? -0.15 : need > 1.1 ? -0.4 : need > 0.7 ? -0.8 : -1.3;
    }
    c.dpitch = clamp(pitchWant - a.pitch, -2 * dt, 2 * dt);
  }

  private downBehaviour(dt: number): void {
    // ダウン中: 近くの遮蔽へ這う or 待機
    const c = this.cmd;
    void dt;
    const threat = this.target ?? this.pickTarget();
    if (threat) {
      const dx = this.a.x - threat.x, dz = this.a.z - threat.z;
      const want = Math.atan2(-dx, -dz);
      c.dyaw = clamp(wrapAngle(want - this.a.yaw), -0.05, 0.05);
      c.moveZ = 1;
    }
  }

  // ------------------------------------------------------------ 知覚
  private eye(): V3 { return this.a.eyePos(); }

  private visionRange(t: Actor): number {
    let r = this.d.vision;
    if (t.status.cloak > 0) r = 8;
    else if (t.heroId === 'kiri' && t.crouching) r *= 0.5;
    if (this.a.status.jam > 0) r *= 0.5;
    if (t.sliding || t.speedH > 6) r *= 1.1;
    return r;
  }

  private perceive(): void {
    const a = this.a, m = this.m;
    const eye = this.eye();
    const fwdx = -Math.sin(a.yaw), fwdz = -Math.cos(a.yaw);
    const sn = m.noises.length;
    void sn;
    for (const e of m.actors) {
      if (e.team === a.team || e.state === 'dead' || e.phase !== 'ground') continue;
      const dx = e.x - a.x, dz = e.z - a.z;
      const dist = Math.hypot(dx, dz);
      let mem = this.mem.get(e.id);
      let vis = false;
      if (dist < this.visionRange(e)) {
        const dot = (dx * fwdx + dz * fwdz) / (dist || 1);
        const inCone = dot > 0.42 || dist < 7; // 約130度の視野
        if (inCone) {
          const eh = e.hitHeight;
          const p1 = { x: e.x, y: e.y + eh * 0.72, z: e.z };
          if (m.world.los(eye, p1) || m.world.los(eye, { x: e.x, y: e.y + eh * 0.95, z: e.z })) vis = true;
        }
      }
      if (vis) {
        if (!mem) { mem = { x: e.x, y: e.y, z: e.z, t: m.time, seen: m.time, firstSeen: m.time, vis: true }; this.mem.set(e.id, mem); }
        else {
          if (!mem.vis && m.time - mem.seen > 1.0) mem.firstSeen = m.time;
          mem.x = e.x; mem.y = e.y; mem.z = e.z; mem.t = m.time; mem.seen = m.time; mem.vis = true;
        }
        this.lastSeenAny = m.time;
        if (a.team === 0 && dist > 14 && m.time - this.lastPingT > 12 && !m.pings.some(p => p.kind === 'enemy' && p.team === 0 && Math.hypot(p.x - e.x, p.z - e.z) < 18)) {
          this.lastPingT = m.time;
          m.addPing(a, 'enemy', e.x, e.y + 1, e.z, '敵');
        }
      } else if (mem) mem.vis = false;
    }
  }

  private listen(): void {
    const a = this.a, m = this.m;
    this.noiseT -= 1 / 60;
    if (this.noiseT > 0) return;
    this.noiseT = 0.25;
    for (let i = m.noises.length - 1; i >= 0; i--) {
      const n = m.noises[i];
      if (n.team === a.team || m.time - n.t > 0.5) continue;
      const d = Math.hypot(n.x - a.x, n.z - a.z);
      if (d > n.r * this.d.hear) continue;
      const src = m.actors.find(x => x.id === n.id);
      if (!src || src.state === 'dead') continue;
      const mem = this.mem.get(src.id);
      if (mem && mem.vis) continue;
      // 位置は不正確 (距離に比例した誤差)
      const err = d * 0.18 + 2;
      const nx = n.x + this.rng.gauss() * err, nz = n.z + this.rng.gauss() * err;
      if (!mem || m.time - mem.t > 0.8) this.mem.set(src.id, { x: nx, y: src.y, z: nz, t: m.time, seen: mem?.seen ?? -99, firstSeen: m.time, vis: false });
      else { mem.x = nx; mem.z = nz; mem.t = m.time; }
    }
  }

  private followPings(): void {
    const a = this.a, m = this.m;
    if (a.team !== 0) return;
    for (const p of m.pings) {
      if (p.team !== a.team || p.owner === a) continue;
      if (p.kind === 'go' && p.owner.isPlayer) {
        if (!this.pingGoal || this.pingGoal.t < p.ttl - 0.5) this.pingGoal = { x: p.x, z: p.z, t: p.ttl };
      } else if (p.kind === 'enemy' && p.owner.isPlayer) {
        // 敵ピン: だいたいの位置を記憶へ
        const near = m.actors.find(e => e.team !== a.team && e.state !== 'dead' && Math.hypot(e.x - p.x, e.z - p.z) < 6);
        if (near && !this.mem.has(near.id)) this.mem.set(near.id, { x: p.x, y: p.y, z: p.z, t: m.time, seen: -99, firstSeen: m.time, vis: false });
      } else if (p.kind === 'loot' && p.owner.isPlayer) {
        const g = m.loot.find(x => Math.hypot(x.x - p.x, x.z - p.z) < 1.5);
        if (g && !this.lootGoal) this.lootGoal = g;
      }
    }
    if (this.pingGoal) {
      this.pingGoal.t -= 1 / 60;
      if (this.pingGoal.t <= 0 || Math.hypot(this.pingGoal.x - a.x, this.pingGoal.z - a.z) < 4) this.pingGoal = null;
    }
  }

  private pickTarget(): Actor | null {
    const m = this.m, a = this.a;
    let best: Actor | null = null, bs = -1;
    for (const [id, mem] of this.mem) {
      const e = m.actors[id];
      if (!e || e.state === 'dead' || e.team === a.team) { this.mem.delete(id); continue; }
      const age = m.time - Math.max(mem.seen, mem.t);
      if (age > 8) { this.mem.delete(id); continue; }
      const d = Math.hypot(mem.x - a.x, mem.z - a.z);
      let s = 100 / (d + 8) + (mem.vis ? 3 : 0) - age * 0.3 + (e.state === 'down' ? -1.5 : 0);
      if (e === this.target) s += 1;
      if (s > bs) { bs = s; best = e; }
    }
    return best;
  }

  private canShoot(): boolean {
    return this.a.weapons.some(w => w && (w.mag > 0 || this.a.inv.ammo[w.def.ammo] > 0));
  }
  private lootScoreNow(): number {
    const g = this.lootGoal;
    if (!g) return 0;
    return 'item' in g ? this.itemScore(g) : 5;
  }
  private canWin(): boolean {
    return this.m.teamMates(this.a).filter(x => x.state === 'alive').length >= 1 && this.a.hp > 20;
  }
  private shouldCover(hpFrac: number, visible: boolean): boolean {
    const a = this.a;
    const w = a.weapon;
    const needReload = !!w && (w.mag === 0 || (w.mag < w.stats.mag * 0.2 && a.inv.ammo[w.def.ammo] > 0));
    if (this.hideT > 0) return true;
    if (needReload && !visible) return true;
    if (hpFrac < 0.5 && this.m.time - a.lastHitT < 2 && this.rng.chance(0.02)) { this.hideT = 1.5 + this.rng.range(0, 1.5); return true; }
    if (a.heal) return true;
    return false;
  }

  // ------------------------------------------------------------ 戦闘
  private idealRange(): [number, number] {
    const w = this.a.weapon;
    return w ? CLASS_RANGE[w.def.cls] : [3, 20];
  }

  private doEngage(dt: number, tgt: Actor, mem: Mem): void {
    const a = this.a, c = this.cmd, m = this.m;
    const dx = mem.x - a.x, dz = mem.z - a.z;
    const dist = Math.hypot(dx, dz);
    const known = mem.vis && m.time - mem.firstSeen >= this.d.react;
    const [rmin, rmax] = this.idealRange();
    this.aimAt({ x: mem.x, y: mem.y + (tgt.hitHeight * (known && this.rng.chance(0.12) ? 0.92 : 0.7)), z: mem.z }, dist);
    this.strafeT -= dt;
    if (this.strafeT <= 0) { this.strafeT = this.rng.range(0.6, 1.8); this.strafeDir = this.rng.chance(0.5) ? 1 : -1; }
    // 位置取り
    const toward = Math.atan2(-dx, -dz);
    const rel = wrapAngle(toward - a.yaw);
    void rel;
    if (mem.vis) {
      let fwd = 0;
      if (dist > rmax) fwd = 1; else if (dist < rmin) fwd = -1;
      if (dist > rmax * 1.8 + 8) c.sprint = true;
      // 見えている間はその場で撃ち合い、足を止めず左右へ
      if (fwd !== 0 || !known) this.moveToward(mem.x, mem.z, fwd);
      else {
        c.moveX = this.strafeDir; c.moveZ = fwd * 0.3;
        if (a.hero.id === 'garo' && this.rng.chance(0.005)) c.crouch = true;
      }
      if (this.d.aimErr < 2 && dist < 25 && this.rng.chance(0.004)) c.jump = true;
      if (dist < 14 && this.rng.chance(0.006)) c.crouch = true;
    } else {
      // 見失った → 最後の位置へ慎重に接近
      if (dist > 6) this.goTo(mem.x, mem.z, 4, false);
      c.crouch = dist < 22;
    }
    // 安全地帯の外なら戦いながらでも円の中心へ寄る
    if (this.outsideZone() && mem.vis) {
      const z = m.zone!;
      this.setMoveWorld(z.nx - a.x, z.nz - a.z);
      c.moveX += this.strafeDir * 0.35;
    }
    // 射撃判断
    const w = a.weapon;
    if (w && known && mem.vis && a.state === 'alive') {
      const aimErr = Math.abs(wrapAngle(this.desYaw - a.viewYaw()));
      const thresh = Math.max(0.025, Math.atan2(0.45, dist + 1));
      if (dist > 9 && w.def.cls !== 'sg') c.ads = true;
      if (aimErr < thresh * 2.2 && Math.abs(this.desPitch - a.viewPitch()) < thresh * 2.8) {
        this.burstT -= dt;
        if (this.burstT <= 0) {
          this.burstOn = !this.burstOn;
          const k = this.d.burst;
          this.burstT = this.burstOn ? this.rng.range(0.35, 1.3) * k : this.rng.range(0.12, 0.5) / k;
        }
        const semi = w.def.fireMode === 'semi';
        if ((this.burstOn || semi) && dist < rmax * 1.8 + 8) {
          if (semi) { if (this.rng.chance(clamp(w.def.rpm / 60 * dt * 0.8, 0, 1))) { c.fire = true; } }
          else c.fire = true;
        }
        c.sprint = false;
      }
    } else if (!mem.vis && dist > 12) { c.sprint = this.d.react < 0.5; }
    // 近づかれすぎたら
    if (tgt.state === 'down' && dist < 8) { c.fire = known; }
  }

  private doCover(dt: number, tgt: Actor | null, mem: Mem | null): void {
    const a = this.a, c = this.cmd, m = this.m;
    this.hideT = Math.max(0, this.hideT - dt);
    const w = a.weapon;
    // 回復があれば遮蔽の中で使う
    if (a.heal) { c.crouch = true; return; }
    if (mem) {
      this.coverT -= dt;
      if (!this.coverPt || this.coverT <= 0) { this.coverPt = this.findCover(mem); this.coverT = 1.5; }
      if (this.coverPt) {
        const d = Math.hypot(this.coverPt.x - a.x, this.coverPt.z - a.z);
        if (d > 1.2) { this.goTo(this.coverPt.x, this.coverPt.z, 1.0, true); }
        else {
          c.crouch = true;
          // 遮蔽内でリロード/回復
          if (w && w.mag < w.stats.mag * 0.6 && a.inv.ammo[w.def.ammo] > 0) c.reload = true;
          else if (this.needHeal()) c.heal = 'auto';
        }
      } else {
        // 遮蔽が見つからない → 距離をとりつつ撃つ
        if (tgt && mem.vis) this.aimAt({ x: mem.x, y: mem.y + 1.1, z: mem.z }, Math.hypot(mem.x - a.x, mem.z - a.z));
        this.moveToward(mem.x, mem.z, -1);
      }
      if (mem.vis && tgt) this.aimAt({ x: mem.x, y: mem.y + 1.1, z: mem.z }, Math.hypot(mem.x - a.x, mem.z - a.z));
    }
    void m;
  }

  private doFlee(dt: number, tgt: Actor | null, mem: Mem | null): void {
    const a = this.a, c = this.cmd, m = this.m;
    if (!mem) return;
    // 敵と反対方向の遮蔽/味方方向へ
    const mate = m.teamMates(a).find(x => x.state === 'alive');
    const awayX = a.x - (mem.x - a.x), awayZ = a.z - (mem.z - a.z);
    let gx = mate ? (mate.x + awayX) / 2 : awayX, gz = mate ? (mate.z + awayZ) / 2 : awayZ;
    // 逃走先は安全地帯の内側に限定する (縁に出ていたら中心へ)
    const zn = m.zone;
    if (zn) {
      const dx = gx - zn.nx, dz = gz - zn.nz, d = Math.hypot(dx, dz) || 1;
      const lim = Math.max(5, zn.nr - 12);
      if (d > lim) { gx = zn.nx + (dx / d) * lim; gz = zn.nz + (dz / d) * lim; }
      if (this.zoneMargin() > -6) { gx = zn.nx; gz = zn.nz; }
    }
    // 見られていない間に回復する
    if (!mem.vis && !a.heal && a.pickAutoHeal() && m.time - a.lastHitT > 1.5) { c.crouch = true; c.heal = 'auto'; return; }
    this.goTo(gx, gz, 3, true);
    c.sprint = true;
    if (mem.vis && tgt) {
      this.aimAt({ x: mem.x, y: mem.y + 1.1, z: mem.z }, Math.hypot(mem.x - a.x, mem.z - a.z));
      // 逃げながら撃つ (近距離のみ)
      if (Math.hypot(mem.x - a.x, mem.z - a.z) < 14 && a.weapon && a.weapon.mag > 0 && this.rng.chance(0.5)) { c.sprint = false; c.fire = true; }
    }
    if (a.speedH > 7 && this.rng.chance(0.01)) c.crouch = true;
    void dt;
  }

  private findCover(mem: Mem): { x: number; z: number } | null {
    const a = this.a, m = this.m, nav = m.nav;
    const threat = { x: mem.x, y: mem.y + 1.5, z: mem.z };
    let best: { x: number; z: number } | null = null, bs = 1e9;
    for (let i = 0; i < 16; i++) {
      const ang = this.rng.range(0, Math.PI * 2), r = this.rng.range(3, 13);
      const x = a.x + Math.cos(ang) * r, z = a.z + Math.sin(ang) * r;
      if (!nav.walkable(x, z)) continue;
      const y = m.world.heightAt(x, z);
      if (m.world.los({ x, y: y + 1.1, z }, threat)) continue; // 隠れていない
      // 敵から離れる方向、近い場所を優先
      const dEnemy = Math.hypot(x - mem.x, z - mem.z), dMe = r;
      const s = dMe + (dEnemy < 6 ? 30 : 0) - dEnemy * 0.05;
      if (s < bs && nav.lineClear(a.x, a.z, x, z)) { bs = s; best = { x, z }; }
    }
    return best;
  }

  // ------------------------------------------------------------ 移動・狙い
  private desYaw = 0; private desPitch = 0;
  private aimAt(p: V3, dist: number): void {
    const e = this.eye();
    const dx = p.x - e.x, dy = p.y - e.y, dz = p.z - e.z;
    this.desYaw = Math.atan2(-dx, -dz);
    this.desPitch = Math.atan2(dy, Math.hypot(dx, dz));
    // 誤差 (再抽選)
    this.aimT -= 1 / 60;
    if (this.aimT <= 0) {
      this.aimT = this.rng.range(0.25, 0.6);
      const base = this.d.aimErr * DEG * (1 + dist / 70) * (1 + clamp(this.a.speedH / 9, 0, 1) * 0.6);
      this.aimEY = this.rng.gauss() * base; this.aimEP = this.rng.gauss() * base * 0.7;
    }
    this.aimed = true;
  }
  private aimed = false;

  private applyAim(dt: number): void {
    const a = this.a, c = this.cmd;
    if (this.aimed) {
      const ty = this.desYaw + this.aimEY, tp = this.desPitch + this.aimEP - a.recoilP * 0.7;
      const dyaw = wrapAngle(ty - a.yaw);
      const maxT = this.d.turn * dt * (1 + Math.min(1.5, Math.abs(dyaw)));
      c.dyaw = clamp(dyaw, -maxT, maxT);
      c.dpitch = clamp(tp - a.pitch, -maxT * 0.8, maxT * 0.8);
      this.aimed = false;
    } else if (this.moveYaw !== null) {
      // 進行方向を向く
      const dyaw = wrapAngle(this.moveYaw - a.yaw);
      c.dyaw = clamp(dyaw, -this.d.turn * 0.6 * dt, this.d.turn * 0.6 * dt);
      c.dpitch = clamp(-a.pitch * 0.5, -2 * dt, 2 * dt);
      this.moveYaw = null;
    }
  }
  private moveYaw: number | null = null;

  /** 現在の向きを基準に、世界方向の移動入力を設定 */
  private setMoveWorld(dx: number, dz: number, speed = 1): void {
    const l = Math.hypot(dx, dz);
    if (l < 1e-4) return;
    dx /= l; dz /= l;
    const a = this.a, c = this.cmd;
    const fx = -Math.sin(a.yaw), fz = -Math.cos(a.yaw), rx = Math.cos(a.yaw), rz = -Math.sin(a.yaw);
    c.moveZ = (dx * fx + dz * fz) * speed;
    c.moveX = (dx * rx + dz * rz) * speed;
  }
  private moveToward(x: number, z: number, dirSign: number): void {
    const a = this.a;
    this.setMoveWorld((x - a.x) * dirSign, (z - a.z) * dirSign);
    if (this.strafeDir && Math.abs(this.cmd.moveX) < 0.3) this.cmd.moveX += this.strafeDir * 0.6;
  }

  private repath(x: number, z: number): void {
    const a = this.a, m = this.m;
    this.pathT = 0.8 + this.rng.range(0, 0.6);
    this.pathGoal = { x, z };
    const p = m.nav.findPath(a.x, a.z, x, z);
    this.path = p ?? [];
    this.wp = 0;
  }

  /** 経路に沿って移動する。到達したら true */
  private goTo(x: number, z: number, arrive: number, run: boolean): boolean {
    const a = this.a, c = this.cmd;
    const d = Math.hypot(x - a.x, z - a.z);
    if (d < arrive) return true;
    this.pathT -= 1 / 60;
    if (this.pathT <= 0 || Math.hypot(this.pathGoal.x - x, this.pathGoal.z - z) > 5 || (this.path.length === 0 && this.pathT < 0.3)) {
      if (this.pathT <= 0 || Math.hypot(this.pathGoal.x - x, this.pathGoal.z - z) > 5) this.repath(x, z);
    }
    let tx = x, tz = z;
    if (this.path.length) {
      while (this.wp < this.path.length - 1 && Math.hypot(this.path[this.wp].x - a.x, this.path[this.wp].z - a.z) < 1.6) this.wp++;
      const w = this.path[Math.min(this.wp, this.path.length - 1)];
      tx = w.x; tz = w.z;
    } else if (!this.m.nav.lineClear(a.x, a.z, x, z)) {
      // 経路なし: 少しうろうろ
      tx = a.x + this.rng.range(-5, 5); tz = a.z + this.rng.range(-5, 5);
    }
    this.setMoveWorld(tx - a.x, tz - a.z);
    c.sprint = run && d > 10;
    this.moveYaw = Math.atan2(-(tx - a.x), -(tz - a.z));
    return false;
  }

  private stuckCheck(dt: number): void {
    const a = this.a, c = this.cmd;
    if (Math.abs(c.moveX) + Math.abs(c.moveZ) < 0.2 || a.heal || a.vault) { this.stuckT = 0; this.stuckX = a.x; this.stuckZ = a.z; return; }
    this.stuckT += dt;
    if (this.stuckT > 1.4) {
      const moved = Math.hypot(a.x - this.stuckX, a.z - this.stuckZ);
      this.stuckT = 0; this.stuckX = a.x; this.stuckZ = a.z;
      if (moved < 0.7) {
        this.stuckN++;
        // 段階的な復帰: ジャンプ → 横移動 → 再探索 → 目標変更
        c.jump = true;
        this.strafeDir = -this.strafeDir;
        this.pathT = 0; this.path = [];
        if (this.stuckN > 2) { this.roamGoal = null; this.lootGoal = null; this.stuckN = 0; }
        if (this.stuckN > 4) { a.y += 0.6; }
      } else this.stuckN = 0;
    }
    if (this.stuckT > 0.3 && this.stuckN > 0) { c.moveX += this.strafeDir * 0.7; c.jump = c.jump || this.rng.chance(0.05); }
  }

  // ------------------------------------------------------------ 平時の行動
  private needHeal(): boolean {
    const a = this.a;
    if (a.heal) return true;
    return (a.hp < a.maxHp * 0.7 || a.shield < a.shieldMax * 0.5) && a.pickAutoHeal() !== null;
  }
  private safe(): boolean { return this.m.time - this.a.lastHitT > 2.5 && this.m.time - this.lastSeenAny > 3; }
  private outsideZone(): boolean {
    const z = this.m.zone; if (!z) return false;
    const a = this.a;
    if (z.outside(a.x, a.z, 6)) return true;
    // 縮小前後は次の円の内側へ
    if (z.phase >= 0 && (z.state === 'shrink' || z.remaining < 25) && z.outsideNext(a.x, a.z, 14)) return true;
    if (z.phase < 0 && z.remaining < 20 && z.outsideNext(a.x, a.z, 14)) return true;
    return false;
  }
  /** 現在の円の外側にどれだけ出ているか (m)。内側なら負 */
  private zoneMargin(): number {
    const z = this.m.zone; if (!z) return -99;
    const a = this.a;
    return Math.hypot(a.x - z.cx, a.z - z.cz) - z.r;
  }
  private idleMode(): Mode {
    const a = this.a, m = this.m;
    if (a.team === 0 && !a.isPlayer && m.player.state !== 'dead') {
      const d = Math.hypot(m.player.x - a.x, m.player.z - a.z);
      if (this.pingGoal) return 'travel';
      if (d > 16) return 'follow';
    } else if (a.team !== 0) {
      const leader = this.leader();
      if (leader && leader !== a && Math.hypot(leader.x - a.x, leader.z - a.z) > 20) return 'follow';
    }
    if (this.wantsLoot()) return 'loot';
    return 'travel';
  }
  private leader(): Actor | null {
    const a = this.a, m = this.m;
    if (a.team === 0) return m.player.state !== 'dead' ? m.player : null;
    return m.actors.find(x => x.team === a.team && x.state === 'alive') ?? null;
  }
  private wantsLoot(): boolean { return this.m.time < 9999; }

  private doHeal(dt: number): void {
    const a = this.a, c = this.cmd;
    void dt;
    c.crouch = true;
    if (!a.heal) c.heal = 'auto';
    if (a.heal) this.healWait = 0;
  }

  private findReviveTarget(): boolean {
    const a = this.a, m = this.m;
    let best: Actor | null = null, bd = 60;
    for (const o of m.actors) {
      if (o.team !== a.team || o.state !== 'down') continue;
      const d = Math.hypot(o.x - a.x, o.z - a.z);
      if (d < bd) { bd = d; best = o; }
    }
    if (!best) return false;
    if (m.time - this.lastSeenAny < 2.5) return false;
    this.reviveTarget = best;
    return true;
  }
  private doRevive(dt: number): void {
    const a = this.a, c = this.cmd, t = this.reviveTarget;
    void dt;
    if (!t) return;
    const d = Math.hypot(t.x - a.x, t.z - a.z);
    if (d > 1.8) { this.goTo(t.x, t.z, 1.6, true); }
    else { c.interact = true; c.interactPressed = false; c.crouch = true; }
  }

  private doFollow(dt: number): void {
    const a = this.a, c = this.cmd;
    void dt;
    const l = this.leader();
    if (!l) return;
    const d = Math.hypot(l.x - a.x, l.z - a.z);
    // 近くに物資があれば拾いながら
    if (d < 28 && this.pickLootNear(24, l)) { this.doLootStep(); return; }
    this.goTo(l.x + (a.id % 3 - 1) * 3, l.z + 3, 7, true);
    if (d < 9) c.crouch = false;
  }

  private doTravel(dt: number): void {
    const a = this.a, m = this.m;
    void dt;
    if (this.pingGoal) { if (this.goTo(this.pingGoal.x, this.pingGoal.z, 3, true)) this.pingGoal = null; return; }
    let gx: number, gz: number;
    const z = m.zone;
    if (z && (this.outsideZone() || z.phase >= 0 && z.state !== 'wait' || z.remaining < 40)) {
      // 次の安全地帯の中心付近
      const r = Math.max(2, z.nr * 0.5);
      gx = z.nx + ((a.id * 37) % 11 - 5) * r / 8; gz = z.nz + ((a.id * 53) % 11 - 5) * r / 8;
      this.goTo(gx, gz, 4, true);
      return;
    }
    // ゾーンが遠い時以外は物資探索を優先
    if (this.pickLootNear(80, a)) { this.doLootStep(); return; }
    if (!this.roamGoal || Math.hypot(this.roamGoal.x - a.x, this.roamGoal.z - a.z) < 6) {
      const poi = m.map.pois[this.rng.int(0, m.map.pois.length - 1)];
      this.roamGoal = { x: poi.x + this.rng.range(-poi.r * 0.4, poi.r * 0.4), z: poi.z + this.rng.range(-poi.r * 0.4, poi.r * 0.4) };
      if (z && z.outside(this.roamGoal.x, this.roamGoal.z, 10)) this.roamGoal = { x: z.cx + this.rng.range(-z.r * 0.6, z.r * 0.6), z: z.cz + this.rng.range(-z.r * 0.6, z.r * 0.6) };
    }
    this.goTo(this.roamGoal.x, this.roamGoal.z, 5, true);
  }

  private doLoot(dt: number): void {
    void dt;
    const a = this.a;
    if (this.pickLootNear(70, a)) this.doLootStep(); else this.doTravel(dt);
  }

  // ---- 物資
  private itemScore(g: GroundItem): number {
    const a = this.a;
    const it = g.item;
    switch (it.kind) {
      case 'weapon': {
        const sc = CLASS_SCORE[WEAPONS[it.id].cls] + it.tier * 0.4;
        const cur = a.weapons.map(w => (w ? CLASS_SCORE[w.def.cls] + 0.3 : 0));
        const worst = Math.min(cur[0] || 0, cur[1] || 0);
        const hasId = a.weapons.some(w => w?.def.id === it.id);
        if (hasId) return 0.2;
        if (!a.weapons[1]) return 9;
        return sc > worst + 1 ? 5 + (sc - worst) : 0.3;
      }
      case 'ammo': {
        const t = it.id as keyof typeof a.inv.ammo;
        const uses = a.weapons.some(w => w?.def.ammo === t);
        if (!uses) return 0.1;
        const frac = a.inv.ammo[t] / ammoCap(a.inv, t);
        return frac > 0.8 ? 0.2 : 6 * (1 - frac) + 1;
      }
      case 'heal': {
        const id = it.id as keyof typeof a.inv.heals;
        if (a.inv.heals[id] >= healCap(a.inv, id)) return 0.1;
        return 3 + (HEALS[id].hp >= 100 || HEALS[id].shield >= 100 ? 1.5 : 0) - a.inv.heals[id] * 0.3;
      }
      case 'attach': {
        const att = ATTACH_BY_ID[it.id];
        const w = a.weapons.find(x => x && x.def.slots.includes(att.slot) && att.compat.includes(x.def.cls));
        if (!w) return 0.2;
        const cur = w.att[att.slot];
        if (!cur) return 4;
        return ATTACH_BY_ID[cur].tier < att.tier ? 3.5 : 0.2;
      }
      case 'armor': return it.tier > a.inv.armor ? 7 + (it.tier - a.inv.armor) * 2 : 0;
      case 'helmet': return it.tier > a.inv.helmet ? 4 + (it.tier - a.inv.helmet) : 0;
      case 'pack': return it.tier > a.inv.pack ? 3.5 : 0;
    }
  }

  private pickLootNear(maxD: number, around: Actor): boolean {
    const a = this.a, m = this.m;
    this.lootT -= 1 / 60;
    if (this.lootGoal) {
      // 継続中: まだ有効か
      if ('item' in this.lootGoal) { if (!m.loot.includes(this.lootGoal)) this.lootGoal = null; }
      else if (this.lootGoal.opened) this.lootGoal = null;
      if (this.lootGoal && this.lootT > 0) return true;
    }
    if (this.lootT > 0 && !this.lootGoal) return false;
    this.lootT = 0.8 + this.rng.range(0, 0.6);
    let best: GroundItem | BinState | null = null, bs = 0;
    const gy = (x: number, z: number) => m.world.heightAt(x, z);
    for (const g of m.loot) {
      const d = Math.hypot(g.x - a.x, g.z - a.z);
      if (d > maxD || Math.hypot(g.x - around.x, g.z - around.z) > maxD) continue;
      if (g.y - gy(g.x, g.z) > 1.4) continue; // 上階はAIには行けない
      if ((this.ignore.get(g.id) ?? 0) > m.time) continue;
      if (m.zone && m.zone.outside(g.x, g.z, 8) && m.zone.phase >= 0) continue;
      const s = this.itemScore(g) / (d + 12);
      if (s > bs) { bs = s; best = g; }
    }
    for (const b of m.bins) {
      if (b.opened) continue;
      const d = Math.hypot(b.spawn.x - a.x, b.spawn.z - a.z);
      if (d > maxD || b.spawn.y - gy(b.spawn.x, b.spawn.z) > 1.4) continue;
      const s = 5 / (d + 12);
      if (s > bs) { bs = s; best = b; }
    }
    this.lootGoal = best && bs > 0.04 ? best : null;
    return !!this.lootGoal;
  }

  private doLootStep(): void {
    const a = this.a, m = this.m, c = this.cmd;
    const g = this.lootGoal;
    if (!g) return;
    const isItem = 'item' in g;
    const tx = isItem ? g.x : g.spawn.x, tz = isItem ? g.z : g.spawn.z;
    const d = Math.hypot(tx - a.x, tz - a.z);
    if (d > 1.7) { this.goTo(tx, tz, 1.5, true); return; }
    c.sprint = false;
    if (isItem) {
      // 武器は価値の低い方のスロットと入れ替える
      if (g.item.kind === 'weapon' && a.weapons[0] && a.weapons[1]) {
        const s0 = CLASS_SCORE[a.weapons[0]!.def.cls], s1 = CLASS_SCORE[a.weapons[1]!.def.cls];
        const worst = s0 <= s1 ? 0 : 1;
        if (a.slot !== worst) { c.slot = worst; return; }
      }
      const ok = m.pickupGround(a, g);
      if (!ok) this.ignore.set(g.id, m.time + 40);
      this.lootGoal = null; this.lootT = 0;
    } else {
      m.openBin(g);
      this.lootGoal = null; this.lootT = 0;
    }
  }

  // ------------------------------------------------------------ 武器管理
  private weaponMgmt(engaged: boolean): void {
    const a = this.a, c = this.cmd, m = this.m;
    const w = a.weapon;
    if (!w) { if (a.weapons[1 - a.slot]) c.slot = 1 - a.slot; return; }
    if (a.reloadT <= 0 && !a.heal && w.mag < w.stats.mag && a.inv.ammo[w.def.ammo] > 0) {
      if (!engaged || w.mag === 0) c.reload = true;
    }
    // 距離に応じて武器を持ち替え
    this.wpSwitchT -= 1 / 60;
    const other = a.weapons[1 - a.slot];
    if (this.wpSwitchT <= 0 && other && engaged && this.target && a.reloadT <= 0) {
      this.wpSwitchT = 1.5;
      const mem = this.mem.get(this.target.id);
      if (mem) {
        const d = Math.hypot(mem.x - a.x, mem.z - a.z);
        const fit = (ws: typeof w) => {
          const [lo, hi] = CLASS_RANGE[ws.def.cls];
          const range = d < lo ? (lo - d) / lo : d > hi ? (d - hi) / hi : 0;
          const ammo = ws.mag + a.inv.ammo[ws.def.ammo] > 0 ? 0 : 5;
          return range + ammo + (ws.mag === 0 && a.inv.ammo[ws.def.ammo] === 0 ? 5 : 0);
        };
        if (fit(other) + 0.4 < fit(w)) c.slot = 1 - a.slot;
      }
    }
    void m;
  }

  // ------------------------------------------------------------ 能力
  private tryAbilities(dt: number, tgt: Actor | null, mem: Mem | null): void {
    const a = this.a, c = this.cmd, m = this.m;
    this.abilityT -= dt;
    if (this.abilityT > 0 || a.status.jam > 0 || a.state !== 'alive') return;
    this.abilityT = 0.45 + this.rng.range(0, 0.3);
    if (!this.rng.chance(this.d.ability)) return;
    const hpFrac = (a.hp + a.shield) / (a.maxHp + a.shieldMax + 1);
    const dist = mem ? Math.hypot(mem.x - a.x, mem.z - a.z) : 999;
    const vis = !!mem?.vis;
    const mates = m.teamMates(a);
    const tryAct = (idx: 0 | 1, cond: boolean) => {
      if (!cond || a.cd[idx] > 0) return;
      if (idx === 0) c.ability = true; else c.ultimate = true;
    };
    const hint0 = a.hero.active.aiHint, hint1 = a.hero.ult.aiHint;
    const id0 = a.hero.active.id, id1 = a.hero.ult.id;
    const downMate = mates.find(x => x.state === 'down' && Math.hypot(x.x - a.x, x.z - a.z) < 14);
    const hurtMate = mates.some(x => x.state === 'alive' && x.hp < 55 && Math.hypot(x.x - a.x, x.z - a.z) < 8) || hpFrac < 0.55;
    const engaged = !!tgt && !!mem && m.time - mem.seen < 3;
    const each = (idx: 0 | 1, id: string, hint: string) => {
      switch (id) {
        case 'dash': tryAct(idx, (engaged && vis && dist > 7 && dist < 24 && hpFrac > 0.4) || (this.mode === 'flee')); break;
        case 'lane': tryAct(idx, this.mode === 'travel' && this.path.length > 4 && !!m.zone && m.zone.outside(a.x, a.z, 20)); break;
        case 'wall': tryAct(idx, engaged && vis && dist > 6 && dist < 50 && hpFrac < 0.85); break;
        case 'dome': tryAct(idx, engaged && vis && dist < 45 && (hurtMate || !!downMate)); break;
        case 'pulse': tryAct(idx, (engaged && !vis && dist < 45) || (this.mode === 'travel' && this.rng.chance(0.05) && m.time - this.lastSeenAny > 8)); break;
        case 'drone': tryAct(idx, engaged && dist < 40 || (!!downMate && !engaged)); break;
        case 'pod': tryAct(idx, hurtMate && (!engaged || !vis)); break;
        case 'beacon': tryAct(idx, !!downMate || (mates.some(x => x.state === 'alive' && x.hp < 40) && hpFrac < 0.6)); break;
        case 'mine': tryAct(idx, (engaged && !vis && dist < 30) || this.mode === 'cover' || this.mode === 'flee'); break;
        case 'emp': tryAct(idx, engaged && vis && dist < 32 && dist > 8); break;
        case 'lift': tryAct(idx, this.stuckN > 0 || (engaged && vis && dist < 22 && hpFrac < 0.5)); break;
        case 'pad': tryAct(idx, this.mode === 'travel' && !!m.zone && m.zone.outside(a.x, a.z, 40)); break;
        case 'charge': tryAct(idx, engaged && vis && dist < 13 && dist > 4); break;
        case 'overdrive': tryAct(idx, engaged && vis && dist < 40 && hpFrac > 0.35); break;
        case 'decoy': tryAct(idx, (engaged && hpFrac < 0.55) || this.mode === 'flee'); break;
        case 'cloak': tryAct(idx, (engaged && hpFrac < 0.5 && !vis) || this.mode === 'flee'); break;
      }
      void hint;
    };
    each(0, id0, hint0);
    each(1, id1, hint1);
  }
}
