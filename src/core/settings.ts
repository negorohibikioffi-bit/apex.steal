export type Action =
  | 'forward' | 'back' | 'left' | 'right' | 'jump' | 'crouch' | 'sprint' | 'fire' | 'ads' | 'reload'
  | 'weapon1' | 'weapon2' | 'interact' | 'ability' | 'ultimate' | 'ping' | 'inventory' | 'map' | 'autoHeal'
  | 'heal1' | 'heal2' | 'heal3' | 'heal4';

export const ACTION_LABELS: Record<Action, string> = {
  forward: '前進', back: '後退', left: '左移動', right: '右移動', jump: 'ジャンプ / 乗り越え / 降下', crouch: 'しゃがみ / スライド',
  sprint: 'スプリント', fire: '射撃', ads: 'ADS(照準)', reload: 'リロード', weapon1: '武器1', weapon2: '武器2',
  interact: '拾う / 開ける / 蘇生', ability: 'アクティブ能力', ultimate: 'アルティメット', ping: 'ピン', inventory: 'インベントリ',
  map: 'マップ', autoHeal: 'おまかせ回復', heal1: 'パッチ', heal2: 'メディキット', heal3: 'シールドセル', heal4: 'シールドバッテリー',
};
export const ACTION_ORDER: Action[] = [
  'forward', 'back', 'left', 'right', 'jump', 'crouch', 'sprint', 'fire', 'ads', 'reload', 'weapon1', 'weapon2',
  'interact', 'ability', 'ultimate', 'ping', 'inventory', 'map', 'autoHeal', 'heal1', 'heal2', 'heal3', 'heal4',
];
/** 未割り当てだと操作不能になる必須アクション */
export const ESSENTIAL: Action[] = ['forward', 'back', 'left', 'right', 'jump', 'fire', 'interact', 'crouch', 'reload'];

export type Bindings = Record<Action, string>;
export const DEFAULT_BINDINGS: Bindings = {
  forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD', jump: 'Space', crouch: 'KeyC', sprint: 'ShiftLeft',
  fire: 'Mouse0', ads: 'Mouse1', reload: 'KeyR', weapon1: 'Digit1', weapon2: 'Digit2', interact: 'KeyE',
  ability: 'KeyQ', ultimate: 'KeyZ', ping: 'Mouse2', inventory: 'Tab', map: 'KeyM', autoHeal: 'KeyH',
  heal1: 'Digit4', heal2: 'Digit5', heal3: 'Digit6', heal4: 'Digit7',
};
/** 固定キー(割り当て不可): Esc=ポーズ, Backquote=開発メニュー */
export const RESERVED_CODES = ['Escape', 'Backquote', 'F5', 'F11', 'F12'];

export type Quality = 'low' | 'medium' | 'high' | 'ultra';
export interface Settings {
  mouseSens: number;      // 0.2 - 3.0
  adsSens: number;        // 0.2 - 2.0 (ADS時の倍率)
  invertY: boolean;
  fov: number;            // 70 - 110
  bindings: Bindings;
  master: number; bgm: number; sfx: number; // 0-1
  quality: Quality;
  resScale: number;       // 0.5 - 1.5
  shadows: boolean;
  particles: number;      // 0 - 1
  cameraShake: number;    // 0 - 1
  damageNumbers: boolean;
  fovKick: number;        // 0-1 スプリント等のFOV変化
}

export const QUALITY_PRESETS: Record<Quality, Partial<Settings>> = {
  low: { resScale: 0.7, shadows: false, particles: 0.4 },
  medium: { resScale: 1.0, shadows: true, particles: 0.7 },
  high: { resScale: 1.0, shadows: true, particles: 1.0 },
  ultra: { resScale: 1.25, shadows: true, particles: 1.0 },
};

export function defaultSettings(): Settings {
  return {
    mouseSens: 1.0, adsSens: 0.8, invertY: false, fov: 90, bindings: { ...DEFAULT_BINDINGS },
    master: 0.8, bgm: 0.5, sfx: 0.9, quality: 'medium', resScale: 1.0, shadows: true, particles: 0.7,
    cameraShake: 0.6, damageNumbers: true, fovKick: 0.5,
  };
}

