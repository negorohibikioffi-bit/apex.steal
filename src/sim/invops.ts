import { WEAPONS } from '../data/weapons';
import { ATTACH_BY_ID, canAttach } from '../data/attachments';
import { ARMOR_SHIELD, HEALS, type LootItem, type HealId, type Rarity } from '../data/items';
import { Actor } from './actor';
import { WeaponState, ammoCap, healCap, spareCap, attachmentUpgrade } from './gear';

export interface LootSink { dropItem(item: LootItem, x: number, y: number, z: number): void }
export interface PickupResult { ok: boolean; msg: string; remaining?: LootItem | null }

/** アタッチメントを持っている武器へ自動装着 / 予備へ。置き換えた物は床に落とす */
function placeAttachment(a: Actor, id: string, sink: LootSink): PickupResult {
  const def = ATTACH_BY_ID[id];
  const order = [a.weapons[a.slot], a.weapons[1 - a.slot]].filter((w): w is WeaponState => !!w);
  // まず「新規/上位」で装着できる武器を探す
  for (const w of order) {
    const st = attachmentUpgrade(w, id);
    if (st === 'new' || st === 'upgrade') {
      const r = w.attach(id);
      if (r.ok) {
        if (r.replaced) sink.dropItem({ kind: 'attach', id: r.replaced, qty: 1, tier: ATTACH_BY_ID[r.replaced].tier }, a.x, a.y + 0.4, a.z);
        if (r.overflow > 0) a.inv.ammo[w.def.ammo] += r.overflow;
        return { ok: true, msg: `${def.name} を ${w.def.name} に装着` };
      }
    }
  }
  const compatible = order.some(w => canAttach(w.def, def));
  if (a.inv.spare.length < spareCap(a.inv)) {
    a.inv.spare.push(id);
    return { ok: true, msg: `${def.name} を所持品へ${compatible ? '' : ' (対応武器なし)'}` };
  }
  return { ok: false, msg: '所持品がいっぱいです' };
}

/** 地上アイテムを拾う。ammo などは一部だけ拾える場合 remaining を返す */
export function pickup(a: Actor, item: LootItem, sink: LootSink): PickupResult {
  switch (item.kind) {
    case 'weapon': {
      const def = WEAPONS[item.id];
      const ws = new WeaponState(item.id, item.attach ?? {}, item.qty);
      const empty = a.weapons.findIndex(w => !w);
      if (empty >= 0) {
        a.weapons[empty] = ws;
        if (empty === a.slot || !a.weapon) { a.slot = empty; a.switchT = ws.stats.switchTime; }
        absorbSpare(a, ws);
        return { ok: true, msg: `${def.name} を入手` };
      }
      const cur = a.weapons[a.slot]!;
      // 持っている武器を落として入れ替える
      sink.dropItem({ kind: 'weapon', id: cur.def.id, qty: cur.mag, tier: weaponTierOf(cur), attach: { ...cur.att } as Record<string, string> }, a.x, a.y + 0.4, a.z);
      a.weapons[a.slot] = ws;
      a.switchT = ws.stats.switchTime; a.reloadT = 0;
      absorbSpare(a, ws);
      return { ok: true, msg: `${def.name} に持ち替え` };
    }
    case 'ammo': {
      const type = item.id as keyof typeof a.inv.ammo;
      const cap = ammoCap(a.inv, type);
      const room = cap - a.inv.ammo[type];
      if (room <= 0) return { ok: false, msg: '弾薬がいっぱいです' };
      const take = Math.min(room, item.qty);
      a.inv.ammo[type] += take;
      return { ok: true, msg: `弾薬 +${take}`, remaining: take < item.qty ? { ...item, qty: item.qty - take } : null };
    }
    case 'heal': {
      const id = item.id as HealId;
      const room = healCap(a.inv, id) - a.inv.heals[id];
      if (room <= 0) return { ok: false, msg: `${HEALS[id].name} はこれ以上持てません` };
      const take = Math.min(room, item.qty);
      a.inv.heals[id] += take;
      return { ok: true, msg: `${HEALS[id].name} ×${take}`, remaining: take < item.qty ? { ...item, qty: item.qty - take } : null };
    }
    case 'attach': return placeAttachment(a, item.id, sink);
    case 'armor': {
      if (item.tier <= a.inv.armor) return { ok: false, msg: '今の防具の方が優秀です' };
      const old = a.inv.armor;
      const oldMax = ARMOR_SHIELD[old];
      a.inv.armor = item.tier;
      a.shield = Math.min(ARMOR_SHIELD[item.tier], a.shield + (ARMOR_SHIELD[item.tier] - oldMax));
      if (old > 0) sink.dropItem({ kind: 'armor', id: 'armor', qty: 1, tier: old as Rarity }, a.x, a.y + 0.4, a.z);
      return { ok: true, msg: 'アーマーを換装' };
    }
    case 'helmet': {
      if (item.tier <= a.inv.helmet) return { ok: false, msg: '今のヘルメットの方が優秀です' };
      const old = a.inv.helmet;
      a.inv.helmet = item.tier;
      if (old > 0) sink.dropItem({ kind: 'helmet', id: 'helmet', qty: 1, tier: old as Rarity }, a.x, a.y + 0.4, a.z);
      return { ok: true, msg: 'ヘルメットを換装' };
    }
    case 'pack': {
      if (item.tier <= a.inv.pack) return { ok: false, msg: '今のバックパックの方が大きいです' };
      const old = a.inv.pack;
      a.inv.pack = item.tier;
      if (old > 0) sink.dropItem({ kind: 'pack', id: 'pack', qty: 1, tier: old as Rarity }, a.x, a.y + 0.4, a.z);
      return { ok: true, msg: 'バックパックを換装' };
    }
  }
}

