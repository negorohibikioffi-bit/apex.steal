import type { App } from '../app';
import { h, hex, clear } from './dom';
import { HEROES, heroDef, type HeroDef } from '../data/characters';
import { REWARDS, REWARD_BY_ID, type RewardDef } from '../data/rewards';
import { RARITY_INFO, type Rarity } from '../data/items';
import { XP_PER_LEVEL } from '../core/storage';
import { buildSettings } from './settingsUi';
import { drawBanner } from '../render/capsuleScene';
import type { MatchResult } from '../sim/match';
import { fmtTime } from '../core/math';
import { codeLabel } from '../core/settings';

const MODES = [
  { id: 'royale18', name: 'バトルロイヤル', sub: '18人 / 6チーム', players: 18 },
  { id: 'royale12', name: 'ミニロイヤル', sub: '12人 / 4チーム', players: 12 },
  { id: 'royale24', name: 'ラージロイヤル', sub: '24人 / 8チーム', players: 24 },
  { id: 'training', name: '射撃訓練場', sub: '武器・能力・移動を試す', players: 0 },
];
const DIFFS: { id: 'easy' | 'normal' | 'hard'; name: string }[] = [{ id: 'easy', name: 'やさしい' }, { id: 'normal', name: 'ふつう' }, { id: 'hard', name: 'つよい' }];

export function bannerCanvas(r: RewardDef | null, w = 240, hh = 92): HTMLCanvasElement {
  const c = h('canvas', { width: w, height: hh }) as HTMLCanvasElement;
  const g = c.getContext('2d')!;
  if (r) drawBanner(g, 0, 0, w, hh, r); else { g.fillStyle = '#16324a'; g.fillRect(0, 0, w, hh); g.fillStyle = '#38e8ff'; g.fillRect(0, hh - 6, w, 6); }
  return c;
}

// ============================================================================ タイトル
export function buildTitle(app: App): HTMLElement {
  const root = h('div', { class: 'screen title-wrap' });
  root.append(
    h('div', { class: 'sub' }, 'HERO BATTLE ROYALE FPS'),
    h('h1', { class: 'logo' }, 'ECHO RIFT', h('small', {}, 'エコー・リフト')),
  );
  const menu = h('div', { class: 'title-menu' });
  const start = h('button', { class: 'btn primary', onClick: () => { app.audio.unlock(); app.audio.ui('start'); app.transition(() => app.showLobby()); } }, 'ゲームスタート');
  const set = h('button', { class: 'btn', onClick: () => app.setOverlay(modal('設定', buildSettings(app), app)) }, '設定');
  menu.append(start, set);
  root.append(menu, h('div', { class: 'dim blink', style: { marginTop: '28px', fontSize: '13px', letterSpacing: '.2em' } }, 'CLICK  TO  BEGIN'));
  root.append(h('div', { class: 'dim', style: { position: 'absolute', bottom: '12px', fontSize: '12px' } }, 'v0.1 — Chrome / Edge 推奨 ／ ` キーで開発メニュー'));
  setTimeout(() => start.focus(), 50);
  return root;
}

// ============================================================================ 共通モーダル
export function modal(title: string, body: HTMLElement, app: App, opts: { side?: boolean; onClose?: () => void; wide?: boolean } = {}): HTMLElement {
  const close = () => { opts.onClose?.(); app.commitSettings(); app.closeOverlay(); app.audio.ui('back'); };
  const bg = h('div', { class: 'modal-bg' });
  if (opts.side) { bg.style.justifyContent = 'flex-end'; bg.style.paddingRight = '3vw'; bg.style.background = 'linear-gradient(90deg, transparent 20%, rgba(2,5,12,.75))'; bg.style.backdropFilter = 'none'; }
  const m = h('div', { class: 'panel modal', style: opts.side ? { width: 'min(760px, 58vw)' } : opts.wide ? { width: 'min(1280px, 96vw)' } : {} },
    h('div', { class: 'head' }, h('h2', { class: 'h2' }, title), h('button', { class: 'btn small', onClick: close }, '閉じる  [Esc]')),
    h('div', { class: 'body' }, body));
  bg.append(m);
  bg.addEventListener('mousedown', e => { if (e.target === bg) close(); });
  return bg;
}

