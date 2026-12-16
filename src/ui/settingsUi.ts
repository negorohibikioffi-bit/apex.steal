import type { App } from '../app';
import { h, clear } from './dom';
import {
  ACTION_LABELS, ACTION_ORDER, DEFAULT_BINDINGS, ESSENTIAL, QUALITY_PRESETS, codeLabel, missingEssentials, rebind, defaultSettings,
  type Action, type Quality, type Settings,
} from '../core/settings';

type Tab = 'ctrl' | 'video' | 'audio' | 'game';

/** 設定パネル。変更は即時に反映され、localStorage に保存される。 */
export function buildSettings(app: App): HTMLElement {
  let tab: Tab = 'ctrl';
  const root = h('div');
  const s = (): Settings => app.settings;
  const commit = () => app.commitSettings();

  const slider = (label: string, min: number, max: number, step: number, get: () => number, set: (v: number) => void, fmt: (v: number) => string = v => v.toFixed(2)) => {
    const val = h('span', { class: 'val' }, fmt(get()));
    const inp = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), value: String(get()) }) as HTMLInputElement;
    inp.addEventListener('input', () => { set(parseFloat(inp.value)); val.textContent = fmt(get()); app.applySettings(); });
    inp.addEventListener('change', () => commit());
    return h('div', { class: 'set-row' }, h('label', {}, label), inp, val);
  };
  const check = (label: string, get: () => boolean, set: (v: boolean) => void) => {
    const c = h('input', { type: 'checkbox' }) as HTMLInputElement; c.checked = get();
    c.addEventListener('change', () => { set(c.checked); commit(); });
    return h('div', { class: 'set-row' }, h('label', {}, label), c);
  };

  let listening: { action: Action; btn: HTMLElement } | null = null;
  const warn = h('div', { class: 'warn' });
  // キー入力は Input の生キーフックで受け取る (Esc が先にポーズ処理へ流れないようにする)
  const onRaw = (e: KeyboardEvent): boolean => {
    if (!listening) return false;
    if (e.code === 'Escape') { stop(); return true; }
    assign(e.code);
    return true;
  };
  const onMouse = (e: MouseEvent) => {
    if (!listening) return;
    const t = e.target as HTMLElement;
    if (t.closest('.keybtn')) { return; }
    // 他のボタン等を左クリックした場合は「入力待ち」を解除するだけ (誤って左クリックが割り当てられないように)
    if (e.button === 0 && t.closest('button, input, select, .btn')) { stop(); return; }
    e.preventDefault(); e.stopPropagation();
    assign('Mouse' + e.button);
  };
  const stop = () => {
    app.input.onRawKey = undefined; window.removeEventListener('mousedown', onMouse, true);
    listening?.btn.classList.remove('listening'); listening = null; renderKeys();
  };
  const assign = (code: string) => {
    if (!listening) return;
    const a = listening.action;
    const r = rebind(s(), a, code);
    warn.textContent = r.ok ? (r.message ?? '') : (r.message ?? '割り当てできません');
    if (r.ok) { app.audio.ui('confirm'); commit(); } else app.audio.ui('error');
    stop();
  };
  const keyList = h('div', { class: 'set-grid' });
  const renderKeys = () => {
    clear(keyList);
    for (const a of ACTION_ORDER) {
      const b = h('button', { class: 'btn small keybtn' + (ESSENTIAL.includes(a) && !s().bindings[a] ? ' danger' : '') }, codeLabel(s().bindings[a]));
      b.addEventListener('mousedown', e => e.stopPropagation());
      b.addEventListener('click', () => {
        if (listening) stop();
        listening = { action: a, btn: b }; b.classList.add('listening'); b.textContent = '入力待ち...(Escで取消)';
        app.input.onRawKey = onRaw; window.addEventListener('mousedown', onMouse, true);
      });
      const clr = h('button', { class: 'btn small ghost', title: '割り当て解除', onClick: () => { s().bindings[a] = ''; if (ESSENTIAL.includes(a)) { warn.textContent = `「${ACTION_LABELS[a]}」は必須操作のため未設定のままにはできません。`; s().bindings[a] = DEFAULT_BINDINGS[a]; const dup = ACTION_ORDER.find(x => x !== a && s().bindings[x] === s().bindings[a]); if (dup) s().bindings[dup] = ''; } commit(); renderKeys(); } }, '×');
      keyList.append(h('div', { class: 'set-row' }, h('label', {}, ACTION_LABELS[a]), b, clr));
    }
  };

  const render = () => {
    clear(root);
    const tabs = h('div', { class: 'tabs', style: { marginBottom: '12px' } },
      ...([['ctrl', '操作'], ['video', '映像'], ['audio', 'サウンド'], ['game', 'ゲーム']] as [Tab, string][]).map(([t, l]) => h('button', { class: 'btn small' + (tab === t ? ' on' : ''), onClick: () => { if (listening) stop(); tab = t; render(); } }, l)));
    root.append(tabs);
    if (tab === 'ctrl') {
      root.append(h('div', { class: 'set-grid' },
        h('div', {}, slider('マウス感度', 0.2, 3, 0.05, () => s().mouseSens, v => (s().mouseSens = v)), slider('ADS感度倍率', 0.2, 2, 0.05, () => s().adsSens, v => (s().adsSens = v)), check('上下反転', () => s().invertY, v => (s().invertY = v))),
        h('div', {}, slider('視野角 (FOV)', 70, 110, 1, () => s().fov, v => (s().fov = v), v => v.toFixed(0) + '°'), slider('走行・スライド時のFOV変化', 0, 1, 0.05, () => s().fovKick, v => (s().fovKick = v), v => Math.round(v * 100) + '%'), slider('カメラ揺れ', 0, 1, 0.05, () => s().cameraShake, v => (s().cameraShake = v), v => Math.round(v * 100) + '%'))));
      root.append(h('h3', { class: 'h2', style: { marginTop: '12px' } }, 'キー割り当て'), warn, keyList,
        h('div', { class: 'row', style: { marginTop: '10px' } }, h('button', { class: 'btn small', onClick: () => { s().bindings = { ...DEFAULT_BINDINGS }; commit(); renderKeys(); warn.textContent = '初期設定に戻しました'; } }, '初期設定に戻す'),
          h('span', { class: 'dim', style: { fontSize: '12px' } }, 'Esc=ポーズ / `=開発メニュー は固定です。重複したキーは入れ替わります。')));
      renderKeys();
    } else if (tab === 'video') {
      const presetSel = h('select') as HTMLSelectElement;
      for (const [q, l] of [['low', '低'], ['medium', '中'], ['high', '高'], ['ultra', '最高']] as [Quality, string][]) { const o = h('option', { value: q }, l); if (s().quality === q) o.setAttribute('selected', ''); presetSel.append(o); }
      presetSel.addEventListener('change', () => { const q = presetSel.value as Quality; s().quality = q; Object.assign(s(), QUALITY_PRESETS[q]); commit(); render(); });
      root.append(h('div', { class: 'set-grid' },
        h('div', {}, h('div', { class: 'set-row' }, h('label', {}, '画質プリセット'), presetSel),
          slider('描画解像度倍率', 0.5, 1.5, 0.05, () => s().resScale, v => (s().resScale = v), v => Math.round(v * 100) + '%'),
          check('影', () => s().shadows, v => (s().shadows = v)),
          slider('パーティクル量', 0, 1, 0.05, () => s().particles, v => (s().particles = v), v => Math.round(v * 100) + '%')),
        h('div', {}, check('ダメージ数値の表示', () => s().damageNumbers, v => (s().damageNumbers = v)),
          h('div', { class: 'dim', style: { fontSize: '12px', padding: '8px 0' } }, '解像度倍率・影・パーティクルは試合中も即時反映されます。重い場合は「低」または解像度70%をお試しください。'))));
    } else if (tab === 'audio') {
      root.append(h('div', { class: 'set-grid' },
        h('div', {}, slider('マスター音量', 0, 1, 0.05, () => s().master, v => (s().master = v), v => Math.round(v * 100) + '%'), slider('BGM音量', 0, 1, 0.05, () => s().bgm, v => (s().bgm = v), v => Math.round(v * 100) + '%'), slider('効果音量', 0, 1, 0.05, () => s().sfx, v => (s().sfx = v), v => Math.round(v * 100) + '%')),
        h('div', { class: 'dim', style: { fontSize: '13px', lineHeight: 1.8 } }, 'すべての音は Web Audio でその場で合成しています(外部音源なし)。足音・銃声は位置と距離に応じて立体的に聞こえます。ヘッドホン推奨。',
          h('div', {}, h('button', { class: 'btn small', onClick: () => { app.audio.unlock(); app.audio.ui('confirm'); app.audio.pickup(3); } }, 'テスト再生')))));
    } else {
      root.append(h('div', { class: 'set-grid' },
        h('div', {}, h('div', { class: 'dim', style: { fontSize: '13px', lineHeight: 1.8 } }, '難易度やモードはロビー右側で選べます。', h('br'), '友軍の弾は当たりません(誤射なし)。ただし爆発・妨害能力は味方に影響しません。')),
        h('div', {}, h('button', { class: 'btn small danger', onClick: () => { app.settings = defaultSettings(); app.save.data.settings = app.settings; commit(); render(); } }, '設定をすべて初期化'))));
    }
    const miss = missingEssentials(s());
    if (miss.length) root.append(h('div', { class: 'warn' }, `未設定の必須操作: ${miss.map(a => ACTION_LABELS[a]).join('、')}`));
  };
  render();
  return root;
}
