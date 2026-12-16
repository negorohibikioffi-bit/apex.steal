import { clamp, damp, forwardFromYawPitch, lerp, v3, DEG, type V3 } from '../core/math';
import { heroDef, type HeroDef } from '../data/characters';
import { HEALS, ARMOR_SHIELD, type HealId } from '../data/items';
import type { Body, Box } from './physics';
import { World } from './physics';
import { newInventory, type Inventory, WeaponState } from './gear';
import type { Match } from './match';
import type { AIBrain } from './ai';

export const STAND_H = 1.8, CROUCH_H = 1.2, SLIDE_H = 1.0, DOWN_H = 0.75;
export const EYE_STAND = 1.62, EYE_CROUCH = 1.08, EYE_SLIDE = 0.85, EYE_DOWN = 0.55;
const WALK = 5.6, SPRINT = 8.6, CROUCH_SPEED = 3.2, CRAWL = 1.5;
const JUMP_V = 7.6;

export interface Cmd {
  moveX: number; moveZ: number;
  dyaw: number; dpitch: number;
  jump: boolean; jumpPressed: boolean;
  crouch: boolean; crouchPressed: boolean;
  sprint: boolean;
  fire: boolean; firePressed: boolean;
  ads: boolean;
  reload: boolean;
  slot: number;
  ability: boolean; ultimate: boolean;
  heal: HealId | 'auto' | null;
  interact: boolean; interactPressed: boolean;
}
export function newCmd(): Cmd {
  return {
    moveX: 0, moveZ: 0, dyaw: 0, dpitch: 0, jump: false, jumpPressed: false, crouch: false, crouchPressed: false, sprint: false,
    fire: false, firePressed: false, ads: false, reload: false, slot: -1, ability: false, ultimate: false, heal: null,
    interact: false, interactPressed: false,
  };
}

export type ActorState = 'alive' | 'down' | 'dead';
export type Phase = 'ship' | 'dive' | 'chute' | 'ground';

export interface Status {
  slow: number; slowMul: number;
  jam: number;
  cloak: number;
  boost: number; boostMul: number;
  overdrive: number;
  reveal: number;
  stun: number;
  dome: number;
  lane: number;
  jamTag: number;
}

export class Actor implements Body {
  // Body
  x = 0; y = 0; z = 0; vx = 0; vy = 0; vz = 0; r = 0.4; h = STAND_H;
  grounded = false; landSpeed = 0; bonked = false;

  id: number;
  name: string;
  team: number;
  isPlayer = false;
  isDummy = false;
  heroId: string;
  hero: HeroDef;
  skin: string = '';
  ai: AIBrain | null = null;

  yaw = 0; pitch = 0; recoilP = 0; recoilY = 0;
  hp = 100; maxHp = 100; shield = 0;
  state: ActorState = 'alive';
  downHp = 0;
  reviveProgress = 0;
  reviver: Actor | null = null;
  phase: Phase = 'ground';

  crouching = false; sliding = false; slideT = 0; slideCd = 0;
  sprinting = false; adsT = 0; wantsAds = false;
  vault: { t: number; dur: number; fx: number; fy: number; fz: number; tx: number; ty: number; tz: number } | null = null;
  coyote = 0; jumpBuf = 0;
  stepOffset = 0; walkCycle = 0; stride = 0; eyeH = EYE_STAND;
  landDip = 0;

  inv: Inventory = newInventory();
  weapons: (WeaponState | null)[] = [null, null];
  slot = 0;
  switchT = 0; reloadT = 0; reloadDur = 0; cooldown = 0; heat = 0; chargeT = 0; dryClick = 0;
  kick = 0; // 視点ではなく銃モデルの反動アニメ用
  fireLock = 0;
  heal: { id: HealId; t: number; dur: number } | null = null;

  cd = [0, 0];
  abilityFlash = [0, 0];
  status: Status = {
    slow: 0, slowMul: 1, jam: 0, cloak: 0, boost: 0, boostMul: 1, overdrive: 0, reveal: 0, stun: 0, dome: 0, lane: 0, jamTag: 0,
  };