// ============================================================================ ロビー
export function buildLobby(app: App): HTMLElement {
  const d = app.save.data;
  const p = d.profile;
  const root = h('div', { class: 'screen lobby' });
  // 上部: プロフィール & 通貨
  const bn = d.profile.banner ? REWARD_BY_ID[d.profile.banner] : null;
  const xpNeed = XP_PER_LEVEL(p.level);
  const top = h('div', { class: 'top' },
    h('div', { class: 'panel profile' },
      h('div', { class: 'banner' }, bannerCanvas(bn ?? null, 240, 92)),
      h('div', { class: 'col', style: { gap: '2px' } },
        h('div', { style: { fontWeight: '700', fontSize: '18px' } }, p.name, h('span', { class: 'tag', style: { marginLeft: '10px', color: 'var(--amber)' } }, `Lv.${p.level}`)),
        h('div', { class: 'xp' }, h('i', { style: { width: `${(p.xp / xpNeed) * 100}%` } })),
        h('div', { class: 'dim', style: { fontSize: '11px' } }, `XP ${p.xp} / ${xpNeed}`))),
    h('div', { class: 'panel cur' },
      h('span', {}, 'カプセル ', h('b', {}, String(d.capsules))),
      h('span', {}, 'エコーダスト ', h('b', {}, String(d.dust))),
      h('span', {}, '勝利 ', h('b', {}, String(d.stats.wins)))));
  // 左ナビ
  const nav = h('div', { class: 'nav' });
  const navBtn = (label: string, fn: () => void, extra = '') => nav.append(h('button', { class: 'btn', onClick: fn }, label, extra ? h('span', { class: 'k' }, extra) : null));
  navBtn('キャラクター', () => openCharacters(app));
  navBtn('ロッカー', () => openLocker(app));
  navBtn(`報酬カプセル`, () => app.openCapsuleScreen(), d.capsules > 0 ? `×${d.capsules}` : '');
  navBtn('戦績・プロフィール', () => openStats(app));
  navBtn('設定', () => app.setOverlay(modal('設定', buildSettings(app), app)));
  // 右: モード選択・スタート
  const right = h('div', { class: 'right panel' });
  const modeSeg = h('div', { class: 'col' });
  let sel = p.mode === 'training' ? 'training' : p.players === 12 ? 'royale12' : p.players === 24 ? 'royale24' : 'royale18';
  const startBtn = h('button', { class: 'btn primary' }, '出撃');
  const diffRow = h('div', { class: 'seg' });
  const refresh = () => {
    clear(modeSeg);
    for (const m of MODES) {
      modeSeg.append(h('button', {
        class: 'btn' + (m.id === sel ? ' on' : ''), style: { textAlign: 'left' }, onClick: () => {
          sel = m.id; p.mode = m.id === 'training' ? 'training' : 'royale'; if (m.players) p.players = m.players;
          app.save.save(); refresh();
        },
      }, m.name, h('span', { class: 'k' }, m.sub)));
    }
    clear(diffRow);
    for (const df of DIFFS) {
      diffRow.append(h('button', { class: 'btn small' + (p.difficulty === df.id ? ' on' : ''), disabled: sel === 'training' ? '' : null, onClick: () => { p.difficulty = df.id; app.save.save(); refresh(); } }, df.name));
    }
    (diffRow as HTMLElement).style.opacity = sel === 'training' ? '0.4' : '1';
    startBtn.textContent = sel === 'training' ? '訓練場へ' : '出撃';
  };
  startBtn.addEventListener('click', () => {
    app.audio.ui('start');
    app.startMatch(sel === 'training');
  });
  const hero = heroDef(p.hero);
  const squad = h('div', { class: 'squad' },
    ...[p.hero, ...app.squadMates()].map((id, i) => {
      const hh = heroDef(id);
      return h('div', { class: 'mem', style: { borderColor: hex(hh.palette.glow) } }, h('b', {}, i === 0 ? `${p.name}` : 'AI味方'), `${hh.name} / ${hh.role}`);
    }));
  right.append(
    h('div', { class: 'sub' }, 'SQUAD'), squad,
    h('div', { class: 'sub', style: { marginTop: '8px' } }, 'MODE'), modeSeg,
    h('div', { class: 'sub', style: { marginTop: '6px' } }, 'AI DIFFICULTY'), diffRow,
    h('div', { style: { marginTop: '10px' } }, startBtn),
    h('div', { class: 'dim', style: { fontSize: '11px', textAlign: 'center' } }, 'オンライン対戦は未実装 — 現在はAIとの対戦のみ'));
  refresh();
  // 中央下: キャラ名
  const info = h('div', { class: 'hero-info' },
    h('div', { class: 'sub' }, hero.role + ' ／ ' + hero.nameEn),
    h('h2', {}, hero.name),
    h('div', { class: 'dim' }, hero.tagline));
  root.append(top, nav, right, info);
  return root;
}

