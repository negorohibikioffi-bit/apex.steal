import type { Match, Ping } from '../sim/match';
import type { Actor } from '../sim/actor';
import type { GameView } from '../render/gameView';
import { codeLabel, type Settings } from '../core/settings';
import { HEALS, ARMOR_SHIELD, RARITY_INFO, type HealId, lootLabel } from '../data/items';
import { AMMO_INFO, WEAPONS } from '../data/weapons';
import { ATTACH_BY_ID } from '../data/attachments';
import { heroDef } from '../data/characters';
import { fmtTime, wrapAngle, DEG } from '../core/math';
import { h, setText, setStyle, toggle, hex } from './dom';
import { drawMini } from './minimap';

export interface HudHost { match: Match; view: GameView; settings: Settings; w: number; h: number; showFps: boolean; fpsText: string; dropTarget: { x: number; z: number } | null }

const WEAPON_NAMES = (id: string) => WEAPONS[id].name;
const lootNames = { weapon: WEAPON_NAMES, attach: (id: string) => ATTACH_BY_ID[id].name, ammo: (id: string) => AMMO_INFO[id as keyof typeof AMMO_INFO].name };

export class Hud {
  root: HTMLElement;
  private el: Record<string, HTMLElement> = {};
  private killfeed: HTMLElement;
  private toasts: HTMLElement;
  private markers: HTMLElement;
  private dnums: HTMLElement;
  private dirs: HTMLElement[] = [];
  private mini: HTMLCanvasElement;
  private compassItems: HTMLElement[] = [];
  private hitT = 0;
  private lastKey = '';
  private squadEls: HTMLElement[] = [];
  private markerPool: HTMLElement[] = [];
  private nameEls = new Map<number, HTMLElement>();
  private offs: (() => void)[] = [];
  private jamNoise = 0;
  visible = true;
  private lastDirT: number[] = [];
  private dirIdx = 0;
  private abilReady = [true, false];
  private miniT = 0;
  private tick = 0;

  constructor(private host: () => HudHost, private onSound: (n: string, a?: unknown) => void) {
    this.root = h('div', { id: 'hud' });
    const r = this.root;
    const mk = (cls: string, html = '', key?: string): HTMLElement => {
      const e = h('div', { class: cls, html });
      r.append(e);
      if (key) this.el[key] = e;
      return e;
    };
    // 中央
    mk('', '<div id="xhair"><i class="dot"></i><i id="xh-t"></i><i id="xh-b"></i><i id="xh-l"></i><i id="xh-r"></i></div><div id="hitmark"><i></i><i></i><i></i><i></i></div>', 'center');
    mk('flash', '', 'flDmg').id = 'fl-dmg'; mk('flash', '', 'flSh').id = 'fl-shield'; mk('flash', '', 'flJam').id = 'fl-jam'; mk('flash', '', 'flDown').id = 'fl-down';
    this.dirs = [];
    const dirRoot = mk('hud-abs dmgdir');
    for (let i = 0; i < 5; i++) { const d = h('i'); dirRoot.append(d); this.dirs.push(d); this.lastDirT.push(-9); }
    // 上部
    const compass = mk('hud-abs compass', '', 'compass');
    for (let i = 0; i < 24; i++) { const c = h('div', { class: 'c' }); compass.append(c); this.compassItems.push(c); }
    for (let i = 0; i < 6; i++) { const c = h('div', { class: 'mk' }); c.style.display = 'none'; compass.append(c); this.compassItems.push(c); }
    mk('hud-abs ztxt', '<div id="zt">-</div><div class="bar zb"><i style="background:#38b6ff;width:0"></i></div>', 'ztxt');
    mk('hud-abs alive', '<div class="hud-panel box"><b id="al-n">18</b><span>生存</span></div><div class="hud-panel box"><b id="al-t">6</b><span>チーム</span></div><div class="hud-panel box"><b id="al-k">0</b><span>キル</span></div>', 'alive');
    this.killfeed = mk('hud-abs killfeed');
    this.toasts = mk('hud-abs toasts');
    // ミニマップ
    const mm = mk('hud-abs', '', 'miniwrap'); mm.id = 'mini';
    this.mini = h('canvas', { width: 188 * 2, height: 188 * 2 }) as HTMLCanvasElement;
    mm.append(this.mini);
    // 分隊
    mk('hud-abs squadhud', '', 'squad');
    // バイタル
    mk('hud-abs vitals', '<div class="nums"><span id="v-hp">100</span><span id="v-sh">0</span></div><div class="bar sh" id="v-shb"><i></i><div class="seg25"></div></div><div class="bar hp" id="v-hpb"><i></i></div><div class="heals" id="v-heals"></div>', 'vitals');
    mk('heal-prog hidden', '<div id="hp-t"></div><div class="bar" style="height:8px"><i style="background:var(--green);width:0" id="hp-b"></i></div>', 'healprog');
    // 武器
    mk('hud-abs weap', '<div class="wn" id="w-n"></div><div class="ammo"><span id="w-m">0</span><small id="w-r">/0</small></div><div class="atts" id="w-a"></div><div class="w2" id="w-2"></div><div class="abil" id="abil"></div>', 'weap');
    mk('hud-abs prompt hidden', '', 'prompt');
    mk('hud-abs dropprompt hidden', '', 'drop');
    mk('hud-abs downpanel hidden', '', 'down');
    mk('hud-abs specbar hidden', '', 'spec');
    mk('hud-abs fps hidden', '', 'fps');
    this.markers = mk('', '', 'markers'); this.markers.style.cssText = 'position:absolute;inset:0;overflow:hidden';
    this.dnums = mk('', ''); this.dnums.style.cssText = 'position:absolute;inset:0;overflow:hidden';
    this.bind();
  }

