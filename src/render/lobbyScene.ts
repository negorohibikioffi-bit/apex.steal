import * as THREE from 'three';
import { buildHeroModel, IDLE_STATE, type HeroRig } from './models';
import { heroDef } from '../data/characters';
import { WEAPONS } from '../data/weapons';
import { REWARD_BY_ID } from '../data/rewards';
import { glowSprite } from './textures';
import { damp } from '../core/math';
import { disposeTree } from './dispose';

const SIGNATURE: Record<string, string> = { mio: 'staccato', garo: 'bassdrum', rin: 'flute', noa: 'harp', zai: 'cymbal', vera: 'metronome', bolt: 'arpeggio', kiri: 'longnote' };

/** ロビー: SF の発着場。キャラクターを中央に立たせる。 */
export class LobbyScene {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.1, 400);
  private rigs: { rig: HeroRig; g: THREE.Group; id: string }[] = [];
  private t = 0;
  private mouse = { x: 0, y: 0 };
  private cam = { x: 0, y: 1.5, z: 6 };
  private particles: THREE.Points;
  private pPos: Float32Array;
  private pop = 0;
  private rings: THREE.Mesh[] = [];
  private spot: THREE.SpotLight;
  private skyline: THREE.InstancedMesh;
  focus = 'center' as 'center' | 'left';
  private heroOffset = { x: 0 };
  private flashSpr: THREE.Sprite;
  hero = 'mio';
  squad: string[] = [];

  constructor() {
    const s = this.scene;
    s.background = new THREE.Color(0x050914);
    s.fog = new THREE.FogExp2(0x070d1e, 0.028);
    s.add(new THREE.HemisphereLight(0x6a8cff, 0x201030, 0.9));
    const key = new THREE.DirectionalLight(0xbfe6ff, 2.2); key.position.set(-3, 5, 4); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -5; key.shadow.camera.right = 5; key.shadow.camera.top = 5; key.shadow.camera.bottom = -2;
    s.add(key);
    const rim = new THREE.DirectionalLight(0xff4fd8, 2.4); rim.position.set(4, 3, -4); s.add(rim);
    const rim2 = new THREE.DirectionalLight(0x38e8ff, 1.8); rim2.position.set(-5, 2, -3); s.add(rim2);
    this.spot = new THREE.SpotLight(0xffffff, 80, 22, 0.55, 0.6, 1.4);
    this.spot.position.set(0, 9, 2); this.spot.target.position.set(0, 0, 0); s.add(this.spot, this.spot.target);

    // 発着場
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.9, 0.5, 64), new THREE.MeshStandardMaterial({ color: 0x0f1626, metalness: 0.8, roughness: 0.28 }));
    plat.position.y = -0.25; plat.receiveShadow = true; s.add(plat);
    for (let i = 0; i < 4; i++) {
      const r = new THREE.Mesh(new THREE.RingGeometry(1.2 + i * 0.95, 1.28 + i * 0.95, 96), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xff4fd8 : 0x38e8ff, transparent: true, opacity: 0.8 - i * 0.12, side: THREE.DoubleSide }));
      r.rotation.x = -Math.PI / 2; r.position.y = 0.01; s.add(r); this.rings.push(r);
    }
    // 床のライン
    const spokes = new THREE.Mesh(new THREE.RingGeometry(0.2, 4.5, 8, 1), new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.05, side: THREE.DoubleSide, wireframe: true }));
    spokes.rotation.x = -Math.PI / 2; spokes.position.y = 0.012; s.add(spokes);
    // 外側の床
    const floor = new THREE.Mesh(new THREE.CircleGeometry(60, 48), new THREE.MeshStandardMaterial({ color: 0x080d18, metalness: 0.6, roughness: 0.5 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -0.52; s.add(floor);

    // 背景のスカイライン (インスタンス)
    const N = 90;
    this.skyline = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x0c1428, emissive: 0x1a3a6a, emissiveIntensity: 0.45, metalness: 0.5, roughness: 0.6 }), N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3();
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + rnd() * 0.05, r = 28 + rnd() * 26;
      const h = 8 + rnd() * rnd() * 70, w = 2 + rnd() * 5;
      m4.compose(p.set(Math.cos(a) * r, h / 2 - 0.5, Math.sin(a) * r), q.identity(), sc.set(w, h, w));
      this.skyline.setMatrixAt(i, m4);
    }
    s.add(this.skyline);
    // 遠景の裂け目の光
    const rift = new THREE.Mesh(new THREE.PlaneGeometry(120, 10), new THREE.MeshBasicMaterial({ color: 0x7a5cff, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false }));
    rift.position.set(0, 4, -42); s.add(rift);
    const moon = new THREE.Mesh(new THREE.SphereGeometry(7, 24, 16), new THREE.MeshBasicMaterial({ color: 0x9fd6ff, fog: false }));
    moon.position.set(-30, 32, -80); s.add(moon);
    // ライトコーン
    for (let i = 0; i < 3; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(3.2, 12, 24, 1, true), new THREE.MeshBasicMaterial({ color: [0x38e8ff, 0xff4fd8, 0x7a5cff][i], transparent: true, opacity: 0.06, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
      const a = i * 2.1 + 0.5;
      cone.position.set(Math.cos(a) * 9, 6, Math.sin(a) * 9 - 4); s.add(cone);
    }
    // 粒子
    const PN = 260;
    this.pPos = new Float32Array(PN * 3);
    for (let i = 0; i < PN; i++) { this.pPos[i * 3] = (Math.random() - 0.5) * 24; this.pPos[i * 3 + 1] = Math.random() * 10; this.pPos[i * 3 + 2] = (Math.random() - 0.5) * 24 - 2; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3));
    this.particles = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x9fe8ff, size: 0.08, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
    s.add(this.particles);
    this.flashSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowSprite(), color: 0x38e8ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
    this.flashSpr.scale.setScalar(6); this.flashSpr.position.set(0, 1.2, 0); s.add(this.flashSpr);
    this.setSquad('mio', []);
  }

  /** 中央キャラクターと分隊の表示を更新 */
  setSquad(hero: string, mates: string[], skin = '', skins: Record<string, string> = {}): void {
    this.hero = hero; this.squad = mates;
    for (const r of this.rigs) { this.scene.remove(r.g); disposeTree(r.g); }
    this.rigs = [];
    const list = [hero, ...mates];
    list.forEach((id, i) => {
      const def = heroDef(id);
      const sk = i === 0 ? skin : skins[id] ?? '';
      const pal = sk ? REWARD_BY_ID[sk]?.palette : undefined;
      const rig = buildHeroModel(def, pal);
      rig.setWeapon(WEAPONS[SIGNATURE[id] ?? 'arpeggio'], {});
      const g = new THREE.Group(); g.add(rig.group);
      const x = i === 0 ? 0 : i === 1 ? -2.4 : 2.4, z = i === 0 ? 0 : -1.2;
      g.position.set(x, 0, z);
      g.rotation.y = Math.PI + (i === 0 ? 0 : i === 1 ? -0.35 : 0.35);
      g.scale.setScalar(i === 0 ? 1.2 : 1.0);
      g.traverse(o => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
      this.scene.add(g);
      this.rigs.push({ rig, g, id });
    });
    this.pop = 1;
  }

  setMouse(nx: number, ny: number): void { this.mouse.x = nx; this.mouse.y = ny; }
  /** パネルを開いた時にキャラを左へ寄せる */
  setFocus(f: 'center' | 'left'): void { this.focus = f; }

  update(dt: number, aspect: number, active = true): void {
    if (!active) return;
    this.t += dt;
    this.pop = Math.max(0, this.pop - dt * 2.4);
    this.camera.aspect = aspect; this.camera.updateProjectionMatrix();
    this.rigs.forEach((r, i) => {
      const sway = Math.sin(this.t * 0.8 + i) * 0.06;
      r.rig.animate(dt, { ...IDLE_STATE });
      r.g.children[0].rotation.y = sway + (i === 0 ? 0.4 + Math.sin(this.t * 0.37) * 0.2 : 0.3);
      r.g.position.y = Math.sin(this.t * 1.6 + i * 2) * 0.012;
      const s = (i === 0 ? 1.2 : 1.0) * (1 + this.pop * 0.12 * (i === 0 ? 1 : 0.2));
      r.g.scale.setScalar(s);
    });
    this.heroOffset.x = damp(this.heroOffset.x, this.focus === 'left' ? -1.8 : 0, 4, dt);
    // カメラのパララックス
    const tx = this.mouse.x * 0.8 + this.heroOffset.x * -0.9, ty = 1.45 + this.mouse.y * 0.3;
    this.cam.x = damp(this.cam.x, tx, 3, dt); this.cam.y = damp(this.cam.y, ty, 3, dt);
    this.camera.position.set(this.cam.x + Math.sin(this.t * 0.2) * 0.3, this.cam.y, 6.4 - this.pop * 0.5);
    this.camera.lookAt(this.cam.x * 0.3 + this.heroOffset.x * -0.5, 1.1, 0);
    for (const [i, r] of this.rings.entries()) r.rotation.z = this.t * (0.1 + i * 0.05) * (i % 2 ? -1 : 1);
    for (let i = 0; i < this.pPos.length / 3; i++) {
      this.pPos[i * 3 + 1] += dt * (0.2 + (i % 5) * 0.08);
      if (this.pPos[i * 3 + 1] > 10) this.pPos[i * 3 + 1] = 0;
    }
    (this.particles.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.flashSpr.material as THREE.SpriteMaterial).opacity = this.pop * 0.9;
    const def = heroDef(this.hero);
    (this.flashSpr.material as THREE.SpriteMaterial).color.setHex(def.palette.glow);
    this.spot.color.setHex(def.palette.glow).lerp(new THREE.Color(0xffffff), 0.6);
  }
}
