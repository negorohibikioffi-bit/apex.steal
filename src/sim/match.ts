import { RNG } from '../core/rng';
import { Bus } from '../core/events';
import { clamp, dist2D, type V3 } from '../core/math';
import { HEROES } from '../data/characters';
import { STARTER_WEAPON } from '../data/weapons';
import { RARITY_INFO, type LootItem } from '../data/items';
import { Actor, newCmd, type Cmd } from './actor';
import { Combat } from './combat';
import { Abilities, type Deployable } from './abilities';
import { WeaponState } from './gear';
import { pickup, dropAll, type LootSink } from './invops';
import { rollItem, rollBin } from './loot';
import { Zone } from './zone';
import { NavGrid } from './nav';
import { buildMainMap, buildTrainingMap, type MapData, type BinSpawn } from './mapgen';
import { AIBrain, type Difficulty } from './ai';
import type { World } from './physics';
import type { AbilityDef } from '../data/characters';

export interface GroundItem { id: number; item: LootItem; x: number; y: number; z: number; born: number; popFrom?: number }
export interface BinState { id: number; spawn: BinSpawn; opened: boolean; openT: number }
export interface Ping { id: number; team: number; owner: Actor; kind: 'go' | 'enemy' | 'loot' | 'danger'; x: number; y: number; z: number; ttl: number; label: string }
export interface Noise { x: number; z: number; r: number; t: number; team: number; kind: 'shot' | 'step'; id: number }
export interface Ship { x: number; y: number; z: number; dx: number; dz: number; speed: number; t: number; yaw: number; length: number; progress: number }

export interface MatchEvents extends Record<string, unknown> {
  impact: { pos: V3; nx: number; ny: number; nz: number; kind: 'world' | 'actor' | 'shield'; mat: string; part: string };
  shot: { from: V3; dir: V3; len: number; shooter: Actor; color: string; dim: boolean; pellet: number; weaponId: string };
  gunshot: { actor: Actor; weapon: WeaponState; pos: V3; noise: number };
  damage: { victim: Actor; attacker: Actor | null; amount: number; head: boolean; shieldBreak: boolean; source: string; willDown: boolean };
  down: { victim: Actor; attacker: Actor | null; source: string };
  kill: { victim: Actor; attacker: Actor | null; source: string; head: boolean };
  revive: { victim: Actor; reviver: Actor };
  reload: { actor: Actor; dur: number; empty: boolean };
  reloadDone: { actor: Actor };
  switch: { actor: Actor };
  dry: { actor: Actor };
  healStart: { actor: Actor; id: string };
  healDone: { actor: Actor; id: string };
  land: { actor: Actor; speed: number; hard: boolean };
  slide: { actor: Actor };
  jump: { actor: Actor };
  footstep: { actor: Actor; loud: number };
  ability: { actor: Actor; idx: number; def: AbilityDef };
  abilityDenied: { actor: Actor };
  abilityHit: { actor: Actor; victim: Actor; id: string };
  deployable: { dep: Deployable; added: boolean };
  launch: { actor: Actor; dep: Deployable };
  explosion: { x: number; y: number; z: number; color: string; r: number };
  jammed: { actor: Actor };
  pickup: { actor: Actor; item: LootItem; msg: string };
  binOpen: { bin: BinState };
  dropItem: { ground: GroundItem };
  ping: { ping: Ping };
  zone: { text: string; phase: number };
  announce: { text: string; kind: 'info' | 'warn' | 'good' };
  teamOut: { team: number; place: number };
  matchEnd: { winner: number };
  jump_ship: { actor: Actor };
}

export interface MatchConfig {
  mode: 'royale' | 'training';
  players: number;            // 総人数 (3の倍数)
  difficulty: Difficulty;
  seed: number;
  heroId: string;
  playerName: string;
  allyHeroes?: string[];
  skins?: Record<string, string>;
  dropTarget?: { x: number; z: number } | null;
}

