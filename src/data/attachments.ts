import type { AttachSlot, WeaponClass, WeaponDef } from './weapons';

export interface AttachMods {
  scopeZoom?: number;   // ADS倍率を置き換え
  magMul?: number;
  reloadMul?: number;
  spreadMul?: number;   // 腰撃ち拡散
  adsSpreadMul?: number;
  recoilMul?: number;
  adsTimeMul?: number;
  damageMul?: number;
  noiseMul?: number;
  tracerDim?: boolean;
  pierceAdd?: number;
  switchMul?: number;
}
export interface AttachmentDef {
  id: string;
  name: string;
  slot: AttachSlot;
  tier: 1 | 2 | 3 | 4;
  compat: WeaponClass[];
  mods: AttachMods;
  desc: string;
}

const ALL: WeaponClass[] = ['ar', 'smg', 'lmg', 'sg', 'dmr', 'sniper', 'pistol', 'energy'];
const MAGS: WeaponClass[] = ['ar', 'smg', 'lmg', 'sg', 'dmr', 'sniper', 'pistol', 'energy'];

export const ATTACHMENTS: AttachmentDef[] = [
  // スコープ
  { id: 'holo1', name: 'ホロサイト 1x', slot: 'scope', tier: 1, compat: ['ar', 'smg', 'lmg', 'pistol', 'energy', 'dmr'], mods: { scopeZoom: 1.5, adsTimeMul: 0.95 }, desc: '見やすいドット照準。' },
  { id: 'scope2', name: 'コンパクト 2x', slot: 'scope', tier: 2, compat: ['ar', 'smg', 'lmg', 'dmr', 'energy'], mods: { scopeZoom: 2.0 }, desc: '2倍の光学照準。' },
  { id: 'scope3', name: 'ズーム 3x', slot: 'scope', tier: 3, compat: ['ar', 'lmg', 'dmr', 'energy'], mods: { scopeZoom: 3.0, adsTimeMul: 1.08 }, desc: '3倍の光学照準。' },
  { id: 'scope4', name: 'スナイプ 4x', slot: 'scope', tier: 3, compat: ['dmr', 'sniper'], mods: { scopeZoom: 4.0, adsTimeMul: 1.1 }, desc: '4倍の長距離照準。' },
  { id: 'scope6', name: 'ロングレンズ 6x', slot: 'scope', tier: 4, compat: ['sniper'], mods: { scopeZoom: 6.0, adsTimeMul: 1.18 }, desc: '6倍の超長距離照準。' },
  // バレル
  { id: 'stab1', name: 'スタビライザー Ⅰ', slot: 'barrel', tier: 1, compat: ['ar', 'smg', 'lmg', 'dmr', 'pistol', 'energy'], mods: { recoilMul: 0.88, spreadMul: 0.95 }, desc: '反動を少し抑える。' },
  { id: 'stab2', name: 'スタビライザー Ⅱ', slot: 'barrel', tier: 3, compat: ['ar', 'smg', 'lmg', 'dmr', 'pistol', 'energy'], mods: { recoilMul: 0.74, spreadMul: 0.9 }, desc: '反動を大きく抑える。' },
  { id: 'suppressor', name: 'サプレッサー', slot: 'barrel', tier: 2, compat: ['ar', 'smg', 'dmr', 'sniper', 'pistol'], mods: { noiseMul: 0.35, tracerDim: true, damageMul: 0.96 }, desc: '発砲音と弾道を抑える。わずかに威力低下。' },
  { id: 'choke', name: 'チョーク', slot: 'barrel', tier: 2, compat: ['sg'], mods: { spreadMul: 0.7, adsSpreadMul: 0.7 }, desc: '散弾の広がりを絞る。' },
  { id: 'brake', name: 'リコイルブレーキ', slot: 'barrel', tier: 2, compat: ['lmg', 'sniper', 'sg'], mods: { recoilMul: 0.8 }, desc: '大口径向けの反動軽減。' },
  { id: 'lens', name: '共鳴レンズ', slot: 'barrel', tier: 3, compat: ['energy'], mods: { pierceAdd: 1, damageMul: 0.94 }, desc: '貫通数が増える。威力はやや低下。' },
  // マガジン
  { id: 'mag1', name: 'エクステンド Ⅰ', slot: 'mag', tier: 1, compat: MAGS, mods: { magMul: 1.25 }, desc: '装弾数 +25%。' },
  { id: 'mag2', name: 'エクステンド Ⅱ', slot: 'mag', tier: 2, compat: MAGS, mods: { magMul: 1.45 }, desc: '装弾数 +45%。' },
  { id: 'mag3', name: 'エクステンド Ⅲ', slot: 'mag', tier: 3, compat: MAGS, mods: { magMul: 1.65, reloadMul: 0.92 }, desc: '装弾数 +65%、リロードも速い。' },
  { id: 'quick', name: 'クイックマグ', slot: 'mag', tier: 4, compat: ['ar', 'smg', 'lmg', 'dmr', 'pistol', 'energy'], mods: { magMul: 1.3, reloadMul: 0.7 }, desc: '装弾数 +30%、リロード大幅短縮。' },
  // ストック
  { id: 'stock1', name: 'スタンダードストック', slot: 'stock', tier: 1, compat: ['ar', 'smg', 'lmg', 'dmr', 'sniper', 'sg'], mods: { adsTimeMul: 0.88, switchMul: 0.9 }, desc: 'ADSと持ち替えが速くなる。' },
  { id: 'stock2', name: 'スナイパーストック', slot: 'stock', tier: 3, compat: ['dmr', 'sniper', 'lmg'], mods: { adsTimeMul: 0.8, adsSpreadMul: 0.7, recoilMul: 0.92 }, desc: 'ADSが速く、拡散も小さい。' },
];
export const ATTACH_BY_ID: Record<string, AttachmentDef> = Object.fromEntries(ATTACHMENTS.map(a => [a.id, a]));