  setVisible(v: boolean): void { this.visible = v; this.root.style.display = v ? '' : 'none'; }
  dispose(): void { for (const o of this.offs) o(); this.offs = []; this.root.remove(); }

  // ------------------------------------------------------------ イベント
  private bind(): void {
    const m0 = this.host().match;
    const on = <K extends keyof import('../sim/match').MatchEvents>(k: K, fn: (e: import('../sim/match').MatchEvents[K]) => void) => this.offs.push(m0.bus.on(k, fn));
    const me = () => this.host().match.player;
    on('damage', e => {
      const host = this.host();
      const player = host.match.player;
      if (e.attacker === player && e.victim.team !== player.team) {
        const hm = this.root.querySelector('#hitmark') as HTMLElement;
        hm.className = e.willDown ? 'kill' : e.shieldBreak ? 'shield' : e.head ? 'head' : '';
        hm.style.opacity = '1'; this.hitT = 0.18;
        this.onSound('hit', { head: e.head, shieldBreak: e.shieldBreak, kill: e.willDown });
        if (host.settings.damageNumbers) this.spawnDmg(e.victim, Math.round(e.amount), e.head, e.victim.shield > 0 || e.shieldBreak);
      }
      if (e.victim === player || e.victim === host.view.viewActor) {
        this.flash('flDmg', Math.min(1, 0.35 + e.amount * 0.02));
        if (e.shieldBreak) { this.flash('flSh', 1); this.toast('シールド破壊!', 'warn'); this.onSound('shieldBreakSelf'); }
        else this.onSound('damageTaken', { shield: e.victim.shield > 0, big: e.amount > 25 });
        if (e.attacker) this.showDir(e.attacker, host.view.viewActor);
      }
    });
    on('down', e => {
      const p = me();
      if (e.victim === p) { this.toast('ダウンしました! 味方の蘇生を待て', 'warn'); this.onSound('down', true); }
      else if (e.victim.team === p.team) this.toast(`${e.victim.name} がダウン`, 'warn');
      else if (e.attacker === p) { this.toast(`${e.victim.name} をダウン!`, 'good'); }
      this.feed(`${e.attacker?.name ?? '環境'} ▶ ${e.victim.name} をダウン`, e.attacker === p ? 'mine' : e.victim.team === p.team ? 'me-dead' : '');
    });
    on('kill', e => {
      const p = me();
      const w = WEAPONS[e.source]?.name ?? (e.source === 'zone' ? '安全地帯' : e.source.startsWith('ability') ? '能力' : e.source === 'fall' ? '落下' : e.source === 'bleed' ? '失血' : '');
      this.feed(`${e.attacker?.name ?? w} [${w}] ▶ ${e.victim.name}`, e.attacker && e.attacker.team === p.team ? 'mine' : e.victim.team === p.team ? 'me-dead' : '');
      if (e.attacker === p && e.victim.team !== p.team) { this.toast(`${e.victim.name} を撃破!`, 'good'); }
    });
    on('revive', e => { this.toast(e.victim === me() ? '蘇生されました' : `${e.victim.name} を蘇生`, 'good'); this.onSound('revive'); });
    on('announce', e => this.toast(e.text, e.kind === 'warn' ? 'warn' : e.kind === 'good' ? 'good' : ''));
    on('zone', e => { this.toast(e.text, 'warn'); this.onSound(e.text.includes('縮小') ? 'zoneShrink' : 'zoneWarn'); });
    on('jammed', e => { if (e.actor === me()) { this.toast('ジャミング! 能力・マップが妨害されている', 'warn'); this.flash('flJam', 1); } });
    on('teamOut', e => { if (e.team !== 0) this.toast(`チーム壊滅 (残り ${e.place - 1} チーム)`, ''); });
    on('pickup', e => { if (e.actor === me()) this.toast(e.msg, ''); });
    on('abilityDenied', e => { if (e.actor === me()) this.toast('能力が妨害されている', 'warn'); });
  }