export interface MatchResult {
  win: boolean; place: number; teams: number; kills: number; damage: number; duration: number; heroId: string; mode: string;
  squad: { name: string; hero: string; kills: number; damage: number; isPlayer: boolean }[];
}

const NAMES = ['ユズ', 'カナタ', 'ハル', 'ソラ', 'レン', 'ミナト', 'アカリ', 'シグレ', 'ホムラ', 'イオ', 'ナギ', 'ツバサ', 'リョウ', 'アオイ', 'スバル', 'ヒカル',
  'マイカ', 'トウマ', 'ユイ', 'コハク', 'ライカ', 'ジン', 'ノエル', 'カイ', 'ミズキ', 'レイ', 'セナ', 'タクト', 'ハヤテ', 'ルカ', 'シオン', 'ダイチ', 'ナツメ', 'ゲン'];

// 地図・ナビは重いので使い回す
let mainMap: MapData | null = null, mainNav: NavGrid | null = null;
let trainMap: MapData | null = null, trainNav: NavGrid | null = null;
export function getMap(training: boolean): { map: MapData; nav: NavGrid } {
  if (training) {
    trainMap ??= buildTrainingMap();
    trainNav ??= new NavGrid(trainMap.world);
    return { map: trainMap, nav: trainNav };
  }
  mainMap ??= buildMainMap();
  mainNav ??= new NavGrid(mainMap.world);
  return { map: mainMap, nav: mainNav };
}

let groundIdSeq = 1;

export class Match implements LootSink {
  cfg: MatchConfig;
  map: MapData;
  world: World;
  nav: NavGrid;
  rng: RNG;
  bus = new Bus<MatchEvents>();
  combat: Combat;
  abilities: Abilities;
  zone: Zone | null = null;
  actors: Actor[] = [];
  player!: Actor;
  teamCount = 0;
  loot: GroundItem[] = [];
  bins: BinState[] = [];
  pings: Ping[] = [];
  noises: Noise[] = [];
  ship: Ship | null = null;
  time = 0;
  state: 'drop' | 'play' | 'ended' = 'play';
  training: boolean;
  teamPlace = new Map<number, number>();
  playerOut = false;
  winnerTeam = -1;
  result: MatchResult | null = null;
  spectateId = -1;
  private zoneTick = 0;
  private cmds = new Map<number, Cmd>();
  private nextPing = 1;
  focus: { kind: 'item'; g: GroundItem } | { kind: 'bin'; b: BinState } | { kind: 'revive'; a: Actor } | null = null;
  interactHold = 0;
  playerJumped = false;
  dropTarget: { x: number; z: number } | null = null;
  allyJumpAt = new Map<number, number>();
  dummyT = new Map<number, number>();

  constructor(cfg: MatchConfig) {
    this.cfg = cfg;
    this.training = cfg.mode === 'training';
    const { map, nav } = getMap(this.training);
    this.map = map; this.world = map.world; this.nav = nav;
    this.rng = new RNG(cfg.seed);
    this.combat = new Combat(this);
    this.abilities = new Abilities(this);
    this.dropTarget = cfg.dropTarget ?? null;
    if (this.training) this.setupTraining(); else this.setupRoyale();
  }

  emit<K extends keyof MatchEvents>(k: K, e: MatchEvents[K]): void {
    // AI の聴覚用ノイズ
    if (k === 'gunshot') {
      const g = e as MatchEvents['gunshot'];
      this.noises.push({ x: g.pos.x, z: g.pos.z, r: g.noise, t: this.time, team: g.actor.team, kind: 'shot', id: g.actor.id });
    } else if (k === 'footstep') {
      const f = e as MatchEvents['footstep'];
      const r = f.loud === 2 ? 26 : f.loud === 1 ? 14 : 4;
      this.noises.push({ x: f.actor.x, z: f.actor.z, r, t: this.time, team: f.actor.team, kind: 'step', id: f.actor.id });
    }
    this.bus.emit(k, e);
  }

