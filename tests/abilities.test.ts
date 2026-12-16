import { describe, it, expect } from 'vitest';
import { Match } from '../src/sim/match';
import { HEROES } from '../src/data/characters';
import { WeaponState } from '../src/sim/gear';

function trainingMatch(hero: string) {
  const m = new Match({ mode: 'training', players: 3, difficulty: 'normal', seed: 5, heroId: hero, playerName: 'T' });
  m.player.cd = [0, 0];
  m.player.weapons[0] = new WeaponState('arpeggio');
  m.player.inv.ammo.light = 200;
  return m;
}

describe('hero abilities (all 8 heroes)', () => {
  for (const h of HEROES) {
    it(`${h.name}: active and ultimate execute, set cooldown, and keep the sim finite`, () => {
      const m = trainingMatch(h.id);
      const p = m.player;
      p.yaw = Math.PI; // ダミーの方向 (-Z)
      for (let i = 0; i < 30; i++) m.update(1 / 60);
      const events: string[] = [];
      m.bus.on('ability', e => events.push(e.def.id));
      expect(m.abilities.use(p, 0)).toBe(true);
      expect(p.cd[0]).toBeGreaterThan(h.active.cooldown - 0.5);
      expect(m.abilities.use(p, 0)).toBe(false); // クールダウン中は使えない
      for (let i = 0; i < 90; i++) m.update(1 / 60);
      expect(m.abilities.use(p, 1)).toBe(true);
      for (let i = 0; i < 180; i++) m.update(1 / 60);
      expect(events).toEqual([h.active.id, h.ult.id]);
      expect(Number.isFinite(p.x + p.y + p.z + p.vx + p.vy + p.vz)).toBe(true);
    });
  }

  it('jam blocks ability use', () => {
    const m = trainingMatch('mio');
    m.player.status.jam = 5;
    expect(m.abilities.use(m.player, 0)).toBe(false);
  });

  it('garo wall blocks enemy bullets but not friendly ones', () => {
    const m = trainingMatch('garo');
    const p = m.player;
    p.yaw = 0; p.pitch = 0;
    m.update(1 / 60);
    m.abilities.use(p, 0);
    m.update(1 / 60);
    const o = p.eyePos();
    const d = { x: 0, y: 0, z: -1 };
    const enemyView = m.abilities.rayWalls(o, d, 50, 1);
    const friendView = m.abilities.rayWalls(o, d, 50, 0);
    expect(enemyView).not.toBeNull();
    expect(friendView).toBeNull();
  });

  it('noa beacon revives downed teammates in range', () => {
    const m = new Match({ mode: 'royale', players: 12, difficulty: 'normal', seed: 3, heroId: 'noa', playerName: 'T' });
    const mate = m.actors.find(a => a.team === 0 && !a.isPlayer)!;
    for (const a of m.actors) { a.phase = 'ground'; }
    m.player.cd = [0, 0];
    mate.x = m.player.x + 3; mate.z = m.player.z; mate.y = m.player.y;
    mate.state = 'down'; mate.downHp = 80; mate.hp = 0;
    m.player.status.jam = 0;
    expect(m.abilities.use(m.player, 1)).toBe(true);
    expect(mate.state).toBe('alive');
    expect(mate.hp).toBeGreaterThan(0);
  });
});
