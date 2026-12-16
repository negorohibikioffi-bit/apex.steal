import { HELMET_REDUCE } from '../data/items';
import { clamp, lerp, type V3 } from '../core/math';
import { rayHitSphere } from './physics';
import type { Actor } from './actor';
import type { Match } from './match';
import type { WeaponState } from './gear';

export type HitPart = 'head' | 'body' | 'leg';
export interface DamageOpts {
  head?: boolean;
  source: string;           // 武器ID / 'zone' / 'fall' / 'ability:xxx' / 'bleed'
  dir?: V3;                 // 弾の進行方向 (被弾方向表示用)
  bypassShield?: boolean;
  noCredit?: boolean;
  fromPos?: V3;
}

export function falloff(dist: number, fs: number, fe: number, minMul: number): number {
  if (dist <= fs) return 1;
  if (dist >= fe) return minMul;
  return lerp(1, minMul, (dist - fs) / (fe - fs));
}

/** 被弾判定用の球体群 [x,y,z,r,part] */
export function hitSpheres(a: Actor, out: [number, number, number, number, HitPart][] = []): [number, number, number, number, HitPart][] {
  out.length = 0;
  const k = a.hitHeight / 1.8;
  const lying = a.state === 'down';
  if (lying) {
    // 這っている状態: 水平寄りの低い楕円
    const fx = -Math.sin(a.yaw), fz = -Math.cos(a.yaw);
    out.push([a.x + fx * 0.55, a.y + 0.3, a.z + fz * 0.55, 0.2, 'head']);
    out.push([a.x + fx * 0.15, a.y + 0.3, a.z + fz * 0.15, 0.3, 'body']);
    out.push([a.x - fx * 0.3, a.y + 0.28, a.z - fz * 0.3, 0.28, 'body']);
    out.push([a.x - fx * 0.7, a.y + 0.25, a.z - fz * 0.7, 0.24, 'leg']);
    return out;
  }
  out.push([a.x, a.y + 1.62 * k, a.z, 0.21, 'head']);
  out.push([a.x, a.y + 1.28 * k, a.z, 0.3, 'body']);
  out.push([a.x, a.y + 0.95 * k, a.z, 0.29, 'body']);
  out.push([a.x, a.y + 0.6 * k, a.z, 0.26, 'leg']);
  out.push([a.x, a.y + 0.25 * k, a.z, 0.24, 'leg']);
  return out;
}

const _sph: [number, number, number, number, HitPart][] = [];
export function rayActor(a: Actor, o: V3, d: V3, maxT: number): { t: number; part: HitPart } | null {
  // 粗い判定
  const cy = a.y + a.hitHeight * 0.5;
  if (rayHitSphere(o, d, a.x, cy, a.z, 1.2, maxT) < 0) return null;
  let best: { t: number; part: HitPart } | null = null;
  for (const [x, y, z, r, part] of hitSpheres(a, _sph)) {
    const t = rayHitSphere(o, d, x, y, z, r, maxT);
    if (t >= 0 && (!best || t < best.t || (part === 'head' && t < best.t + 0.15))) {
      if (!best || t < best.t - 1e-6 || part === 'head') best = { t, part };
    }
  }
  return best;
}

export class Combat {
  constructor(private m: Match) {}

  fire(att: Actor, origin: V3, dir: V3, w: WeaponState, pellet: number): void {
    const m = this.m;
    const def = w.def, stats = w.stats;
    const maxT = def.range;
    const wall = m.world.raycast(origin, dir, maxT, { bulletOnly: true });
    let limit = wall.t;
    // 能力の壁
    const sh = m.abilities.rayWalls(origin, dir, limit, att.team);
    if (sh && sh.t < limit) limit = sh.t;
    // 的になるアクター
    const hits: { a: Actor; t: number; part: HitPart }[] = [];
    for (const a of m.actors) {
      if (a === att || a.team === att.team || a.state === 'dead' || a.phase === 'ship') continue;
      const h = rayActor(a, origin, dir, limit);
      if (h) hits.push({ a, t: h.t, part: h.part });
    }
    hits.sort((p, q) => p.t - q.t);
    let pierce = stats.pierce;
    let endT = limit;
    let hitSomething = false;
    for (const h of hits) {
      if (pierce <= 0) break;
      pierce--;
      hitSomething = true;
      const dist = h.t;
      let dmg = stats.damage * falloff(dist, def.falloffStart, def.falloffEnd, def.minDmgMul);
      if (h.part === 'head') dmg *= def.headMul;
      else if (h.part === 'leg') dmg *= def.legMul;
      const pos = { x: origin.x + dir.x * h.t, y: origin.y + dir.y * h.t, z: origin.z + dir.z * h.t };
      this.damage(h.a, att, dmg, { head: h.part === 'head', source: def.id, dir, fromPos: origin });
      m.emit('impact', { pos, nx: -dir.x, ny: -dir.y, nz: -dir.z, kind: 'actor', mat: 'body', part: h.part });
      if (att.heroId === 'zai') h.a.status.jamTag = 1.0;
      if (pierce <= 0) { endT = h.t; break; }
    }
    // デコイへの命中
    if (!hitSomething) {
      const dh = m.abilities.rayDecoys(origin, dir, limit, att.team);
      if (dh) { endT = dh.t; hitSomething = true; m.emit('impact', { pos: { x: origin.x + dir.x * dh.t, y: origin.y + dir.y * dh.t, z: origin.z + dir.z * dh.t }, nx: 0, ny: 1, nz: 0, kind: 'actor', mat: 'holo', part: 'body' }); }
    }
    if (!hitSomething && limit < maxT) {
      const hitWall = sh && sh.t <= wall.t;
      const pos = { x: origin.x + dir.x * limit, y: origin.y + dir.y * limit, z: origin.z + dir.z * limit };
      if (hitWall) { m.abilities.damageWall(sh!.dep, stats.damage); m.emit('impact', { pos, nx: -dir.x, ny: -dir.y, nz: -dir.z, kind: 'shield', mat: 'shield', part: 'body' }); }
      else m.emit('impact', { pos, nx: wall.nx, ny: wall.ny, nz: wall.nz, kind: 'world', mat: wall.box?.mat ?? 'ground', part: 'body' });
    }
    if (hitSomething) endT = Math.min(endT, limit);
    m.emit('shot', {
      from: { x: origin.x, y: origin.y, z: origin.z }, dir: { x: dir.x, y: dir.y, z: dir.z }, len: endT, shooter: att, color: w.stats.tracerDim ? '#9aa7b8' : def.tracer, dim: stats.tracerDim,
      pellet, weaponId: def.id,
    });
  }

