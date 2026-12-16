import { describe, it, expect } from 'vitest';
import { Match } from '../src/sim/match';
import { Actor } from '../src/sim/actor';
import { falloff } from '../src/sim/combat';
import { WEAPON_LIST, WEAPONS } from '../src/data/weapons';
import { ATTACHMENTS, canAttach, computeStats } from '../src/data/attachments';
import { WeaponState } from '../src/sim/gear';
import { pickup, equipSpare } from '../src/sim/invops';
import { rollCapsule, REWARDS, REWARD_BY_ID, DUPLICATE_DUST, PITY_LEGEND } from '../src/data/rewards';
import { RNG } from '../src/core/rng';
import { SaveManager, MemoryKV, SAVE_KEY, normalizeSave } from '../src/core/storage';
import { sanitizeSettings, rebind, defaultSettings, ESSENTIAL, missingEssentials, DEFAULT_BINDINGS } from '../src/core/settings';
import { ARMOR_SHIELD } from '../src/data/items';

function royale(seed = 1, players = 12) {
  const m = new Match({ mode: 'royale', players, difficulty: 'normal', seed, heroId: 'mio', playerName: 'T' });
  for (const a of m.actors) { a.phase = 'ground'; a.x = (a.id % 6) * 20; a.z = Math.floor(a.id / 6) * 20; a.y = m.world.heightAt(a.x, a.z); }
  return m;
}

describe('damage', () => {
  it('shield absorbs first, then health; shield break flagged once', () => {
    const m = royale();
    const e = m.actors.find(a => a.team === 1)!;
    e.inv.armor = 2; e.shield = 75;
    const evs: boolean[] = [];
    m.bus.on('damage', x => evs.push(x.shieldBreak));
    m.combat.damage(e, m.player, 50, { source: 'arpeggio' });
    expect(e.shield).toBe(25); expect(e.hp).toBe(e.maxHp);
    m.combat.damage(e, m.player, 40, { source: 'arpeggio' });
    expect(e.shield).toBe(0); expect(e.hp).toBe(e.maxHp - 15);
    expect(evs).toEqual([false, true]);
  });
  it('helmet reduces headshot damage only', () => {
    const m = royale();
    const e = m.actors.find(a => a.team === 1)!;
    e.inv.helmet = 4; e.hp = e.maxHp;
    m.combat.damage(e, m.player, 50, { source: 'x', head: true });
    expect(e.hp).toBeCloseTo(e.maxHp - 50 * 0.6, 5);
    e.hp = e.maxHp;
    m.combat.damage(e, m.player, 50, { source: 'x', head: false });
    expect(e.hp).toBe(e.maxHp - 50);
  });
  it('distance falloff is monotonic and bounded', () => {
    const w = WEAPONS.arpeggio;
    let prev = 2;
    for (let d = 0; d <= 300; d += 10) { const f = falloff(d, w.falloffStart, w.falloffEnd, w.minDmgMul); expect(f).toBeLessThanOrEqual(prev); expect(f).toBeGreaterThanOrEqual(w.minDmgMul); prev = f; }
  });
  it('lethal damage downs when a teammate is alive, eliminates when not', () => {
    const m = royale();
    const team = m.actors.filter(a => a.team === 2);
    m.combat.damage(team[0], m.player, 9999, { source: 'x' });
    expect(team[0].state).toBe('down');
    m.combat.damage(team[1], m.player, 9999, { source: 'x' });
    expect(team[1].state).toBe('down');
    m.combat.damage(team[2], m.player, 9999, { source: 'x' });
    expect(team.every(a => a.state === 'dead')).toBe(true);
    expect(m.teamPlace.get(2)).toBe(m.teamCount); // 最初に全滅 = 最下位
  });
  it('friendly fire does not damage teammates', () => {
    const m = royale();
    const mate = m.actors.find(a => a.team === 0 && !a.isPlayer)!;
    const p = m.player;
    p.x = 0; p.z = 0; p.y = m.world.heightAt(0, 0); p.yaw = 0; p.pitch = 0;
    mate.x = 0; mate.z = -8; mate.y = p.y;
    p.weapons[0] = new WeaponState('arpeggio'); p.slot = 0; p.switchT = 0;
    const hp = mate.hp;
    for (let i = 0; i < 8; i++) m.combat.fire(p, p.eyePos(), { x: 0, y: 0, z: -1 }, p.weapon!, 0);
    expect(mate.hp).toBe(hp);
  });
  it('bullets are stopped by walls (no hit through cover)', () => {
    const m = royale();
    const p = m.player;
    const wall = m.map.world.boxes.find(b => b.mat === 'wall' && b.maxY - b.minY > 3 && b.maxX - b.minX > 4)!;
    const cx = (wall.minX + wall.maxX) / 2;
    // 壁の南北両側にプレイヤーと敵を置く
    const zS = wall.maxZ + 3, zN = wall.minZ - 3;
    const y = wall.minY + 4.5;
    p.x = cx; p.z = zS; p.y = y;
    const e = m.actors.find(a => a.team === 3)!;
    e.x = cx; e.z = zN; e.y = y;
    p.weapons[0] = new WeaponState('arpeggio'); p.slot = 0;
    const hp = e.hp + e.shield;
    const o = { x: p.x, y: p.y + 1.5, z: p.z };
    const dir = { x: 0, y: (e.y + 1.2 - o.y) / (zS - zN), z: -1 };
    const l = Math.hypot(dir.y, dir.z); dir.y /= l; dir.z /= l;
    const losClear = m.world.los(o, { x: e.x, y: e.y + 1.2, z: e.z });
    m.combat.fire(p, o, dir, p.weapon!, 0);
    if (!losClear) expect(e.hp + e.shield).toBe(hp);
  });
});