  kills = 0; damageDealt = 0; downs = 0; placement = 0; aliveTime = 0;
  lastDamager: Actor | null = null; lastHitT = -99; lastDmgDir = 0;
  killedBy = '';
  zoneT = 0;
  landed = false;
  lastShotT = -99;
  noiseT = 0;
  dash: { t: number; dx: number; dz: number; speed: number; hit: Set<number> | null } | null = null;

  constructor(id: number, name: string, team: number, heroId: string) {
    this.id = id; this.name = name; this.team = team; this.heroId = heroId;
    this.hero = heroDef(heroId);
    this.maxHp = this.hero.hp;
    this.hp = this.maxHp;
    this.cd = [0, this.hero.ult.cooldown * 0.65];
  }

  get alive(): boolean { return this.state === 'alive'; }
  get shieldMax(): number { return ARMOR_SHIELD[this.inv.armor]; }
  get weapon(): WeaponState | null { return this.weapons[this.slot]; }
  get speedH(): number { return Math.hypot(this.vx, this.vz); }
  get isReloading(): boolean { return this.reloadT > 0; }
  get hitHeight(): number { return this.state === 'down' ? DOWN_H : this.sliding ? SLIDE_H : this.crouching ? CROUCH_H : STAND_H; }

  setHero(id: string): void {
    this.heroId = id; this.hero = heroDef(id);
    this.maxHp = this.hero.hp; this.hp = Math.min(this.hp, this.maxHp);
    this.cd = [0, this.hero.ult.cooldown * 0.65];
  }

  eyePos(out: V3 = v3()): V3 {
    out.x = this.x; out.y = this.y + this.eyeH + this.stepOffset; out.z = this.z;
    return out;
  }
  /** 照準方向 (反動を含む) */
  aimDir(out: V3 = v3()): V3 { return forwardFromYawPitch(this.yaw + this.recoilY, this.pitch + this.recoilP, out); }
  viewYaw(): number { return this.yaw + this.recoilY; }
  viewPitch(): number { return this.pitch + this.recoilP; }

  get speedMul(): number {
    let m = this.hero.speedMul;
    if (this.status.slow > 0) m *= this.status.slowMul;
    if (this.status.boost > 0) m *= this.status.boostMul;
    if (this.status.overdrive > 0) m *= 1.08;
    if (this.status.jamTag > 0) m *= 0.88;
    if (this.status.lane > 0) m *= 1.45;
    return m;
  }

  // ---------------------------------------------------------------- 更新
  update(cmd: Cmd, dt: number, m: Match): void {
    if (this.state === 'dead') return;
    this.aliveTime += dt;
    // 状態タイマー
    const s = this.status;
    s.slow = Math.max(0, s.slow - dt); s.jam = Math.max(0, s.jam - dt); s.cloak = Math.max(0, s.cloak - dt);
    s.boost = Math.max(0, s.boost - dt); s.overdrive = Math.max(0, s.overdrive - dt); s.reveal = Math.max(0, s.reveal - dt);
    s.stun = Math.max(0, s.stun - dt); s.dome = Math.max(0, s.dome - dt); s.lane = Math.max(0, s.lane - dt); s.jamTag = Math.max(0, s.jamTag - dt);
    this.abilityFlash[0] = Math.max(0, this.abilityFlash[0] - dt);
    this.abilityFlash[1] = Math.max(0, this.abilityFlash[1] - dt);
    for (let i = 0; i < 2; i++) this.cd[i] = Math.max(0, this.cd[i] - dt);
    this.slideCd = Math.max(0, this.slideCd - dt);
    this.kick = Math.max(0, this.kick - dt * 6);
    this.fireLock = Math.max(0, this.fireLock - dt);
    this.landDip = damp(this.landDip, 0, 10, dt);
    this.stepOffset = damp(this.stepOffset, 0, 14, dt);

    // 視点
    if (this.state === 'alive' || this.state === 'down') {
      this.yaw += cmd.dyaw;
      this.pitch = clamp(this.pitch + cmd.dpitch, -1.5, 1.5);
    }

    if (this.phase === 'ship') return;
    if (this.phase === 'dive' || this.phase === 'chute') { this.skydive(cmd, dt, m); return; }

    if (this.state === 'down') { this.crawl(cmd, dt, m); return; }
    this.moveGround(cmd, dt, m);
    this.weaponTick(cmd, dt, m);
    this.healTick(cmd, dt, m);
    if (cmd.ability) m.abilities.use(this, 0);
    if (cmd.ultimate) m.abilities.use(this, 1);
  }