export function attachmentDef(id: string): AttachmentDef {
  const a = ATTACH_BY_ID[id];
  if (!a) throw new Error('unknown attachment ' + id);
  return a;
}

/** 装着可否の対応表判定。武器のスロット定義と互換クラスの両方を満たす必要がある。 */
export function canAttach(weapon: Pick<WeaponDef, 'cls' | 'slots'>, att: AttachmentDef): boolean {
  return weapon.slots.includes(att.slot) && att.compat.includes(weapon.cls);
}

export type AttachSet = Partial<Record<AttachSlot, string>>;

export interface FinalWeaponStats {
  mag: number; reload: number; reloadEmpty: number; damage: number; spreadHip: number; spreadAds: number;
  recoilV: number; recoilH: number; adsZoom: number; adsTime: number; noise: number; tracerDim: boolean;
  pierce: number; switchTime: number;
}

/** 武器本体 + アタッチメントから最終性能を算出 */
export function computeStats(def: WeaponDef, att: AttachSet): FinalWeaponStats {
  const s: FinalWeaponStats = {
    mag: def.mag, reload: def.reload, reloadEmpty: def.reloadEmpty, damage: def.damage, spreadHip: def.spreadHip,
    spreadAds: def.spreadAds, recoilV: def.recoilV, recoilH: def.recoilH, adsZoom: def.adsZoom, adsTime: def.adsTime,
    noise: def.noise, tracerDim: false, pierce: def.pierce, switchTime: def.switchTime,
  };
  for (const slot of def.slots) {
    const id = att[slot];
    if (!id) continue;
    const a = ATTACH_BY_ID[id];
    if (!a || !canAttach(def, a)) continue; // 不正な組み合わせは無視
    const m = a.mods;
    if (m.scopeZoom) s.adsZoom = m.scopeZoom;
    if (m.magMul) s.mag = Math.round(s.mag * m.magMul);
    if (m.reloadMul) { s.reload *= m.reloadMul; s.reloadEmpty *= m.reloadMul; }
    if (m.spreadMul) s.spreadHip *= m.spreadMul;
    if (m.adsSpreadMul) s.spreadAds *= m.adsSpreadMul;
    if (m.recoilMul) { s.recoilV *= m.recoilMul; s.recoilH *= m.recoilMul; }
    if (m.adsTimeMul) s.adsTime *= m.adsTimeMul;
    if (m.damageMul) s.damage *= m.damageMul;
    if (m.noiseMul) s.noise *= m.noiseMul;
    if (m.tracerDim) s.tracerDim = true;
    if (m.pierceAdd) s.pierce += m.pierceAdd;
    if (m.switchMul) s.switchTime *= m.switchMul;
  }
  return s;
}
