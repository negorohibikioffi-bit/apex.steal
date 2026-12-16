import { forwardFromYawPitch, lerp, type V3 } from '../core/math';
import type { Actor } from './actor';
import type { Match } from './match';

export type DepType = 'wall' | 'dome' | 'pod' | 'mine' | 'drone' | 'pad' | 'lane' | 'decoy' | 'bomb' | 'fx';
export interface Deployable {
  id: number; type: DepType; team: number; owner: Actor;
  x: number; y: number; z: number; vx: number; vy: number; vz: number;
  yaw: number; ttl: number; maxTtl: number; hp: number; armed: number; data: Record<string, number>;
  color: string;
  /** decoy 用の簡易ボディ */
  body?: { r: number; h: number; grounded: boolean; landSpeed: number; bonked: boolean; x: number; y: number; z: number; vx: number; vy: number; vz: number };
}

let nextId = 1;

export class Abilities {
  deps: Deployable[] = [];
  constructor(private m: Match) {}

  private add(type: DepType, owner: Actor, x: number, y: number, z: number, ttl: number, color: string, extra: Partial<Deployable> = {}): Deployable {
    const d: Deployable = {
      id: nextId++, type, team: owner.team, owner, x, y, z, vx: 0, vy: 0, vz: 0, yaw: owner.yaw, ttl, maxTtl: ttl, hp: 1, armed: 0, data: {}, color, ...extra,
    };
    this.deps.push(d);
    this.m.emit('deployable', { dep: d, added: true });
    return d;
  }

  canUse(a: Actor, idx: 0 | 1): boolean {
    if (a.state !== 'alive' || a.phase !== 'ground') return false;
    if (a.cd[idx] > 0 || a.status.jam > 0 || a.status.stun > 0 || a.vault) return false;
    return true;
  }