  // ---------------------------------------------------------------- 降下
  private skydive(cmd: Cmd, dt: number, m: Match): void {
    const w = m.world;
    this.x = clamp(this.x, -238, 238); this.z = clamp(this.z, -238, 238);
    const ground = w.groundAt(this.x, this.z, 9999, 0.3, 0);
    const alt = this.y - ground;
    if (this.phase === 'dive' && alt < 55) this.phase = 'chute';
    let tvx: number, tvz: number, tvy: number;
    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    if (this.phase === 'dive') {
      const t = clamp((-this.pitch - 0.15) / 1.2, 0, 1);
      const hs = lerp(36, 9, t), fall = lerp(26, 62, t);
      tvx = fx * hs; tvz = fz * hs; tvy = -fall;
    } else {
      tvx = fx * 14; tvz = fz * 14; tvy = -9;
      // 左右入力で微調整
      tvx += Math.cos(this.yaw) * cmd.moveX * 4; tvz += -Math.sin(this.yaw) * cmd.moveX * 4;
    }
    this.vx = damp(this.vx, tvx, 2.4, dt); this.vz = damp(this.vz, tvz, 2.4, dt); this.vy = damp(this.vy, tvy, 2.6, dt);
    this.x += this.vx * dt; this.y += this.vy * dt; this.z += this.vz * dt;
    // 建物の屋根などに乗る
    const g2 = w.groundAt(this.x, this.z, this.y + 0.5, this.r, 0.5);
    if (this.y <= g2 + 0.02) {
      this.y = g2; this.phase = 'ground'; this.grounded = true; this.landed = true;
      this.vx *= 0.3; this.vz *= 0.3; this.vy = 0;
      m.emit('land', { actor: this, speed: 6, hard: false });
    }
    const lim = 238;
    this.x = clamp(this.x, -lim, lim); this.z = clamp(this.z, -lim, lim);
  }

  // ---------------------------------------------------------------- 地上移動
  private groundGradient(w: World): { gx: number; gz: number } {
    const e = 0.6;
    return {
      gx: (w.heightAt(this.x + e, this.z) - w.heightAt(this.x - e, this.z)) / (2 * e),
      gz: (w.heightAt(this.x, this.z + e) - w.heightAt(this.x, this.z - e)) / (2 * e),
    };
  }

  private setStance(w: World, wantCrouch: boolean): void {
    const targetH = this.sliding ? SLIDE_H : wantCrouch ? CROUCH_H : STAND_H;
    if (targetH > this.h) {
      // 立ち上がれるか
      if (!w.clearAt(this.x, this.y, this.z, this.r * 0.95, targetH)) return;
    }
    this.h = targetH;
    this.crouching = this.h < STAND_H - 0.05 && !this.sliding;
  }

