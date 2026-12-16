import { HEROES, type Palette } from './characters';
import { RNG } from '../core/rng';
import type { Rarity } from './items';

export type RewardType = 'skin' | 'banner' | 'color' | 'charm';
export interface RewardDef {
  id: string;
  type: RewardType;
  name: string;
  rarity: Rarity;
  hero?: string;                      // スキンの対象キャラ
  palette?: Partial<Palette>;         // スキン: パレット上書き
  colors?: [string, string, string];  // バナー/カラー用
  pattern?: 'stripe' | 'wave' | 'grid' | 'burst' | 'plain';
}

const SKIN_NAMES: [string, string, Rarity, (p: Palette) => Partial<Palette>][] = [
  ['ミッドナイト', 'midnight', 2, p => ({ primary: dim(p.primary, 0.45), secondary: 0x090b14, accent: p.glow })],
  ['サンライズ', 'sunrise', 2, p => ({ primary: 0xffa05a, secondary: 0x3a1f2c, accent: 0xfff0a0, glow: 0xffd070 })],
  ['プリズム', 'prism', 3, p => ({ primary: 0xe8f4ff, secondary: 0x3b3f6b, accent: 0xff7ad9, glow: 0x7affea })],
  ['ゴールドエコー', 'goldecho', 4, p => ({ primary: 0xf2c04a, secondary: 0x2b2210, accent: 0xffffff, glow: 0xffe28a })],
];
function dim(c: number, f: number) {
  const r = ((c >> 16) & 255) * f, g = ((c >> 8) & 255) * f, b = (c & 255) * f;
  return (Math.round(r) << 16) | (Math.round(g) << 8) | Math.round(b);
}

export const REWARDS: RewardDef[] = [];
for (const h of HEROES) {
  for (const [name, key, rarity, fn] of SKIN_NAMES) {
    REWARDS.push({ id: `skin_${h.id}_${key}`, type: 'skin', name: `${h.name}「${name}」`, rarity, hero: h.id, palette: fn(h.palette) });
  }
}
const BANNERS: [string, Rarity, [string, string, string], RewardDef['pattern']][] = [
  ['リフトの夜明け', 1, ['#16324a', '#38e8ff', '#0b1220'], 'stripe'],
  ['ネオンウェーブ', 1, ['#2a1840', '#ff7ad9', '#0b1220'], 'wave'],
  ['グリッドライン', 1, ['#1b2a1f', '#4fd18b', '#0b1220'], 'grid'],
  ['サンセットドライブ', 2, ['#3a1f2c', '#ffa05a', '#14101a'], 'wave'],
  ['ディープエコー', 2, ['#0e1a3a', '#6aa6ff', '#060a14'], 'stripe'],
  ['エメラルドパルス', 2, ['#0f2a24', '#43ffb5', '#050e0c'], 'burst'],
  ['アメジストバースト', 3, ['#26144a', '#b66bff', '#0a0618'], 'burst'],
  ['クリムゾンコード', 3, ['#3a1018', '#ff5d5d', '#12060a'], 'grid'],
  ['ゴールデンアワー', 4, ['#3a2a0a', '#ffc43d', '#120d03'], 'burst'],
  ['シンフォニー', 4, ['#101a3a', '#ffffff', '#38e8ff'], 'wave'],
];
for (const [name, rarity, colors, pattern] of BANNERS) {
  REWARDS.push({ id: `banner_${REWARDS.length}`, type: 'banner', name: `バナー「${name}」`, rarity, colors, pattern });
}
const COLORS: [string, Rarity, string][] = [
  ['シアン', 1, '#38e8ff'], ['アンバー', 1, '#ffb347'], ['ライム', 1, '#b6ff5a'], ['マゼンタ', 2, '#ff4fd8'],
  ['バイオレット', 2, '#a77bff'], ['コーラル', 2, '#ff7a6a'], ['ホワイト', 3, '#ffffff'], ['ゴールド', 4, '#ffd24a'],
];
for (const [name, rarity, c] of COLORS) {
  REWARDS.push({ id: `color_${REWARDS.length}`, type: 'color', name: `トレーサー「${name}」`, rarity, colors: [c, c, c] });
}
export const REWARD_BY_ID: Record<string, RewardDef> = Object.fromEntries(REWARDS.map(r => [r.id, r]));

export const RARITY_WEIGHTS: Record<Rarity, number> = { 1: 58, 2: 29, 3: 10, 4: 3 };
export const CAPSULE_SIZE = 3;
export const PITY_LEGEND = 25; // 25個連続でレジェンドが出なければ次のカプセルで確定

export interface RollOptions { pityCounter: number; fixed?: Rarity[] }
export interface RollResult { items: string[]; pityCounter: number; rarities: Rarity[] }

/**
 * カプセル1個の抽選。3個のアイテムを返し、1個以上はレア以上を保証する。
 * fixed を渡すと演出確認用の固定結果(通常抽選とは別扱い・呼び出し側で保存しない)。
 */
export function rollCapsule(rng: RNG, opt: RollOptions): RollResult {
  const rarities: Rarity[] = [];
  if (opt.fixed) {
    rarities.push(...opt.fixed);
  } else {
    for (let i = 0; i < CAPSULE_SIZE; i++) {
      rarities.push(rng.weighted([1, 2, 3, 4] as Rarity[], r => RARITY_WEIGHTS[r]));
    }
    if (!rarities.some(r => r >= 2)) rarities[rng.int(0, CAPSULE_SIZE - 1)] = 2;
    if (opt.pityCounter + 1 >= PITY_LEGEND && !rarities.includes(4)) rarities[rng.int(0, CAPSULE_SIZE - 1)] = 4;
  }
  rarities.sort((a, b) => a - b); // 低レアから順に表示 → 最後が目玉
  const items = rarities.map(r => {
    const pool = REWARDS.filter(x => x.rarity === r);
    return rng.pick(pool).id;
  });
  const hasLegend = rarities.includes(4);
  return { items, rarities, pityCounter: hasLegend ? 0 : opt.pityCounter + 1 };
}

export const DUPLICATE_DUST: Record<Rarity, number> = { 1: 10, 2: 25, 3: 60, 4: 150 };
export const DUST_PER_CAPSULE = 100;
