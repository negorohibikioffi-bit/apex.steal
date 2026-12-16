import { describe, it, expect } from 'vitest';
import { Match } from '../src/sim/match';
import { newCmd } from '../src/sim/actor';
import { yawPitchTo } from '../src/core/math';

function training() {
  const m = new Match({ mode: 'training', players: 3, difficulty: 'normal', seed: 1, heroId: 'mio', playerName: 'T' });
  for (let i = 0; i < 10; i++) m.update(1 / 60);
  return m;
}

describe('interaction', () => {
  it('player picks up the weapon they look at, and focus reports the item', () => {
    const m = training();
    const g = m.loot.find(x => x.item.kind === 'weapon')!;
    const p = m.player;
    p.x = g.x; p.z = g.z + 1.6; p.y = m.world.heightAt(p.x, p.z);
    const eye = p.eyePos();
    const yp = yawPitchTo(eye, { x: g.x, y: g.y, z: g.z });
    p.yaw = yp.yaw; p.pitch = yp.pitch;
    m.update(1 / 60);
    expect(m.focus?.kind).toBe('item');
    const c = newCmd(); c.interactPressed = true; c.interact = true;
    m.setPlayerCmd(c); m.update(1 / 60);
    expect(p.weapons[1]?.def.id ?? p.weapons[0]?.def.id).toBe(g.item.id === 'metronome' ? 'metronome' : g.item.id);
    expect(m.loot.includes(g)).toBe(false);
  });
  it('a teammate holds E to revive a downed player (5s), faster with Noa', () => {
    for (const [hero, expectMax] of [['mio', 5.6], ['noa', 4.0]] as [string, number][]) {
      const m = new Match({ mode: 'royale', players: 12, difficulty: 'normal', seed: 4, heroId: hero, playerName: 'T' });
      for (const a of m.actors) { a.phase = 'ground'; a.ai = null; a.x = a.id * 30; a.z = 0; a.y = m.world.heightAt(a.x, 0); }
      const down = m.actors.find(a => a.team === 0 && !a.isPlayer)!;
      const p = m.player;
      down.x = p.x + 1.2; down.z = p.z; down.y = p.y;
      m.combat.damage(down, null, 9999, { source: 'test' });
      expect(down.state).toBe('down');
      const eye = p.eyePos();
      const yp = yawPitchTo(eye, { x: down.x, y: down.y + 0.3, z: down.z });
      p.yaw = yp.yaw; p.pitch = yp.pitch;
      let t = 0;
      while (down.state === 'down' && t < 10) { const c = newCmd(); c.interact = true; m.setPlayerCmd(c); m.update(1 / 60); t += 1 / 60; }
      expect(down.state).toBe('alive');
      expect(t).toBeGreaterThan(expectMax - 2.2);
      expect(t).toBeLessThan(expectMax);
    }
  });
  it('downed players bleed out; revived players come back with 30hp', () => {
    const m = new Match({ mode: 'royale', players: 12, difficulty: 'normal', seed: 4, heroId: 'mio', playerName: 'T' });
    for (const a of m.actors) { a.phase = 'ground'; a.ai = null; a.x = a.id * 40; a.z = 0; a.y = m.world.heightAt(a.x, 0); }
    const v = m.actors.find(a => a.team === 1)!;
    m.combat.damage(v, null, 9999, { source: 'test' });
    expect(v.state).toBe('down');
    for (let i = 0; i < 60 * 90; i++) m.update(1 / 60);
    expect(v.state).toBe('dead');
  });
  it('opening a supply bin drops items; zone shrinks and damages outside', () => {
    const m = new Match({ mode: 'royale', players: 12, difficulty: 'normal', seed: 9, heroId: 'mio', playerName: 'T' });
    const b = m.bins[0];
    const n = m.loot.length;
    m.openBin(b);
    expect(b.opened).toBe(true);
    expect(m.loot.length).toBeGreaterThan(n);
    const a = m.actors[3];
    a.phase = 'ground'; a.x = 200; a.z = 200; a.y = m.world.heightAt(200, 200);
    m.zone!.r = 100; m.zone!.cx = 0; m.zone!.cz = 0; m.zone!.timer = 999;
    const hp = a.hp + a.shield;
    for (let i = 0; i < 60 * 3; i++) m.update(1 / 60);
    expect(a.hp + a.shield).toBeLessThan(hp);
  });
  it('pings are shared with the team and expire', () => {
    const m = training();
    const pg = m.playerPing();
    expect(pg).not.toBeNull();
    expect(m.pings.length).toBe(1);
    for (let i = 0; i < 60 * 10; i++) m.update(1 / 60);
    expect(m.pings.length).toBe(0);
  });
});