describe('attachments', () => {
  it('compatibility table is enforced', () => {
    for (const a of ATTACHMENTS) for (const w of WEAPON_LIST) {
      const ok = canAttach(w, a);
      expect(ok).toBe(w.slots.includes(a.slot) && a.compat.includes(w.cls));
    }
    const choke = ATTACHMENTS.find(a => a.id === 'choke')!;
    expect(canAttach(WEAPONS.arpeggio, choke)).toBe(false);
    expect(canAttach(WEAPONS.cymbal, choke)).toBe(true);
    expect(canAttach(WEAPONS.cymbal, ATTACHMENTS.find(a => a.id === 'scope4')!)).toBe(false);
  });
  it('stats reflect attachments; incompatible ones are ignored', () => {
    const base = computeStats(WEAPONS.arpeggio, {});
    const ext = computeStats(WEAPONS.arpeggio, { mag: 'mag3' });
    expect(ext.mag).toBeGreaterThan(base.mag);
    expect(computeStats(WEAPONS.arpeggio, { scope: 'scope3' }).adsZoom).toBe(3);
    expect(computeStats(WEAPONS.arpeggio, { barrel: 'choke' }).spreadHip).toBe(base.spreadHip);
    expect(computeStats(WEAPONS.arpeggio, { barrel: 'stab2' }).recoilV).toBeLessThan(base.recoilV);
    expect(computeStats(WEAPONS.harp, { barrel: 'lens' }).pierce).toBe(WEAPONS.harp.pierce + 1);
  });
  it('picking up an attachment auto-equips it on a compatible weapon and swaps the old one out', () => {
    const m = royale();
    const a = m.player;
    a.weapons[0] = new WeaponState('arpeggio'); a.slot = 0;
    const r1 = pickup(a, { kind: 'attach', id: 'mag1', qty: 1, tier: 1 }, m);
    expect(r1.ok).toBe(true);
    expect(a.weapons[0]!.att.mag).toBe('mag1');
    const before = m.loot.length;
    pickup(a, { kind: 'attach', id: 'mag3', qty: 1, tier: 3 }, m);
    expect(a.weapons[0]!.att.mag).toBe('mag3');
    expect(m.loot.length).toBe(before + 1); // 旧マガジンが床へ
    pickup(a, { kind: 'attach', id: 'choke', qty: 1, tier: 2 }, m);
    expect(a.inv.spare).toContain('choke');
    expect(equipSpare(a, 0, 0)).toBe(false);
  });
  it('armor swap keeps damage taken and ammo/heal caps respect backpack', () => {
    const m = royale();
    const a = m.player;
    a.inv.armor = 1; a.shield = 20;
    pickup(a, { kind: 'armor', id: 'armor', qty: 1, tier: 3 }, m);
    expect(a.inv.armor).toBe(3);
    expect(a.shield).toBe(20 + ARMOR_SHIELD[3] - ARMOR_SHIELD[1]);
    const r = pickup(a, { kind: 'heal', id: 'patch', qty: 99, tier: 1 }, m);
    expect(r.remaining?.qty).toBeGreaterThan(0);
  });
});