  private flash(k: string, a: number): void {
    const e = this.el[k]; if (!e) return;
    e.style.transition = 'none'; e.style.opacity = String(a);
    void e.offsetWidth;
    e.style.transition = `opacity ${k === 'flJam' ? 1.2 : 0.45}s`; e.style.opacity = '0';
  }
  toast(text: string, kind = ''): void {
    const t = h('div', { class: 'toast ' + kind }, text);
    this.toasts.append(t);
    while (this.toasts.children.length > 4) this.toasts.firstElementChild!.remove();
    setTimeout(() => t.remove(), 2800);
  }
  private feed(text: string, cls: string): void {
    const t = h('div', { class: 'k ' + cls }, text);
    this.killfeed.append(t);
    while (this.killfeed.children.length > 6) this.killfeed.firstElementChild!.remove();
    setTimeout(() => t.remove(), 7000);
  }
  private showDir(att: Actor, view: Actor): void {
    const ang = Math.atan2(-(att.x - view.x), -(att.z - view.z));
    const rel = wrapAngle(ang - view.viewYaw());
    const i = this.dirIdx++ % this.dirs.length;
    const d = this.dirs[i];
    d.style.transition = 'none'; d.style.transform = `rotate(${(-rel / DEG).toFixed(1)}deg)`; d.style.opacity = '1';
    void d.offsetWidth; d.style.transition = 'opacity 1.1s'; d.style.opacity = '0';
  }
  private spawnDmg(v: Actor, amt: number, head: boolean, shield: boolean): void {
    const host = this.host();
    const p = { x: 0, y: 0, behind: false };
    host.view.project(v.x + (Math.random() - 0.5) * 0.4, v.y + v.hitHeight * 0.9, v.z, p, host.w, host.h);
    if (p.behind) return;
    const e = h('div', { class: 'dnum ' + (head ? 'head' : shield ? 'sh' : 'hp') }, String(amt));
    e.style.left = p.x + 'px'; e.style.top = p.y + 'px';
    this.dnums.append(e);
    setTimeout(() => e.remove(), 950);
  }