export interface RebindResult { ok: boolean; conflict?: Action; message?: string }

/** キー再割り当て。重複した場合は相手のアクションを未割り当てにして通知する。 */
export function rebind(s: Settings, action: Action, code: string): RebindResult {
  if (RESERVED_CODES.includes(code)) return { ok: false, message: `${code} は予約キーのため割り当てできません` };
  let conflict: Action | undefined;
  for (const a of ACTION_ORDER) {
    if (a !== action && s.bindings[a] === code) conflict = a;
  }
  if (conflict) {
    // 入れ替え: 相手には自分が持っていたキーを渡す(操作不能を防ぐ)
    s.bindings[conflict] = s.bindings[action];
  }
  s.bindings[action] = code;
  return { ok: true, conflict, message: conflict ? `「${ACTION_LABELS[conflict]}」と入れ替えました` : undefined };
}

/** 保存値の検証と修復: 必須アクションの未割り当て/重複/不正値を直す */
export function sanitizeSettings(raw: Partial<Settings> | undefined): Settings {
  const d = defaultSettings();
  const s: Settings = { ...d, ...(raw ?? {}), bindings: { ...d.bindings, ...(raw?.bindings ?? {}) } };
  const num = (v: unknown, lo: number, hi: number, def: number) => (typeof v === 'number' && isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def);
  s.mouseSens = num(s.mouseSens, 0.2, 3, d.mouseSens);
  s.adsSens = num(s.adsSens, 0.2, 2, d.adsSens);
  s.fov = num(s.fov, 70, 110, d.fov);
  s.master = num(s.master, 0, 1, d.master);
  s.bgm = num(s.bgm, 0, 1, d.bgm);
  s.sfx = num(s.sfx, 0, 1, d.sfx);
  s.resScale = num(s.resScale, 0.5, 1.5, d.resScale);
  s.particles = num(s.particles, 0, 1, d.particles);
  s.cameraShake = num(s.cameraShake, 0, 1, d.cameraShake);
  s.fovKick = num(s.fovKick, 0, 1, d.fovKick);
  if (!['low', 'medium', 'high', 'ultra'].includes(s.quality)) s.quality = d.quality;
  // バインド修復
  const used = new Map<string, Action>();
  for (const a of ACTION_ORDER) {
    let c = s.bindings[a];
    if (typeof c !== 'string' || RESERVED_CODES.includes(c)) c = '';
    if (c && used.has(c)) c = ''; // 重複は後勝ちで無効化
    s.bindings[a] = c;
    if (c) used.set(c, a);
  }
  for (const a of ESSENTIAL) {
    if (!s.bindings[a]) {
      const def = DEFAULT_BINDINGS[a];
      if (!used.has(def)) { s.bindings[a] = def; used.set(def, a); }
      else {
        // 既定キーが使用済み → 空いている既定キーを探す
        const free = Object.values(DEFAULT_BINDINGS).find(c => !used.has(c));
        if (free) { s.bindings[a] = free; used.set(free, a); }
      }
    }
  }
  return s;
}

export function missingEssentials(s: Settings): Action[] {
  return ESSENTIAL.filter(a => !s.bindings[a]);
}

export function codeLabel(code: string): string {
  if (!code) return '未設定';
  if (code.startsWith('Mouse')) return ['左クリック', '右クリック', '中クリック', 'マウス4', 'マウス5'][+code.slice(5)] ?? code;
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  const map: Record<string, string> = {
    Space: 'Space', ShiftLeft: '左Shift', ShiftRight: '右Shift', ControlLeft: '左Ctrl', ControlRight: '右Ctrl', Tab: 'Tab',
    AltLeft: '左Alt', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', WheelUp: 'ホイール↑', WheelDown: 'ホイール↓',
  };
  return map[code] ?? code;
}
