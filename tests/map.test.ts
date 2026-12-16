import { describe, it, expect } from 'vitest';
import { buildMainMap } from '../src/sim/mapgen';

describe('map', () => {
  const m = buildMainMap();
  it('builds with plenty of colliders and loot', () => {
    console.log('boxes', m.world.boxes.length, 'loot', m.loot.length, 'bins', m.bins.length, 'props', m.props.length);
    expect(m.world.boxes.length).toBeGreaterThan(500);
    expect(m.loot.length).toBeGreaterThan(200);
  });
  it('loot is not inside solid boxes', () => {
    let bad = 0;
    for (const l of m.loot) {
      const list = m.world.query(l.x, l.z, l.x, l.z);
      for (const b of list) if (l.x > b.minX && l.x < b.maxX && l.z > b.minZ && l.z < b.maxZ && l.y > b.minY && l.y < b.maxY) bad++;
    }
    expect(bad).toBe(0);
  });
});
