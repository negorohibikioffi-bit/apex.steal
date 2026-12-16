import type { App } from '../app';
import { h, clear } from './dom';
import { REWARD_BY_ID, DUST_PER_CAPSULE, rollCapsule, type RewardDef } from '../data/rewards';
import { RARITY_INFO, type Rarity } from '../data/items';
import { RNG } from '../core/rng';
import type { OpenRecord } from '../core/storage';

/** 報酬カプセル画面: 長押しで励起 → 開封演出 → 結果。保存は開封開始時に1回で確定する。 */
export function buildCapsuleScreen(app: App): HTMLElement {
  const root = h('div', { class: 'screen' });
  root.style.pointerEvents = 'none';
  const sv = app.save;
  const preview = app.capsulePreview;
  let record: OpenRecord | null = null;   // 保存済みの結果 (通常開封)
  let prepared = false;
  let finished = false;
  const flash = h('div', { id: 'cap-flash', style: { position: 'absolute', inset: '0', background: '#fff', opacity: '0', pointerEvents: 'none', transition: 'opacity .1s' } });
  const top = h('div', { style: { position: 'absolute', left: '28px', right: '28px', top: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', pointerEvents: 'auto' } });
  const bottom = h('div', { class: 'cap-ui' });
  const msg = h('div', { class: 'revealed' });
  root.append(flash, top, msg, bottom);

  const backBtn = h('button', { class: 'btn', onClick: () => { if (!app.capsule.busy) app.leaveCapsule(); } }, '◀ ロビーへ  [Esc]');
  const info = h('div', { class: 'panel row', style: { gap: '20px' } });
  const renderTop = () => {
    clear(top); clear(info);
    const d = sv.data;
    info.append(h('span', {}, '所持カプセル ', h('b', { style: { color: 'var(--amber)', fontSize: '22px' } }, String(d.capsules))),
      h('span', {}, 'エコーダスト ', h('b', { style: { color: 'var(--cyan)' } }, `${d.dust}`), h('span', { class: 'dim' }, ` / ${DUST_PER_CAPSULE}で交換`)),
      h('button', { class: 'btn small', disabled: d.dust >= DUST_PER_CAPSULE ? null : '', onClick: () => { if (sv.exchangeDust()) { app.audio.ui('confirm'); renderTop(); renderBottom(); } } }, 'ダスト → カプセル'),
      h('span', { class: 'dim', style: { fontSize: '12px' } }, `天井まであと${Math.max(0, 25 - d.pity)}個 (レジェンド保証)`));
    top.append(backBtn, info);
  };

  const prepareScene = (items: { id: string; dup: boolean; dust: number }[]) => {
    prepared = true; finished = false;
    app.capsule.prepare(items, {
      onBurst: r => { app.audio.charge(false); app.audio.capsuleBurst(r); },
      onReveal: (i, r, rar) => { app.audio.reveal(rar); showReveal(r, rar, i, items.length); },
      onDone: () => { finished = true; if (record) sv.markRevealed(); renderBottom(); renderTop(); showSummary(items); },
    });
  };
  const showReveal = (r: RewardDef, rar: Rarity, i: number, n: number) => {
    msg.innerHTML = '';
    msg.append(h('div', { style: { color: RARITY_INFO[rar].color, fontSize: '28px', fontWeight: '700', letterSpacing: '.2em' } }, RARITY_INFO[rar].name), h('div', {}, `${i + 1} / ${n}  ${r.name}`));
  };
  const showSummary = (items: { id: string; dup: boolean; dust: number }[]) => {
    msg.innerHTML = '';
    msg.append(h('div', { style: { fontSize: '22px', letterSpacing: '.2em' } }, preview ? '演出確認 完了 (保存されません)' : '獲得しました!'),
      h('div', { class: 'dim', style: { fontSize: '13px' } }, items.map(it => `${REWARD_BY_ID[it.id].name}${it.dup ? `(重複→+${it.dust}ダスト)` : ' NEW'}`).join(' ／ ')));
  };

  const holdBtn = h('button', { class: 'btn primary holdbtn' }, h('div', { class: 'fill', id: 'cap-fill' }), h('span', { style: { position: 'relative' } }, '長押しで開封'));
  const release = () => { app.capHold = false; };
  const press = (e: Event) => {
    e.preventDefault();
    app.audio.unlock();
    if (app.capsule.busy || finished) return;
    if (!prepared) {
      if (preview) {
        const res = rollCapsule(new RNG(Date.now()), { pityCounter: 0, fixed: preview.rarities });
        prepareScene(res.items.map(id => ({ id, dup: false, dust: 0 })));
      } else {
        if (sv.data.capsules <= 0) { app.audio.ui('error'); return; }
        const rec = sv.openCapsule();   // ここで消費と付与が保存される (原子的)
        if (!rec) return;
        record = rec; renderTop();
        prepareScene(rec.items);
      }
    }
    app.capHold = true;
  };
  holdBtn.addEventListener('pointerdown', press);
  window.addEventListener('pointerup', release);
  holdBtn.addEventListener('keydown', e => { if (e.code === 'Space' || e.code === 'Enter') press(e); });
  holdBtn.addEventListener('keyup', e => { if (e.code === 'Space' || e.code === 'Enter') release(); });
  holdBtn.addEventListener('mouseleave', () => { if (!app.capsule.busy) release(); });

  const renderBottom = () => {
    clear(bottom);
    const d = sv.data;
    if (finished) {
      bottom.append(h('div', { class: 'row' },
        !preview && d.capsules > 0 ? h('button', { class: 'btn primary', style: { fontSize: '18px', padding: '14px 30px' }, onClick: () => { app.capHold = false; app.openCapsuleScreen(); } }, `もう一度開ける (残り${d.capsules})`) : null,
        preview ? h('button', { class: 'btn', onClick: () => { app.capHold = false; app.openCapsulePreview(preview.rarities); } }, 'もう一度再生') : null,
        h('button', { class: 'btn', onClick: () => app.leaveCapsule() }, 'ロビーへ戻る')));
      return;
    }
    if (app.capsule.phase === 'reveal' || app.capsule.phase === 'burst') {
      bottom.append(h('button', { class: 'btn small ghost', onClick: () => app.capsule.skip() }, 'スキップ'));
      return;
    }
    const pending = !!(sv.data.lastOpen && !sv.data.lastOpen.revealed);
    const can = preview || d.capsules > 0 || pending;
    holdBtn.classList.toggle('disabled', !can);
    (holdBtn.lastElementChild as HTMLElement).textContent = !can ? 'カプセルがありません' : pending && !prepared ? '長押しで続きを開封' : '長押しで開封';
    if (preview) bottom.append(h('div', { class: 'tag', style: { color: 'var(--amber)' } }, `演出確認モード (${preview.rarities.map(r => RARITY_INFO[r].name).join(' / ')}) — 保存されません`));
    if (pending) bottom.append(h('div', { class: 'tag', style: { color: 'var(--green)' } }, '前回の未確認の報酬があります (すでに所持品へ反映済み)'));
    bottom.append(
      holdBtn, h('div', { class: 'dim', style: { fontSize: '12px' } }, '開封の途中で閉じても、報酬は失われず二重にも付与されません'));
  };
  renderTop(); renderBottom();

  // 未確認の報酬があれば、続きから
  if (!preview && sv.data.lastOpen && !sv.data.lastOpen.revealed) {
    record = sv.data.lastOpen;
    prepareScene(record.items);
  } else {
    app.capsule.prepare([], {});
  }
  // フェーズ変化で下部を更新
  const timer = setInterval(() => { if (!root.isConnected) { clearInterval(timer); window.removeEventListener('pointerup', release); return; } if (!finished && (app.capsule.phase === 'reveal' || app.capsule.phase === 'burst')) { if (!bottom.querySelector('.ghost')) renderBottom(); } }, 250);
  return root;
}
