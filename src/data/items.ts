import type { AmmoType } from './weapons';

export type Rarity = 1 | 2 | 3 | 4;
export const RARITY_INFO: Record<Rarity, { name: string; color: string; css: string }> = {
  1: { name: 'コモン', color: '#cfd8e3', css: 'common' },
  2: { name: 'レア', color: '#4aa8ff', css: 'rare' },
  3: { name: 'エピック', color: '#b66bff', css: 'epic' },
  4: { name: 'レジェンド', color: '#ffc43d', css: 'legend' },
};

export type HealId = 'patch' | 'kit' | 'cell' | 'battery';
export interface HealDef {
  id: HealId; name: string; useTime: number; hp: number; shield: number; stack: number; desc: string; color: string; key: number;
}
export const HEALS: Record<HealId, HealDef> = {
  patch: { id: 'patch', name: 'パッチ', useTime: 3.0, hp: 25, shield: 0, stack: 5, desc: '体力+25', color: '#58e08a', key: 4 },
  kit: { id: 'kit', name: 'メディキット', useTime: 7.0, hp: 100, shield: 0, stack: 2, desc: '体力全回復', color: '#3cff9e', key: 5 },
  cell: { id: 'cell', name: 'シールドセル', useTime: 3.0, hp: 0, shield: 25, stack: 5, desc: 'シールド+25', color: '#4aa8ff', key: 6 },
  battery: { id: 'battery', name: 'シールドバッテリー', useTime: 5.0, hp: 0, shield: 9999, stack: 2, desc: 'シールド全回復', color: '#7ad0ff', key: 7 },
};

/** 防具(シールド)ティア: シールド容量 */
export const ARMOR_SHIELD = [0, 50, 75, 100, 125];
export const ARMOR_NAMES = ['なし', 'ライトアーマー', 'ミディアムアーマー', 'ヘビーアーマー', 'レジェンドアーマー'];
/** ヘルメット: ヘッドショット軽減率 */
export const HELMET_REDUCE = [0, 0.1, 0.2, 0.3, 0.4];
export const HELMET_NAMES = ['なし', 'ライトヘルム', 'ミディアムヘルム', 'ヘビーヘルム', 'レジェンドヘルム'];
/** バックパック: 回復アイテムと予備弾の上限倍率、アタッチメント保持数 */
export const PACK_NAMES = ['なし', 'ミニパック', 'ミディアムパック', 'ラージパック', 'レジェンドパック'];
export const PACK_HEAL_MUL = [1, 1.2, 1.5, 1.8, 2.2];
export const PACK_AMMO_MUL = [1, 1.3, 1.7, 2.1, 2.6];
export const PACK_ATTACH_SLOTS = [2, 4, 6, 8, 10];

export const AMMO_STACK_BASE: Record<AmmoType, number> = { light: 120, heavy: 100, shell: 36, sniper: 30, energy: 90 };
export const AMMO_PICKUP: Record<AmmoType, number> = { light: 30, heavy: 24, shell: 8, sniper: 8, energy: 24 };

export type LootKind = 'weapon' | 'ammo' | 'heal' | 'attach' | 'armor' | 'helmet' | 'pack';
export interface LootItem {
  kind: LootKind;
  id: string;        // weapon id / ammo type / heal id / attachment id / tier string
  qty: number;
  tier: Rarity;      // 見た目のレアリティ
  attach?: Record<string, string>; // 武器に最初から付いているアタッチメント
}

export function lootLabel(it: LootItem, names: { weapon: (id: string) => string; attach: (id: string) => string; ammo: (id: string) => string }): string {
  switch (it.kind) {
    case 'weapon': return names.weapon(it.id);
    case 'ammo': return `${names.ammo(it.id)} ×${it.qty}`;
    case 'heal': return `${HEALS[it.id as HealId].name} ×${it.qty}`;
    case 'attach': return names.attach(it.id);
    case 'armor': return `${ARMOR_NAMES[it.tier]}`;
    case 'helmet': return `${HELMET_NAMES[it.tier]}`;
    case 'pack': return `${PACK_NAMES[it.tier]}`;
  }
}