  private moveGround(cmd: Cmd, dt: number, m: Match): void {
    const w = m.world;
    const st = this.status;
    // ---- 乗り越え中
    if (this.vault) {
      const v = this.vault;
      v.t += dt;
      const k = clamp(v.t / v.dur, 0, 1);
      const e = k * k * (3 - 2 * k);
      this.x = lerp(v.fx, v.tx, e);
      this.z = lerp(v.fz, v.tz, e);
      this.y = lerp(v.fy, v.ty, Math.min(1, e * 1.25)) + Math.sin(k * Math.PI) * 0.28;
      this.vx = this.vz = this.vy = 0;
      this.grounded = false;
      if (k >= 1) {
        this.vault = null;
        this.y = v.ty; this.grounded = true;
        const dx = v.tx - v.fx, dz = v.tz - v.fz, l = Math.hypot(dx, dz) || 1;
        this.vx = (dx / l) * 4.5; this.vz = (dz / l) * 4.5;
      }
      return;
    }

    const stunned = st.stun > 0;
    let mx = stunned ? 0 : cmd.moveX, mz = stunned ? 0 : cmd.moveZ;
    const ml = Math.hypot(mx, mz);
    if (ml > 1) { mx /= ml; mz /= ml; }
    const sinY = Math.sin(this.yaw), cosY = Math.cos(this.yaw);
    // 前方 (-sin,-cos)、右 (cos,-sin)
    const wx = -sinY * mz + cosY * mx;
    const wz = -cosY * mz - sinY * mx;
    const hasInput = ml > 0.05;
    const speedH = this.speedH;
    const wasGrounded = this.grounded;

    // ADS 入力
    this.wantsAds = cmd.ads && !this.sprinting && !this.heal && this.reloadT <= 0.0001 && !!this.weapon && !stunned;
    this.adsT = clamp(this.adsT + (this.wantsAds ? 1 : -1) * dt / Math.max(0.05, this.weapon?.stats.adsTime ?? 0.2), 0, 1);

    // スプリント
    const wantSprint = cmd.sprint && mz > 0.2 && !this.wantsAds && !this.heal && !this.crouching && !this.sliding && !stunned;
    this.sprinting = wantSprint && this.fireLock <= 0;

    // ジャンプ入力バッファ
    this.jumpBuf = cmd.jumpPressed ? 0.14 : Math.max(0, this.jumpBuf - dt);
    this.coyote = this.grounded ? 0.1 : Math.max(0, this.coyote - dt);

    // ---- スライド開始 / 継続
    if (!this.sliding && cmd.crouchPressed && this.grounded && this.slideCd <= 0 && speedH > 6.3 && this.sprinting) {
      this.sliding = true; this.slideT = 0;
      const bonus = this.heroId === 'mio' ? 1.15 : 1.0;
      const sp = clamp(Math.max(speedH, 8.2) * 1.12 * bonus, 0, 12.5);
      const dx = this.vx / speedH, dz = this.vz / speedH;
      this.vx = dx * sp; this.vz = dz * sp;
      this.h = SLIDE_H; this.crouching = false;
      m.emit('slide', { actor: this });
    }
    if (this.sliding) {
      this.slideT += dt;
      const g = this.groundGradient(w);
      this.vx += -g.gx * 16 * dt; this.vz += -g.gz * 16 * dt;
      let sp = this.speedH;
      const downhill = Math.hypot(g.gx, g.gz) > 0.18 && (this.vx * -g.gx + this.vz * -g.gz) > 0;
      sp = Math.max(0, sp - (downhill ? 0.8 : 4.4) * dt);
      if (sp > 0.01) {
        // 入力方向へわずかに操舵
        let dx = this.vx / (this.speedH || 1), dz = this.vz / (this.speedH || 1);
        if (hasInput) {
          const ang = Math.atan2(dx, dz), want = Math.atan2(wx, wz);
          let d = want - ang; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
          const na = ang + clamp(d, -1.3 * dt, 1.3 * dt);
          dx = Math.sin(na); dz = Math.cos(na);
        }
        this.vx = dx * sp; this.vz = dz * sp;
      }
      if (!this.grounded || !cmd.crouch || sp < 3.8 || this.jumpBuf > 0) {
        this.sliding = false; this.slideCd = 0.35;
        this.setStance(w, cmd.crouch);
        if (this.jumpBuf > 0 && this.grounded) {
          this.vy = JUMP_V; this.grounded = false; this.jumpBuf = 0;
          const s2 = this.speedH; if (s2 > 0.1) { this.vx *= 1.08; this.vz *= 1.08; }
          m.emit('jump', { actor: this });
        }
      }
    } else {
      this.setStance(w, cmd.crouch || (this.crouching && !w.clearAt(this.x, this.y, this.z, this.r * 0.95, STAND_H)));
    }

    if (!this.sliding && !this.dash) {
      // 目標速度
      let base = WALK;
      if (this.sprinting) base = SPRINT;
      else if (this.crouching) base = CROUCH_SPEED;
      if (this.adsT > 0.3 || this.wantsAds) base *= lerp(1, 0.62, this.adsT);
      if (this.heal) base *= 0.7;
      const wmul = this.weapon?.def.moveMul ?? 1;
      let target = base * this.speedMul * (this.sprinting ? 1 : wmul);
      if (this.heroId === 'bolt' && this.sprinting) target *= 1.0;
      const tvx = wx * target, tvz = wz * target;
      if (this.grounded) {
        let dvx = tvx - this.vx, dvz = tvz - this.vz;
        const dl = Math.hypot(dvx, dvz);
        const over = speedH > target + 0.5 && hasInput;
        const rate = (hasInput ? (over ? 9 : 50) : 38) * dt;
        if (dl > rate) { dvx = dvx / dl * rate; dvz = dvz / dl * rate; }
        this.vx += dvx; this.vz += dvz;
        // 急な上り坂では減速
        const g = this.groundGradient(w);
        const up = (this.vx * g.gx + this.vz * g.gz) / (this.speedH || 1);
        if (up > 0.3) { const f = 1 - clamp((up - 0.3) * 0.6, 0, 0.4) * dt * 5; this.vx *= f; this.vz *= f; }
      } else if (hasInput) {
        const airMul = this.heroId === 'vera' ? 1.7 : 1.0;
        const cur = this.vx * wx + this.vz * wz;
        const maxAir = Math.max(6.0, 0);
        const add = clamp(maxAir - cur, 0, 20 * airMul * dt);
        this.vx += wx * add; this.vz += wz * add;
      }
      // ジャンプ
      if (this.jumpBuf > 0 && (this.grounded || this.coyote > 0) && !stunned) {
        this.vy = JUMP_V; this.grounded = false; this.coyote = 0; this.jumpBuf = 0;
        if (this.crouching) this.setStance(w, false);
        m.emit('jump', { actor: this });
      }
    }

    // ---- 乗り越え判定 (ジャンプ中/スプリント中に前方の低い障害物)
    if (hasInput && !this.sliding && (cmd.jump || this.sprinting) && !stunned) {
      if (this.tryVault(w, wx, wz, cmd.jump)) return;
    }

    // ---- 物理
    if (this.dash) { this.vx = this.dash.dx * this.dash.speed; this.vz = this.dash.dz * this.dash.speed; }
    const prevY = this.y;
    w.stepBody(this, dt);
    if (this.grounded && wasGrounded && this.y - prevY > 0.04) this.stepOffset -= (this.y - prevY);
    if (this.landSpeed > 0) {
      const ls = this.landSpeed; this.landSpeed = 0;
      if (ls > 7) { this.landDip = Math.min(0.3, ls * 0.014); m.emit('land', { actor: this, speed: ls, hard: ls > 16 }); }
      if (ls > 17 && this.heroId !== 'vera') {
        const dmg = (ls - 17) * 3.0;
        m.combat.damage(this, null, dmg, { source: 'fall', head: false, bypassShield: false });
      }
      if (this.heroId !== 'mio' && ls > 9 && this.sliding === false) { this.vx *= 0.82; this.vz *= 0.82; }
    }
    if (this.bonked) this.vy = Math.min(this.vy, 0);

    // 足音
    if (this.grounded && !this.sliding) {
      const sp = this.speedH;
      if (sp > 1.5) {
        this.stride += sp * dt;
        this.walkCycle += sp * dt * 0.9;
        const step = this.sprinting ? 2.3 : this.crouching ? 1.7 : 1.9;
        if (this.stride > step) {
          this.stride = 0;
          if (this.heroId !== 'kiri') m.emit('footstep', { actor: this, loud: this.sprinting ? 2 : this.crouching ? 0 : 1 });
        }
      }
    }
    // 視点高
    const targetEye = this.sliding ? EYE_SLIDE : this.crouching ? EYE_CROUCH : EYE_STAND;
    this.eyeH = damp(this.eyeH, targetEye, 16, dt);
  }