  // ------------------------------------------------------------ 毎フレーム
  update(dt: number): void {
    if (!this.visible) return;
    const host = this.host();
    const m = host.match;
    const me = m.player;
    const va = host.view.viewActor;
    const spectating = me.state === 'dead';
    // ヒットマーカー
    if (this.hitT > 0) { this.hitT -= dt; if (this.hitT <= 0) (this.root.querySelector('#hitmark') as HTMLElement).style.opacity = '0'; }
    // クロスヘア
    const spread = va.currentSpread();
    const px = Math.max(5, Math.tan(spread * DEG) * (host.h / 2) / Math.tan(host.view.fovNow * DEG / 2) + 6);
    const q = (id: string, css: string) => { const e = this.root.querySelector('#' + id) as HTMLElement; if (e.style.cssText !== css) e.style.cssText = css; };
    const ads = va.adsT > 0.6;
    const hideX = ads || va.phase !== 'ground' || va.state !== 'alive' || !va.weapon || !!va.heal;
    (this.el.center.firstElementChild as HTMLElement).style.display = hideX ? 'none' : '';
    q('xh-t', `width:2px;height:9px;left:-1px;top:${-px - 9}px`); q('xh-b', `width:2px;height:9px;left:-1px;top:${px}px`);
    q('xh-l', `height:2px;width:9px;top:-1px;left:${-px - 9}px`); q('xh-r', `height:2px;width:9px;top:-1px;left:${px}px`);

    // 以降は 30Hz 相当に間引く (DOM 更新の負荷軽減)
    this.tick++;
    const slow = (this.tick & 1) === 0;
    // コンパス
    const bearing = ((-va.viewYaw() / DEG) % 360 + 360) % 360;
    const labels: [number, string][] = [[0, '北'], [45, '北東'], [90, '東'], [135, '南東'], [180, '南'], [225, '南西'], [270, '西'], [315, '北西']];
    const ppd = 2.4;
    let ci = 0;
    if (slow) for (const [deg, t] of labels) {
      const c = this.compassItems[ci++];
      const d = wrapAngle((deg - bearing) * DEG) / DEG;
      c.style.left = 210 + d * ppd + 'px'; c.style.display = Math.abs(d) < 90 ? '' : 'none'; setText(c, t);
      c.className = 'c' + (deg === 0 ? ' n' : '');
    }
    ci = Math.max(ci, 8);
    if (slow) for (let i = 0; i < 16; i++) {
      const c = this.compassItems[ci++];
      const deg = i * 22.5 + 11.25;
      const d = wrapAngle((deg - bearing) * DEG) / DEG;
      c.style.left = 210 + d * ppd + 'px'; c.style.display = Math.abs(d) < 90 && i % 2 === 0 ? '' : 'none'; setText(c, '·'); c.className = 'c';
    }
    let mi = 0;
    if (slow) for (const p of m.pings) {
      if (p.team !== me.team || mi >= 6) continue;
      const c = this.compassItems[24 + mi++];
      const b = ((Math.atan2(p.x - va.x, -(p.z - va.z)) / DEG) + 360) % 360;
      const d = wrapAngle((b - bearing) * DEG) / DEG;
      c.style.display = Math.abs(d) < 90 ? '' : 'none'; c.style.left = 210 + d * ppd + 'px';
      c.style.background = p.kind === 'enemy' ? '#ff5d5d' : p.kind === 'loot' ? '#ffb347' : '#38e8ff';
    }
    if (slow) for (; mi < 6; mi++) this.compassItems[24 + mi].style.display = 'none';

    // ゾーン表示
    const zt = this.root.querySelector('#zt') as HTMLElement;
    const zb = this.el.ztxt.querySelector('.bar > i') as HTMLElement;
    if (m.zone) {
      const z = m.zone;
      let txt = '', cls = '', pct = 0;
      if (m.state === 'drop' && z.phase < 0 && z.remaining > 0) { txt = `安全地帯 初回縮小まで ${fmtTime(z.remaining)}`; }
      else if (z.state === 'wait') { txt = `安全地帯 縮小まで ${fmtTime(z.remaining)}`; pct = 0; cls = z.remaining < 10 ? 'warn' : ''; }
      else if (z.state === 'shrink') { txt = `安全地帯 縮小中 ${fmtTime(z.remaining)}`; cls = 'shrink'; pct = 1 - z.remaining / Math.max(1, z.phaseDef!.shrink); }
      else txt = '最終安全地帯';
      if (z.outside(va.x, va.z) && va.state !== 'dead') { txt += ` — 範囲外! (${z.phase < 0 ? 1 : z.dps}/秒)`; cls = 'warn'; }
      setText(zt, txt); this.el.ztxt.className = 'hud-abs ztxt ' + cls;
      setStyle(zb, 'width', (pct * 100).toFixed(0) + '%');
    } else setText(zt, host.match.training ? '射撃訓練場' : '');
    setText(this.root.querySelector('#al-n') as HTMLElement, String(m.training ? m.actors.filter(a => a.team === 0 && a.state !== 'dead').length : m.aliveCount()));
    setText(this.root.querySelector('#al-t') as HTMLElement, String(m.training ? 1 : m.aliveTeams().length));
    setText(this.root.querySelector('#al-k') as HTMLElement, String(me.kills));
    (this.root.querySelector('#al-n') as HTMLElement).parentElement!.querySelector('span')!.textContent = m.training ? '味方' : '生存';

    // ミニマップ
    const jam = va.status.jam > 0;
    this.miniT -= dt;
    if (this.miniT <= 0 || jam) { this.miniT = 0.05; drawMini(this.mini, m, va, 95, jam); }

    // 分隊・バイタル・武器・プロンプトは間引いて更新、マーカーは位置追従のため毎フレーム
    if (slow) { this.updateSquad(m, me); this.updateVitals(va); this.updateWeapon(va); this.updatePrompt(m, va, host); }
    this.updateMarkers(m, va, host);
    // 画面効果
    setStyle(this.el.flDown, 'opacity', va.state === 'down' ? '0.9' : '0');
    if (jam) { this.jamNoise += dt; setStyle(this.el.flJam, 'opacity', (0.5 + Math.sin(this.jamNoise * 30) * 0.2).toFixed(2)); }
    else if (this.el.flJam.style.opacity !== '0' && this.el.flJam.style.transition.indexOf('1.2') < 0) setStyle(this.el.flJam, 'opacity', '0');
    // ダウン/観戦/降下
    const dp = this.el.down;
    if (me.state === 'down') {
      dp.classList.remove('hidden');
      const rv = me.reviver ? '味方が蘇生中...' : '蘇生を待っています';
      dp.innerHTML = `<div style="color:var(--red);font-size:30px">ダウン中</div><div>${rv}</div><div class="bar" style="width:260px;margin:8px auto"><i style="background:var(--red);width:${(me.downHp).toFixed(0)}%"></i></div>${me.reviveProgress > 0 ? `<div class="bar" style="width:260px;margin:0 auto"><i style="background:var(--green);width:${(me.reviveProgress * 100).toFixed(0)}%"></i></div>` : ''}`;
    } else dp.classList.add('hidden');
    const sp = this.el.spec;
    if (spectating && !m.training) {
      sp.classList.remove('hidden');
      const t = m.spectateCurrent();
      sp.innerHTML = `<div class="hud-panel">観戦中: <b>${t ? t.name : '-'}</b>　<span class="dim">← → で切替 / 順位 #${m.result?.place ?? '-'}</span></div>`;
    } else sp.classList.add('hidden');
    const dr = this.el.drop;
    if (me.phase === 'ship' && m.ship) {
      dr.classList.remove('hidden');
      const k = codeLabel(host.settings.bindings.jump);
      const remain = Math.max(0, (m.ship.length - m.ship.progress - 45) / m.ship.speed);
      dr.innerHTML = `<div class="big">降下準備</div><div>[${k}] で降下 ／ [${codeLabel(host.settings.bindings.map)}] マップで降下地点を指定</div><div class="dim">強制降下まで ${remain.toFixed(0)}秒</div>`;
    } else if (me.phase === 'dive' || me.phase === 'chute') {
      dr.classList.remove('hidden');
      const t = host.dropTarget;
      const alt = Math.max(0, va.y - m.world.heightAt(va.x, va.z));
      dr.innerHTML = `<div>${me.phase === 'chute' ? 'パラシュート展開' : '降下中 — 視点を下げると急降下'}</div><div class="dim">高度 ${alt.toFixed(0)}m${t ? ` ／ 目標まで ${Math.hypot(t.x - va.x, t.z - va.z).toFixed(0)}m` : ''}</div>`;
      dr.style.top = '14%';
    } else dr.classList.add('hidden');
    // FPS
    const f = this.el.fps;
    if (host.showFps) { f.classList.remove('hidden'); setText(f, host.fpsText); } else f.classList.add('hidden');
  }