  // ---------------------------------------------------------------- 構築
  private makeActor(id: number, name: string, team: number, hero: string, skin = ''): Actor {
    const a = new Actor(id, name, team, hero);
    a.skin = skin;
    a.weapons[0] = new WeaponState(STARTER_WEAPON);
    a.inv.ammo.light = 28;
    a.shield = 0;
    return a;
  }

  private setupRoyale(): void {
    const cfg = this.cfg;
    const total = Math.max(6, Math.round(cfg.players / 3) * 3);
    this.teamCount = total / 3;
    const names = this.rng.shuffle([...NAMES]);
    let id = 0, ni = 0;
    for (let t = 0; t < this.teamCount; t++) {
      const heroes = this.rng.shuffle(HEROES.map(h => h.id));
      for (let k = 0; k < 3; k++) {
        let hero = heroes[k];
        if (t === 0) {
          if (k === 0) hero = cfg.heroId;
          else hero = cfg.allyHeroes?.[k - 1] ?? heroes.filter(h => h !== cfg.heroId && h !== cfg.allyHeroes?.[0])[k - 1] ?? heroes[k];
        }
        const name = t === 0 && k === 0 ? cfg.playerName : names[ni++ % names.length];
        const a = this.makeActor(id++, name, t, hero, t === 0 && k === 0 ? (cfg.skins?.[hero] ?? '') : '');
        a.phase = 'ship';
        if (t === 0 && k === 0) { a.isPlayer = true; this.player = a; }
        else a.ai = new AIBrain(a, this, cfg.difficulty);
        this.actors.push(a);
      }
    }
    // 降下船
    const th = this.rng.range(0, Math.PI * 2), off = this.rng.range(-70, 70);
    const dx = Math.cos(th), dz = Math.sin(th), nx = -dz, nz = dx;
    const L = 340;
    this.ship = { x: nx * off - dx * L, y: 300, z: nz * off - dz * L, dx, dz, speed: 24, t: 0, yaw: Math.atan2(-dx, -dz), length: L * 2, progress: 0 };
    this.state = 'drop';
    // 各チームの降下目標
    const usable = this.map.pois.filter(p => {
      const lat = Math.abs((p.x - nx * off) * nx + (p.z - nz * off) * nz);
      return lat < 170;
    });
    const poiPool = usable.length ? usable : this.map.pois;
    for (let t = 0; t < this.teamCount; t++) {
      const poi = this.rng.weighted(poiPool, p => (p.tier === 3 ? 3 : p.tier === 2 ? 2.2 : 1));
      const target = { x: poi.x + this.rng.range(-poi.r * 0.5, poi.r * 0.5), z: poi.z + this.rng.range(-poi.r * 0.5, poi.r * 0.5) };
      const proj = (target.x - this.ship.x) * dx + (target.z - this.ship.z) * dz;
      const lat = Math.abs((target.x - this.ship.x) * nx + (target.z - this.ship.z) * nz);
      const lead = 55 + lat * 0.45 + this.rng.range(0, 40);
      for (const a of this.actors) {
        if (a.team !== t) continue;
        a.ai?.setDrop(target, proj - lead + (a.isPlayer ? 0 : this.rng.range(0, 14)));
      }
    }
    this.zone = new Zone(new RNG(cfg.seed ^ 0x5eed), this.nav);
    this.spawnLoot();
    this.updateShip(0);
  }