// ============================================================================ キャラクター選択
export function openCharacters(app: App): void {
  const p = app.save.data.profile;
  let cur = heroDef(p.hero);
  const body = h('div');
  const detail = h('div');
  const grid = h('div', { class: 'chars' });
  const renderDetail = () => {
    clear(detail);
    const hd = cur;
    const ab = (icon: string, title: string, desc: string, cd: string) => h('div', { class: 'ab' }, h('div', { class: 'ic' }, icon), h('div', {}, h('div', { class: 't' }, title), h('div', { class: 'd' }, desc), h('div', { class: 'c' }, cd)));
    detail.append(
      h('div', { class: 'row', style: { alignItems: 'baseline', gap: '14px' } }, h('div', { style: { fontSize: '36px', fontWeight: '700', letterSpacing: '.15em' } }, hd.name), h('span', { class: 'tag', style: { color: 'var(--amber)' } }, hd.role), h('span', { class: 'dim' }, `${hd.nameEn} / ${hd.age}歳 / HP ${hd.hp}`)),
      h('div', { style: { margin: '4px 0 8px', color: 'var(--cyan)' } }, hd.tagline),
      h('div', { class: 'detail' },
        h('div', {}, h('div', { class: 'sub' }, 'PROFILE'), h('p', { style: { margin: '6px 0', fontSize: '13px', lineHeight: '1.7' } }, hd.bio), h('p', { class: 'dim', style: { margin: 0, fontSize: '13px' } }, '性格: ' + hd.personality),
          h('div', { class: 'dim', style: { marginTop: '8px', fontSize: '12px' } }, `難易度: ${'★'.repeat(hd.difficulty)}${'☆'.repeat(3 - hd.difficulty)}`)),
        h('div', {}, ab('◆', `パッシブ: ${hd.passive.name}`, hd.passive.desc, ''),
          ab(hd.active.icon, `アクティブ: ${hd.active.name}`, hd.active.desc, `クールダウン ${hd.active.cooldown}秒`),
          ab(hd.ult.icon, `アルティメット: ${hd.ult.name}`, hd.ult.desc, `クールダウン ${hd.ult.cooldown}秒`))),
      h('div', { class: 'row', style: { marginTop: '8px' } },
        h('button', { class: 'btn primary', style: { fontSize: '17px', padding: '10px 30px' }, onClick: () => { p.hero = cur.id; app.save.save(); app.lobbyRefresh(); app.audio.ui('confirm'); app.closeOverlay(); app.showLobby(); } }, `${cur.name} を選択`)));
  };
  const renderGrid = () => {
    clear(grid);
    for (const hd of HEROES) {
      grid.append(h('div', { class: 'card' + (hd.id === cur.id ? ' sel' : ''), onClick: () => { cur = hd; app.lobby.setSquad(hd.id, app.squadMates().filter(x => x !== hd.id).slice(0, 2), p.skins[hd.id] ?? '', p.skins); renderGrid(); renderDetail(); } },
        h('div', { class: 'nm' }, hd.name), h('div', { class: 'role' }, `${hd.role}${hd.id === p.hero ? '  ● 選択中' : ''}`),
        h('div', { class: 'dim', style: { fontSize: '11px', marginTop: '2px' } }, hd.tagline),
        h('div', { class: 'sw' }, ...[hd.palette.primary, hd.palette.secondary, hd.palette.accent, hd.palette.glow].map(c => h('i', { style: { background: hex(c) } })))));
    }
  };
  renderGrid(); renderDetail();
  body.append(grid, detail);
  app.setOverlay(modal('キャラクター選択', body, app, { side: true, onClose: () => app.lobbyRefresh() }), true);
}