  private updateSquad(m: Match, me: Actor): void {
    const mates = m.actors.filter(a => a.team === me.team && a !== me);
    const sq = this.el.squad;
    while (this.squadEls.length < mates.length) { const e = h('div', { class: 'hud-panel m' }); this.squadEls.push(e); sq.append(e); }
    mates.forEach((a, i) => {
      const e = this.squadEls[i];
      const key = `${a.name}|${a.state}|${Math.ceil(a.hp)}|${Math.ceil(a.shield)}|${a.heroId}`;
      if (e.dataset.k === key) return;
      e.dataset.k = key;
      const st = a.state === 'down' ? '<span style="color:var(--red)">ダウン</span>' : a.state === 'dead' ? '<span style="color:var(--dim)">撃破</span>' : '';
      const maxSh = Math.max(50, a.shieldMax);
      e.className = 'hud-panel m ' + (a.state === 'down' ? 'down' : a.state === 'dead' ? 'dead' : '');
      e.style.setProperty('--ic', hex(a.hero.palette.primary));
      e.innerHTML = `<div class="ico">${a.hero.name[0]}</div><div><div class="nm"><span>${a.name} <span class="dim">${a.hero.name}</span></span>${st}</div><div class="bar sh" style="height:6px;margin-bottom:2px"><i style="width:${(a.shield / maxSh * 100).toFixed(0)}%"></i></div><div class="bar hp" style="height:6px"><i style="width:${(a.state === 'down' ? a.downHp : a.hp) / a.maxHp * 100}%"></i></div></div>`;
    });
  }

