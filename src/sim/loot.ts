import { RNG } from '../core/rng';
import { WEAPON_LIST, AMMO_INFO, type AmmoType, type WeaponDef } from '../data/weapons';
import { ATTACHMENTS, canAttach } from '../data/attachments';
import { AMMO_PICKUP, type LootItem, type Rarity, type HealId } from '../data/items';

const RARITY_BY_TIER: Record<1 | 2 | 3, [number, number, number, number]> = {
  1: [70, 25, 5, 0], 2: [45, 35, 17, 3], 3: [20, 35, 32, 13],
};
const CAT_BY_TIER: Record<1 | 2 | 3, Record<string, number>> = {
  1: { weapon: 22, ammo: 26, heal: 24, attach: 14, armor: 8, helmet: 3, pack: 3 },
  2: { weapon: 22, ammo: 22, heal: 20, attach: 16, armor: 10, helmet: 6, pack: 4 },
  3: { weapon: 22, ammo: 18, heal: 17, attach: 18, armor: 12, helmet: 8, pack: 5 },
};

export function rollRarity(rng: RNG, tier: 1 | 2 | 3, bonus = 0): Rarity {
  const w = RARITY_BY_TIER[tier].slice() as number[];
  if (bonus) { w[0] *= 0.4; w[1] *= 1.0; w[2] *= 1.5 + bonus; w[3] *= 1.5 + bonus * 2; }
  const r = rng.weighted([0, 1, 2, 3], i => w[i]);
  return (r + 1) as Rarity;
}

export function randomAttachmentFor(rng: RNG, w: WeaponDef, maxTier: number): string | null {
  const pool = ATTACHMENTS.filter(a => canAttach(w, a) && a.tier <= maxTier);
  return pool.length ? rng.pick(pool).id : null;
}

export function rollWeapon(rng: RNG, rarity: Rarity): LootItem {
  const pool = WEAPON_LIST.filter(w => w.id !== 'metronome' || rng.chance(0.5));
  const def = rng.weighted(pool, w => w.spawnWeight);
  const attach: Record<string, string> = {};
  if (rarity >= 2) {
    const n = rarity - 1;
    for (let i = 0; i < n; i++) {
      const id = randomAttachmentFor(rng, def, rarity);
      if (!id) continue;
      const a = ATTACHMENTS.find(x => x.id === id)!;
      if (!attach[a.slot] && rng.chance(0.7)) attach[a.slot] = id;
    }
  }
  return { kind: 'weapon', id: def.id, qty: def.mag, tier: rarity, attach };
}

export function rollItem(rng: RNG, tier: 1 | 2 | 3, bonus = 0): LootItem {
  const cats = CAT_BY_TIER[tier];
  const cat = rng.weighted(Object.keys(cats), k => cats[k]);
  const rarity = rollRarity(rng, tier, bonus);
  switch (cat) {
    case 'weapon': return rollWeapon(rng, rarity);
    case 'ammo': {
      const type = rng.weighted(Object.keys(AMMO_INFO) as AmmoType[], t => ({ light: 35, heavy: 26, shell: 14, sniper: 9, energy: 16 }[t]));
      return { kind: 'ammo', id: type, qty: Math.round(AMMO_PICKUP[type] * (0.8 + rarity * 0.2)), tier: 1 };
    }
    case 'heal': {
      const id = rng.weighted(['patch', 'cell', 'kit', 'battery'] as HealId[], t => ({ patch: 40, cell: 30, kit: 14, battery: 14 }[t]));
      const qty = id === 'patch' || id === 'cell' ? rng.int(1, 3) : 1;
      return { kind: 'heal', id, qty, tier: id === 'kit' || id === 'battery' ? 3 : 1 };
    }
    case 'attach': {
      const pool = ATTACHMENTS.filter(a => a.tier <= rarity);
      return { kind: 'attach', id: rng.pick(pool).id, qty: 1, tier: Math.max(1, Math.min(rarity, 4)) as Rarity };
    }
    case 'armor': return { kind: 'armor', id: 'armor', qty: 1, tier: rarity };
    case 'helmet': return { kind: 'helmet', id: 'helmet', qty: 1, tier: rarity };
    default: return { kind: 'pack', id: 'pack', qty: 1, tier: Math.max(1, rarity - 0) as Rarity };
  }
}

/** 物資ビン用: 質が良めの3個 */
export function rollBin(rng: RNG, tier: 1 | 2 | 3): LootItem[] {
  const out: LootItem[] = [];
  const n = rng.int(2, 3);
  for (let i = 0; i < n; i++) out.push(rollItem(rng, tier, 0.5));
  return out;
}
