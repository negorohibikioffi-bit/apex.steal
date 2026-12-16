import * as THREE from 'three';
import type { Match } from '../sim/match';
import type { Actor } from '../sim/actor';
import type { Settings } from '../core/settings';
import { clamp, damp, DEG } from '../core/math';
import { WorldView } from './worldView';
import { LootView } from './lootView';
import { DeployView } from './deployView';
import { FX } from './fx';
import { buildHeroModel, type HeroRig } from './models';
import { ViewModel } from './viewmodel';
import { REWARD_BY_ID } from '../data/rewards';
import type { TimeOfDay } from './sky';
import { disposeTree } from './dispose';

interface ActorView { rig: HeroRig; actor: Actor; wkey: string; canopy: THREE.Mesh; ghost: THREE.Mesh; skin: string; rotX: number }

export interface CamInfo { fov: number; yaw: number; pitch: number; pos: THREE.Vector3 }

const ghostMat = new THREE.MeshBasicMaterial({ color: 0xff3b8d, transparent: true, opacity: 0.55, depthTest: false, depthWrite: false });

export class GameView {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(90, 16 / 9, 0.08, 1400);
  world: WorldView;
  loot: LootView;
  deploy: DeployView;
  fx = new FX();
  vm = new ViewModel();
  zoneWall = WorldView.makeZoneWall();
  views = new Map<number, ActorView>();
  private shipMesh: THREE.Group;
  private shake = 0;
  private roll = 0;
  fovNow = 90;
  private t = 0;
  private offs: (() => void)[] = [];
  viewActor: Actor;
  freeCam = false;
  freeCamPos = new THREE.Vector3();
  freeYaw = 0; freePitch = 0;
  hidden = false;
  private lastSkin = '';
  tracerColorOverride = '';

  constructor(public m: Match, public settings: Settings) {
    this.world = new WorldView(m.map, this.scene);
    this.loot = new LootView(m);
    this.deploy = new DeployView(m);
    this.scene.add(this.loot.group, this.deploy.group, this.fx.group, this.zoneWall.group);
    this.viewActor = m.player;
    this.shipMesh = this.makeShip();
    this.scene.add(this.shipMesh);
    this.shipMesh.visible = !!m.ship;
    this.zoneWall.group.visible = !!m.zone;
    for (const a of m.actors) this.ensureView(a);
    this.wire();
    this.applySettings();
  }