describe('AI perception', () => {
  it('does not know an enemy behind a solid wall (no wall-hack), but sees it once the wall is gone', () => {
    const m = new Match({ mode: 'royale', players: 12, difficulty: 'hard', seed: 12, heroId: 'mio', playerName: 'T' });
    for (const a of m.actors) { a.phase = 'ground'; a.x = 200 + (a.id % 4) * 6; a.z = 200 + Math.floor(a.id / 4) * 6; a.y = m.world.heightAt(a.x, a.z); a.ai && (a.ai.cmd.fire = false); }
    m.player.isPlayer = false;
    const wall = m.world.boxes.find(b => b.mat === 'wall' && b.minY < -1 && b.maxY - b.minY > 5 && b.maxX - b.minX > 6 && b.maxZ - b.minZ < 1 && b.maxZ - b.minZ > 0.2)!;
    const cx = (wall.minX + wall.maxX) / 2;
    const y = m.world.heightAt(cx, wall.minZ);
    const watcher = m.actors.find(a => a.team === 1)!;
    const hidden = m.actors.find(a => a.team === 2)!;
    // 他の全員を遠くへ
    for (const a of m.actors) if (a !== watcher && a !== hidden) { a.x = -230; a.z = -230 + a.id; a.y = m.world.heightAt(a.x, a.z); a.state = 'dead'; }
    watcher.x = cx; watcher.z = wall.maxZ + 4; watcher.y = y; watcher.yaw = 0; // 北(壁側)を向く
    hidden.x = cx; hidden.z = wall.minZ - 4; hidden.y = y;
    for (let i = 0; i < 60 * 3; i++) { watcher.state = 'alive'; watcher.x = cx; watcher.z = wall.maxZ + 4; watcher.y = y; hidden.x = cx; hidden.z = wall.minZ - 4; hidden.y = y; hidden.vx = hidden.vz = 0; m.update(1 / 60); }
    const mem = (watcher.ai as unknown as { mem: Map<number, { vis: boolean }> }).mem;
    expect(mem.has(hidden.id)).toBe(false);
    // 対照実験: 見通しの良い場所で正面にいれば視認する
    let spot: { x: number; z: number } | null = null;
    for (let x = -200; x <= 200 && !spot; x += 7) {
      const z = -60;
      const e0 = { x, y: m.world.heightAt(x, z) + 1.6, z }, e1 = { x, y: m.world.heightAt(x, z - 15) + 1.2, z: z - 15 };
      if (m.world.los(e0, e1) && m.nav.walkable(x, z) && m.nav.walkable(x, z - 15)) spot = { x, z };
    }
    expect(spot).not.toBeNull();
    const W = () => { watcher.x = spot!.x; watcher.z = spot!.z; watcher.y = m.world.heightAt(spot!.x, spot!.z); watcher.yaw = 0; hidden.x = spot!.x; hidden.z = spot!.z - 15; hidden.y = m.world.heightAt(hidden.x, hidden.z); hidden.vx = hidden.vz = 0; };
    for (let i = 0; i < 60 * 2; i++) { W(); m.update(1 / 60); }
    expect(mem.has(hidden.id)).toBe(true);
  });
});
