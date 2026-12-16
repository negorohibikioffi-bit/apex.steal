import type { App } from '../app';
import { h, clear } from '../ui/dom';
import { WEAPON_LIST } from '../data/weapons';
import { ATTACHMENTS, canAttach } from '../data/attachments';
import { HEROES } from '../data/characters';
import { WeaponState } from '../sim/gear';
import type { TimeOfDay } from '../render/sky';
import type { Rarity } from '../data/items';

/** 開発・動画撮影用メニュー。通常のUIとは別レイヤーで、` キーで開閉する。 */
export class DevMenu {
  el = h('div', { id: 'dev', class: 'hidden' });
  private infoEl = h('pre', { style: { margin: '0', fontSize: '11px', color: '#9f9', whiteSpace: 'pre-wrap' } });
  private open = false;
  constructor(private app: App) {
    document.body.append(this.el);
    this.render();
  }
  toggle(): void {
    this.open = !this.open;
    this.el.classList.toggle('hidden', !this.open);
    if (this.open) { this.render(); (document.activeElement as HTMLElement | null)?.blur(); }
  }
  onScreenChange(): void { if (this.open) this.render(); }
  tickInfo(t: string): void { if (this.open) this.infoEl.textContent = t; }

  private render(): void {
    const app = this.app;
    clear(this.el);
    const sec = (t: string) => this.el.append(h('h3', {}, t));
    const btn = (label: string, fn: () => void) => h('button', { class: 'btn small', onClick: fn }, label);
    const row = (...kids: (Node | string)[]) => this.el.append(h('div', {}, ...kids));
    this.el.append(h('div', { style: { color: 'var(--amber)', fontWeight: '700', letterSpacing: '.15em' } }, 'DEV MENU  (` で閉じる)'), this.infoEl);
    const inMatch = app.screen === 'match' && !!app.match;

    sec('移動');
    row(btn('ロビーへ', () => { if (inMatch) app.leaveMatch(); else app.transition(() => app.showLobby()); }),
      btn('射撃訓練場', () => { app.startMatch(true); }),
      btn('試合開始', () => { app.startMatch(false); }));

    sec('乱数シード');
    const seedIn = h('input', { type: 'number', placeholder: 'シード', value: app.fixedSeed !== null ? String(app.fixedSeed) : '' }) as HTMLInputElement;
    row(seedIn, btn('固定', () => { const v = parseInt(seedIn.value, 10); app.fixedSeed = isFinite(v) ? v >>> 0 : null; this.render(); }), btn('解除', () => { app.fixedSeed = null; this.render(); }),
      h('span', { class: 'dim' }, app.fixedSeed !== null ? ` 固定中: ${app.fixedSeed}` : ' 毎回ランダム'));
    row(btn('このシードで試合開始', () => { const v = parseInt(seedIn.value, 10); app.startMatch(false, { seed: isFinite(v) ? v >>> 0 : undefined }); }));
    if (inMatch) row(h('span', { class: 'dim' }, `現在の試合シード: ${app.match!.cfg.seed}`));

    sec('キャラクター');
    const heroSel = h('select') as HTMLSelectElement;
    for (const hd of HEROES) { const o = h('option', { value: hd.id }, `${hd.name} (${hd.role})`); if ((inMatch ? app.match!.player.heroId : app.save.data.profile.hero) === hd.id) o.setAttribute('selected', ''); heroSel.append(o); }
    row(heroSel, btn('切替', () => {
      if (inMatch) { const p = app.match!.player; p.setHero(heroSel.value); p.cd = [0, 0]; app.view?.refreshSkin(p); app.hud?.toast(`キャラ切替: ${p.hero.name}`, ''); }
      else { app.save.data.profile.hero = heroSel.value; app.save.save(); app.lobbyRefresh(); }
    }));

    sec('武器 / 装備 (試合中)');
    const wSel = h('select') as HTMLSelectElement;
    for (const w of WEAPON_LIST) wSel.append(h('option', { value: w.id }, `${w.name} (${w.clsName})`));
    const full = h('input', { type: 'checkbox' }) as HTMLInputElement;
    row(wSel, h('label', {}, full, '全アタッチ'));
    row(btn('呼び出し', () => {
      if (!inMatch) return;
      const p = app.match!.player;
      const def = WEAPON_LIST.find(w => w.id === wSel.value)!;
      const att: Record<string, string> = {};
      if (full.checked) for (const slot of def.slots) { const c = ATTACHMENTS.filter(a => a.slot === slot && canAttach(def, a)).sort((a, b) => b.tier - a.tier)[0]; if (c) att[slot] = c.id; }
      const ws = new WeaponState(def.id, att);
      p.weapons[p.slot] = ws; p.inv.ammo[def.ammo] = 200; p.switchT = ws.stats.switchTime;
    }), btn('弾薬/回復MAX', () => { if (!inMatch) return; const p = app.match!.player; p.inv.pack = 3; p.inv.ammo = { light: 270, heavy: 210, shell: 75, sniper: 60, energy: 190 }; p.inv.heals = { patch: 9, kit: 3, cell: 9, battery: 3 }; p.inv.armor = 4; p.inv.helmet = 4; p.shield = p.shieldMax; p.hp = p.maxHp; }),
      btn('CT解除', () => { if (inMatch) app.match!.player.cd = [0, 0]; }));
    const god = h('input', { type: 'checkbox' }) as HTMLInputElement; god.checked = app.godMode; god.addEventListener('change', () => { app.godMode = god.checked; });
    row(h('label', {}, god, '無敵'));

    sec('報酬カプセル');
    row(btn('+1個', () => { app.save.grantCapsules(1); app.hud?.toast('カプセル +1', 'good'); }), btn('+10個', () => { app.save.grantCapsules(10); }), btn('ダスト+100', () => { app.save.data.dust += 100; app.save.save(); }));
    row(h('span', { class: 'dim' }, '演出確認(固定結果・保存なし):'));
    row(...([1, 2, 3, 4] as Rarity[]).map(r => btn(['コモン', 'レア', 'エピック', 'レジェンド'][r - 1], () => { if (this.open) this.toggle(); app.openCapsulePreview(r === 1 ? [1, 1, 1] : r === 2 ? [1, 1, 2] : r === 3 ? [1, 2, 3] : [2, 3, 4]); })));
    row(btn('通常開封へ', () => { if (this.open) this.toggle(); app.openCapsuleScreen(); }));

    sec('撮影');
    const hudChk = h('input', { type: 'checkbox' }) as HTMLInputElement; hudChk.checked = app.hud?.visible ?? true; hudChk.addEventListener('change', () => { app.hud?.setVisible(hudChk.checked); });
    const fpsChk = h('input', { type: 'checkbox' }) as HTMLInputElement; fpsChk.checked = app.showFps; fpsChk.addEventListener('change', () => { app.showFps = fpsChk.checked; });
    const camChk = h('input', { type: 'checkbox' }) as HTMLInputElement; camChk.checked = app.freeCam; camChk.addEventListener('change', () => { app.setFreeCam(camChk.checked); if (camChk.checked) { this.toggle(); app.input.requestLock(); } });
    row(h('label', {}, hudChk, 'HUD表示 '), h('label', {}, fpsChk, ' FPS/負荷表示 '));
    row(h('label', {}, camChk, 'フリーカメラ (WASD/Space/Ctrl/Shift)'));
    row(h('span', {}, '時間帯: '), ...(['day', 'dusk', 'night'] as TimeOfDay[]).map(t => btn({ day: '昼', dusk: '夕', night: '夜' }[t], () => { app.timeOfDay = t; app.view?.setTime(t); })));
    const ts = h('select') as HTMLSelectElement;
    for (const v of [0.1, 0.25, 0.5, 1, 2]) { const o = h('option', { value: String(v) }, `${v}x`); if (app.timeScale === v) o.setAttribute('selected', ''); ts.append(o); }
    ts.addEventListener('change', () => { app.timeScale = parseFloat(ts.value); });
    const fr = h('input', { type: 'checkbox' }) as HTMLInputElement; fr.checked = app.freeze; fr.addEventListener('change', () => { app.freeze = fr.checked; });
    row(h('span', {}, '時間倍率 '), ts, h('label', {}, fr, ' 停止'));

    if (inMatch) {
      sec('試合操作');
      const m = app.match!;
      const poi = h('select') as HTMLSelectElement;
      for (const p of m.map.pois) poi.append(h('option', { value: p.id }, p.name));
      row(poi, btn('テレポート', () => { const p = m.map.pois.find(x => x.id === poi.value)!; const pl = m.player; if (pl.phase === 'ship') m.jumpFromShip(pl); pl.phase = 'ground'; pl.x = p.x; pl.z = p.z; pl.y = m.world.heightAt(p.x, p.z) + 3; pl.vx = pl.vy = pl.vz = 0; }));
      row(btn('即着地', () => { const pl = m.player; if (pl.phase !== 'ground') { if (pl.phase === 'ship') m.jumpFromShip(pl); pl.y = m.world.heightAt(pl.x, pl.z) + 1; pl.phase = 'ground'; pl.vy = 0; } }),
        btn('ゾーン次へ', () => { if (m.zone) { m.zone.timer = 0.01; } }), btn('AI全員撃破', () => { for (const a of m.actors) if (a.team !== 0 && a.state !== 'dead') m.combat.kill(a, m.player, { source: 'dev', head: false }); }));
      row(btn('敵を目の前に召喚', () => { const e = m.actors.find(a => a.team !== 0 && a.state === 'alive'); if (e) { e.phase = e.phase === 'ship' ? 'ground' : e.phase; e.x = m.player.x - Math.sin(m.player.yaw) * 20; e.z = m.player.z - Math.cos(m.player.yaw) * 20; e.y = m.world.heightAt(e.x, e.z) + 1; e.vy = 0; } }));
    }
    sec('状態');
    row(h('span', { class: 'dim' }, '`: 開閉 / F11: 全画面 / AIとの対戦のみ(オンライン無し)'));
  }
}