  private tryVault(w: World, wx: number, wz: number, jumping: boolean): boolean {
    const l = Math.hypot(wx, wz);
    if (l < 0.1) return false;
    const dx = wx / l, dz = wz / l;
    const reach = this.r + 0.32;
    const px = this.x + dx * reach, pz = this.z + dz * reach;
    const list = w.query(px - 0.05, pz - 0.05, px + 0.05, pz + 0.05);
    let best: Box | null = null;
    for (const b of list) {
      if (px <= b.minX || px >= b.maxX || pz <= b.minZ || pz >= b.maxZ) continue;
      const rel = b.maxY - this.y;
      const maxRel = this.grounded ? (jumping ? 1.55 : 1.25) : 1.75;
      if (rel < 0.62 || rel > maxRel) continue;
      if (b.minY > this.y + 1.0) continue;
      if (!best || b.maxY > best.maxY) best = b;
    }
    if (!best) return false;
    // 着地点: 箱の上面の奥側
    let tx = this.x + dx * (reach + 0.45), tz = this.z + dz * (reach + 0.45);
    if (tx <= best.minX + 0.1 || tx >= best.maxX - 0.1 || tz <= best.minZ + 0.1 || tz >= best.maxZ - 0.1) { tx = px; tz = pz; }
    if (!w.clearAt(tx, best.maxY, tz, this.r * 0.9, CROUCH_H, best)) return false;
    this.vault = { t: 0, dur: 0.34 + (best.maxY - this.y) * 0.1, fx: this.x, fy: this.y, fz: this.z, tx, ty: best.maxY, tz };
    return true;
  }

