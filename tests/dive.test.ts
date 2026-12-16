import { it, expect } from 'vitest';
import { Match } from '../src/sim/match';

it('player can jump from the ship and land safely for many seeds', () => {
  const bad: string[] = [];
  for (let seed = 1; seed <= 25; seed++) {
    const m = new Match({ mode: 'royale', players: 18, difficulty: 'normal', seed, heroId: 'mio', playerName: 'T' });
    let t = 0;
    while (t < 1) { m.update(1 / 30); t += 1 / 30; }
    m.playerJump();
    let landedAt = -1;
    for (let i = 0; i < 30 * 40; i++) {
      m.update(1 / 30);
      if (m.player.phase === 'ground') { landedAt = m.time; break; }
    }
    const p = m.player;
    const gy = m.world.groundAt(p.x, p.z, p.y + 0.6, p.r, 0.6);
    if (landedAt < 0 || p.y - gy > 3 || !Number.isFinite(p.y)) bad.push(`seed ${seed}: phase=${p.phase} y=${p.y.toFixed(1)} gy=${gy.toFixed(1)} x=${p.x.toFixed(0)} z=${p.z.toFixed(0)}`);
  }
  console.log(bad.join('\n') || 'all ok');
  expect(bad).toEqual([]);
}, 60000);