  private makeShip(): THREE.Group {
    const g = new THREE.Group();
    const hull = new THREE.MeshStandardMaterial({ color: 0x3a4766, roughness: 0.5, metalness: 0.6 });
    const glow = new THREE.MeshBasicMaterial({ color: 0x38e8ff });
    const body = new THREE.Mesh(new THREE.BoxGeometry(9, 4, 34), hull); g.add(body);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(4.5, 12, 4), hull); nose.rotation.x = -Math.PI / 2; nose.rotation.z = Math.PI / 4; nose.position.z = -23; g.add(nose);
    for (const s of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(18, 0.6, 12), hull); wing.position.set(s * 12, -0.5, 6); wing.rotation.z = s * -0.08; g.add(wing);
      const eng = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 6, 10), glow); eng.rotation.x = Math.PI / 2; eng.position.set(s * 8, -0.3, 18); g.add(eng);
    }
    const strip = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.2, 30), glow); strip.position.y = -2.1; g.add(strip);
    return g;
  }

  applySettings(): void {
    const q = this.settings;
    this.fx.particles.density = q.particles;
    this.world.setShadows(q.shadows, q.quality === 'ultra' ? 4096 : q.quality === 'high' ? 2048 : 1024);
  }

  private ensureView(a: Actor): ActorView {
    let v = this.views.get(a.id);
    if (v) return v;
    const rig = buildHeroModel(a.hero, this.skinPalette(a));
    this.scene.add(rig.group);
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(2.6, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: a.hero.palette.primary, emissive: a.hero.palette.glow, emissiveIntensity: 0.3, side: THREE.DoubleSide }));
    canopy.scale.y = 0.6; canopy.position.y = 4.2;
    rig.group.add(canopy);
    const ghost = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 1.1, 4, 10), ghostMat);
    ghost.position.y = 0.9; ghost.renderOrder = 999; ghost.visible = false;
    rig.group.add(ghost);
    v = { rig, actor: a, wkey: '', canopy, ghost, skin: a.skin, rotX: 0 };
    this.views.set(a.id, v);
    return v;
  }
  private skinPalette(a: Actor) {
    const r = a.skin ? REWARD_BY_ID[a.skin] : undefined;
    return r?.palette;
  }
  refreshSkin(a: Actor): void {
    const v = this.views.get(a.id);
    if (!v) return;
    v.rig.setPalette({ ...a.hero.palette, ...(this.skinPalette(a) ?? {}) });
    v.skin = a.skin;
  }

  // ------------------------------------------------------------ イベント
  private wire(): void {
    const m = this.m, fx = this.fx;
    const on = <K extends keyof import('../sim/match').MatchEvents>(k: K, fn: (e: import('../sim/match').MatchEvents[K]) => void) => this.offs.push(m.bus.on(k, fn));
    on('shot', e => {
      const own = e.shooter === this.viewActor && !this.freeCam;
      let off: { x: number; y: number; z: number } | null = null;
      if (own && this.vm.visible) {
        const mz = this.vm.muzzleWorld;
        off = { x: mz.x - e.from.x, y: mz.y - e.from.y, z: mz.z - e.from.z };
        if (this.viewActor.adsT > 0.5) off = { x: 0, y: -0.04, z: 0 };
      } else {
        const a = e.shooter;
        const rx = Math.cos(a.yaw), rz = -Math.sin(a.yaw);
        off = { x: rx * 0.22 + e.dir.x * 0.6, y: -0.18 + e.dir.y * 0.6, z: rz * 0.22 + e.dir.z * 0.6 };
      }
      fx.tracer(e.from, e.dir, e.len, this.tracerColorOverride && e.shooter.isPlayer ? this.tracerColorOverride : e.color, e.dim, off);
      if (own) { this.vm.fire(); this.shake += 0.35 * this.settings.cameraShake; }
      else {
        const a = e.shooter;
        fx.flash({ x: e.from.x + e.dir.x * 0.9, y: e.from.y - 0.15 + e.dir.y * 0.9, z: e.from.z + e.dir.z * 0.9 }, 0xffd890, 0.7, 0.06);
        void a;
      }
    });
    on('impact', e => fx.impact(e.pos, { x: e.nx, y: e.ny, z: e.nz }, e.kind, e.mat));
    on('explosion', e => {
      fx.ring({ x: e.x, y: e.y + 0.2, z: e.z }, parseInt(e.color.slice(1), 16), 0.5, e.r, 0.5);
      fx.particles.burst({ x: e.x, y: e.y + 0.4, z: e.z }, 40, parseInt(e.color.slice(1), 16), 9, 0.3, 0.7, 6);
      fx.flash({ x: e.x, y: e.y + 0.6, z: e.z }, 0xffffff, 3, 0.2);
      const d = Math.hypot(e.x - this.viewActor.x, e.z - this.viewActor.z);
      if (d < 30) this.shake += (1 - d / 30) * 0.9 * this.settings.cameraShake;
    });
    on('land', e => {
      if (e.speed > 9) fx.particles.burst({ x: e.actor.x, y: e.actor.y + 0.1, z: e.actor.z }, e.hard ? 16 : 8, 0xcdd5e0, 3, 0.18, 0.5, 2, 1.2);
      if (e.actor === this.viewActor) this.shake += Math.min(0.5, e.speed * 0.02) * this.settings.cameraShake;
    });
    on('damage', e => {
      if (e.victim === this.viewActor) this.shake += Math.min(0.9, 0.15 + e.amount * 0.02) * this.settings.cameraShake;
      if (e.shieldBreak) fx.particles.burst({ x: e.victim.x, y: e.victim.y + 1.2, z: e.victim.z }, 28, 0x7ad0ff, 6, 0.22, 0.7, 2);
    });
    on('down', e => fx.particles.burst({ x: e.victim.x, y: e.victim.y + 0.8, z: e.victim.z }, 20, 0xff6a6a, 4, 0.2, 0.6, 3));
    on('kill', e => {
      fx.particles.burst({ x: e.victim.x, y: e.victim.y + 1, z: e.victim.z }, 40, e.victim.hero.palette.glow, 6, 0.26, 1.0, 1);
      fx.ring({ x: e.victim.x, y: e.victim.y + 0.1, z: e.victim.z }, e.victim.hero.palette.glow, 0.3, 2.4, 0.7);
    });
    on('revive', e => { fx.ring({ x: e.victim.x, y: e.victim.y + 0.1, z: e.victim.z }, 0x45ff9a, 0.3, 3, 0.8); fx.particles.burst({ x: e.victim.x, y: e.victim.y + 0.5, z: e.victim.z }, 24, 0x45ff9a, 4, 0.2, 0.9, -2); });
    on('ability', e => {
      const col = parseInt(e.def.color.slice(1), 16);
      const a = e.actor;
      fx.ring({ x: a.x, y: a.y + 0.15, z: a.z }, col, 0.4, 3.2, 0.6);
      fx.particles.burst({ x: a.x, y: a.y + 1, z: a.z }, 22, col, 6, 0.22, 0.7, 0);
      if (e.def.id === 'dash' || e.def.id === 'charge') fx.particles.burst({ x: a.x, y: a.y + 0.9, z: a.z }, 30, col, 9, 0.2, 0.5, 0);
    });
    on('launch', e => { fx.ring({ x: e.dep.x, y: e.dep.y + 0.2, z: e.dep.z }, 0x7affea, 0.5, 3.4, 0.5); fx.particles.burst({ x: e.dep.x, y: e.dep.y + 0.3, z: e.dep.z }, 26, 0x7affea, 8, 0.2, 0.6, 0, 0.5, { x: 0, y: 4, z: 0 }); });
    on('binOpen', e => {
      this.world.openBin(e.bin.id);
      fx.particles.burst({ x: e.bin.spawn.x, y: e.bin.spawn.y + 0.2, z: e.bin.spawn.z }, 34, e.bin.spawn.tier === 3 ? 0xb66bff : e.bin.spawn.tier === 2 ? 0x4aa8ff : 0x7affea, 5, 0.22, 0.8, 4, 0.6, { x: 0, y: 3, z: 0 });
    });
    on('jammed', e => fx.particles.burst({ x: e.actor.x, y: e.actor.y + 1.2, z: e.actor.z }, 18, 0xff3b8d, 4, 0.2, 0.7, 0));
    on('footstep', e => { if (e.loud === 2 && e.actor.grounded) fx.particles.burst({ x: e.actor.x, y: e.actor.y + 0.05, z: e.actor.z }, 2, 0xb8c0cc, 1.2, 0.14, 0.4, 0); });
  }

  dispose(): void {
    for (const o of this.offs) o();
    this.offs = [];
    disposeTree(this.scene);
    disposeTree(this.vm.scene);
    this.scene.clear(); this.vm.scene.clear();
  }

  // ------------------------------------------------------------ フレーム更新
  setTime(t: TimeOfDay): void { this.world.setTime(t); }

  project(x: number, y: number, z: number, out: { x: number; y: number; behind: boolean }, w: number, h: number): void {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    out.x = (v.x * 0.5 + 0.5) * w; out.y = (-v.y * 0.5 + 0.5) * h; out.behind = v.z > 1;
  }

  update(dt: number, mouseDX: number, mouseDY: number, viewW: number, viewH: number): CamInfo {
    this.t += dt;
    const m = this.m, set = this.settings;
    // 視点対象
    const me = m.player;
    let va = me;
    if (me.state === 'dead') va = m.spectateCurrent() ?? me;
    this.viewActor = va;

    this.world.update(dt);
    this.loot.update(dt, va.x, va.z, this.t);
    this.deploy.update(dt);
    this.fx.update(dt, this.camera.fov, viewH);

    // 船
    if (m.ship) {
      this.shipMesh.visible = true;
      this.shipMesh.position.set(m.ship.x, m.ship.y, m.ship.z);
      this.shipMesh.rotation.y = m.ship.yaw;
    } else this.shipMesh.visible = false;

    // ゾーン
    if (m.zone) {
      const z = m.zone;
      this.zoneWall.update(z.cx, z.cz, z.r, z.nx, z.nz, z.nr, z.state === 'shrink', this.t, va.x, va.z);
    }

    // アクター
    for (const a of m.actors) {
      const v = this.ensureView(a);
      const g = v.rig.group;
      const isView = a === va && !this.freeCam;
      if (a.skin !== v.skin) this.refreshSkin(a);
      const show = !isView && a.state !== 'dead' && a.phase !== 'ship';
      g.visible = show;
      if (!show) continue;
      g.position.set(a.x, a.y, a.z);
      g.rotation.y = a.yaw;
      // 武器
      const w = a.weapon;
      const key = w ? w.def.id + JSON.stringify(w.att) : '';
      if (key !== v.wkey) { v.wkey = key; v.rig.setWeapon(w ? w.def : null, w ? w.att : {}); }
      const diving = a.phase === 'dive';
      v.canopy.visible = a.phase === 'chute';
      const targetRot = diving ? -1.25 : 0;
      v.rotX = damp(v.rotX, targetRot, 6, dt);
      v.rig.animate(dt, {
        speed: a.speedH, grounded: a.grounded && a.phase === 'ground', crouch: a.crouching, sliding: a.sliding, down: a.state === 'down',
        sprint: a.sprinting, aimPitch: a.pitch, firing: a.kick > 0.3, reloading: a.reloadT > 0, healing: !!a.heal, vault: !!a.vault, cloak: a.status.cloak, moving: a.speedH > 0.5,
      });
      if (diving) { g.rotation.x = v.rotX; }
      // 敵のスキャン表示
      const enemyOfView = a.team !== va.team;
      v.ghost.visible = enemyOfView && a.status.reveal > 0;
      v.rig.setTint(enemyOfView && a.status.reveal > 0 ? 0xff3b8d : a.status.jam > 0 ? 0xff3b8d : null, 0.5);
    }

    // カメラ
    let cx: number, cy: number, cz: number, yaw: number, pitch: number;
    let fov = set.fov;
    if (this.freeCam) {
      cx = this.freeCamPos.x; cy = this.freeCamPos.y; cz = this.freeCamPos.z; yaw = this.freeYaw; pitch = this.freePitch;
    } else if (va.phase === 'ship' && m.ship) {
      const s = m.ship;
      cx = s.x - s.dx * 26; cy = s.y + 9; cz = s.z - s.dz * 26;
      yaw = me.yaw; pitch = me.pitch;
    } else {
      const e = va.eyePos();
      cx = e.x; cy = e.y - va.landDip; cz = e.z;
      yaw = va.viewYaw(); pitch = va.viewPitch();
      // ADS ズーム & スプリントのFOV変化
      const zoom = va.weapon?.stats.adsZoom ?? 1;
      const adsK = va.adsT * va.adsT * (3 - 2 * va.adsT);
      const baseHalf = Math.tan((fov * DEG) / 2);
      const half = baseHalf / (1 + (zoom - 1) * adsK);
      fov = (2 * Math.atan(half)) / DEG;
      const kick = (va.sprinting ? 4 : 0) + (va.sliding ? 7 : 0) + (va.status.lane > 0 ? 5 : 0);
      this.fovKick = damp(this.fovKick, kick * set.fovKick, 8, dt);
      fov += this.fovKick * (1 - adsK);
      if (va.phase !== 'ground') fov += 6 * set.fovKick;
    }
    this.shake = damp(this.shake, 0, 10, dt);
    const sh = this.shake * 0.012;
    const rollT = this.freeCam ? 0 : clamp(-(va.sliding ? 0.06 : 0) - (va.vx * Math.cos(va.yaw) - va.vz * Math.sin(va.yaw)) * -0.0012 * set.fovKick, -0.05, 0.05);
    this.roll = damp(this.roll, rollT, 8, dt);
    this.camera.position.set(cx, cy, cz);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.set(pitch + (Math.random() - 0.5) * sh, yaw + (Math.random() - 0.5) * sh, this.roll + (Math.random() - 0.5) * sh * 0.5);
    this.camera.fov = fov; this.fovNow = fov;
    this.camera.aspect = viewW / Math.max(1, viewH);
    this.camera.updateProjectionMatrix();
    this.world.followShadow(cx, cy, cz);

    // 一人称モデル
    this.vm.visible = !this.freeCam && !this.hidden;
    this.vm.resize(this.camera.aspect);
    const pal = va.skin && REWARD_BY_ID[va.skin]?.palette ? { ...va.hero.palette, ...REWARD_BY_ID[va.skin].palette } : va.hero.palette;
    if (this.lastSkin !== va.heroId + va.skin) { this.lastSkin = va.heroId + va.skin; this.vm.setPalette(pal.primary, pal.secondary, pal.skin); }
    this.vm.update(dt, va, mouseDX, mouseDY, this.fovKick * 0.2);
    return { fov, yaw, pitch, pos: this.camera.position };
  }
  private fovKick = 0;

  render(r: THREE.WebGLRenderer): void {
    r.autoClear = true;
    r.render(this.scene, this.camera);
    r.autoClear = false;
    this.vm.render(r);
    r.autoClear = true;
  }
}
