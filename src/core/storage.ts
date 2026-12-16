import { sanitizeSettings, type Settings, defaultSettings } from './settings';
import { RNG } from './rng';
import { REWARD_BY_ID, rollCapsule, DUPLICATE_DUST, DUST_PER_CAPSULE } from '../data/rewards';
import type { Rarity } from '../data/items';
import { HEROES } from '../data/characters';

export interface MatchRecord {
  at: number; hero: string; place: number; teams: number; kills: number; damage: number; win: boolean; duration: number; mode: string;
}
export interface Stats { matches: number; wins: number; top3: number; kills: number; damage: number; bestKills: number; bestDamage: number; playtime: number }
export interface Profile {
  name: string; level: number; xp: number; hero: string; banner: string; tracer: string; skins: Record<string, string>;
  mode: string; difficulty: 'easy' | 'normal' | 'hard'; players: number;
}
export interface OpenRecord { at: number; items: { id: string; dup: boolean; dust: number }[]; fixed: false; revealed?: boolean }
export interface SaveData {
  v: 1;
  profile: Profile;
  stats: Stats;
  history: MatchRecord[];
  capsules: number;
  dust: number;
  owned: string[];
  pity: number;
  openedTotal: number;
  lastOpen?: OpenRecord;
  settings: Settings;
  seedCounter: number;
}

export const SAVE_KEY = 'echo-rift-save-v1';
export const XP_PER_LEVEL = (lv: number) => 300 + lv * 60;

export function defaultSave(): SaveData {
  return {
    v: 1,
    profile: {
      name: 'ルーキー', level: 1, xp: 0, hero: 'mio', banner: '', tracer: '', skins: {}, mode: 'royale', difficulty: 'normal', players: 18,
    },
    stats: { matches: 0, wins: 0, top3: 0, kills: 0, damage: 0, bestKills: 0, bestDamage: 0, playtime: 0 },
    history: [],
    capsules: 3,
    dust: 0,
    owned: [],
    pity: 0,
    openedTotal: 0,
    settings: defaultSettings(),
    seedCounter: 1,
  };
}

export interface KV { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void }
export class MemoryKV implements KV {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.get(k) ?? null; }
  setItem(k: string, v: string) { this.m.set(k, v); }
  removeItem(k: string) { this.m.delete(k); }
}

/** 壊れたデータ/古いデータを安全に正規化する */
export function normalizeSave(raw: unknown): SaveData {
  const d = defaultSave();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Partial<SaveData>;
  const s: SaveData = {
    ...d,
    ...r,
    profile: { ...d.profile, ...(r.profile ?? {}) },
    stats: { ...d.stats, ...(r.stats ?? {}) },
    history: Array.isArray(r.history) ? r.history.slice(-20) : [],
    owned: Array.isArray(r.owned) ? [...new Set(r.owned.filter(id => typeof id === 'string' && REWARD_BY_ID[id]))] : [],
    settings: sanitizeSettings(r.settings),
    v: 1,
  };
  const num = (v: unknown, def: number, lo = 0) => (typeof v === 'number' && isFinite(v) ? Math.max(lo, Math.floor(v)) : def);
  s.capsules = num(r.capsules, d.capsules);
  s.dust = num(r.dust, 0);
  s.pity = num(r.pity, 0);
  s.openedTotal = num(r.openedTotal, 0);
  s.seedCounter = num(r.seedCounter, 1);
  s.profile.level = num(s.profile.level, 1, 1);
  s.profile.xp = num(s.profile.xp, 0);
  if (!HEROES.some(h => h.id === s.profile.hero)) s.profile.hero = 'mio';
  if (![12, 18, 24, 30].includes(s.profile.players)) s.profile.players = 18;
  if (!['easy', 'normal', 'hard'].includes(s.profile.difficulty)) s.profile.difficulty = 'normal';
  // 所持していないスキン/バナーの装備を解除
  for (const [h, id] of Object.entries(s.profile.skins)) if (id && !s.owned.includes(id)) delete s.profile.skins[h];
  if (s.profile.banner && !s.owned.includes(s.profile.banner)) s.profile.banner = '';
  if (s.profile.tracer && !s.owned.includes(s.profile.tracer)) s.profile.tracer = '';
  return s;
}

