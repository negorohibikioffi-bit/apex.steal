import { WEAPONS, type AmmoType, type WeaponDef, type AttachSlot } from '../data/weapons';
import { computeStats, ATTACH_BY_ID, canAttach, type AttachSet, type FinalWeaponStats } from '../data/attachments';
import {
  AMMO_STACK_BASE, HEALS, PACK_AMMO_MUL, PACK_HEAL_MUL, PACK_ATTACH_SLOTS, type HealId,
} from '../data/items';

export interface Inventory {
  ammo: Record<AmmoType, number>;
  heals: Record<HealId, number>;
  spare: string[];
  armor: number;   // 0-4
  helmet: number;  // 0-4
  pack: number;    // 0-4
}

export function newInventory(): Inventory {
  return {
    ammo: { light: 0, heavy: 0, shell: 0, sniper: 0, energy: 0 },
    heals: { patch: 0, kit: 0, cell: 0, battery: 0 },
    spare: [], armor: 0, helmet: 0, pack: 0,
  };
}
export const ammoCap = (inv: Inventory, t: AmmoType) => Math.round(AMMO_STACK_BASE[t] * PACK_AMMO_MUL[inv.pack]);
export const healCap = (inv: Inventory, id: HealId) => Math.floor(HEALS[id].stack * PACK_HEAL_MUL[inv.pack]);
export const spareCap = (inv: Inventory) => PACK_ATTACH_SLOTS[inv.pack];

export class WeaponState {
  def: WeaponDef;
  att: AttachSet;
  mag: number;
  stats: FinalWeaponStats;
  constructor(id: string, att: AttachSet = {}, mag?: number) {
    this.def = WEAPONS[id];
    this.att = {};
    for (const [slot, aid] of Object.entries(att)) {
      const a = ATTACH_BY_ID[aid as string];
      if (a && canAttach(this.def, a) && a.slot === slot) this.att[slot as AttachSlot] = aid;
    }
    this.stats = computeStats(this.def, this.att);
    this.mag = Math.min(mag ?? this.stats.mag, this.stats.mag);
  }
  recompute(): void {
    this.stats = computeStats(this.def, this.att);
    if (this.mag > this.stats.mag) this.mag = this.stats.mag;
  }
  /** 装着。置き換えられた旧アタッチメントIDを返す */
  attach(id: string): { ok: boolean; replaced?: string; overflow: number } {
    const a = ATTACH_BY_ID[id];
    if (!a || !canAttach(this.def, a)) return { ok: false, overflow: 0 };
    const replaced = this.att[a.slot];
    this.att[a.slot] = id;
    const before = this.mag;
    this.recompute();
    return { ok: true, replaced, overflow: Math.max(0, before - this.mag) };
  }
  detach(slot: AttachSlot): { id?: string; overflow: number } {
    const id = this.att[slot];
    if (!id) return { overflow: 0 };
    delete this.att[slot];
    const before = this.mag;
    this.recompute();
    return { id, overflow: Math.max(0, before - this.mag) };
  }
}

/** この武器にとってアタッチメントが「現在より良いか」(ティア比較) */
export function attachmentUpgrade(w: WeaponState, attId: string): 'new' | 'upgrade' | 'same' | 'worse' | 'incompatible' {
  const a = ATTACH_BY_ID[attId];
  if (!a || !canAttach(w.def, a)) return 'incompatible';
  const cur = w.att[a.slot];
  if (!cur) return 'new';
  const c = ATTACH_BY_ID[cur];
  if (a.tier > c.tier) return 'upgrade';
  if (a.tier === c.tier) return a.id === c.id ? 'same' : 'same';
  return 'worse';
}