  private setupTraining(): void {
    const cfg = this.cfg;
    this.teamCount = 2;
    const p = this.makeActor(0, cfg.playerName, 0, cfg.heroId, cfg.skins?.[cfg.heroId] ?? '');
    p.isPlayer = true; this.player = p;
    const sp = this.map.spawnPoints[0];
    p.x = sp.x; p.z = sp.z; p.y = this.world.heightAt(sp.x, sp.z); p.phase = 'ground'; p.grounded = true; p.yaw = 0;
    p.cd = [0, 0];
    this.actors.push(p);
    const spots: [number, number, boolean][] = [[-20, -20, false], [-8, -30, true], [8, -22, false], [22, -30, true], [0, -45, false], [30, -10, true]];
    spots.forEach(([x, z, mv], i) => {
      const d = this.makeActor(1 + i, `ターゲット${i + 1}`, 1, HEROES[(i * 3) % HEROES.length].id);
      d.isDummy = true; d.x = x; d.z = z; d.y = 0; d.phase = 'ground'; d.grounded = true; d.yaw = Math.PI;
      d.inv.armor = 2; d.shield = 75; d.weapons[0] = null;
      this.dummyT.set(d.id, mv ? 1 : 0);
      this.actors.push(d);
    });
    // 全武器を並べる
    this.state = 'play';
    this.spawnLoot();
    p.inv.ammo = { light: 120, heavy: 100, shell: 36, sniper: 30, energy: 90 };
    p.inv.heals = { patch: 5, kit: 2, cell: 5, battery: 2 };
  }

  private spawnLoot(): void {
    const rng = new RNG(this.cfg.seed ^ 0xabc123);
    if (this.training) {
      const { WEAPON_LIST } = require_weapons();
      WEAPON_LIST.forEach((w, i) => {
        const s = this.map.loot[i];
        if (!s) return;
        const att: Record<string, string> = {};
        this.addGround({ kind: 'weapon', id: w.id, qty: w.mag, tier: 3, attach: att }, s.x, s.y, s.z, true);
      });
      const s2 = this.map.loot.slice(8);
      for (const s of s2) this.addGround(rollItem(rng, 3), s.x, s.y, s.z, true);
      return;
    }
    for (const s of this.map.loot) {
      // 一部のスポットは何も出ない (密度調整)
      if (!rng.chance(s.indoor ? 0.92 : 0.7)) continue;
      this.addGround(rollItem(rng, s.tier), s.x, s.y, s.z, true);
      if (s.tier === 3 && rng.chance(0.35)) this.addGround(rollItem(rng, s.tier), s.x + rng.range(-0.5, 0.5), s.y, s.z + rng.range(-0.5, 0.5), true);
    }
    this.map.bins.forEach((b, i) => this.bins.push({ id: i, spawn: b, opened: false, openT: 0 }));
  }

  addGround(item: LootItem, x: number, y: number, z: number, noPop = false): GroundItem {
    const g: GroundItem = { id: groundIdSeq++, item, x, y, z, born: this.time, popFrom: noPop ? undefined : y + 0.6 };
    this.loot.push(g);
    this.emit('dropItem', { ground: g });
    return g;
  }
  dropItem(item: LootItem, x: number, y: number, z: number): void {
    const a = this.rng.range(0, Math.PI * 2), r = this.rng.range(0.7, 1.4);
    const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
    const gy = this.world.groundAt(px, pz, y + 1.5, 0.2, 1.0) + 0.35;
    this.addGround(item, px, gy, pz);
  }
  removeGround(g: GroundItem): void {
    const i = this.loot.indexOf(g);
    if (i >= 0) this.loot.splice(i, 1);
  }

  // ---------------------------------------------------------------- 更新
  setPlayerCmd(c: Cmd): void { this.cmds.set(this.player.id, c); }

  update(dt: number): void {
    if (this.state === 'ended' && !this.training) { /* 観戦用に更新は継続 */ }
    dt = Math.min(dt, 0.05);
    this.time += dt;
    this.updateShip(dt);
    // ノイズ掃除
    while (this.noises.length && this.time - this.noises[0].t > 1.2) this.noises.shift();

    const idle = newCmd();
    for (const a of this.actors) {
      if (a.state === 'dead') continue;
      let cmd: Cmd;
      if (a.isPlayer) cmd = this.cmds.get(a.id) ?? idle;
      else if (a.ai) { a.ai.think(dt); cmd = a.ai.cmd; }
      else if (a.isDummy) cmd = this.dummyCmd(a, dt);
      else cmd = idle;
      a.update(cmd, dt, this);
    }
    this.abilities.update(dt);
    this.updateInteractions(dt);
    this.updateBleed(dt);
    this.updateZone(dt);
    this.updateBins(dt);
    this.updateDummies(dt);
    this.pings = this.pings.filter(p => (p.ttl -= dt) > 0);
    // 画面外に出た床抜け救済
    for (const a of this.actors) {
      if (a.state !== 'dead' && a.phase === 'ground' && a.y < -40) { a.y = this.world.heightAt(a.x, a.z) + 1; a.vy = 0; }
      if (a.state !== 'dead' && a.phase === 'ground' && !isFinite(a.x + a.y + a.z)) { a.x = 0; a.z = 0; a.y = 20; a.vx = a.vy = a.vz = 0; }
    }
  }