  private crawl(cmd: Cmd, dt: number, m: Match): void {
    const w = m.world;
    const mx = cmd.moveX, mz = cmd.moveZ;
    const ml = Math.hypot(mx, mz) || 1;
    const wx = (-Math.sin(this.yaw) * mz + Math.cos(this.yaw) * mx) / Math.max(1, ml);
    const wz = (-Math.cos(this.yaw) * mz - Math.sin(this.yaw) * mx) / Math.max(1, ml);
    const t = Math.hypot(mx, mz) > 0.05 ? CRAWL : 0;
    this.vx = damp(this.vx, wx * t, 8, dt); this.vz = damp(this.vz, wz * t, 8, dt);
    this.h = DOWN_H; this.crouching = false; this.sliding = false; this.sprinting = false; this.adsT = 0;
    this.heal = null; this.reloadT = 0;
    w.stepBody(this, dt);
    this.eyeH = damp(this.eyeH, EYE_DOWN, 10, dt);
    this.noiseT = 0;
  }

  // ---------------------------------------------------------------- 武器
  startReload(m: Match): void {
    const w = this.weapon;
    if (!w || this.reloadT > 0 || this.switchT > 0) return;
    if (w.mag >= w.stats.mag) return;
    if (this.inv.ammo[w.def.ammo] <= 0) return;
    this.heal = null;
    const mul = this.status.overdrive > 0 ? 0.6 : 1;
    this.reloadDur = (w.mag === 0 ? w.stats.reloadEmpty : w.stats.reload) * mul;
    this.reloadT = this.reloadDur;
    this.chargeT = 0;
    m.emit('reload', { actor: this, dur: this.reloadDur, empty: w.mag === 0 });
  }

