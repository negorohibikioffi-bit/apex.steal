import { it, expect } from 'vitest';
import { Match } from '../src/sim/match';
import { AIBrain } from '../src/sim/ai';

it('AI health across seeds (stuck, zone deaths, abilities, fights)', () => {
  const rows: string[] = [];
  let totalStuck = 0;
  for (const seed of [101, 202, 303, 404, 505, 606]) {
    const m = new Match({ mode: 'royale', players: 18, difficulty: 'normal', seed, heroId: 'mio', playerName: 'T' });
    m.player.isPlayer = false; m.player.ai = new AIBrain(m.player, m, 'normal');
    let picks = 0, abil = 0, zoneDeaths = 0, kills = 0, revives = 0;
    m.bus.on('pickup', () => picks++); m.bus.on('ability', () => abil++); m.bus.on('revive', () => revives++);
    m.bus.on('kill', e => { kills++; if (e.source === 'zone') zoneDeaths++; });
    const last = new Map<number, { x: number; z: number }>();
    let stuck = 0, t = 0, sampleT = 20;
    while (t < 1200 && m.state !== 'ended') {
      m.update(1 / 30); t += 1 / 30;
      if (t > sampleT) {
        sampleT += 20;
        if (t > 60 && m.zone!.r > 40) for (const a of m.actors) {
          if (a.state !== 'alive' || a.phase !== 'ground') continue;
          const l = last.get(a.id);
          const mode = (a.ai as any).mode;
          if (l && Math.hypot(a.x - l.x, a.z - l.z) < 2.0 && mode !== 'heal' && mode !== 'revive' && mode !== 'cover' && mode !== 'engage' && a.reloadT <= 0) stuck++;
        }
        for (const a of m.actors) last.set(a.id, { x: a.x, z: a.z });
      }
    }
    totalStuck += stuck;
    rows.push(`seed ${seed}: ${t.toFixed(0)}s ended=${m.state === 'ended'} kills=${kills} zoneDeaths=${zoneDeaths} picks=${picks} abilities=${abil} revives=${revives} stuckSamples=${stuck} alive=${m.aliveCount()}`);
  }
  console.log(rows.join('\n'));
  expect(totalStuck).toBeLessThan(120); // 20秒間ほぼ動かないAIの延べ数 (待機・追従を含む)
}, 120000);