  private updateVitals(a: Actor): void {
    const v = this.el.vitals;
    const maxSh = Math.max(1, a.shieldMax);
    setText(v.querySelector('#v-hp') as HTMLElement, `体力 ${Math.ceil(a.state === 'down' ? a.downHp : a.hp)}`);
    setText(v.querySelector('#v-sh') as HTMLElement, a.shieldMax > 0 ? `シールド ${Math.ceil(a.shield)} / ${a.shieldMax}` : 'シールドなし');
    const shb = v.querySelector('#v-shb') as HTMLElement;
    shb.className = 'bar sh t' + (a.inv.armor || 1);
    setStyle(shb.firstElementChild as HTMLElement, 'width', (a.shield / maxSh * 100).toFixed(1) + '%');
    shb.style.opacity = a.shieldMax > 0 ? '1' : '0.3';
    setStyle((v.querySelector('#v-hpb') as HTMLElement).firstElementChild as HTMLElement, 'width', ((a.state === 'down' ? a.downHp : a.hp) / a.maxHp * 100).toFixed(1) + '%');
    const hl = v.querySelector('#v-heals') as HTMLElement;
    const key = (Object.keys(a.inv.heals) as HealId[]).map(k => a.inv.heals[k]).join(',') + a.inv.armor + a.inv.helmet + a.inv.pack;
    if (hl.dataset.k !== key) {
      hl.dataset.k = key;
      hl.innerHTML = (Object.keys(HEALS) as HealId[]).map(id => `<div class="h ${a.inv.heals[id] === 0 ? 'zero' : ''}" style="border-color:${HEALS[id].color}"><b>${a.inv.heals[id]}</b>${HEALS[id].name.slice(0, 5)}</div>`).join('')
        + `<div class="h"><b>${'●'.repeat(a.inv.helmet) || '-'}</b>ヘルム</div><div class="h"><b>${'●'.repeat(a.inv.pack) || '-'}</b>パック</div>`;
    }
    const hp = this.el.healprog;
    if (a.heal) {
      hp.classList.remove('hidden');
      setText(hp.querySelector('#hp-t') as HTMLElement, `${HEALS[a.heal.id].name} 使用中... (撃つと中断)`);
      setStyle(hp.querySelector('#hp-b') as HTMLElement, 'width', (a.heal.t / a.heal.dur * 100).toFixed(0) + '%');
    } else hp.classList.add('hidden');
  }

