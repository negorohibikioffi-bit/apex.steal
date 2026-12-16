export type AmmoType = 'light' | 'heavy' | 'shell' | 'sniper' | 'energy';
export type WeaponClass = 'ar' | 'smg' | 'lmg' | 'sg' | 'dmr' | 'sniper' | 'pistol' | 'energy';
export type AttachSlot = 'scope' | 'barrel' | 'mag' | 'stock';
export type FireMode = 'auto' | 'semi' | 'charge';

export const AMMO_INFO: Record<AmmoType, { name: string; color: string }> = {
  light: { name: 'ライトマグ', color: '#ffb347' },
  heavy: { name: 'ヘビーマグ', color: '#4fd18b' },
  shell: { name: 'シェル', color: '#ff5d5d' },
  sniper: { name: 'ロングマグ', color: '#6aa6ff' },
  energy: { name: 'エネルギーセル', color: '#9af0ff' },
};

export interface WeaponDef {
  id: string;
  name: string;
  nameEn: string;
  cls: WeaponClass;
  clsName: string;
  ammo: AmmoType;
  fireMode: FireMode;
  rpm: number;
  mag: number;
  reload: number;        // 秒 (弾が残っている時)
  reloadEmpty: number;   // 秒 (空の時)
  damage: number;        // 1発 (ペレットあたり)
  pellets: number;
  headMul: number;
  legMul: number;
  falloffStart: number;  // m
  falloffEnd: number;    // m
  minDmgMul: number;
  range: number;
  spreadHip: number;     // 度 (半角)
  spreadAds: number;
  spreadMove: number;    // 移動による加算率
  spreadPerShot: number;
  spreadRecover: number; // 度/s
  recoilV: number;       // 度/発
  recoilH: number;
  recoilRecover: number; // 度/s で視点が戻る
  adsZoom: number;       // 既定のADS倍率(FOV除数)
  adsTime: number;       // 秒
  moveMul: number;       // 持ち替え時の移動速度倍率
  switchTime: number;
  chargeTime: number;
  pierce: number;        // 貫通できるアクター数 (1=貫通なし)
  noise: number;         // 発砲音の聞こえる距離 m
  tracer: string;
  slots: AttachSlot[];
  spawnWeight: number;   // 地上物資の出現重み
  desc: string;
  // 見た目 / 音
  view: {
    len: number; barrel: number; body: string; accent: string; magStyle: 'box' | 'drum' | 'cell' | 'none' | 'tube';
    height: number; stock: boolean;
  };
  sfx: { freq: number; noise: number; decay: number; thump: number; bright: number };
}