  private dummyCmd(a: Actor, dt: number): Cmd {
    const c = newCmd();
    if (a.state !== 'alive') return c;
    if (this.dummyT.get(a.id)) {
      const t = this.time + a.id * 1.7;
      c.moveX = Math.sin(t * 0.9) > 0 ? 1 : -1;
      c.crouch = Math.sin(t * 0.37) > 0.8;
    }
    void dt;
    return c;
  }
  private updateDummies(dt: number): void {
    if (!this.training) return;
    for (const a of this.actors) {
      if (!a.isDummy) continue;
      if (a.state === 'dead') {
        const t = (a.zoneT += dt);
        if (t > 3) {
          a.zoneT = 0; a.state = 'alive'; a.hp = a.maxHp; a.shield = 75; a.downHp = 0;
          const home = [[-20, -20], [-8, -30], [8, -22], [22, -30], [0, -45], [30, -10]][a.id - 1];
          a.x = home[0]; a.z = home[1]; a.y = 0; a.vx = a.vz = 0;
        }
      }
    }
  }

  // ---- 船と降下
  private updateShip(dt: number): void {
    const s = this.ship;
    if (!s) return;
    s.t += dt;
    s.progress = s.t * s.speed;
    s.x += s.dx * s.speed * dt; s.z += s.dz * s.speed * dt;
    let anyInShip = false;
    for (const a of this.actors) {
      if (a.phase !== 'ship') continue;
      anyInShip = true;
      a.x = s.x; a.y = s.y - 3; a.z = s.z; a.yaw = s.yaw;
      // 船内の視点: 進行方向
      let jump = false;
      if (s.progress > s.length - 45) jump = true; // 強制降下: マップを出る直前
      else if (a.isPlayer) {
        jump = false;
      } else if (a.ai) {
        jump = a.ai.shouldJump(s.progress, s.length);
        const pj = this.allyJumpAt.get(a.id);
        if (a.team === 0 && this.playerJumped && pj !== undefined && this.time >= pj) jump = true;
        if (a.team === 0 && !this.playerJumped && a.ai.followLeaderDrop) jump = false;
      }
      if (jump) this.jumpFromShip(a);
    }
    if (!anyInShip && s.progress > s.length) this.ship = null;
    if (this.state === 'drop' && !this.actors.some(a => a.phase === 'ship')) this.state = 'play';
    if (this.state === 'drop' && s.progress > 120) { /* 降下中も試合は進行 */ }
  }
  jumpFromShip(a: Actor): void {
    if (a.phase !== 'ship') return;
    a.phase = 'dive';
    a.vx = this.ship ? this.ship.dx * 10 : 0; a.vz = this.ship ? this.ship.dz * 10 : 0; a.vy = -4;
    a.pitch = -0.5;
    if (a.isPlayer) {
      this.playerJumped = true;
      this.actors.filter(x => x.team === 0 && !x.isPlayer && x.phase === 'ship').forEach(x => this.allyJumpAt.set(x.id, this.time + this.rng.range(0.4, 1.4)));
    }
    this.emit('jump_ship', { actor: a });
  }
  /** プレイヤー: 降下ボタン */
  playerJump(): void {
    if (this.player.phase === 'ship') this.jumpFromShip(this.player);
  }
  setDropTarget(x: number, z: number): void {
    this.dropTarget = { x, z };
  }