  private updateWeapon(a: Actor): void {
    const w = this.el.weap;
    const cw = a.weapon;
    setText(w.querySelector('#w-n') as HTMLElement, cw ? `${cw.def.name}  ${cw.def.clsName}${a.reloadT > 0 ? '  [リロード中]' : ''}` : '武器なし');
    setText(w.querySelector('#w-m') as HTMLElement, cw ? String(cw.mag) : '-');
    setText(w.querySelector('#w-r') as HTMLElement, cw ? ` / ${a.inv.ammo[cw.def.ammo]}` : '');
    (w.querySelector('#w-m') as HTMLElement).style.color = cw && cw.mag <= Math.max(2, cw.stats.mag * 0.25) ? 'var(--red)' : '';
    const key = cw ? Object.values(cw.att).join('|') + cw.def.id : '';
    const at = w.querySelector('#w-a') as HTMLElement;
    if (at.dataset.k !== key) {
      at.dataset.k = key;
      at.innerHTML = cw ? cw.def.slots.map(s => {
        const id = cw.att[s]; const t = id ? ATTACH_BY_ID[id] : null;
        const c = t ? RARITY_INFO[t.tier].color : '#4a5670';
        return `<i style="color:${c}">${{ scope: '照準', barrel: '銃口', mag: '弾倉', stock: '銃床' }[s]}${t ? ' ' + t.name.replace(/ ?[ⅠⅡⅢ]/, '') : ''}</i>`;
      }).join('') : '';
    }
    const other = a.weapons[1 - a.slot];
    setText(w.querySelector('#w-2') as HTMLElement, other ? `[${1 - a.slot + 1}] ${other.def.name}  ${other.mag}/${a.inv.ammo[other.def.ammo]}` : '');
    // 能力
    const ab = w.querySelector('#abil') as HTMLElement;
    if (!ab.firstChild) {
      ab.innerHTML = [0, 1].map(i => `<div class="a ${i ? 'ult' : ''}" data-i="${i}"><span class="key"></span><span class="ic"></span><div class="cdo"></div><span class="cdt"></span></div>`).join('');
    }
    [0, 1].forEach(i => {
      const el = ab.children[i] as HTMLElement;
      const def = i === 0 ? a.hero.active : a.hero.ult;
      const cd = a.cd[i];
      const ready = cd <= 0 && a.status.jam <= 0;
      (el.querySelector('.key') as HTMLElement).textContent = codeLabel(this.host().settings.bindings[i === 0 ? 'ability' : 'ultimate']);
      (el.querySelector('.ic') as HTMLElement).textContent = def.icon;
      (el.querySelector('.cdt') as HTMLElement).textContent = cd > 0 ? String(Math.ceil(cd)) : '';
      (el.querySelector('.cdo') as HTMLElement).style.height = cd > 0 ? (cd / def.cooldown * 100).toFixed(0) + '%' : '0';
      toggle(el, 'ready', ready); toggle(el, 'jam', a.status.jam > 0);
      el.title = `${def.name}: ${def.desc}`;
      if (ready && !this.abilReady[i] && a.isPlayer) { this.onSound('abilityReady'); if (i === 1) this.toast('アルティメット使用可能!', 'good'); }
      this.abilReady[i] = ready;
    });
  }

