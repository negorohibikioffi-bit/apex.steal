import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Input } from './core/input';
import { SaveManager, type MatchRecord } from './core/storage';
import { sanitizeSettings, type Settings, DEFAULT_BINDINGS } from './core/settings';
import { RNG } from './core/rng';
import { clamp, DEG } from './core/math';
import { AudioEngine } from './audio/audio';
import { Music } from './audio/music';
import { Match, type MatchConfig, type MatchEvents } from './sim/match';
import { newCmd, type Cmd } from './sim/actor';
import { GameView } from './render/gameView';
import { LobbyScene } from './render/lobbyScene';
import { CapsuleScene } from './render/capsuleScene';
import { Hud, type HudHost } from './ui/hud';
import { h } from './ui/dom';
import { drawBig, bigMapToWorld } from './ui/minimap';
import { buildTitle, buildLobby, buildResult, buildPause, buildDefeat } from './ui/screens';
import { buildInventory } from './ui/inventory';
import { buildCapsuleScreen } from './ui/capsuleUi';
import { DevMenu } from './dev/devmenu';
import { WEAPONS } from './data/weapons';
import { REWARD_BY_ID } from './data/rewards';
import { HEROES } from './data/characters';
import type { Difficulty } from './sim/ai';
import type { TimeOfDay } from './render/sky';

export type Screen = 'title' | 'lobby' | 'capsule' | 'match' | 'result';

export class App {
  canvas = document.getElementById('gl') as HTMLCanvasElement;
  uiRoot = document.getElementById('ui') as HTMLElement;
  renderer: THREE.WebGLRenderer;
  save = new SaveManager(localStorage);
  settings: Settings;
  input: Input;
  audio = new AudioEngine();
  music = new Music(this.audio);
  lobby = new LobbyScene();
  capsule = new CapsuleScene();
  screen: Screen = 'title';
  match: Match | null = null;
  view: GameView | null = null;
  hud: Hud | null = null;
  screenEl: HTMLElement | null = null;
  overlay: HTMLElement | null = null;
  wipe = h('div', { id: 'wipe' });
  lockHint = h('div', { class: 'press hidden', style: { position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: '78%', fontSize: '16px', padding: '8px 22px', pointerEvents: 'none', zIndex: '5' } }, '画面をクリックして操作を開始 (マウスをロック)');
  private lockHintT = 0;
  envTex!: THREE.Texture;
  paused = false;
  invOpen = false;
  mapOpen = false;
  invEl: HTMLElement | null = null;
  mapEl: HTMLElement | null = null;
  defeatEl: HTMLElement | null = null;
  dev: DevMenu;
  capHold = false;
  capsulePreview: { rarities: (1 | 2 | 3 | 4)[] } | null = null;
  recorded = false;
  fixedSeed: number | null = null;
  timeOfDay: TimeOfDay = 'day';
  showFps = false;
  fpsText = '';
  godMode = false;
  freeze = false;
  timeScale = 1;
  freeCam = false;
  dropTarget: { x: number; z: number } | null = null;
  private last = performance.now();
  private acc = 0;
  private frames = 0; private fpsT = 0; private fps = 0; private frameMs = 0; private worstMs = 0;
  private offs: (() => void)[] = [];
  private mouseDX = 0; private mouseDY = 0;
  private resultShown = false;
  private expectUnlock = false;
  private matchStartAt = 0;
  private lobbyHover = { x: 0, y: 0 };
  private endTimer: number | null = null;
  w = window.innerWidth; hgt = window.innerHeight;
  private lastToggleT = 0;
  private lastAbilityReady = [false, false];
  private lowFpsT = 0;
  private cpuSim = 0; private cpuView = 0; private cpuHud = 0; private cpuRender = 0;