  // ---- インタラクション
  findFocus(a: Actor): Match['focus'] {
    if (a.state !== 'alive' || a.phase !== 'ground') return null;
    const eye = a.eyePos();
    const aim = a.aimDir();
    // 蘇生
    for (const o of this.actors) {
      if (o.team === a.team && o.state === 'down' && Math.hypot(o.x - a.x, o.z - a.z) < 2.4 && Math.abs(o.y - a.y) < 2) return { kind: 'revive', a: o };
    }
    let best: Match['focus'] = null, bs = 0.78;
    const test = (x: number, y: number, z: number, maxD: number, mk: () => NonNullable<Match['focus']>) => {
      const dx = x - eye.x, dy = y - eye.y, dz = z - eye.z;
      const d = Math.hypot(dx, dy, dz);
      if (d > maxD) return;
      const dot = (dx * aim.x + dy * aim.y + dz * aim.z) / (d || 1);
      const sc = d < 1.3 ? Math.max(dot, 0.9) : dot;
      if (sc > bs) {
        bs = sc;
        best = mk();
      }
    };
    for (const g of this.loot) {
      if (Math.abs(g.x - a.x) > 3.6 || Math.abs(g.z - a.z) > 3.6) continue;
      test(g.x, g.y, g.z, 3.4, () => ({ kind: 'item', g }));
    }
    for (const b of this.bins) {
      if (b.opened || Math.abs(b.spawn.x - a.x) > 3.6 || Math.abs(b.spawn.z - a.z) > 3.6) continue;
      test(b.spawn.x, b.spawn.y, b.spawn.z, 3.4, () => ({ kind: 'bin', b }));
    }
    return best;
  }

  private updateInteractions(dt: number): void {
    // プレイヤーの注視対象
    const p = this.player;
    this.focus = p ? this.findFocus(p) : null;
    // 蘇生進行
    for (const a of this.actors) a.reviver = null;
    for (const a of this.actors) {
      if (a.state !== 'alive') continue;
      const wants = a.isPlayer ? !!this.cmds.get(a.id)?.interact : !!a.ai?.reviveTarget;
      const target = a.isPlayer ? (this.focus?.kind === 'revive' ? this.focus.a : null) : a.ai?.reviveTarget ?? null;
      if (!wants || !target || target.state !== 'down') continue;
      if (Math.hypot(target.x - a.x, target.z - a.z) > 2.6) continue;
      target.reviver = a;
      const dur = 5 * (a.heroId === 'noa' ? 0.7 : 1);
      target.reviveProgress += dt / dur;
      a.vx *= 0.8; a.vz *= 0.8;
      if (target.reviveProgress >= 1) {
        target.state = 'alive'; target.hp = 30; target.downHp = 0; target.reviveProgress = 0; target.h = 1.8;
        this.emit('revive', { victim: target, reviver: a });
      }
    }
    for (const a of this.actors) {
      if (a.state === 'down' && !a.reviver) a.reviveProgress = Math.max(0, a.reviveProgress - dt * 0.5);
    }
    // プレイヤーの拾う/開ける
    const c = p ? this.cmds.get(p.id) : null;
    if (p && c && p.state === 'alive') {
      if (c.interactPressed && this.focus) {
        if (this.focus.kind === 'item') this.pickupGround(p, this.focus.g);
        else if (this.focus.kind === 'bin') this.openBin(this.focus.b);
      }
    }
  }

  pickupGround(a: Actor, g: GroundItem): boolean {
    if (!this.loot.includes(g)) return false;
    const r = pickup(a, g.item, this);
    if (!r.ok) {
      if (a.isPlayer) this.emit('announce', { text: r.msg, kind: 'warn' });
      return false;
    }
    if (r.remaining) g.item = r.remaining; else this.removeGround(g);
    this.emit('pickup', { actor: a, item: g.item, msg: r.msg });
    return true;
  }