  private updatePrompt(m: Match, a: Actor, host: HudHost): void {
    const p = this.el.prompt;
    const f = a === m.player ? m.focus : null;
    const k = codeLabel(host.settings.bindings.interact);
    let html = '';
    if (f && a.state === 'alive') {
      if (f.kind === 'item') {
        const it = f.g.item;
        const label = lootLabel(it, lootNames);
        const c = RARITY_INFO[it.tier].color;
        let extra = '';
        if (it.kind === 'weapon' && it.attach) { const n = Object.keys(it.attach).length; if (n) extra = ` <span class="dim">(アタッチメント${n})</span>`; }
        html = `<b>[${k}]</b> 拾う: <span style="color:${c}">${label}</span>${extra}`;
      } else if (f.kind === 'bin') html = `<b>[${k}]</b> 物資ビンを開ける`;
      else if (f.kind === 'revive') {
        html = `<b>[${k}] 長押し</b> ${f.a.name} を蘇生<div class="pb"><i style="width:${(f.a.reviveProgress * 100).toFixed(0)}%"></i></div>`;
      }
    }
    if (html) { if (p.dataset.h !== html) { p.dataset.h = html; p.innerHTML = html; } p.classList.remove('hidden'); } else { p.classList.add('hidden'); p.dataset.h = ''; }
  }

  private updateMarkers(m: Match, a: Actor, host: HudHost): void {
    let used = 0;
    const get = (): HTMLElement => {
      if (used >= this.markerPool.length) { const e = h('div', { class: 'marker' }); this.markers.append(e); this.markerPool.push(e); }
      const e = this.markerPool[used++]; e.style.display = ''; return e;
    };
    const pt = { x: 0, y: 0, behind: false };
    const W = host.w, H = host.h;
    for (const p of m.pings) {
      if (p.team !== a.team) continue;
      host.view.project(p.x, p.y + 0.8, p.z, pt, W, H);
      if (pt.behind) continue;
      const e = get();
      const dist = Math.hypot(p.x - a.x, p.z - a.z);
      e.className = 'marker ' + p.kind;
      const x = Math.max(30, Math.min(W - 30, pt.x)), y = Math.max(60, Math.min(H - 80, pt.y));
      e.style.left = x + 'px'; e.style.top = y + 'px';
      const t = `<div class="dia"></div>${p.label ? p.label + ' ' : ''}${dist.toFixed(0)}m`;
      if (e.dataset.h !== t) { e.dataset.h = t; e.innerHTML = t; }
    }
    if (host.dropTarget && a.phase !== 'ground') {
      host.view.project(host.dropTarget.x, m.world.heightAt(host.dropTarget.x, host.dropTarget.z) + 2, host.dropTarget.z, pt, W, H);
      if (!pt.behind) {
        const e = get(); e.className = 'marker drop';
        e.style.left = Math.max(30, Math.min(W - 30, pt.x)) + 'px'; e.style.top = Math.max(60, Math.min(H - 80, pt.y)) + 'px';
        const t = `<div class="dia"></div>着地目標 ${Math.hypot(host.dropTarget.x - a.x, host.dropTarget.z - a.z).toFixed(0)}m`;
        if (e.dataset.h !== t) { e.dataset.h = t; e.innerHTML = t; }
      }
    }
    // 味方ネームタグ / スキャン敵マーカー
    for (const o of m.actors) {
      if (o === a || o.state === 'dead' || o.phase === 'ship') continue;
      const ally = o.team === a.team;
      const scanned = !ally && o.status.reveal > 0;
      if (!ally && !scanned) continue;
      const dist = Math.hypot(o.x - a.x, o.z - a.z);
      if (dist > 160) continue;
      host.view.project(o.x, o.y + o.hitHeight + 0.4, o.z, pt, W, H);
      if (pt.behind) continue;
      const e = get();
      e.className = 'name3d marker';
      e.style.left = pt.x + 'px'; e.style.top = pt.y + 'px';
      const t = ally
        ? `<span style="color:${o.state === 'down' ? '#ff6a6a' : '#7affea'}">${o.name}</span> <span class="dim">${dist.toFixed(0)}m</span><div class="b"><i style="width:${(o.state === 'down' ? o.downHp : o.hp) / o.maxHp * 100}%"></i></div>`
        : `<span style="color:#ff3b8d">▼ ${heroDef(o.heroId).name} ${dist.toFixed(0)}m</span>`;
      if (e.dataset.h !== t) { e.dataset.h = t; e.innerHTML = t; }
    }
    for (let i = used; i < this.markerPool.length; i++) this.markerPool[i].style.display = 'none';
    void this.nameEls;
  }
}
export type { Ping };