// ============================================================================ ロッカー
export function openLocker(app: App): void {
  const d = app.save.data, p = d.profile;
  let tab: 'skin' | 'banner' | 'color' = 'skin';
  let heroId = p.hero;
  const body = h('div');
  const render = () => {
    clear(body);
    const tabs = h('div', { class: 'tabs', style: { marginBottom: '10px' } },
      ...(['skin', 'banner', 'color'] as const).map(t => h('button', { class: 'btn small' + (tab === t ? ' on' : ''), onClick: () => { tab = t; render(); } }, { skin: 'スキン', banner: 'バナー', color: 'トレーサーカラー' }[t])));
    body.append(tabs);
    if (tab === 'skin') {
      body.append(h('div', { class: 'seg', style: { marginBottom: '10px' } }, ...HEROES.map(hd => h('button', { class: 'btn small' + (hd.id === heroId ? ' on' : ''), onClick: () => { heroId = hd.id; if (heroId !== p.hero) { p.hero = heroId; app.save.save(); } app.lobbyRefresh(); render(); } }, hd.name))));
    }
    const list = REWARDS.filter(r => (tab === 'skin' ? r.type === 'skin' && r.hero === heroId : r.type === tab));
    const grid = h('div', { class: 'inv-grid' });
    const eqId = tab === 'skin' ? p.skins[heroId] : tab === 'banner' ? p.banner : p.tracer;
    const defCard = h('div', { class: 'item r1' + (!eqId ? ' eq' : ''), onClick: () => { equip(''); } }, h('div', { class: 'nm' }, 'デフォルト'), h('div', { class: 'dim' }, '標準'));
    grid.append(defCard);
    const equip = (id: string) => {
      if (tab === 'skin') { if (id) p.skins[heroId] = id; else delete p.skins[heroId]; }
      else if (tab === 'banner') p.banner = id; else p.tracer = id;
      app.save.save(); app.lobbyRefresh(); app.audio.ui('confirm'); render();
    };
    for (const r of list.sort((a, b) => a.rarity - b.rarity)) {
      const owned = d.owned.includes(r.id);
      const sw = r.type === 'skin' && r.palette ? h('div', { class: 'sw' }, ...[r.palette.primary, r.palette.secondary, r.palette.accent, r.palette.glow].filter(c => c !== undefined).map(c => h('i', { style: { background: hex(c!) } })))
        : r.type === 'banner' ? bannerCanvas(r, 130, 50) : h('div', { class: 'sw' }, h('i', { style: { background: r.colors![0], width: '40px', borderRadius: '4px', boxShadow: `0 0 10px ${r.colors![0]}` } }));
      grid.append(h('div', { class: `item r${r.rarity}` + (owned ? '' : ' locked') + (eqId === r.id ? ' eq' : ''), onClick: () => { if (owned) equip(r.id); else app.audio.ui('error'); } },
        sw, h('div', { class: 'nm' }, r.name), h('div', { style: { color: RARITY_INFO[r.rarity as Rarity].color, fontSize: '11px' } }, RARITY_INFO[r.rarity as Rarity].name + (owned ? '' : ' / 未入手'))));
    }
    body.append(grid);
  };
  render();
  app.setOverlay(modal('ロッカー — 外見の確認と装備', body, app, { side: tab === 'skin', onClose: () => app.lobbyRefresh() }), true);
}

