/**
 * 初期ロスター8人。新キャラの追加方法は docs/ADD_CHARACTER.md を参照。
 * 能力の実装は src/sim/abilities.ts (id で紐づく)。
 */
export type Role = '機動' | '防衛' | '索敵' | '支援' | '妨害' | '突破' | '潜入';
export type AiHint = 'engage' | 'flee' | 'move' | 'heal' | 'scout' | 'defend';

export interface AbilityDef {
  id: string;
  name: string;
  desc: string;
  cooldown: number;
  duration: number;
  color: string;     // 能力の視覚色
  aiHint: AiHint;
  /** 発動演出に使う表示用アイコン文字 */
  icon: string;
}

export type ModelFeature =
  | 'ponytail' | 'antenna' | 'shieldplates' | 'pack' | 'cross' | 'spikes' | 'rings' | 'horns'
  | 'cloak' | 'scarf' | 'visorWide' | 'jets' | 'headphones' | 'tail';

export interface Palette { primary: number; secondary: number; accent: number; skin: number; glow: number }

export interface HeroDef {
  id: string;
  name: string;
  nameEn: string;
  role: Role;
  tagline: string;
  bio: string;
  personality: string;
  age: string;
  difficulty: 1 | 2 | 3;
  hp: number;
  speedMul: number;
  palette: Palette;
  build: {
    height: number; shoulder: number; torso: number; legs: number; head: 'round' | 'helm' | 'hood' | 'visor' | 'mask';
    features: ModelFeature[];
  };
  passive: { name: string; desc: string };
  active: AbilityDef;
  ult: AbilityDef;
}