  private weaponTick(cmd: Cmd, dt: number, m: Match): void {
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.switchT = Math.max(0, this.switchT - dt);
    this.dryClick = Math.max(0, this.dryClick - dt);
    const w = this.weapon;
    // 拡散回復と反動回復
    if (w) {
      this.heat = Math.max(0, this.heat - w.def.spreadRecover * dt);
      const firing = cmd.fire && this.cooldown > 0;
      const rate = (w.def.recoilRecover * (firing ? 0.35 : 1)) * DEG * dt;
      this.recoilP = this.recoilP > 0 ? Math.max(0, this.recoilP - rate) : Math.min(0, this.recoilP + rate);
      this.recoilY = this.recoilY > 0 ? Math.max(0, this.recoilY - rate) : Math.min(0, this.recoilY + rate);
    } else { this.recoilP = damp(this.recoilP, 0, 10, dt); this.recoilY = damp(this.recoilY, 0, 10, dt); }

    // 武器切り替え
    if (cmd.slot >= 0 && cmd.slot !== this.slot && this.weapons[cmd.slot] && this.state === 'alive') {
      this.slot = cmd.slot;
      this.switchT = this.weapons[cmd.slot]!.stats.switchTime;
      this.reloadT = 0; this.chargeT = 0; this.heal = null; this.heat = 0;
      m.emit('switch', { actor: this });
      return;
    }
    const cw = this.weapon;
    if (!cw) return;
    // リロード
    if (cmd.reload && this.reloadT <= 0) this.startReload(m);
    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) {
        this.reloadT = 0;
        const need = cw.stats.mag - cw.mag;
        const take = Math.min(need, this.inv.ammo[cw.def.ammo]);
        cw.mag += take; this.inv.ammo[cw.def.ammo] -= take;
        m.emit('reloadDone', { actor: this });
      }
      return;
    }
    const sprintLock = this.sprinting && this.speedH > 6;
    const canFire = this.state === 'alive' && this.switchT <= 0 && !this.heal && !this.vault && !sprintLock && this.status.stun <= 0;
    if (cmd.fire && canFire) {
      if (cw.mag <= 0) {
        if (this.inv.ammo[cw.def.ammo] > 0) this.startReload(m);
        else if (this.dryClick <= 0 && cmd.firePressed) { this.dryClick = 0.3; m.emit('dry', { actor: this }); }
        return;
      }
      if (cw.def.fireMode === 'charge') {
        if (this.cooldown <= 0) {
          this.chargeT += dt;
          if (this.chargeT >= cw.def.chargeTime) { this.chargeT = 0; this.shoot(cw, m); }
        }
      } else if (this.cooldown <= 0 && (cw.def.fireMode === 'auto' || cmd.firePressed)) {
        this.shoot(cw, m);
      }
    } else if (!cmd.fire) {
      this.chargeT = 0;
    }
  }

  /** 現在の拡散 (度) */
  currentSpread(): number {
    const w = this.weapon;
    if (!w) return 0;
    const base = lerp(w.stats.spreadHip, w.stats.spreadAds, this.adsT);
    const mv = 1 + w.def.spreadMove * clamp(this.speedH / 8, 0, 1);
    const air = this.grounded ? 1 : 1.6;
    const cr = this.crouching ? 0.85 : 1;
    return base * mv * air * cr + this.heat;
  }

  private shoot(w: WeaponState, m: Match): void {
    const rateMul = this.status.overdrive > 0 ? 1.25 : 1;
    this.cooldown = 60 / (w.def.rpm * rateMul);
    w.mag -= 1;
    this.lastShotT = m.time;
    const origin = this.eyePos();
    const aim = this.aimDir();
    const spreadRad = this.currentSpread() * DEG;
    // 直交基底
    const up = { x: 0, y: 1, z: 0 };
    let rx = aim.y * up.z - aim.z * up.y, ry = aim.z * up.x - aim.x * up.z, rz = aim.x * up.y - aim.y * up.x;
    const rl = Math.hypot(rx, ry, rz) || 1; rx /= rl; ry /= rl; rz /= rl;
    const ux = ry * aim.z - rz * aim.y, uy = rz * aim.x - rx * aim.z, uz = rx * aim.y - ry * aim.x;
    const pellets = w.def.pellets;
    for (let i = 0; i < pellets; i++) {
      const rr = Math.sqrt(m.rng.next()) * spreadRad, th = m.rng.next() * Math.PI * 2;
      const ox = Math.cos(th) * rr, oy = Math.sin(th) * rr;
      let dx = aim.x + rx * ox + ux * oy, dy = aim.y + ry * ox + uy * oy, dz = aim.z + rz * ox + uz * oy;
      const dl = Math.hypot(dx, dy, dz); dx /= dl; dy /= dl; dz /= dl;
      m.combat.fire(this, origin, { x: dx, y: dy, z: dz }, w, i);
    }
    // 反動
    const adsRecoil = lerp(1, 0.78, this.adsT);
    this.recoilP += w.stats.recoilV * DEG * adsRecoil * (0.85 + m.rng.next() * 0.3);
    this.recoilY += (m.rng.next() - 0.5) * 2 * w.stats.recoilH * DEG * adsRecoil;
    this.recoilP = Math.min(this.recoilP, 0.12 + (w.stats.recoilV * DEG) * 14);
    this.heat += w.def.spreadPerShot;
    this.kick = 1;
    this.fireLock = 0.18;
    if (this.status.cloak > 0) this.status.cloak = 0;
    m.emit('gunshot', { actor: this, weapon: w, pos: { x: origin.x, y: origin.y, z: origin.z }, noise: w.stats.noise });
    if (w.mag <= 0 && this.inv.ammo[w.def.ammo] > 0) { /* 次の発砲入力で自動リロード */ }
  }

  // ---------------------------------------------------------------- 回復
  private healTick(cmd: Cmd, dt: number, m: Match): void {
    if (this.state !== 'alive') { this.heal = null; return; }
    if (cmd.heal && !this.heal) this.startHeal(cmd.heal === 'auto' ? this.pickAutoHeal() : cmd.heal, m);
    if (this.heal) {
      if (cmd.firePressed || this.vault) { this.heal = null; return; }
      this.heal.t += dt;
      if (this.heal.t >= this.heal.dur) {
        const d = HEALS[this.heal.id];
        this.inv.heals[this.heal.id] -= 1;
        this.hp = Math.min(this.maxHp, this.hp + d.hp);
        this.shield = Math.min(this.shieldMax, this.shield + d.shield);
        m.emit('healDone', { actor: this, id: this.heal.id });
        this.heal = null;
      }
    }
  }
  pickAutoHeal(): HealId | null {
    const i = this.inv.heals;
    const needHp = this.maxHp - this.hp, needSh = this.shieldMax - this.shield;
    if (needHp > 40 && i.kit > 0) return 'kit';
    if (needHp > 0 && i.patch > 0 && (needHp <= 40 || i.kit <= 0)) return 'patch';
    if (needSh > 45 && i.battery > 0) return 'battery';
    if (needSh > 0 && i.cell > 0) return 'cell';
    if (needHp > 0 && i.kit > 0) return 'kit';
    if (needSh > 0 && i.battery > 0) return 'battery';
    return null;
  }
  canHeal(id: HealId): boolean {
    if (this.inv.heals[id] <= 0) return false;
    const d = HEALS[id];
    if (d.hp > 0 && this.hp >= this.maxHp && d.shield === 0) return false;
    if (d.shield > 0 && this.shield >= this.shieldMax && d.hp === 0) return false;
    return true;
  }
  startHeal(id: HealId | null, m: Match): boolean {
    if (!id || this.state !== 'alive' || !this.canHeal(id) || this.vault) return false;
    const d = HEALS[id];
    const mul = this.heroId === 'noa' ? 0.75 : 1;
    this.heal = { id, t: 0, dur: d.useTime * mul };
    this.reloadT = 0; this.chargeT = 0;
    m.emit('healStart', { actor: this, id });
    return true;
  }
}