// ============================================================================ 戦績
export function openStats(app: App): void {
  const d = app.save.data, s = d.stats, p = d.profile;
  const body = h('div');
  const nameIn = h('input', { type: 'text', maxlength: '12', value: p.name }) as HTMLInputElement;
  nameIn.addEventListener('change', () => { p.name = nameIn.value.trim().slice(0, 12) || 'ルーキー'; app.save.save(); });
  body.append(h('div', { class: 'row', style: { marginBottom: '12px' } }, h('span', {}, 'プレイヤー名'), nameIn, h('span', { class: 'dim' }, `Lv.${p.level}`)));
  const stat = (l: string, v: string) => h('div', { class: 'stat' }, h('span', { class: 'dim', style: { fontSize: '12px' } }, l), h('b', {}, v));
  body.append(h('div', { class: 'stat-grid' },
    stat('試合数', String(s.matches)), stat('勝利', String(s.wins)), stat('トップ3', String(s.top3)), stat('勝率', s.matches ? `${Math.round((s.wins / s.matches) * 100)}%` : '-'),
    stat('総キル', String(s.kills)), stat('最多キル', String(s.bestKills)), stat('総ダメージ', String(s.damage)), stat('最大ダメージ', String(s.bestDamage)),
    stat('プレイ時間', fmtTime(s.playtime)), stat('K/試合', s.matches ? (s.kills / s.matches).toFixed(2) : '-'), stat('所持報酬', String(d.owned.length) + ` / ${REWARDS.length}`), stat('開封数', String(d.openedTotal))));
  const rows = [...d.history].reverse().slice(0, 12).map(r => h('tr', {}, h('td', {}, new Date(r.at).toLocaleString('ja-JP', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })), h('td', {}, heroDef(r.hero).name), h('td', {}, r.win ? 'ビクトリー' : `#${r.place} / ${r.teams}`), h('td', {}, String(r.kills)), h('td', {}, String(r.damage)), h('td', {}, fmtTime(r.duration)), h('td', {}, r.mode)));
  body.append(h('h3', { class: 'h2', style: { marginTop: '16px' } }, '直近の試合'),
    rows.length ? h('table', { class: 'tbl' }, h('tr', {}, ...['日時', 'キャラ', '結果', 'キル', 'ダメージ', '生存', 'モード'].map(t => h('th', {}, t))), ...rows) : h('div', { class: 'dim' }, 'まだ試合の記録がありません。'));
  body.append(h('div', { style: { marginTop: '14px' } }, h('button', { class: 'btn small danger', onClick: () => { if (confirm('セーブデータを初期化しますか?')) { app.save.reset(); location.reload(); } } }, 'セーブデータ初期化')));
  app.setOverlay(modal('戦績・プロフィール', body, app));
}

// ============================================================================ ポーズ
export function buildPause(app: App): HTMLElement {
  const m = app.match!;
  const bg = h('div', { class: 'hud-abs pause' });
  bg.style.pointerEvents = 'auto';
  const p = h('div', { class: 'panel' },
    h('h2', { class: 'h2' }, 'ポーズ'),
    h('button', { class: 'btn primary', style: { fontSize: '18px', padding: '12px' }, onClick: () => app.setPaused(false) }, '再開'),
    h('button', { class: 'btn', onClick: () => { app.overlay?.remove(); app.overlay = modal('設定', buildSettings(app), app, { onClose: () => app.setPaused(true) }); app.uiRoot.insertBefore(app.overlay, app.wipe); } }, '設定'),
  );
  if (m.training) {
    p.append(h('button', { class: 'btn', onClick: () => { const ids = HEROES.map(x => x.id); const i = (ids.indexOf(m.player.heroId) + 1) % ids.length; m.player.setHero(ids[i]); app.hud?.toast(`キャラ変更: ${m.player.hero.name}`, ''); } }, 'キャラクター切替'),
      h('button', { class: 'btn', onClick: () => { const pl = m.player; pl.inv.ammo = { light: 120, heavy: 100, shell: 36, sniper: 30, energy: 90 }; pl.inv.heals = { patch: 5, kit: 2, cell: 5, battery: 2 }; pl.cd = [0, 0]; pl.hp = pl.maxHp; app.hud?.toast('補充しました', 'good'); } }, '弾薬・回復を補充'));
  }
  const keys = h('div', { class: 'dim', style: { fontSize: '12px', lineHeight: 1.7, marginTop: '10px', borderTop: '1px solid var(--line)', paddingTop: '8px' } });
  const B = app.settings.bindings;
  const L = (a: keyof typeof B) => codeLabel(B[a]);
  keys.append(`移動 ${L('forward')}${L('left')}${L('back')}${L('right')} ／ ジャンプ ${L('jump')} ／ しゃがみ・スライド ${L('crouch')} ／ ダッシュ ${L('sprint')}`, h('br'),
    `射撃 ${L('fire')} ／ ADS ${L('ads')} ／ リロード ${L('reload')} ／ 武器 ${L('weapon1')}・${L('weapon2')}`, h('br'),
    `拾う・開ける・蘇生 ${L('interact')} ／ 能力 ${L('ability')} ／ アルティメット ${L('ultimate')}`, h('br'),
    `ピン ${L('ping')} ／ マップ ${L('map')} ／ インベントリ ${L('inventory')} ／ おまかせ回復 ${L('autoHeal')} ／ 開発メニュー \``);
  p.append(keys);
  p.append(h('button', { class: 'btn danger', onClick: () => { if (m.training || confirm('試合を放棄してロビーへ戻りますか?')) app.leaveMatch(); } }, 'ロビーへ戻る'));
  bg.append(p);
  return bg;
}