  openBin(b: BinState): void {
    if (b.opened) return;
    b.opened = true; b.openT = 0;
    const items = rollBin(this.rng, b.spawn.tier);
    for (const it of items) this.dropItem(it, b.spawn.x, b.spawn.y + 0.2, b.spawn.z);
    this.emit('binOpen', { bin: b });
  }
  private updateBins(dt: number): void { for (const b of this.bins) if (b.opened) b.openT += dt; }

  // ---- ダウン/ゾーン
  private updateBleed(dt: number): void {
    for (const a of this.actors) {
      if (a.state !== 'down') continue;
      if (!a.reviver) a.downHp -= 1.2 * dt;
      if (a.downHp <= 0) this.combat.kill(a, a.lastDamager, { source: 'bleed', head: false });
    }
  }
  private updateZone(dt: number): void {
    if (!this.zone) return;
    const z = this.zone;
    const prevPhase = z.phase, prevState = z.state;
    z.update(dt);
    if (z.phase !== prevPhase || z.state !== prevState) {
      if (z.state === 'shrink') this.emit('zone', { text: '安全地帯が縮小を開始', phase: z.phase });
      else if (z.state === 'wait' && z.phase >= 0) this.emit('zone', { text: '次の安全地帯が決定', phase: z.phase });
    }
    this.zoneTick += dt;
    if (this.zoneTick >= 1) {
      this.zoneTick -= 1;
      const dps = z.phase < 0 ? 1 : z.dps;
      for (const a of this.actors) {
        if (a.state === 'dead' || a.phase === 'ship') continue;
        if (z.outside(a.x, a.z)) this.combat.damage(a, null, dps, { source: 'zone', head: false });
      }
    }
  }

  // ---- ping
  addPing(owner: Actor, kind: Ping['kind'], x: number, y: number, z: number, label = ''): Ping {
    this.pings = this.pings.filter(p => !(p.owner === owner));
    const p: Ping = { id: this.nextPing++, team: owner.team, owner, kind, x, y, z, ttl: 9, label };
    this.pings.push(p);
    this.emit('ping', { ping: p });
    return p;
  }
  /** プレイヤーの視線先にピンを打つ */
  playerPing(): Ping | null {
    const a = this.player;
    if (a.state === 'dead') return null;
    const o = a.eyePos(), d = a.aimDir();
    const r = this.world.raycast(o, d, 300, { bulletOnly: false });
    let kind: Ping['kind'] = 'go', label = '';
    let tx = o.x + d.x * r.t, ty = o.y + d.y * r.t, tz = o.z + d.z * r.t;
    // 敵・物資へのスナップ
    let bestE: Actor | null = null, bestEs = 0.985;
    for (const e of this.actors) {
      if (e.team === a.team || e.state === 'dead' || e.phase === 'ship') continue;
      const dx = e.x - o.x, dy = e.y + 1 - o.y, dz = e.z - o.z, dd = Math.hypot(dx, dy, dz);
      if (dd > 220 || dd > r.t + 2) continue;
      const dot = (dx * d.x + dy * d.y + dz * d.z) / dd;
      if (dot > bestEs && this.world.los(o, { x: e.x, y: e.y + 1, z: e.z })) { bestEs = dot; bestE = e; }
    }
    if (bestE) { kind = 'enemy'; label = '敵'; tx = bestE.x; ty = bestE.y + 1; tz = bestE.z; }
    else {
      let bestG: GroundItem | null = null, bs = 0.985;
      for (const g of this.loot) {
        const dx = g.x - o.x, dy = g.y - o.y, dz = g.z - o.z, dd = Math.hypot(dx, dy, dz);
        if (dd > 60) continue;
        const dot = (dx * d.x + dy * d.y + dz * d.z) / dd;
        if (dot > bs) { bs = dot; bestG = g; }
      }
      if (bestG) { kind = 'loot'; label = '物資'; tx = bestG.x; ty = bestG.y; tz = bestG.z; }
    }
    return this.addPing(a, kind, tx, ty, tz, label);
  }