export class SaveManager {
  data: SaveData;
  private kv: KV;
  constructor(kv: KV) {
    this.kv = kv;
    this.data = this.load();
  }
  private load(): SaveData {
    try {
      const txt = this.kv.getItem(SAVE_KEY);
      if (!txt) return defaultSave();
      return normalizeSave(JSON.parse(txt));
    } catch {
      return defaultSave();
    }
  }
  save(): void {
    try { this.kv.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch { /* 容量超過などは無視 */ }
  }
  reset(): void { this.data = defaultSave(); this.save(); }

  grantCapsules(n: number): void { this.data.capsules += Math.max(0, Math.floor(n)); this.save(); }

  /**
   * カプセル開封の抽選と付与をまとめて1回の保存で確定させる(原子的)。
   * 演出の途中で閉じても、消費・付与は既に反映済みなので消失も二重獲得も起きない。
   */
  openCapsule(seed?: number): OpenRecord | null {
    const d = this.data;
    if (d.capsules <= 0) return null;
    const rng = new RNG(seed ?? ((Date.now() ^ (d.seedCounter * 2654435761)) >>> 0));
    const res = rollCapsule(rng, { pityCounter: d.pity });
    const items: OpenRecord['items'] = [];
    for (const id of res.items) {
      const def = REWARD_BY_ID[id];
      const dup = d.owned.includes(id);
      let dust = 0;
      if (dup) { dust = DUPLICATE_DUST[def.rarity as Rarity]; d.dust += dust; } else d.owned.push(id);
      items.push({ id, dup, dust });
    }
    d.capsules -= 1;
    d.pity = res.pityCounter;
    d.openedTotal += 1;
    d.seedCounter += 1;
    const rec: OpenRecord = { at: Date.now(), items, fixed: false, revealed: false };
    d.lastOpen = rec;
    this.save();
    return rec;
  }

  /** 演出を最後まで見終えたことを記録 (未確認の報酬は次回に続きから表示できる) */
  markRevealed(): void {
    if (this.data.lastOpen && !this.data.lastOpen.revealed) { this.data.lastOpen.revealed = true; this.save(); }
  }

  exchangeDust(): boolean {
    if (this.data.dust < DUST_PER_CAPSULE) return false;
    this.data.dust -= DUST_PER_CAPSULE;
    this.data.capsules += 1;
    this.save();
    return true;
  }

  /** 試合結果の記録。報酬カプセルとXPも付与して返す */
  recordMatch(rec: MatchRecord): { capsules: number; xp: number; levelUps: number } {
    const d = this.data;
    const st = d.stats;
    st.matches += 1;
    if (rec.win) st.wins += 1;
    if (rec.place <= 3) st.top3 += 1;
    st.kills += rec.kills;
    st.damage += Math.round(rec.damage);
    st.bestKills = Math.max(st.bestKills, rec.kills);
    st.bestDamage = Math.max(st.bestDamage, Math.round(rec.damage));
    st.playtime += Math.round(rec.duration);
    d.history.push(rec);
    if (d.history.length > 20) d.history.shift();
    let capsules = 1 + (rec.place <= 3 ? 1 : 0) + (rec.win ? 1 : 0);
    const xp = 100 + rec.kills * 40 + Math.round(rec.damage / 10) + (rec.win ? 250 : rec.place <= 3 ? 100 : 0);
    d.profile.xp += xp;
    let levelUps = 0;
    while (d.profile.xp >= XP_PER_LEVEL(d.profile.level)) {
      d.profile.xp -= XP_PER_LEVEL(d.profile.level);
      d.profile.level += 1;
      levelUps += 1;
      if (d.profile.level % 2 === 0) capsules += 1;
    }
    d.capsules += capsules;
    this.save();
    return { capsules, xp, levelUps };
  }
}
