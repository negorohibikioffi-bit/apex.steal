import { describe, it, expect } from 'vitest';
import { Match } from '../src/sim/match';
import { AIBrain } from '../src/sim/ai';

function mk(seed: number, players = 18) {
  const m = new Match({ mode: 'royale', players, difficulty: 'hard', seed, heroId: 'mio', playerName: 'テスト' });
  m.player.isPlayer = false;
  m.player.ai = new AIBrain(m.player, m, 'hard');
  return m;
}

describe('headless match', () => {
  it('runs a full AI match without NaN and with progress', () => {
    const m = mk(11, 18);
    let t = 0;
    const log: string[] = [];
    let picks = 0; m.bus.on('pickup', () => picks++);
    let shots = 0, hits = 0; m.bus.on('gunshot', () => shots++); m.bus.on('damage', e => { if (e.attacker) hits++; });
    m.bus.on('kill', e => log.push(`${Math.round(m.time)}s ${e.attacker?.name ?? e.source} -> ${e.victim.name}`));
    const start = Date.now();
    let nextLog = 20;
    while (t < 900 && m.state !== 'ended') {
      m.update(1 / 30); t += 1 / 30;
      if (t > nextLog) {
        nextLog += 30;
        const modes: Record<string, number> = {};
        let outside = 0;
        for (const a of m.actors) if (a.state !== 'dead' && a.ai) { const k = a.phase === 'ground' ? (a.ai as any).mode : a.phase; modes[k] = (modes[k] ?? 0) + 1; if (m.zone!.outside(a.x, a.z)) outside++; }
        console.log(`t=${Math.round(t)} alive=${m.aliveCount()} zone=${m.zone!.phase}/${m.zone!.state} r=${m.zone!.r.toFixed(0)} outside=${outside}`, JSON.stringify(modes));
      }
    }
    const el = Date.now() - start;
    console.log('sim time', t.toFixed(0), 's real', el, 'ms state', m.state, 'alive', m.aliveCount(), 'teams', m.aliveTeams().length, 'zone', m.zone?.phase, m.zone?.state, m.zone?.r.toFixed(0));
    console.log(log.slice(0, 12).join('\n'));
    const modes: Record<string, number> = {};
    for (const a of m.actors) if (a.state !== 'dead' && a.ai) modes[(a.ai as any).mode] = (modes[(a.ai as any).mode] ?? 0) + 1;
    console.log('modes', JSON.stringify(modes), m.actors.filter(a=>a.state!=='dead').map(a => `${a.name}@${a.x.toFixed(0)},${a.z.toFixed(0)} hp${a.hp.toFixed(0)}`).join(' | '));
    for (const a of m.actors) {
      expect(Number.isFinite(a.x + a.y + a.z)).toBe(true);
    }
    const stuckInAir = m.actors.filter(a => a.state !== 'dead' && a.phase !== 'ground').length;
    expect(stuckInAir).toBe(0);
    const kills = m.actors.reduce((s, a) => s + a.kills, 0);
    console.log('picks', picks, 'shots', shots, 'hits', hits, 'kills', kills, 'loot', m.loot.length);
    expect(m.zone!.phase).toBeGreaterThanOrEqual(0);
  }, 120000);
});