export function weaponTierOf(w: WeaponState): Rarity {
  let t = 1;
  for (const id of Object.values(w.att)) if (id) t = Math.max(t, ATTACH_BY_ID[id].tier);
  return Math.min(4, t) as Rarity;
}

/** 新しい武器に、所持品の予備アタッチメントを自動装着 */
function absorbSpare(a: Actor, w: WeaponState): void {
  for (const id of [...a.inv.spare]) {
    const st = attachmentUpgrade(w, id);
    if (st === 'new' || st === 'upgrade') {
      const r = w.attach(id);
      if (r.ok) {
        a.inv.spare.splice(a.inv.spare.indexOf(id), 1);
        if (r.replaced) a.inv.spare.push(r.replaced);
        if (r.overflow > 0) a.inv.ammo[w.def.ammo] += r.overflow;
      }
    }
  }
}

/** インベントリUIからの操作 */
export function equipSpare(a: Actor, spareIndex: number, weaponSlot: number): boolean {
  const id = a.inv.spare[spareIndex];
  const w = a.weapons[weaponSlot];
  if (!id || !w) return false;
  const r = w.attach(id);
  if (!r.ok) return false;
  a.inv.spare.splice(spareIndex, 1);
  if (r.replaced) a.inv.spare.push(r.replaced);
  if (r.overflow > 0) a.inv.ammo[w.def.ammo] += r.overflow;
  return true;
}
export function detachToSpare(a: Actor, weaponSlot: number, slot: 'scope' | 'barrel' | 'mag' | 'stock'): boolean {
  const w = a.weapons[weaponSlot];
  if (!w || !w.att[slot] || a.inv.spare.length >= spareCap(a.inv)) return false;
  const r = w.detach(slot);
  if (!r.id) return false;
  a.inv.spare.push(r.id);
  if (r.overflow > 0) a.inv.ammo[w.def.ammo] += r.overflow;
  return true;
}
export function dropSpare(a: Actor, spareIndex: number, sink: LootSink): boolean {
  const id = a.inv.spare[spareIndex];
  if (!id) return false;
  a.inv.spare.splice(spareIndex, 1);
  sink.dropItem({ kind: 'attach', id, qty: 1, tier: ATTACH_BY_ID[id].tier }, a.x, a.y + 0.4, a.z);
  return true;
}
export function dropWeapon(a: Actor, weaponSlot: number, sink: LootSink): boolean {
  const w = a.weapons[weaponSlot];
  if (!w) return false;
  sink.dropItem({ kind: 'weapon', id: w.def.id, qty: w.mag, tier: weaponTierOf(w), attach: { ...w.att } as Record<string, string> }, a.x, a.y + 0.4, a.z);
  a.weapons[weaponSlot] = null;
  if (weaponSlot === a.slot) { const other = a.weapons[1 - weaponSlot] ? 1 - weaponSlot : weaponSlot; a.slot = other; }
  return true;
}
export function dropAmmo(a: Actor, type: keyof Actor['inv']['ammo'], sink: LootSink): boolean {
  const n = a.inv.ammo[type];
  if (n <= 0) return false;
  a.inv.ammo[type] = 0;
  sink.dropItem({ kind: 'ammo', id: type, qty: n, tier: 1 }, a.x, a.y + 0.4, a.z);
  return true;
}
export function dropHeal(a: Actor, id: HealId, sink: LootSink): boolean {
  const n = a.inv.heals[id];
  if (n <= 0) return false;
  a.inv.heals[id] = 0;
  sink.dropItem({ kind: 'heal', id, qty: n, tier: 1 }, a.x, a.y + 0.4, a.z);
  return true;
}

/** 死亡時の全所持品ドロップ */
export function dropAll(a: Actor, sink: LootSink): void {
  for (const w of a.weapons) {
    if (w && w.def.id !== 'metronome') sink.dropItem({ kind: 'weapon', id: w.def.id, qty: w.mag, tier: weaponTierOf(w), attach: { ...w.att } as Record<string, string> }, a.x, a.y + 0.4, a.z);
  }
  for (const t of Object.keys(a.inv.ammo) as (keyof Actor['inv']['ammo'])[]) {
    if (a.inv.ammo[t] > 0) sink.dropItem({ kind: 'ammo', id: t, qty: a.inv.ammo[t], tier: 1 }, a.x, a.y + 0.4, a.z);
  }
  for (const id of Object.keys(a.inv.heals) as HealId[]) {
    if (a.inv.heals[id] > 0) sink.dropItem({ kind: 'heal', id, qty: a.inv.heals[id], tier: id === 'kit' || id === 'battery' ? 3 : 1 }, a.x, a.y + 0.4, a.z);
  }
  for (const id of a.inv.spare) sink.dropItem({ kind: 'attach', id, qty: 1, tier: ATTACH_BY_ID[id].tier }, a.x, a.y + 0.4, a.z);
  if (a.inv.armor > 0) sink.dropItem({ kind: 'armor', id: 'armor', qty: 1, tier: a.inv.armor as Rarity }, a.x, a.y + 0.4, a.z);
  if (a.inv.helmet > 0) sink.dropItem({ kind: 'helmet', id: 'helmet', qty: 1, tier: a.inv.helmet as Rarity }, a.x, a.y + 0.4, a.z);
  if (a.inv.pack > 0) sink.dropItem({ kind: 'pack', id: 'pack', qty: 1, tier: a.inv.pack as Rarity }, a.x, a.y + 0.4, a.z);
}