export const HEROES: HeroDef[] = [
  {
    id: 'mio', name: 'ミオ', nameEn: 'MIO', role: '機動', tagline: '風のリズムを刻む疾走者',
    bio: 'リフト外周部の配達員だった少女。崩れかけた橋を一本ずつ駆け抜けるうちに、足音で地形を読む感覚を身につけた。',
    personality: '快活でせっかち。「止まったら負け」が口癖。', age: '19', difficulty: 2, hp: 100, speedMul: 1.0,
    palette: { primary: 0x1fb6c9, secondary: 0x16324a, accent: 0xffe14a, skin: 0xf2c9a0, glow: 0x6af7ff },
    build: { height: 1.0, shoulder: 0.9, torso: 0.9, legs: 1.08, head: 'round', features: ['ponytail', 'headphones'] },
    passive: { name: 'スライドリズム', desc: 'スライド開始速度が15%上昇。着地時の減速を受けない。' },
    active: { id: 'dash', name: 'ブリンクダッシュ', desc: '向いた方向へ約9mを一気に駆け抜ける。空中でも使用可。', cooldown: 14, duration: 0.25, color: '#6af7ff', aiHint: 'move', icon: '»' },
    ult: { id: 'lane', name: 'リズムレーン', desc: '前方に加速レーンを14秒間展開。上を走る味方の移動速度が45%上昇。', cooldown: 100, duration: 14, color: '#ffe14a', aiHint: 'move', icon: '≫' },
  },
  {
    id: 'garo', name: 'ガロ', nameEn: 'GARO', role: '防衛', tagline: '一歩も退かない鉄壁の守護者',
    bio: '旧防衛軍の工兵。崩壊した港湾のバリケード構築を一人で担った。今は仲間を守るためだけに盾を構える。',
    personality: '寡黙で面倒見がよい。冗談は苦手。', age: '41', difficulty: 1, hp: 100, speedMul: 0.97,
    palette: { primary: 0xb8651b, secondary: 0x2b2b35, accent: 0xff9d3a, skin: 0xb98660, glow: 0xffa24a },
    build: { height: 1.07, shoulder: 1.35, torso: 1.3, legs: 0.95, head: 'helm', features: ['shieldplates', 'pack'] },
    passive: { name: '不動の構え', desc: 'しゃがみ中は受けるダメージが15%減少。' },
    active: { id: 'wall', name: 'リフレクトウォール', desc: '前方に敵弾を遮るエネルギー壁を10秒間展開。味方の弾は通す。', cooldown: 22, duration: 10, color: '#ffa24a', aiHint: 'defend', icon: '▮' },
    ult: { id: 'dome', name: 'フォートレスドーム', desc: '半径9mのドームを18秒間設置。内部の味方は被ダメ35%減＋シールド回復。', cooldown: 110, duration: 18, color: '#ffc27a', aiHint: 'defend', icon: '◠' },
  },
  {
    id: 'rin', name: 'リン', nameEn: 'RIN', role: '索敵', tagline: '音で世界を視る耳',
    bio: '元・音響測量士。リフトの共鳴を解析し、壁の向こうの足音まで聞き分ける。チームの「目」であり「耳」。',
    personality: '分析的でマイペース。ヘッドフォンを外すのは寝る時だけ。', age: '24', difficulty: 2, hp: 100, speedMul: 1.0,
    palette: { primary: 0x8a5bff, secondary: 0x1e1b3a, accent: 0x43ffb5, skin: 0xefd2c0, glow: 0x9d7bff },
    build: { height: 0.98, shoulder: 0.95, torso: 0.95, legs: 1.0, head: 'visor', features: ['antenna', 'headphones'] },
    passive: { name: '聴覚拡張', desc: '40m以内の敵の発砲・走行音を方位マーカーで検知する。' },
    active: { id: 'pulse', name: 'ソナーパルス', desc: '半径45mの敵を壁越しに4秒間表示。味方にも共有される。', cooldown: 20, duration: 4, color: '#9d7bff', aiHint: 'scout', icon: '◎' },
    ult: { id: 'drone', name: 'ハウリングドローン', desc: '探査ドローンを前方に設置。25秒間、周囲30mの敵を継続スキャンする。', cooldown: 100, duration: 25, color: '#43ffb5', aiHint: 'scout', icon: '✦' },
  },
  {
    id: 'noa', name: 'ノア', nameEn: 'NOA', role: '支援', tagline: '最後まで諦めさせない癒やし手',
    bio: 'リフト医療班の元衛生兵。戦場に立つのは倒れた仲間を連れ帰るため。誰かが倒れても焦らない。',
    personality: '穏やかで芯が強い。怒ると一番怖い。', age: '28', difficulty: 1, hp: 100, speedMul: 1.0,
    palette: { primary: 0xf4f7fb, secondary: 0x2a8f6b, accent: 0x45ff9a, skin: 0xe8b99a, glow: 0x45ff9a },
    build: { height: 1.0, shoulder: 0.95, torso: 1.0, legs: 1.0, head: 'round', features: ['cross', 'pack'] },
    passive: { name: 'ナーシングタッチ', desc: '回復アイテムの使用時間が25%短縮、蘇生時間が30%短縮。' },
    active: { id: 'pod', name: 'ヒールポッド', desc: '足元に回復ポッドを設置。半径5m内の味方が8秒間体力を回復。', cooldown: 24, duration: 8, color: '#45ff9a', aiHint: 'heal', icon: '✚' },
    ult: { id: 'beacon', name: 'ライフビーコン', desc: '半径18m内のダウン中の味方を即座に復帰させ、全員のシールドを回復。', cooldown: 120, duration: 1.5, color: '#b7ffd9', aiHint: 'heal', icon: '☼' },
  },
  {
    id: 'zai', name: 'ザイ', nameEn: 'ZAI', role: '妨害', tagline: '戦場にノイズを撒く錯乱者',
    bio: '通信ハッカー上がりの傭兵。敵の視界とコンソールを乱し、一歩先に動く。罠を置くのは趣味と実益。',
    personality: '皮肉屋で口が悪いが、仲間のミスは黙って拾う。', age: '26', difficulty: 3, hp: 100, speedMul: 1.0,
    palette: { primary: 0x2a2f3f, secondary: 0x111522, accent: 0xff3b8d, skin: 0xd6a98b, glow: 0xff3b8d },
    build: { height: 1.0, shoulder: 1.0, torso: 0.95, legs: 1.0, head: 'hood', features: ['spikes', 'scarf'] },
    passive: { name: 'ジャミングタッチ', desc: '弾を命中させた敵の移動速度を1秒間12%低下させる。' },
    active: { id: 'mine', name: 'スタティックマイン', desc: '前方に妨害機雷を投擲。敵が近づくと爆発し、減速と能力妨害を与える。', cooldown: 18, duration: 15, color: '#ff3b8d', aiHint: 'defend', icon: '※' },
    ult: { id: 'emp', name: 'ブラックアウト', desc: '前方に強力なEMPを放つ。範囲内の敵は8秒間視界・HUD・能力を妨害され、シールドを失う。', cooldown: 110, duration: 8, color: '#ff6bb5', aiHint: 'engage', icon: '⚡' },
  },
  {
    id: 'vera', name: 'ヴェラ', nameEn: 'VERA', role: '機動', tagline: '重力を踏み台にする跳躍者',
    bio: '重力実験施設の元テストパイロット。リフトの浮遊岩を足場にして生き延びた。高い場所からの景色が好き。',
    personality: '飄々として自由。高所恐怖症の人を見ると不思議がる。', age: '22', difficulty: 3, hp: 100, speedMul: 1.0,
    palette: { primary: 0xe94f9b, secondary: 0x2a1840, accent: 0x7affea, skin: 0xf0cdb0, glow: 0xff7ad9 },
    build: { height: 1.08, shoulder: 0.88, torso: 0.85, legs: 1.18, head: 'round', features: ['rings', 'jets'] },
    passive: { name: 'ライトステップ', desc: '落下ダメージを受けず、空中での操作性が大きく向上する。' },
    active: { id: 'lift', name: 'リフトジャンプ', desc: '重力を弾いて大きく跳び上がる。空中でも使用可。', cooldown: 12, duration: 0.2, color: '#ff7ad9', aiHint: 'move', icon: '▲' },
    ult: { id: 'pad', name: 'ローンチパッド', desc: '足元に発射台を40秒間設置。踏んだ者を遠方へ打ち上げる(敵味方問わず)。', cooldown: 90, duration: 40, color: '#7affea', aiHint: 'move', icon: '⬆' },
  },
  {
    id: 'bolt', name: 'ボルト', nameEn: 'BOLT', role: '突破', tagline: '壁を砕いて進む重戦車',
    bio: 'リフト建設の重機オペレーター。パワードフレームを着たまま戦場に出た。装甲は厚いが、足は少し遅い。',
    personality: '豪快で単純。仲間思い。約束は絶対に守る。', age: '35', difficulty: 1, hp: 120, speedMul: 0.96,
    palette: { primary: 0xd94141, secondary: 0x2a2224, accent: 0xffd23f, skin: 0xa77557, glow: 0xff6a3a },
    build: { height: 1.12, shoulder: 1.4, torso: 1.35, legs: 0.92, head: 'helm', features: ['horns', 'pack'] },
    passive: { name: 'ヘビーフレーム', desc: '最大体力が120。ただし移動速度が4%低下する。' },
    active: { id: 'charge', name: 'ショックチャージ', desc: '前方へ突進し、触れた敵に25ダメージ＋1.5秒の強い減速。', cooldown: 16, duration: 0.5, color: '#ff6a3a', aiHint: 'engage', icon: '▶' },
    ult: { id: 'overdrive', name: 'オーバードライブ', desc: '12秒間、連射速度+25%・リロード短縮・移動速度+8%・被ダメ10%減。', cooldown: 100, duration: 12, color: '#ffd23f', aiHint: 'engage', icon: '≋' },
  },
  {
    id: 'kiri', name: 'キリ', nameEn: 'KIRI', role: '潜入', tagline: '霧に溶けて背後を取る影',
    bio: 'リフトの霧に紛れて活動する斥候。名前も素顔も多くを語らない。気づいた時には、もう後ろにいる。',
    personality: '無口で観察眼が鋭い。時々ふざけた装飾を足す。', age: '不明', difficulty: 3, hp: 100, speedMul: 1.02,
    palette: { primary: 0x35405a, secondary: 0x0f1320, accent: 0x7cf0ff, skin: 0xd9b89a, glow: 0x7cf0ff },
    build: { height: 0.96, shoulder: 0.88, torso: 0.82, legs: 1.0, head: 'mask', features: ['cloak', 'tail'] },
    passive: { name: 'サイレントフット', desc: '足音が出ない。しゃがみ中は敵に発見される距離が半分になる。' },
    active: { id: 'decoy', name: 'ホログラムデコイ', desc: '分身を前方へ走らせて8秒間敵の注意を引く。', cooldown: 20, duration: 8, color: '#7cf0ff', aiHint: 'flee', icon: '◈' },
    ult: { id: 'cloak', name: 'ミラージュクローク', desc: '7秒間、姿をほぼ完全に隠す。射撃や能力使用で解除される。', cooldown: 100, duration: 7, color: '#b5ffff', aiHint: 'flee', icon: '◌' },
  },
];

export const HERO_BY_ID: Record<string, HeroDef> = Object.fromEntries(HEROES.map(h => [h.id, h]));
export function heroDef(id: string): HeroDef {
  const h = HERO_BY_ID[id];
  if (!h) throw new Error('unknown hero ' + id);
  return h;
}