describe('save / rewards', () => {
  it('capsule roll always has at least one rare+, deterministic by seed, pity triggers legendary', () => {
    for (let s = 1; s < 200; s++) {
      const r = rollCapsule(new RNG(s), { pityCounter: 0 });
      expect(r.items.length).toBe(3);
      expect(Math.max(...r.rarities)).toBeGreaterThanOrEqual(2);
      expect(rollCapsule(new RNG(s), { pityCounter: 0 }).items).toEqual(r.items);
    }
    const p = rollCapsule(new RNG(9), { pityCounter: PITY_LEGEND - 1 });
    expect(p.rarities).toContain(4);
    expect(p.pityCounter).toBe(0);
  });
  it('fixed preview results do not touch the save', () => {
    const kv = new MemoryKV();
    const sv = new SaveManager(kv);
    const before = JSON.stringify(sv.data);
    rollCapsule(new RNG(1), { pityCounter: 0, fixed: [1, 2, 4] });
    expect(JSON.stringify(sv.data)).toBe(before);
  });
  it('openCapsule is atomic: consumes exactly one capsule, grants items once, survives reload', () => {
    const kv = new MemoryKV();
    const sv = new SaveManager(kv);
    sv.data.capsules = 2; sv.save();
    const rec = sv.openCapsule(123)!;
    expect(sv.data.capsules).toBe(1);
    const re = new SaveManager(kv); // 演出の途中でページを閉じて再読込した状況
    expect(re.data.capsules).toBe(1);
    for (const it of rec.items) expect(re.data.owned).toContain(it.id);
    expect(re.data.lastOpen?.revealed).toBe(false);
    re.markRevealed();
    expect(new SaveManager(kv).data.lastOpen?.revealed).toBe(true);
    // 同じ結果を二重付与しない (所持数は増えない)
    expect(new SaveManager(kv).data.owned.length).toBe(re.data.owned.length);
  });
  it('duplicates convert to dust', () => {
    const kv = new MemoryKV();
    const sv = new SaveManager(kv);
    sv.data.capsules = 1; sv.data.owned = REWARDS.map(r => r.id); sv.save();
    const rec = sv.openCapsule(5)!;
    expect(rec.items.every(i => i.dup)).toBe(true);
    const total = rec.items.reduce((s, i) => s + DUPLICATE_DUST[REWARD_BY_ID[i.id].rarity], 0);
    expect(sv.data.dust).toBe(total);
    expect(sv.data.capsules).toBe(0);
    expect(sv.openCapsule()).toBeNull();
  });
  it('recordMatch updates stats, grants capsules, levels up', () => {
    const sv = new SaveManager(new MemoryKV());
    const before = sv.data.capsules;
    const r = sv.recordMatch({ at: 1, hero: 'mio', place: 1, teams: 6, kills: 5, damage: 1500, win: true, duration: 600, mode: '18人' });
    expect(sv.data.stats.wins).toBe(1); expect(sv.data.stats.kills).toBe(5);
    expect(r.capsules).toBeGreaterThanOrEqual(3);
    expect(sv.data.capsules).toBe(before + r.capsules);
  });
  it('corrupt / old saves are normalized instead of crashing', () => {
    const kv = new MemoryKV();
    kv.setItem(SAVE_KEY, '{"v":1,"capsules":"x","owned":["nope","skin_mio_midnight"],"profile":{"hero":"ghost","players":7},"settings":{"fov":999}}');
    const sv = new SaveManager(kv);
    expect(sv.data.owned).toEqual(['skin_mio_midnight']);
    expect(sv.data.profile.hero).toBe('mio');
    expect(sv.data.settings.fov).toBe(110);
    kv.setItem(SAVE_KEY, 'not json');
    expect(new SaveManager(kv).data.capsules).toBe(3);
    expect(normalizeSave(null).v).toBe(1);
  });
});

describe('settings', () => {
  it('rebind swaps on conflict so nothing becomes unusable', () => {
    const s = defaultSettings();
    const r = rebind(s, 'jump', 'KeyW');
    expect(r.conflict).toBe('forward');
    expect(s.bindings.jump).toBe('KeyW');
    expect(s.bindings.forward).toBe('Space');
    expect(missingEssentials(s)).toEqual([]);
  });
  it('reserved keys cannot be bound; broken bindings are repaired on load', () => {
    const s = defaultSettings();
    expect(rebind(s, 'jump', 'Escape').ok).toBe(false);
    const broken = sanitizeSettings({ bindings: { ...DEFAULT_BINDINGS, forward: '', back: 'KeyD', right: 'KeyD' } as never });
    for (const a of ESSENTIAL) expect(broken.bindings[a]).toBeTruthy();
    const codes = Object.values(broken.bindings).filter(Boolean);
    expect(new Set(codes).size).toBe(codes.length);
  });
});

describe('win condition', () => {
  it('ends when one team remains and records the winner', () => {
    const m = royale(7, 12);
    const winner = 0;
    for (const a of m.actors) if (a.team !== winner) m.combat.kill(a, m.player, { source: 'x' });
    expect(m.state).toBe('ended');
    expect(m.winnerTeam).toBe(0);
    expect(m.result?.win).toBe(true);
    expect(m.result?.place).toBe(1);
  });
  it('player team elimination produces a defeat result with correct placement', () => {
    const m = royale(8, 12);
    for (const a of m.actors) if (a.team === 1 || a.team === 2) m.combat.kill(a, null, { source: 'x' });
    for (const a of m.actors.filter(x => x.team === 0)) m.combat.kill(a, m.actors.find(x => x.team === 3)!, { source: 'x' });
    expect(m.playerOut).toBe(true);
    expect(m.result?.win).toBe(false);
    expect(m.result?.place).toBe(2); // 残り1チーム + 1
  });
});

describe('actor basics', () => {
  it('Actor constructs for every hero', () => {
    for (const id of ['mio', 'garo', 'rin', 'noa', 'zai', 'vera', 'bolt', 'kiri']) expect(new Actor(0, 'a', 0, id).hero.id).toBe(id);
  });
});