  constructor() {
    this.settings = this.save.data.settings;
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    for (const sc of [this.lobby.scene, this.capsule.scene]) { sc.environment = this.envTex; sc.environmentIntensity = 0.7; }
    this.renderer.autoClear = true;
    this.renderer.info.autoReset = false;
    this.input = new Input(this.canvas, this.settings);
    this.input.onPause = () => this.onEscape();
    this.input.onDevKey = () => this.dev.toggle();
    this.input.onLockChange = locked => {
      if (!locked && this.screen === 'match' && !this.expectUnlock && !this.paused && !this.invOpen && !this.mapOpen && !this.resultShown) this.setPaused(true);
      this.expectUnlock = false;
    };
    this.uiRoot.append(this.lockHint, this.wipe);
    this.dev = new DevMenu(this);
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('blur', () => { if (this.screen === 'match' && !this.paused && !this.resultShown) this.setPaused(true); this.input.clear(); this.capHold = false; });
    window.addEventListener('mousemove', e => {
      this.lobbyHover.x = (e.clientX / window.innerWidth) * 2 - 1; this.lobbyHover.y = -((e.clientY / window.innerHeight) * 2 - 1);
    });
    // UIの音: ボタン操作
    this.uiRoot.addEventListener('mouseover', e => { const t = e.target as HTMLElement; if (t.closest?.('.btn:not(:disabled), .card, .item')) { this.audio.unlock(); this.audio.ui('hover'); } });
    this.uiRoot.addEventListener('click', e => {
      const t = e.target as HTMLElement;
      if (t.closest?.('.btn:not(:disabled), .card, .item')) { this.audio.unlock(); this.audio.ui('click'); }
    }, true);
    window.addEventListener('keydown', e => { this.audio.unlock(); this.music.tryResume(); if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') this.onArrow(e.code === 'ArrowRight' ? 1 : -1); });
    window.addEventListener('pointerdown', () => { this.audio.unlock(); this.music.tryResume(); }, { once: false });
    this.applySettings();
    this.resize();
    this.lobbyRefresh();
    // デバッグ/自動テスト用フック
    (window as unknown as { __echo: App }).__echo = this;
  }

  // ------------------------------------------------------------ 設定反映
  applySettings(): void {
    const s = this.settings;
    this.input.settings = s;
    this.audio.setVolumes(s.master, s.sfx, s.bgm);
    this.resize();
    if (this.view) this.view.applySettings();
    const shadows = s.shadows;
    this.renderer.shadowMap.enabled = shadows;
    this.renderer.shadowMap.needsUpdate = true;
  }
  commitSettings(): void {
    this.settings = sanitizeSettings(this.settings);
    this.save.data.settings = this.settings;
    this.save.save();
    this.applySettings();
  }
  resize(): void {
    this.w = window.innerWidth; this.hgt = window.innerHeight;
    const pr = Math.min(window.devicePixelRatio || 1, 2) * this.settings.resScale;
    this.renderer.setPixelRatio(Math.max(0.4, pr));
    this.renderer.setSize(this.w, this.hgt, false);
    this.view?.vm.resize(this.w / this.hgt);
  }

  // ------------------------------------------------------------ 画面遷移
  async transition(mid: () => void): Promise<void> {
    this.audio.ui('swoosh');
    this.wipe.classList.remove('run'); void this.wipe.offsetWidth; this.wipe.classList.add('run');
    await new Promise(r => setTimeout(r, 300));
    mid();
    await new Promise(r => setTimeout(r, 340));
    this.wipe.classList.remove('run');
  }
  private setScreenEl(el: HTMLElement | null): void {
    this.screenEl?.remove();
    this.screenEl = el;
    if (el) this.uiRoot.insertBefore(el, this.wipe);
  }
  closeOverlay(): void { this.overlay?.remove(); this.overlay = null; this.lobby.setFocus('center'); }
  setOverlay(el: HTMLElement, focusLeft = false): void {
    this.overlay?.remove();
    this.overlay = el;
    this.uiRoot.insertBefore(el, this.wipe);
    this.lobby.setFocus(focusLeft ? 'left' : 'center');
  }

  showTitle(): void {
    this.screen = 'title';
    this.input.enabled = false;
    this.lockHint.classList.add('hidden');
    this.music.play('lobby');
    this.setScreenEl(buildTitle(this));
  }
  lobbyRefresh(): void {
    const p = this.save.data.profile;
    const mates = this.squadMates();
    this.lobby.setSquad(p.hero, mates, p.skins[p.hero] ?? '', p.skins);
  }
  squadMates(): string[] {
    const p = this.save.data.profile;
    const rest = HEROES.map(h => h.id).filter(id => id !== p.hero);
    const r = new RNG(this.save.data.stats.matches * 7 + 3);
    r.shuffle(rest);
    return rest.slice(0, 2);
  }
  showLobby(fromMatch = false): void {
    this.screen = 'lobby';
    this.input.enabled = false;
    this.input.exitLock();
    this.closeOverlay();
    this.lobbyRefresh();
    this.music.play('lobby');
    this.setScreenEl(buildLobby(this));
    void fromMatch;
  }

  // ------------------------------------------------------------ 試合
  startMatch(training: boolean, opts: { players?: number; difficulty?: Difficulty; seed?: number; heroId?: string } = {}): void {
    const p = this.save.data.profile;
    const seed = opts.seed ?? this.fixedSeed ?? ((Date.now() ^ (this.save.data.seedCounter++ * 0x9e3779b1)) >>> 0);
    const skins: Record<string, string> = { ...p.skins };
    const cfg: MatchConfig = {
      mode: training ? 'training' : 'royale',
      players: opts.players ?? p.players, difficulty: opts.difficulty ?? p.difficulty, seed,
      heroId: opts.heroId ?? p.hero, playerName: p.name, skins, allyHeroes: this.squadMates(),
      dropTarget: null,
    };
    this.save.save();
    this.disposeMatch();
    this.transition(() => {
      this.buildMatch(cfg);
    });
  }
  private buildMatch(cfg: MatchConfig): void {
    this.closeOverlay();
    this.setScreenEl(null);
    this.match = new Match(cfg);
    this.view = new GameView(this.match, this.settings);
    this.view.scene.environment = this.envTex; this.view.scene.environmentIntensity = 0.45;
    this.view.vm.scene.environment = this.envTex; this.view.vm.scene.environmentIntensity = 0.8;
    this.view.setTime(this.timeOfDay);
    const tc = this.save.data.profile.tracer;
    this.view.tracerColorOverride = tc && REWARD_BY_ID[tc]?.colors ? REWARD_BY_ID[tc].colors![0] : '';
    this.hud = new Hud(() => this.hudHost(), (n, a) => this.hudSound(n, a));
    this.uiRoot.insertBefore(this.hud.root, this.wipe);
    this.screen = 'match';
    this.paused = false; this.invOpen = false; this.mapOpen = false; this.resultShown = false; this.recorded = false;
    this.dropTarget = null; this.freeCam = false;
    this.input.enabled = true;
    this.input.requestLock();
    this.matchStartAt = performance.now();
    this.bindMatchAudio(this.match);
    this.music.play('match');
    this.resize();
    this.match.bus.on('matchEnd', () => this.onMatchEnd());
    this.match.bus.on('teamOut', e => { if (e.team === 0) this.onPlayerOut(); });
    if (!this.match.training) this.hud.toast('降下ルートが決定 — マップで降下地点を決めよう', '');
    else this.hud.toast('射撃訓練場: 武器を拾って自由に試そう', '');
  }
  private hudHost(): HudHost {
    return { match: this.match!, view: this.view!, settings: this.settings, w: this.w, h: this.hgt, showFps: this.showFps, fpsText: this.fpsText, dropTarget: this.dropTarget };
  }
  private hudSound(n: string, a?: unknown): void {
    const au = this.audio;
    const o = a as Record<string, boolean> | undefined;
    switch (n) {
      case 'hit': au.hitMarker(!!o?.head, !!o?.shieldBreak, !!o?.kill); break;
      case 'damageTaken': au.damageTaken(!!o?.shield, !!o?.big); break;
      case 'shieldBreakSelf': au.shieldBreakSelf(); break;
      case 'down': au.down(true); break;
      case 'revive': au.revive(); break;
      case 'zoneShrink': au.zoneShrink(); break;
      case 'zoneWarn': au.zoneWarn(); break;
      case 'abilityReady': au.abilityReady(); break;
    }
  }
  disposeMatch(): void {
    this.hud?.dispose(); this.hud = null;
    this.lockHint.classList.add('hidden'); this.lockHintT = 0;
    this.view?.dispose(); this.view = null;
    this.match = null;
    this.defeatEl?.remove(); this.defeatEl = null;
    this.invEl?.remove(); this.invEl = null; this.mapEl?.remove(); this.mapEl = null;
    this.offs.forEach(o => o()); this.offs = [];
    this.audio.wind(0); this.audio.charge(false);
    if (this.endTimer) { clearTimeout(this.endTimer); this.endTimer = null; }
  }
  leaveMatch(): void {
    this.input.exitLock();
    this.transition(() => {
      this.disposeMatch();
      this.dev.onScreenChange();
      this.showLobby(true);
    });
  }

  private onPlayerOut(): void {
    const m = this.match;
    if (!m || this.resultShown) return;
    this.setNotDefeatYet();
    if (this.endTimer) clearTimeout(this.endTimer);
    this.endTimer = window.setTimeout(() => {
      if (!this.match || m !== this.match || this.resultShown) return;
      this.expectUnlock = true; this.input.exitLock(); this.input.enabled = false;
      this.defeatEl = buildDefeat(this);
      this.uiRoot.insertBefore(this.defeatEl, this.wipe);
    }, 2500);
  }
  private setNotDefeatYet(): void { this.hud?.toast('チームが全滅した…', 'warn'); }
  continueSpectate(): void {
    this.defeatEl?.remove(); this.defeatEl = null;
    this.input.enabled = true; this.input.requestLock();
  }
  private onMatchEnd(): void {
    const m = this.match;
    if (!m) return;
    if (m.winnerTeam === 0) this.hud?.toast('ビクトリー!', 'good');
    if (this.endTimer) clearTimeout(this.endTimer);
    this.endTimer = window.setTimeout(() => { if (this.match === m) this.showResult(); }, m.winnerTeam === 0 ? 3200 : 1200);
  }
  showResult(): void {
    const m = this.match;
    if (!m || this.resultShown) return;
    if (!m.result) return;
    this.resultShown = true;
    this.defeatEl?.remove(); this.defeatEl = null;
    this.input.enabled = false; this.expectUnlock = true; this.input.exitLock();
    let reward = { capsules: 0, xp: 0, levelUps: 0 };
    if (!this.recorded && !m.training) {
      this.recorded = true;
      const r = m.result;
      const rec: MatchRecord = { at: Date.now(), hero: r.heroId, place: r.place, teams: r.teams, kills: r.kills, damage: r.damage, win: r.win, duration: r.duration, mode: `${m.cfg.players}人` };
      reward = this.save.recordMatch(rec);
    }
    this.hud?.setVisible(false);
    this.music.play('result');
    this.setScreenEl(buildResult(this, m.result, reward));
    this.screen = 'result';
  }
  /** 試合を観戦のまま結果へ (敗北後) */
  forceResult(): void {
    const m = this.match;
    if (!m) return;
    if (!m.result) return;
    this.showResult();
  }
  /** 結果画面からロビーへ */
  resultToLobby(): void {
    this.transition(() => {
      this.disposeMatch();
      this.dev.onScreenChange();
      this.showLobby(true);
    });
  }

  // ------------------------------------------------------------ 入力
  private onEscape(): void {
    if (this.screen === 'match' && !this.resultShown) {
      if (this.invOpen) { this.toggleInventory(false); return; }
      if (this.mapOpen) { this.toggleMap(false); return; }
      this.setPaused(!this.paused);
    } else if (this.screen === 'lobby' || this.screen === 'capsule') {
      if (this.overlay) { this.closeOverlay(); this.audio.ui('back'); }
      else if (this.screen === 'capsule' && !this.capsule.busy) { this.leaveCapsule(); }
    }
  }
  private onArrow(d: number): void {
    if (this.screen === 'match' && this.match && this.match.player.state === 'dead') this.match.spectateCycle(d);
  }
  setPaused(p: boolean): void {
    if (this.screen !== 'match' || this.resultShown) return;
    this.paused = p;
    this.input.enabled = !p && !this.invOpen && !this.mapOpen;
    if (p) {
      this.expectUnlock = true; this.input.exitLock(); this.input.clear();
      this.overlay?.remove();
      this.overlay = buildPause(this);
      this.uiRoot.insertBefore(this.overlay, this.wipe);
    } else {
      this.overlay?.remove(); this.overlay = null;
      this.input.enabled = true; this.input.requestLock();
    }
  }
  toggleInventory(on?: boolean): void {
    if (!this.match || this.paused || this.mapOpen) return;
    on = on ?? !this.invOpen;
    if (on === this.invOpen) return;
    this.invOpen = on;
    this.input.uiKeys = this.invOpen || this.mapOpen;
    if (on) {
      this.expectUnlock = true; this.input.exitLock(); this.input.enabled = false; this.input.clear();
      this.invEl = buildInventory(this);
      this.uiRoot.insertBefore(this.invEl, this.wipe);
    } else {
      this.invEl?.remove(); this.invEl = null;
      this.input.enabled = true; this.input.requestLock();
    }
  }
  toggleMap(on?: boolean): void {
    if (!this.match || this.paused || this.invOpen) return;
    on = on ?? !this.mapOpen;
    if (on === this.mapOpen) return;
    this.mapOpen = on;
    this.input.uiKeys = this.invOpen || this.mapOpen;
    if (on) {
      this.expectUnlock = true; this.input.exitLock(); this.input.enabled = false; this.input.clear();
      const m = this.match;
      const cv = h('canvas', { width: 900, height: 900 }) as HTMLCanvasElement;
      const hint = m.player.phase === 'ship' ? 'クリックで降下目標を設定 (着地までガイド表示)' : 'クリックでその地点にピンを打つ';
      this.mapEl = h('div', { class: 'hud-abs bigmap screen' }, h('div', { class: 'h2' }, 'マップ'), cv, h('div', { class: 'dim' }, `${hint} ／ [${this.settings.bindings.map}] で閉じる`));
      this.mapEl.style.pointerEvents = 'auto';
      cv.addEventListener('click', ev => {
        const wp = bigMapToWorld(cv, ev);
        if (m.player.phase === 'ship' || m.player.phase === 'dive' || m.player.phase === 'chute') {
          this.dropTarget = wp; m.setDropTarget(wp.x, wp.z);
          this.hud?.toast('着地目標を設定', 'good'); this.audio.ping('go');
        } else {
          m.addPing(m.player, 'go', wp.x, m.world.heightAt(wp.x, wp.z) + 1, wp.z);
          this.audio.ping('go');
        }
      });
      this.uiRoot.insertBefore(this.mapEl, this.wipe);
      const tick = () => {
        if (!this.mapOpen || !this.match) return;
        drawBig(cv, this.match, this.match.player, { dropTarget: this.dropTarget, showShip: true });
        requestAnimationFrame(tick);
      };
      tick();
    } else {
      this.mapEl?.remove(); this.mapEl = null;
      this.input.enabled = true; this.input.requestLock();
    }
  }

  private buildCmd(first: boolean): Cmd {
    const c = newCmd();
    const i = this.input;
    const s = this.settings;
    if (!i.enabled || !this.match) return c;
    const me = this.match.player;
    c.moveZ = (i.isDown('forward') ? 1 : 0) - (i.isDown('back') ? 1 : 0);
    c.moveX = (i.isDown('right') ? 1 : 0) - (i.isDown('left') ? 1 : 0);
    c.jump = i.isDown('jump'); c.crouch = i.isDown('crouch'); c.sprint = i.isDown('sprint');
    c.fire = i.isDown('fire'); c.ads = i.isDown('ads');
    c.interact = i.isDown('interact');
    if (first) {
      c.jumpPressed = i.pressed('jump'); c.crouchPressed = i.pressed('crouch'); c.firePressed = i.pressed('fire');
      c.reload = i.pressed('reload'); c.interactPressed = i.pressed('interact');
      if (i.pressed('weapon1')) c.slot = 0; else if (i.pressed('weapon2')) c.slot = 1;
      if (i.wheel !== 0) c.slot = 1 - me.slot;
      c.ability = i.pressed('ability'); c.ultimate = i.pressed('ultimate');
      if (i.pressed('autoHeal')) c.heal = 'auto';
      else if (i.pressed('heal1')) c.heal = 'patch'; else if (i.pressed('heal2')) c.heal = 'kit';
      else if (i.pressed('heal3')) c.heal = 'cell'; else if (i.pressed('heal4')) c.heal = 'battery';
      // 視点
      const adsScale = me.adsT > 0.1 ? s.adsSens * (Math.tan(this.view!.fovNow * DEG / 2) / Math.tan(s.fov * DEG / 2)) : 1;
      const k = 0.0022 * s.mouseSens * lerp1(1, adsScale, me.adsT);
      c.dyaw = -this.mouseDX * k;
      c.dpitch = -this.mouseDY * k * (s.invertY ? -1 : 1);
    }
    // 降下
    if (me.phase === 'ship' && c.jump) this.match.playerJump();
    return c;
  }

  // ------------------------------------------------------------ 音声のイベント接続
  private bindMatchAudio(m: Match): void {
    const au = this.audio;
    const on = <K extends keyof MatchEvents>(k: K, fn: (e: MatchEvents[K]) => void) => this.offs.push(m.bus.on(k, fn));
    const isView = (a: { id: number }) => a.id === (this.view?.viewActor.id ?? m.player.id);
    const o = (a: { x: number; y: number; z: number; id: number }, h = 1.0) => isView(a) ? {} : { pos: { x: a.x, y: a.y + h, z: a.z } };
    on('gunshot', e => {
      const sil = e.weapon.stats.tracerDim;
      au.gunshot(e.weapon.def, { ...o(e.actor, 1.5), silenced: sil, vol: isView(e.actor) ? 1 : 1.2 });
    });
    on('reload', e => au.reload(o(e.actor), e.dur, e.empty));
    on('dry', e => au.dry(o(e.actor)));
    on('switch', e => au.switchWeapon(o(e.actor)));
    on('footstep', e => au.footstep(o(e.actor, 0), e.loud));
    on('jump', e => au.jump(o(e.actor)));
    on('land', e => au.land(o(e.actor, 0), e.hard));
    on('slide', e => au.slide(o(e.actor)));
    on('healStart', e => { if (isView(e.actor)) au.heal(false); });
    on('healDone', e => { if (isView(e.actor)) au.heal(true); });
    on('pickup', e => { if (e.actor === m.player) au.pickup(e.item.tier); });
    on('binOpen', e => au.binOpen({ pos: { x: e.bin.spawn.x, y: e.bin.spawn.y, z: e.bin.spawn.z } }));
    on('ability', e => au.ability(e.def.id, o(e.actor)));
    on('explosion', e => au.explosion({ pos: { x: e.x, y: e.y, z: e.z } }));
    on('launch', e => au.ability('pad', { pos: { x: e.dep.x, y: e.dep.y, z: e.dep.z } }));
    on('down', e => { if (!isView(e.victim)) au.down(false); });
    on('ping', e => { if (e.ping.team === m.player.team) au.ping(e.ping.kind); });
    on('kill', e => { if (e.attacker === m.player && e.victim.team !== m.player.team) au.hitMarker(e.head, false, true); });
    on('jump_ship', e => { if (e.actor === m.player) au.ui('swoosh'); });
  }

  // ------------------------------------------------------------ カプセル
  openCapsuleScreen(): void {
    this.transition(() => {
      this.closeOverlay();
      this.screen = 'capsule';
      this.capsulePreview = null;
      this.setScreenEl(buildCapsuleScreen(this));
    });
  }
  openCapsulePreview(rarities: (1 | 2 | 3 | 4)[]): void {
    const go = () => { this.capsulePreview = { rarities }; this.screen = 'capsule'; this.input.enabled = false; this.setScreenEl(buildCapsuleScreen(this)); };
    if (this.screen === 'match') { this.input.exitLock(); this.disposeMatch(); }
    this.transition(go);
  }
  leaveCapsule(): void {
    this.capHold = false; this.audio.charge(false);
    this.transition(() => { this.capsulePreview = null; this.showLobby(); });
  }

  // ------------------------------------------------------------ メインループ
  start(): void {
    this.showTitle();
    const loop = (now: number) => {
      requestAnimationFrame(loop);
      const dtReal = Math.min(0.1, (now - this.last) / 1000);
      this.last = now;
      this.frameMs = dtReal * 1000;
      this.worstMs = Math.max(this.worstMs * 0.995, this.frameMs);
      this.frames++; this.fpsT += dtReal;
      if (this.fpsT >= 0.5) {
        this.fps = this.frames / this.fpsT; this.frames = 0; this.fpsT = 0;
        const info = this.renderer.info;
        const mem = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory;
        this.fpsText = `FPS ${this.fps.toFixed(0)}  (${this.frameMs.toFixed(1)}ms, worst ${this.worstMs.toFixed(0)}ms)\ncalls ${info.render.calls}  tris ${(info.render.triangles / 1000).toFixed(0)}k\ngeo ${info.memory.geometries} tex ${info.memory.textures}${mem ? `\nJS ${(mem.usedJSHeapSize / 1048576).toFixed(0)}MB` : ''}\nres ${this.renderer.getPixelRatio().toFixed(2)}x  ${this.canvas.width}x${this.canvas.height}\nCPU sim ${this.cpuSim.toFixed(1)} view ${this.cpuView.toFixed(1)} submit ${this.cpuRender.toFixed(1)} hud ${this.cpuHud.toFixed(1)} ms`;
        this.dev.tickInfo(this.fpsText);
      }
      this.frame(dtReal);
    };
    requestAnimationFrame(loop);
  }

  private frame(dtReal: number): void {
    const r = this.renderer;
    r.info.reset();
    r.autoClear = true;
    const aspect = this.w / this.hgt;
    const dt = dtReal * this.timeScale;
    if (this.screen === 'title' || this.screen === 'lobby' || this.screen === 'result') {
      this.lobby.setMouse(this.lobbyHover.x, this.lobbyHover.y);
      this.lobby.update(dtReal, aspect);
      r.render(this.lobby.scene, this.lobby.camera);
      this.audio.setListener({ x: 0, y: 1.5, z: 6 }, 0, 0, -1);
    } else if (this.screen === 'capsule') {
      this.capsule.update(dtReal, aspect);
      r.render(this.capsule.scene, this.capsule.camera);
      this.capsuleFrame(dtReal);
    } else if (this.screen === 'match' && this.match && this.view) {
      const m = this.match;
      const t0 = performance.now();
      if (!this.paused && !this.freeze) {
        this.acc += dt;
        let steps = 0;
        let first = true;
        while (this.acc >= 1 / 60 && steps < 5) {
          this.acc -= 1 / 60; steps++;
          const cmd = this.buildCmd(first);
          if (this.freeCam) { /* プレイヤー操作を停止 */ }
          m.setPlayerCmd(this.freeCam ? newCmd() : cmd);
          if (first && !this.freeCam) this.handleUiKeys(m);
          if (this.godMode) { m.player.hp = m.player.maxHp; if (m.player.state === 'down') { m.player.state = 'alive'; m.player.hp = m.player.maxHp; } }
          m.update(1 / 60);
          first = false;
        }
        if (this.acc > 0.1) this.acc = 0;
      } else if (this.input.enabled) { /* ポーズ中 */ }
      // 武器取得などのフォーカスは Match.update で更新済み
      this.updateFreeCam(dtReal);
      const t1 = performance.now();
      const cam = this.view.update(dtReal, this.mouseDX, this.mouseDY, this.w, this.hgt);
      this.mouseDX = this.mouseDY = 0;
      const t2 = performance.now();
      this.view.render(r);
      const t3 = performance.now();
      this.hud?.update(dtReal);
      const t4 = performance.now();
      const k = 0.05;
      this.cpuSim += (t1 - t0 - this.cpuSim) * k; this.cpuView += (t2 - t1 - this.cpuView) * k; this.cpuRender += (t3 - t2 - this.cpuRender) * k; this.cpuHud += (t4 - t3 - this.cpuHud) * k;
      // 音: リスナーと風切り
      const f = new THREE.Vector3(0, 0, -1).applyEuler(this.view.camera.rotation);
      this.audio.setListener({ x: cam.pos.x, y: cam.pos.y, z: cam.pos.z }, f.x, f.y, f.z);
      const va = this.view.viewActor;
      this.audio.wind(va.phase === 'dive' ? clamp(-va.vy / 60, 0.1, 1) : va.phase === 'chute' ? 0.15 : va.phase === 'ship' ? 0.1 : 0);
      this.music.setTension(clamp((m.player.status.reveal > 0 ? 0.3 : 0) + (m.time - m.player.lastHitT < 6 ? 0.6 : 0) + (m.zone?.state === 'shrink' ? 0.3 : 0), 0, 1));
      if (m.state === 'ended' && m.winnerTeam === 0 && !this.resultShown) { /* 勝利演出は HUD が表示 */ }
      // 自動検証/デバッグ用: 開発中の自動カメラ等はなし
      if (!m.training && m.result && !this.resultShown && !this.defeatEl && m.state === 'ended' && m.winnerTeam !== 0 && !this.endTimer) this.onMatchEnd();
      // ポインターロックが外れたままなら、クリックで開始するよう案内
      const needLock = this.input.enabled && !this.input.locked && !this.paused && !this.freeCam;
      this.lockHintT = needLock ? this.lockHintT + dtReal : 0;
      this.lockHint.classList.toggle('hidden', this.lockHintT < 1.2);
      void this.lastToggleT; void this.lastAbilityReady; void this.lowFpsT;
    }
    // 入力の毎フレーム処理 (ロビー等)
    this.input.endFrame();
  }

  private handleUiKeys(m: Match): void {
    const i = this.input;
    if (i.pressed('inventory')) this.toggleInventory();
    else if (i.pressed('map')) this.toggleMap();
    if (i.pressed('ping') && m.player.state !== 'dead') m.playerPing();
    this.mouseDX += i.mouseDX; this.mouseDY += i.mouseDY;
  }
  /** マウス移動量の取り込み (Input がフレーム末に消すため、先に退避) */
  pumpMouse(): void { this.mouseDX += 0; }

  private capsuleFrame(dt: number): void {
    const charge = this.capsule.hold(this.capHold && !this.capsule.busy && this.capsule.phase !== 'done', dt);
    this.audio.charge(this.capsule.phase === 'charging' && this.capHold);
    const fill = document.getElementById('cap-fill');
    if (fill) fill.style.width = (charge * 100).toFixed(0) + '%';
    const fl = document.getElementById('cap-flash');
    if (fl) fl.style.opacity = String(Math.min(0.9, this.capsule.flashAmount));
  }

  // ------------------------------------------------------------ フリーカメラ (開発用)
  setFreeCam(on: boolean): void {
    if (!this.view || !this.match) return;
    this.freeCam = on;
    this.view.freeCam = on;
    if (on) {
      const c = this.view.camera;
      this.view.freeCamPos.copy(c.position); this.view.freeYaw = this.match.player.yaw; this.view.freePitch = this.match.player.pitch;
    }
  }
  private updateFreeCam(dt: number): void {
    if (!this.freeCam || !this.view) return;
    const i = this.input, v = this.view;
    v.freeYaw -= i.mouseDX * 0.0022; v.freePitch = clamp(v.freePitch - i.mouseDY * 0.0022, -1.55, 1.55);
    const sp = (i.isDown('sprint') ? 40 : 10) * dt;
    const fx = -Math.sin(v.freeYaw) * Math.cos(v.freePitch), fy = Math.sin(v.freePitch), fz = -Math.cos(v.freeYaw) * Math.cos(v.freePitch);
    const rx = Math.cos(v.freeYaw), rz = -Math.sin(v.freeYaw);
    const mz = (i.isDown('forward') ? 1 : 0) - (i.isDown('back') ? 1 : 0), mx = (i.isDown('right') ? 1 : 0) - (i.isDown('left') ? 1 : 0);
    v.freeCamPos.x += (fx * mz + rx * mx) * sp; v.freeCamPos.y += (fy * mz + (i.isDown('jump') ? 1 : 0) - (i.isDown('crouch') ? 1 : 0)) * sp; v.freeCamPos.z += (fz * mz + rz * mx) * sp;
  }
}

function lerp1(a: number, b: number, t: number): number { return a + (b - a) * t; }
export { WEAPONS, DEFAULT_BINDINGS };