  use(a: Actor, idx: 0 | 1): boolean {
    if (!this.canUse(a, idx)) {
      if (idx === 0 && a.status.jam > 0 && a.cd[idx] <= 0) this.m.emit('abilityDenied', { actor: a });
      return false;
    }
    const def = idx === 0 ? a.hero.active : a.hero.ult;
    const m = this.m;
    const f = forwardFromYawPitch(a.yaw, 0);
    const aim = a.aimDir();
    a.cd[idx] = def.cooldown;
    a.abilityFlash[idx] = 0.7;
    m.emit('ability', { actor: a, idx, def });
    a.heal = null;
    switch (def.id) {
      case 'dash': a.dash = { t: 0.26, dx: f.x, dz: f.z, speed: 28, hit: null }; if (a.grounded) { a.vy = 1.5; a.grounded = false; } break;
      case 'lane': {
        const cx = a.x + f.x * 15, cz = a.z + f.z * 15;
        this.add('lane', a, cx, m.world.heightAt(cx, cz), cz, def.duration, def.color, { yaw: a.yaw, data: { len: 30, w: 3.4 } });
        break;
      }
      case 'wall': {
        const px = a.x + f.x * 3.2, pz = a.z + f.z * 3.2;
        this.add('wall', a, px, a.y, pz, def.duration, def.color, { yaw: a.yaw, hp: 600, data: { w: 5.6, h: 2.6 } });
        break;
      }
      case 'dome': this.add('dome', a, a.x, a.y, a.z, def.duration, def.color, { data: { r: 9 } }); break;
      case 'pulse': {
        for (const e of m.actors) if (e.team !== a.team && e.state !== 'dead' && e.phase === 'ground' && Math.hypot(e.x - a.x, e.z - a.z) < 45) e.status.reveal = 4;
        this.add('fx', a, a.x, a.y, a.z, 1.0, def.color, { data: { kind: 1, r: 45 } });
        break;
      }
      case 'drone': {
        const px = a.x + f.x * 7, pz = a.z + f.z * 7;
        this.add('drone', a, px, Math.max(m.world.heightAt(px, pz) + 1.6, a.y + 1.2), pz, def.duration, def.color, { data: { r: 30 } });
        break;
      }
      case 'pod': this.add('pod', a, a.x, a.y, a.z, def.duration, def.color, { data: { r: 5 } }); break;
      case 'beacon': {
        for (const e of m.actors) {
          if (e.team !== a.team || e.state === 'dead' || Math.hypot(e.x - a.x, e.z - a.z) > 18) continue;
          if (e.state === 'down') { e.state = 'alive'; e.hp = 50; e.downHp = 0; e.reviveProgress = 0; m.emit('revive', { victim: e, reviver: a }); }
          e.shield = Math.min(e.shieldMax, e.shield + 50);
          e.hp = Math.min(e.maxHp, e.hp + 15);
        }
        this.add('fx', a, a.x, a.y, a.z, 1.5, def.color, { data: { kind: 2, r: 18 } });
        break;
      }
      case 'mine': {
        const o = a.eyePos();
        this.add('bomb', a, o.x + f.x * 0.5, o.y - 0.2, o.z + f.z * 0.5, 4, def.color, { vx: aim.x * 16, vy: aim.y * 16 + 3, vz: aim.z * 16 });
        break;
      }
      case 'emp': {
        const cx = a.x + f.x * 20, cz = a.z + f.z * 20;
        for (const e of m.actors) {
          if (e.team === a.team || e.state === 'dead' || e.phase !== 'ground') continue;
          if (Math.hypot(e.x - cx, e.z - cz) < 20) {
            e.status.jam = def.duration; e.shield = Math.max(0, e.shield - 35);
            m.emit('jammed', { actor: e });
          }
        }
        this.add('fx', a, cx, m.world.heightAt(cx, cz), cz, 1.6, def.color, { data: { kind: 3, r: 20 } });
        break;
      }
      case 'lift': a.vy = 13.5; a.grounded = false; break;
      case 'pad': this.add('pad', a, a.x, m.world.groundAt(a.x, a.z, a.y + 0.3, 0.3), a.z, def.duration, def.color, { yaw: a.yaw, data: { r: 1.9 } }); break;
      case 'charge': a.dash = { t: 0.5, dx: f.x, dz: f.z, speed: 15.5, hit: new Set<number>() }; break;
      case 'overdrive': a.status.overdrive = def.duration; break;
      case 'decoy': {
        const body = { r: 0.4, h: 1.8, grounded: false, landSpeed: 0, bonked: false, x: a.x + f.x, y: a.y, z: a.z + f.z, vx: f.x * 6.2, vy: 0, vz: f.z * 6.2 };
        this.add('decoy', a, body.x, body.y, body.z, def.duration, def.color, { yaw: a.yaw, hp: 40, body });
        break;
      }
      case 'cloak': a.status.cloak = def.duration; break;
    }
    return true;
  }