export const WEAPONS: Record<string, WeaponDef> = {
  arpeggio: {
    id: 'arpeggio', name: 'アルペジオ', nameEn: 'ARPEGGIO AR-12', cls: 'ar', clsName: 'アサルトライフル', ammo: 'light',
    fireMode: 'auto', rpm: 640, mag: 28, reload: 2.2, reloadEmpty: 2.7, damage: 16, pellets: 1, headMul: 1.75, legMul: 0.85,
    falloffStart: 45, falloffEnd: 120, minDmgMul: 0.7, range: 400, spreadHip: 2.6, spreadAds: 0.18, spreadMove: 1.0,
    spreadPerShot: 0.18, spreadRecover: 6, recoilV: 0.62, recoilH: 0.26, recoilRecover: 9, adsZoom: 1.35, adsTime: 0.2,
    moveMul: 1.0, switchTime: 0.45, chargeTime: 0, pierce: 1, noise: 110, tracer: '#ffe08a',
    slots: ['scope', 'barrel', 'mag', 'stock'], spawnWeight: 10, desc: '扱いやすい万能の連射銃。安定した反動で中距離が得意。',
    view: { len: 0.62, barrel: 0.22, body: '#2c3a52', accent: '#ffb347', magStyle: 'box', height: 0.13, stock: true },
    sfx: { freq: 180, noise: 0.9, decay: 0.11, thump: 0.8, bright: 3200 },
  },
  staccato: {
    id: 'staccato', name: 'スタッカート', nameEn: 'STACCATO SMG', cls: 'smg', clsName: 'サブマシンガン', ammo: 'light',
    fireMode: 'auto', rpm: 900, mag: 24, reload: 1.8, reloadEmpty: 2.2, damage: 10.5, pellets: 1, headMul: 1.6, legMul: 0.9,
    falloffStart: 18, falloffEnd: 60, minDmgMul: 0.55, range: 250, spreadHip: 2.0, spreadAds: 0.35, spreadMove: 0.5,
    spreadPerShot: 0.2, spreadRecover: 8, recoilV: 0.42, recoilH: 0.34, recoilRecover: 12, adsZoom: 1.25, adsTime: 0.14,
    moveMul: 1.06, switchTime: 0.32, chargeTime: 0, pierce: 1, noise: 90, tracer: '#ffd2a0',
    slots: ['scope', 'barrel', 'mag', 'stock'], spawnWeight: 10, desc: '圧倒的な連射速度。近距離の制圧に向く軽量SMG。',
    view: { len: 0.42, barrel: 0.12, body: '#3a2f55', accent: '#ff7ad9', magStyle: 'box', height: 0.12, stock: false },
    sfx: { freq: 240, noise: 1.0, decay: 0.07, thump: 0.5, bright: 4200 },
  },
  bassdrum: {
    id: 'bassdrum', name: 'バスドラム', nameEn: 'BASS DRUM LMG', cls: 'lmg', clsName: 'ライトマシンガン', ammo: 'heavy',
    fireMode: 'auto', rpm: 560, mag: 55, reload: 4.0, reloadEmpty: 4.6, damage: 14.5, pellets: 1, headMul: 1.6, legMul: 0.85,
    falloffStart: 55, falloffEnd: 140, minDmgMul: 0.75, range: 450, spreadHip: 3.0, spreadAds: 0.3, spreadMove: 1.2,
    spreadPerShot: 0.12, spreadRecover: 5, recoilV: 0.5, recoilH: 0.4, recoilRecover: 7, adsZoom: 1.5, adsTime: 0.3,
    moveMul: 0.92, switchTime: 0.6, chargeTime: 0, pierce: 1, noise: 130, tracer: '#aef28a',
    slots: ['scope', 'barrel', 'mag', 'stock'], spawnWeight: 6, desc: '大容量ドラムマガジン。制圧力は高いが取り回しは重い。',
    view: { len: 0.72, barrel: 0.26, body: '#2e4a3a', accent: '#4fd18b', magStyle: 'drum', height: 0.15, stock: true },
    sfx: { freq: 110, noise: 0.8, decay: 0.16, thump: 1.1, bright: 2400 },
  },
  cymbal: {
    id: 'cymbal', name: 'シンバル', nameEn: 'CYMBAL SG', cls: 'sg', clsName: 'ショットガン', ammo: 'shell',
    fireMode: 'semi', rpm: 78, mag: 6, reload: 2.6, reloadEmpty: 3.0, damage: 9, pellets: 9, headMul: 1.4, legMul: 0.9,
    falloffStart: 7, falloffEnd: 24, minDmgMul: 0.12, range: 60, spreadHip: 4.2, spreadAds: 3.0, spreadMove: 0.4,
    spreadPerShot: 0, spreadRecover: 10, recoilV: 3.6, recoilH: 0.8, recoilRecover: 14, adsZoom: 1.2, adsTime: 0.18,
    moveMul: 1.0, switchTime: 0.45, chargeTime: 0, pierce: 1, noise: 100, tracer: '#ff9d7a',
    slots: ['barrel', 'mag', 'stock'], spawnWeight: 8, desc: '至近距離で一撃必殺。9発のペレットを散弾する。',
    view: { len: 0.66, barrel: 0.3, body: '#4a3228', accent: '#ff5d5d', magStyle: 'tube', height: 0.12, stock: true },
    sfx: { freq: 90, noise: 1.0, decay: 0.2, thump: 1.4, bright: 1800 },
  },
  flute: {
    id: 'flute', name: 'フルート', nameEn: 'FLUTE DMR', cls: 'dmr', clsName: 'マークスマン', ammo: 'heavy',
    fireMode: 'semi', rpm: 210, mag: 12, reload: 2.5, reloadEmpty: 3.0, damage: 36, pellets: 1, headMul: 2.0, legMul: 0.85,
    falloffStart: 80, falloffEnd: 220, minDmgMul: 0.8, range: 600, spreadHip: 2.2, spreadAds: 0.06, spreadMove: 1.4,
    spreadPerShot: 0.5, spreadRecover: 4, recoilV: 1.15, recoilH: 0.3, recoilRecover: 6, adsZoom: 2.0, adsTime: 0.24,
    moveMul: 0.97, switchTime: 0.5, chargeTime: 0, pierce: 1, noise: 120, tracer: '#c6f1ff',
    slots: ['scope', 'barrel', 'mag', 'stock'], spawnWeight: 6, desc: '精密な半自動。中〜遠距離を1発ずつ確実に刻む。',
    view: { len: 0.78, barrel: 0.34, body: '#d8dee9', accent: '#38e8ff', magStyle: 'box', height: 0.11, stock: true },
    sfx: { freq: 150, noise: 0.7, decay: 0.14, thump: 0.9, bright: 3600 },
  },
  longnote: {
    id: 'longnote', name: 'ロングノート', nameEn: 'LONGNOTE SR', cls: 'sniper', clsName: 'スナイパー', ammo: 'sniper',
    fireMode: 'semi', rpm: 48, mag: 5, reload: 3.1, reloadEmpty: 3.6, damage: 88, pellets: 1, headMul: 2.2, legMul: 0.8,
    falloffStart: 200, falloffEnd: 500, minDmgMul: 0.9, range: 900, spreadHip: 3.4, spreadAds: 0.0, spreadMove: 2.0,
    spreadPerShot: 0.8, spreadRecover: 3, recoilV: 2.4, recoilH: 0.4, recoilRecover: 6, adsZoom: 4.0, adsTime: 0.3,
    moveMul: 0.9, switchTime: 0.7, chargeTime: 0, pierce: 1, noise: 160, tracer: '#ffffff',
    slots: ['scope', 'barrel', 'mag', 'stock'], spawnWeight: 3, desc: '一発の重みを響かせる長距離狙撃銃。頭部ヒットで大打撃。',
    view: { len: 0.98, barrel: 0.46, body: '#232b3d', accent: '#7cb8ff', magStyle: 'box', height: 0.11, stock: true },
    sfx: { freq: 70, noise: 0.8, decay: 0.3, thump: 1.6, bright: 2000 },
  },
  metronome: {
    id: 'metronome', name: 'メトロノーム', nameEn: 'METRONOME PS', cls: 'pistol', clsName: 'ハンドガン', ammo: 'light',
    fireMode: 'semi', rpm: 420, mag: 14, reload: 1.4, reloadEmpty: 1.7, damage: 19, pellets: 1, headMul: 1.8, legMul: 0.85,
    falloffStart: 22, falloffEnd: 70, minDmgMul: 0.6, range: 200, spreadHip: 1.8, spreadAds: 0.25, spreadMove: 0.7,
    spreadPerShot: 0.4, spreadRecover: 8, recoilV: 0.7, recoilH: 0.25, recoilRecover: 12, adsZoom: 1.2, adsTime: 0.11,
    moveMul: 1.08, switchTime: 0.2, chargeTime: 0, pierce: 1, noise: 70, tracer: '#fff3b0',
    slots: ['scope', 'barrel', 'mag'], spawnWeight: 6, desc: '全員の初期装備。軽くて信頼できるサイドアーム。',
    view: { len: 0.24, barrel: 0.1, body: '#4a4f66', accent: '#ffd23f', magStyle: 'none', height: 0.14, stock: false },
    sfx: { freq: 260, noise: 0.9, decay: 0.08, thump: 0.5, bright: 4000 },
  },
  harp: {
    id: 'harp', name: 'ハープ', nameEn: 'HARP ARC', cls: 'energy', clsName: 'エネルギー', ammo: 'energy',
    fireMode: 'charge', rpm: 120, mag: 18, reload: 2.4, reloadEmpty: 2.4, damage: 34, pellets: 1, headMul: 1.7, legMul: 0.9,
    falloffStart: 70, falloffEnd: 180, minDmgMul: 0.7, range: 500, spreadHip: 1.6, spreadAds: 0.1, spreadMove: 0.8,
    spreadPerShot: 0.25, spreadRecover: 6, recoilV: 0.5, recoilH: 0.1, recoilRecover: 10, adsZoom: 1.5, adsTime: 0.2,
    moveMul: 0.98, switchTime: 0.45, chargeTime: 0.32, pierce: 2, noise: 60, tracer: '#6af7ff',
    slots: ['scope', 'barrel', 'mag'], spawnWeight: 4, desc: '短いチャージで放つ共鳴弾。最大2体まで貫通する。',
    view: { len: 0.56, barrel: 0.2, body: '#1d3340', accent: '#6af7ff', magStyle: 'cell', height: 0.14, stock: false },
    sfx: { freq: 520, noise: 0.25, decay: 0.2, thump: 0.3, bright: 6000 },
  },
};

export const WEAPON_LIST = Object.values(WEAPONS);
export const STARTER_WEAPON = 'metronome';

export function weaponDef(id: string): WeaponDef {
  const w = WEAPONS[id];
  if (!w) throw new Error('unknown weapon ' + id);
  return w;
}