// ============================================================================ 敗北・結果
export function buildDefeat(app: App): HTMLElement {
  const bg = h('div', { class: 'hud-abs pause' });
  bg.style.pointerEvents = 'auto';
  const m = app.match!;
  bg.append(h('div', { class: 'panel', style: { width: '420px', textAlign: 'center' } },
    h('div', { class: 'sub' }, 'SQUAD ELIMINATED'),
    h('div', { style: { fontSize: '44px', fontWeight: '700', color: 'var(--red)', letterSpacing: '.15em' } }, 'チーム壊滅'),
    h('div', { class: 'dim', style: { margin: '6px 0 12px' } }, `最終順位 #${m.result?.place ?? '-'} / ${m.teamCount}`),
    h('button', { class: 'btn', style: { width: '100%' }, onClick: () => app.continueSpectate() }, '観戦を続ける'),
    h('button', { class: 'btn primary', style: { width: '100%', marginTop: '8px', fontSize: '18px', padding: '12px' }, onClick: () => app.forceResult() }, '結果を見る')));
  return bg;
}

export function buildResult(app: App, r: MatchResult, reward: { capsules: number; xp: number; levelUps: number }): HTMLElement {
  const root = h('div', { class: 'screen result' });
  const hero = heroDef(r.heroId);
  const panel = h('div', { class: 'panel rp' });
  panel.append(
    h('div', { class: 'sub' }, r.mode === 'training' ? 'TRAINING' : 'MATCH RESULT'),
    h('div', { class: 'place ' + (r.win ? 'win' : 'lose') }, r.win ? 'VICTORY' : `#${r.place}`, h('span', { class: 'dim', style: { fontSize: '22px', marginLeft: '16px' } }, r.win ? 'ビクトリー!' : `/ ${r.teams} チーム`)),
    h('div', { class: 'stat-grid', style: { margin: '14px 0' } },
      ...[['チームキル', String(r.kills)], ['チームダメージ', String(r.damage)], ['生存時間', fmtTime(r.duration)], ['使用キャラ', hero.name]].map(([l, v]) => h('div', { class: 'stat' }, h('span', { class: 'dim', style: { fontSize: '12px' } }, l), h('b', {}, v)))),
    h('table', { class: 'tbl' }, h('tr', {}, ...['メンバー', 'キャラ', 'キル', 'ダメージ'].map(t => h('th', {}, t))),
      ...r.squad.map(s => h('tr', {}, h('td', {}, s.name + (s.isPlayer ? ' (あなた)' : '')), h('td', {}, heroDef(s.hero).name), h('td', {}, String(s.kills)), h('td', {}, String(s.damage))))),
    h('div', { class: 'row', style: { marginTop: '14px' } },
      h('div', { class: 'reward grow' }, h('div', { style: { fontSize: '30px' } }, '◈'), h('div', {}, h('div', { class: 'big' }, `報酬カプセル ×${reward.capsules}`), h('div', { class: 'dim' }, `XP +${reward.xp}${reward.levelUps ? ` ／ レベルアップ ×${reward.levelUps}` : ''}`))),
      h('button', { class: 'btn', onClick: () => app.transition(() => { app.disposeMatch(); app.showLobby(); app.openCapsuleScreen(); }) }, 'カプセルを開ける'),
      h('button', { class: 'btn primary', style: { fontSize: '18px', padding: '14px 30px' }, onClick: () => app.resultToLobby() }, 'ロビーへ戻る')));
  root.append(panel);
  return root;
}