  // ---- 死亡・勝敗
  onActorDead(v: Actor): void {
    dropAll(v, this);
    v.weapons = [null, null];
    const teamAlive = this.actors.some(a => a.team === v.team && a.state !== 'dead');
    if (!teamAlive && !this.training && !this.teamPlace.has(v.team)) {
      const alive = this.aliveTeams().length;
      const place = alive + 1;
      this.teamPlace.set(v.team, place);
      for (const a of this.actors) if (a.team === v.team) a.placement = place;
      this.emit('teamOut', { team: v.team, place });
      if (v.team === 0) {
        this.playerOut = true;
        this.finishResult(place, false);
      }
      this.checkEnd();
    }
    if (this.training && v.isPlayer) {
      // 訓練場ではその場で復活
      setTimeout(() => this.respawnTrainingPlayer(), 800);
    }
  }
  private respawnTrainingPlayer(): void {
    const p = this.player;
    p.state = 'alive'; p.hp = p.maxHp; p.shield = 0; p.x = 0; p.z = 46; p.y = 0; p.vx = p.vz = p.vy = 0;
    p.weapons[0] ??= new WeaponState(STARTER_WEAPON);
    p.inv.ammo = { light: 120, heavy: 100, shell: 36, sniper: 30, energy: 90 };
  }
  aliveTeams(): number[] {
    const s = new Set<number>();
    for (const a of this.actors) if (a.state !== 'dead') s.add(a.team);
    return [...s];
  }
  aliveCount(): number { return this.actors.filter(a => a.state !== 'dead').length; }
  private checkEnd(): void {
    if (this.training || this.state === 'ended') return;
    const alive = this.aliveTeams();
    if (alive.length <= 1) {
      this.winnerTeam = alive[0] ?? -1;
      this.state = 'ended';
      if (alive[0] !== undefined) this.teamPlace.set(alive[0], 1);
      if (alive[0] === 0) this.finishResult(1, true);
      this.emit('matchEnd', { winner: this.winnerTeam });
    }
  }
  private finishResult(place: number, win: boolean): void {
    if (this.result) return;
    const squad = this.actors.filter(a => a.team === 0).map(a => ({ name: a.name, hero: a.heroId, kills: a.kills, damage: Math.round(a.damageDealt), isPlayer: a.isPlayer }));
    const me = this.player;
    this.result = {
      win, place, teams: this.teamCount, kills: squad.reduce((s, x) => s + x.kills, 0), damage: squad.reduce((s, x) => s + x.damage, 0),
      duration: this.time, heroId: me.heroId, mode: this.cfg.mode, squad,
    };
    void me;
  }

  /** 観戦対象 */
  spectateTargets(): Actor[] {
    const mates = this.actors.filter(a => a.team === 0 && a.state !== 'dead' && !a.isPlayer);
    if (mates.length) return mates;
    return this.actors.filter(a => a.state === 'alive');
  }
  spectateCurrent(): Actor | null {
    const list = this.spectateTargets();
    if (!list.length) return null;
    return list.find(a => a.id === this.spectateId) ?? list[0];
  }
  spectateCycle(dir: number): void {
    const list = this.spectateTargets();
    if (!list.length) return;
    const i = Math.max(0, list.findIndex(a => a.id === this.spectateId));
    this.spectateId = list[(i + dir + list.length) % list.length].id;
  }

  // ---- 補助
  teamMates(a: Actor): Actor[] { return this.actors.filter(o => o.team === a.team && o !== a); }
  enemiesOf(a: Actor): Actor[] { return this.actors.filter(o => o.team !== a.team && o.state !== 'dead'); }
  /** 試合の経過演出用 */
  rarityColor(r: number): string { return RARITY_INFO[clamp(r, 1, 4) as 1 | 2 | 3 | 4].color; }
  distTo(a: Actor, b: Actor): number { return dist2D(a, b); }
}

// 遅延 import (循環参照回避)
import { WEAPON_LIST as WL } from '../data/weapons';
function require_weapons() { return { WEAPON_LIST: WL }; }