  /** 弾に対する能力壁 (敵チームの壁のみ止める) */
  rayWalls(o: V3, d: V3, maxT: number, team: number): { t: number; dep: Deployable } | null {
    let best: { t: number; dep: Deployable } | null = null;
    for (const w of this.deps) {
      if (w.type !== 'wall' || w.team === team) continue;
      // ワールド → 壁ローカル (壁の法線は yaw 方向)
      const nx = -Math.sin(w.yaw), nz = -Math.cos(w.yaw);
      const denom = d.x * nx + d.z * nz;
      if (Math.abs(denom) < 1e-5) continue;
      const t = ((w.x - o.x) * nx + (w.z - o.z) * nz) / denom;
      if (t <= 0 || t > maxT || (best && t >= best.t)) continue;
      const px = o.x + d.x * t, py = o.y + d.y * t, pz = o.z + d.z * t;
      const rx = Math.cos(w.yaw), rz = -Math.sin(w.yaw);
      const lat = (px - w.x) * rx + (pz - w.z) * rz;
      if (Math.abs(lat) > w.data.w / 2) continue;
      if (py < w.y - 0.2 || py > w.y + w.data.h) continue;
      best = { t, dep: w };
    }
    return best;
  }
  damageWall(w: Deployable, dmg: number): void {
    w.hp -= dmg;
    w.data.hit = 0.25;
    if (w.hp <= 0) w.ttl = 0;
  }
  rayDecoys(o: V3, d: V3, maxT: number, team: number): { t: number; dep: Deployable } | null {
    let best: { t: number; dep: Deployable } | null = null;
    for (const c of this.deps) {
      if (c.type !== 'decoy' || c.team === team) continue;
      const ox = o.x - c.x, oy = o.y - (c.y + 1.0), oz = o.z - c.z;
      const b = ox * d.x + oy * d.y + oz * d.z;
      const cc = ox * ox + oy * oy + oz * oz - 0.5;
      const disc = b * b - cc;
      if (disc < 0) continue;
      const t = -b - Math.sqrt(disc);
      if (t < 0 || t > maxT || (best && t >= best.t)) continue;
      best = { t, dep: c };
    }
    if (best) { best.dep.hp -= 20; if (best.dep.hp <= 0) best.dep.ttl = 0; }
    return best;
  }

