import type { App } from '../app';
import { h, clear } from './dom';
import { HEALS, ARMOR_NAMES, HELMET_NAMES, PACK_NAMES, RARITY_INFO, ARMOR_SHIELD, HELMET_REDUCE, type HealId } from '../data/items';
import { AMMO_INFO, type AmmoType } from '../data/weapons';
import { ATTACH_BY_ID } from '../data/attachments';
import { ammoCap, healCap, spareCap, attachmentUpgrade } from '../sim/gear';
import { equipSpare, detachToSpare, dropSpare, dropWeapon, dropAmmo, dropHeal } from '../sim/invops';
import { codeLabel } from '../core/settings';

/** インベントリ: 装備の確認・アタッチメント着脱・使用・捨てる */
export function buildInventory(app: App): HTMLElement {
  const m = app.match!;
  const a = m.player;
  const root = h('div', { class: 'hud-abs invpanel panel screen' });
  root.style.pointerEvents = 'auto';
  const body = h('div');
  const render = () => {
    clear(body);
    const wcol = h('div'), icol = h('div'), ecol = h('div');
    wcol.append(h('div', { class: 'sub' }, 'WEAPONS'));
    for (let i = 0; i < 2; i++) {
      const w = a.weapons[i];
      const box = h('div', { class: 'slotbox' });
      box.append(h('div', { class: 't' }, `スロット ${i + 1}${a.slot === i ? '  ● 使用中' : ''}`));
      if (!w) { box.append(h('div', { class: 'dim' }, '空')); wcol.append(box); continue; }
      box.append(h('div', { style: { fontWeight: '700', fontSize: '16px' } }, w.def.name, h('span', { class: 'dim', style: { fontSize: '12px', marginLeft: '8px' } }, w.def.clsName)),
        h('div', { class: 'dim', style: { fontSize: '12px' } }, `装弾 ${w.mag}/${w.stats.mag}  ／ 予備 ${a.inv.ammo[w.def.ammo]}  ／ 威力 ${w.stats.damage.toFixed(1)}  ／ ADS ${w.stats.adsZoom.toFixed(1)}x`));
      const atts = h('div', { style: { marginTop: '6px' } });
      for (const slot of w.def.slots) {
        const id = w.att[slot]; const t = id ? ATTACH_BY_ID[id] : null;
        const label = { scope: '照準', barrel: '銃口', mag: '弾倉', stock: '銃床' }[slot];
        atts.append(h('span', {
          class: 'att', style: { color: t ? RARITY_INFO[t.tier].color : '#4a5670' }, title: t ? t.desc + ' (クリックで取り外し)' : '空き',
          onClick: () => { if (t && detachToSpare(a, i, slot)) { app.audio.ui('click'); render(); } else if (t) { app.audio.ui('error'); app.hud?.toast('所持品がいっぱいです', 'warn'); } },
        }, `${label}: ${t ? t.name : '—'}`));
      }
      box.append(atts, h('div', { style: { marginTop: '6px' } },
        h('button', { class: 'btn small', onClick: () => { a.slot = i; a.switchT = w.stats.switchTime; render(); } }, '持ち替え'),
        h('button', { class: 'btn small danger', style: { marginLeft: '6px' }, onClick: () => { dropWeapon(a, i, m); render(); } }, '捨てる')));
      wcol.append(box);
    }
    // 所持品
    icol.append(h('div', { class: 'sub' }, 'CONSUMABLES'));
    const heals = h('div', { class: 'slotbox' });
    (Object.keys(HEALS) as HealId[]).forEach(id => {
      const d = HEALS[id];
      heals.append(h('div', { class: 'invrow' }, h('span', { style: { color: d.color } }, `${d.name} ×${a.inv.heals[id]} / ${healCap(a.inv, id)}`), h('span', {},
        h('button', { class: 'btn small', disabled: a.canHeal(id) ? null : '', onClick: () => { if (a.startHeal(id, m)) { app.toggleInventory(false); } } }, '使う'),
        h('button', { class: 'btn small ghost', onClick: () => { dropHeal(a, id, m); render(); } }, '捨')),
      ));
    });
    icol.append(heals, h('div', { class: 'sub' }, 'AMMO'));
    const ammo = h('div', { class: 'slotbox' });
    (Object.keys(AMMO_INFO) as AmmoType[]).forEach(t => {
      ammo.append(h('div', { class: 'invrow' }, h('span', { style: { color: AMMO_INFO[t].color } }, `${AMMO_INFO[t].name}  ${a.inv.ammo[t]} / ${ammoCap(a.inv, t)}`), h('button', { class: 'btn small ghost', onClick: () => { dropAmmo(a, t, m); render(); } }, '捨')));
    });
    icol.append(ammo);
    // 予備アタッチメント
    ecol.append(h('div', { class: 'sub' }, `ATTACHMENTS (${a.inv.spare.length}/${spareCap(a.inv)})`));
    const spare = h('div', { class: 'slotbox' });
    if (!a.inv.spare.length) spare.append(h('div', { class: 'dim' }, '予備はありません'));
    a.inv.spare.forEach((id, idx) => {
      const t = ATTACH_BY_ID[id];
      const row = h('div', { class: 'invrow' }, h('span', { style: { color: RARITY_INFO[t.tier].color }, title: t.desc }, t.name));
      const act = h('span');
      for (let wi = 0; wi < 2; wi++) {
        const w = a.weapons[wi];
        if (!w) continue;
        const st = attachmentUpgrade(w, id);
        if (st === 'incompatible') continue;
        act.append(h('button', { class: 'btn small', title: `${w.def.name}に装着`, onClick: () => { if (equipSpare(a, idx, wi)) { app.audio.ui('confirm'); render(); } } }, `W${wi + 1}へ`));
      }
      act.append(h('button', { class: 'btn small ghost', onClick: () => { dropSpare(a, idx, m); render(); } }, '捨'));
      row.append(act); spare.append(row);
    });
    ecol.append(spare, h('div', { class: 'sub' }, 'EQUIPMENT'));
    ecol.append(h('div', { class: 'slotbox' },
      h('div', { class: 'invrow' }, h('span', {}, 'アーマー'), h('span', { style: { color: RARITY_INFO[Math.max(1, a.inv.armor) as 1 | 2 | 3 | 4].color } }, `${ARMOR_NAMES[a.inv.armor]} (${ARMOR_SHIELD[a.inv.armor]})`)),
      h('div', { class: 'invrow' }, h('span', {}, 'ヘルメット'), h('span', {}, `${HELMET_NAMES[a.inv.helmet]} (頭部ダメ -${HELMET_REDUCE[a.inv.helmet] * 100}%)`)),
      h('div', { class: 'invrow' }, h('span', {}, 'バックパック'), h('span', {}, PACK_NAMES[a.inv.pack]))));
    const heroInfo = h('div', { class: 'slotbox' }, h('div', { class: 't' }, 'HERO'), h('div', {}, `${a.hero.name} — ${a.hero.role}`), h('div', { class: 'dim', style: { fontSize: '12px' } }, `パッシブ: ${a.hero.passive.name} — ${a.hero.passive.desc}`));
    ecol.append(heroInfo);
    body.append(h('div', { class: 'invcols' }, wcol, icol, ecol));
  };
  render();
  let sig = '';
  const signature = () => JSON.stringify([a.inv, a.weapons.map(w => w && [w.def.id, w.mag, w.att]), a.slot]);
  sig = signature();
  const timer = setInterval(() => { if (!root.isConnected) { clearInterval(timer); return; } const s2 = signature(); if (s2 !== sig) { sig = s2; render(); } }, 300);
  root.append(
    h('div', { class: 'head', style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }, h('h2', { class: 'h2' }, 'インベントリ'),
      h('button', { class: 'btn small', onClick: () => app.toggleInventory(false) }, `閉じる [${codeLabel(app.settings.bindings.inventory)}]`)),
    body);
  return root;
}