  /** ダメージ適用 (シールド→体力→ダウン/撃破) */
  damage(v: Actor, att: Actor | null, amount: number, o: DamageOpts): number {
    const m = this.m;
    if (v.state === 'dead' || amount <= 0) return 0;
    if (m.state === 'ended') return 0;
    if (v.phase === 'ship') return 0;
    let dmg = amount;
    if (o.head && o.source !== 'zone') dmg *= 1 - HELMET_REDUCE[v.inv.helmet];
    if (v.heroId === 'garo' && v.crouching && v.speedH < 1) dmg *= 0.85;
    if (v.status.dome > 0) dmg *= 0.65;
    if (v.status.overdrive > 0) dmg *= 0.9;
    let dealt = 0;
    let shieldBroke = false;
    if (v.state === 'down') {
      const take = Math.min(v.downHp, dmg);
      v.downHp -= take; dealt = take;
    } else {
      if (!o.bypassShield && v.shield > 0) {
        const t = Math.min(v.shield, dmg);
        v.shield -= t; dmg -= t; dealt += t;
        if (v.shield <= 0) shieldBroke = true;
      }
      if (dmg > 0) { const t = Math.min(v.hp, dmg); v.hp -= t; dealt += t; }
    }
    v.heal = null; // 被弾で回復中断
    v.lastHitT = m.time;
    if (att && att !== v) {
      v.lastDamager = att;
      if (att.team !== v.team) {
        att.damageDealt += dealt;
        att.cd[1] = Math.max(0, att.cd[1] - dealt * 0.05);
      }
      const dx = att.x - v.x, dz = att.z - v.z;
      v.lastDmgDir = Math.atan2(-dx, -dz);
    } else if (o.dir) {
      v.lastDmgDir = Math.atan2(o.dir.x, o.dir.z);
    }
    const down = v.state === 'alive' && v.hp <= 0;
    const killedNow = (v.state === 'down' && v.downHp <= 0);
    m.emit('damage', { victim: v, attacker: att, amount: dealt, head: !!o.head, shieldBreak: shieldBroke, source: o.source, willDown: down || killedNow });
    if (down) this.onZeroHp(v, att, o);
    else if (killedNow) this.kill(v, att, o);
    return dealt;
  }

  private onZeroHp(v: Actor, att: Actor | null, o: DamageOpts): void {
    const m = this.m;
    const mates = m.actors.filter(a => a.team === v.team && a !== v && a.state === 'alive');
    if (mates.length > 0 && o.source !== 'zone') {
      v.state = 'down'; v.hp = 0; v.downHp = 100; v.reviveProgress = 0; v.downs += 1;
      v.heal = null; v.sliding = false; v.vault = null;
      if (att && att.team !== v.team) att.cd[1] = Math.max(0, att.cd[1] - 6);
      m.emit('down', { victim: v, attacker: att, source: o.source });
    } else {
      // チーム全滅: ダウン中の味方も同時に撃破
      const all = m.actors.filter(a => a.team === v.team && a.state !== 'dead');
      for (const a of all) { if (a !== v && a.state === 'down') a.downHp = 0; }
      for (const a of all) this.kill(a, att, o);
    }
  }

  kill(v: Actor, att: Actor | null, o: DamageOpts): void {
    const m = this.m;
    if (v.state === 'dead') return;
    v.state = 'dead'; v.hp = 0; v.downHp = 0; v.heal = null; v.reviveProgress = 0;
    v.vx = v.vz = 0;
    v.killedBy = att ? att.name : o.source === 'zone' ? '安全地帯' : o.source === 'fall' ? '落下' : '不明';
    if (att && att.team !== v.team) { att.kills += 1; att.cd[1] = Math.max(0, att.cd[1] - 10); }
    m.emit('kill', { victim: v, attacker: att, source: o.source, head: !!o.head });
    m.onActorDead(v);
  }
}

export function clampHealth(a: Actor): void {
  a.hp = clamp(a.hp, 0, a.maxHp);
  a.shield = clamp(a.shield, 0, a.shieldMax);
}