  update(dt: number): void {
    const m = this.m;
    // 突進 (dash) の処理は Actor 側ではなくここで一括で行う
    for (const a of m.actors) {
      if (!a.dash) continue;
      const d = a.dash;
      d.t -= dt;
      a.vx = d.dx * d.speed; a.vz = d.dz * d.speed;
      if (d.hit) {
        for (const e of m.actors) {
          if (e.team === a.team || e.state === 'dead' || d.hit.has(e.id)) continue;
          if (Math.hypot(e.x - a.x, e.z - a.z) < 1.5 && Math.abs(e.y - a.y) < 1.8) {
            d.hit.add(e.id);
            m.combat.damage(e, a, 25, { source: 'ability:charge', head: false });
            e.status.slow = 1.5; e.status.slowMul = 0.45;
            e.vx += d.dx * 6; e.vz += d.dz * 6; e.vy = 3.5; e.grounded = false;
            m.emit('abilityHit', { actor: a, victim: e, id: 'charge' });
          }
        }
      }
      if (d.t <= 0) {
        a.dash = null;
        const sp = a.speedH;
        const lim = a.hero.id === 'mio' ? 10 : 9.5;
        if (sp > lim) { a.vx *= lim / sp; a.vz *= lim / sp; }
      }
    }
    for (const d of this.deps) {
      d.ttl -= dt;
      if (d.data.hit) d.data.hit = Math.max(0, d.data.hit - dt);
      switch (d.type) {
        case 'lane': {
          const fx = -Math.sin(d.yaw), fz = -Math.cos(d.yaw);
          for (const a of m.actors) {
            if (a.team !== d.team || a.state !== 'alive' || !a.grounded) continue;
            const rx = a.x - d.x, rz = a.z - d.z;
            const along = rx * fx + rz * fz, lat = rx * fz * -1 + rz * fx;
            if (Math.abs(along) < d.data.len / 2 && Math.abs(lat) < d.data.w / 2 && a.y - d.y < 2.5) a.status.lane = 0.4;
          }
          break;
        }
        case 'dome':
          for (const a of m.actors) {
            if (a.team !== d.team || a.state === 'dead') continue;
            if (Math.hypot(a.x - d.x, a.z - d.z) < d.data.r && Math.abs(a.y - d.y) < 8) {
              a.status.dome = 0.3;
              if (a.state === 'alive') a.shield = Math.min(a.shieldMax, a.shield + 2.5 * dt);
            }
          }
          break;
        case 'pod':
          for (const a of m.actors) {
            if (a.team !== d.team || a.state !== 'alive') continue;
            if (Math.hypot(a.x - d.x, a.z - d.z) < d.data.r && Math.abs(a.y - d.y) < 3) a.hp = Math.min(a.maxHp, a.hp + 4.5 * dt);
          }
          break;
        case 'drone': {
          d.data.tick = (d.data.tick ?? 0) - dt;
          if (d.data.tick <= 0) {
            d.data.tick = 0.5;
            for (const e of m.actors) if (e.team !== d.team && e.state !== 'dead' && e.phase === 'ground' && Math.hypot(e.x - d.x, e.z - d.z) < d.data.r) e.status.reveal = Math.max(e.status.reveal, 0.9);
          }
          break;
        }
        case 'pad':
          for (const a of m.actors) {
            if (a.state === 'dead' || a.phase !== 'ground') continue;
            const cdKey = 'p' + a.id;
            d.data[cdKey] = Math.max(0, (d.data[cdKey] ?? 0) - dt);
            if (d.data[cdKey] > 0) continue;
            if (Math.hypot(a.x - d.x, a.z - d.z) < d.data.r && Math.abs(a.y - d.y) < 1.2) {
              d.data[cdKey] = 1.2;
              const fx = -Math.sin(d.yaw), fz = -Math.cos(d.yaw);
              a.vx = fx * 21; a.vz = fz * 21; a.vy = 15.5; a.grounded = false; a.sliding = false; a.vault = null;
              m.emit('launch', { actor: a, dep: d });
            }
          }
          break;
        case 'bomb': {
          d.vy -= 22 * dt;
          const nx = d.x + d.vx * dt, ny = d.y + d.vy * dt, nz = d.z + d.vz * dt;
          const g = m.world.groundAt(nx, nz, ny + 0.3, 0.1, 0.3);
          const blocked = !m.world.los({ x: d.x, y: d.y, z: d.z }, { x: nx, y: ny, z: nz });
          if (blocked) { d.vx *= -0.2; d.vz *= -0.2; d.vy = Math.abs(d.vy) * 0.2; }
          else { d.x = nx; d.z = nz; d.y = ny; }
          if (d.y <= g + 0.12) {
            d.y = g + 0.12;
            d.type = 'mine'; d.ttl = d.owner.hero.active.duration; d.maxTtl = d.ttl; d.armed = 0.7; d.vx = d.vy = d.vz = 0;
            m.emit('deployable', { dep: d, added: true });
          }
          break;
        }
        case 'mine': {
          if (d.armed > 0) { d.armed -= dt; break; }
          for (const e of m.actors) {
            if (e.team === d.team || e.state === 'dead' || e.phase !== 'ground') continue;
            if (Math.hypot(e.x - d.x, e.z - d.z) < 3.2 && Math.abs(e.y - d.y) < 2.5) {
              d.ttl = 0;
              for (const v of m.actors) {
                if (v.team === d.team || v.state === 'dead') continue;
                const dist = Math.hypot(v.x - d.x, v.z - d.z);
                if (dist < 4.2) {
                  m.combat.damage(v, d.owner, 20 * (1 - dist / 6), { source: 'ability:mine', head: false });
                  v.status.slow = 3; v.status.slowMul = 0.5; v.status.jam = Math.max(v.status.jam, 3);
                  m.emit('jammed', { actor: v });
                }
              }
              m.emit('explosion', { x: d.x, y: d.y, z: d.z, color: d.color, r: 4.2 });
              break;
            }
          }
          break;
        }
        case 'decoy': {
          if (d.body) {
            m.world.stepBody(d.body as never, dt);
            d.x = d.body.x; d.y = d.body.y; d.z = d.body.z;
            if (d.body.grounded && Math.hypot(d.body.vx, d.body.vz) < 2) { d.body.vx = lerp(d.body.vx, 0, 0.5); }
          }
          break;
        }
      }
    }
    const before = this.deps.length;
    this.deps = this.deps.filter(d => {
      if (d.ttl > 0) return true;
      m.emit('deployable', { dep: d, added: false });
      return false;
    });
    void before;
  }
}
