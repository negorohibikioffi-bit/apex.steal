import * as THREE from 'three';
import { buildWeaponModel, type WeaponModel } from './models';
import type { Actor } from '../sim/actor';
import { damp, lerp, clamp } from '../core/math';
import { glowSprite } from './textures';

/** 一人称の武器と腕。メインシーンとは別パスで描画し、壁へのめり込みを防ぐ。 */
export class ViewModel {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.01, 10);
  private root = new THREE.Group();
  private wm: WeaponModel | null = null;
  private wmKey = '';
  private handR = new THREE.Group();
  private handL = new THREE.Group();
  private flashSpr: THREE.Sprite;
  private healItem: THREE.Group;
  private sway = { x: 0, y: 0 };
  private bob = 0;
  private recoil = 0;
  private swX = 0;
  private armMats: THREE.MeshStandardMaterial[] = [];
  visible = true;
  muzzleWorld = new THREE.Vector3();
  private flashT = 0;

  constructor() {
    this.scene.add(this.root);
    this.scene.add(new THREE.HemisphereLight(0xdfeaff, 0x404858, 1.6));
    const d = new THREE.DirectionalLight(0xffffff, 2.0); d.position.set(0.4, 1, 0.6); this.scene.add(d);
    const mk = (c: number) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.1 }); this.armMats.push(m); return m; };
    const sleeve = mk(0x2a3550), glove = mk(0x1fb6c9), skin = mk(0xf2c9a0);
    for (const [hand, sx] of [[this.handR, 1], [this.handL, -1]] as [THREE.Group, number][]) {
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.07, 0.1), glove); hand.add(palm);
      const wrist = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), skin); wrist.position.set(0, 0, 0.07); hand.add(wrist);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.085, 0.5), sleeve);
      arm.position.set(sx * 0.03, -0.03, 0.34); arm.rotation.x = 0.28; arm.rotation.y = -sx * 0.1; hand.add(arm);
    }
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowSprite(), color: 0xffd890, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
    spr.visible = false; spr.renderOrder = 10;
    this.flashSpr = spr;
    this.healItem = new THREE.Group();
    const dev = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.16, 12), new THREE.MeshStandardMaterial({ color: 0xeaf6ff, emissive: 0x45ff9a, emissiveIntensity: 0.6 }));
    dev.rotation.x = Math.PI / 2; this.healItem.add(dev);
    this.healItem.visible = false;
    this.root.add(this.healItem);
  }

  setPalette(primary: number, secondary: number, skinC: number): void {
    this.armMats[0].color.setHex(secondary); this.armMats[1].color.setHex(primary); this.armMats[2].color.setHex(skinC);
  }
  resize(aspect: number): void { this.camera.aspect = aspect; this.camera.updateProjectionMatrix(); }

  private rebuild(a: Actor): void {
    const w = a.weapon;
    const key = w ? w.def.id + JSON.stringify(w.att) : '';
    if (key === this.wmKey) return;
    this.wmKey = key;
    if (this.wm) { this.root.remove(this.wm.group); this.wm = null; }
    this.handR.parent?.remove(this.handR); this.handL.parent?.remove(this.handL);
    this.flashSpr.parent?.remove(this.flashSpr);
    if (!w) return;
    this.wm = buildWeaponModel(w.def, w.att);
    this.wm.group.traverse(o => { (o as THREE.Mesh).castShadow = false; });
    this.root.add(this.wm.group);
    const len = w.def.view.len;
    this.handR.position.set(0.0, -w.def.view.height * 0.5 - 0.06, 0.06); this.handR.rotation.set(0, 0, 0);
    this.handL.position.set(-0.01, -0.04, -len * 0.72); this.handL.rotation.set(0, 0, 0);
    this.wm.group.add(this.handR, this.handL);
    this.wm.muzzle.add(this.flashSpr);
    this.flashSpr.scale.setScalar(0.5);
  }

  fire(): void { this.recoil = 1; this.flashT = 0.05; }

  update(dt: number, a: Actor, mouseDX: number, mouseDY: number, fovKick = 0): void {
    this.rebuild(a);
    const wm = this.wm;
    const show = !!wm && a.state === 'alive' && a.phase === 'ground' && this.visible;
    this.root.visible = show;
    if (!wm || !show) return;
    const def = a.weapon!.def;
    // スウェイ
    this.sway.x = damp(this.sway.x, clamp(-mouseDX * 0.0006, -0.05, 0.05), 12, dt);
    this.sway.y = damp(this.sway.y, clamp(-mouseDY * 0.0006, -0.05, 0.05), 12, dt);
    const speed = a.speedH;
    this.bob += dt * (3 + speed * 0.9) * (a.grounded ? 1 : 0);
    const bobAmt = clamp(speed / 8, 0, 1) * (1 - a.adsT * 0.85);
    const bx = Math.sin(this.bob) * 0.012 * bobAmt, by = Math.abs(Math.cos(this.bob)) * -0.014 * bobAmt;
    this.recoil = damp(this.recoil, 0, 18, dt);
    const ads = a.adsT;
    const eased = ads * ads * (3 - 2 * ads);
    // 位置
    const hipX = 0.19, hipY = -0.2 - def.view.height * 0.3, hipZ = -0.56;
    let px = lerp(hipX, 0, eased) + bx + this.sway.x;
    let py = lerp(hipY, -wm.sightY * 0.82 - 0.002, eased) + by + this.sway.y;
    let pz = lerp(hipZ, -0.3, eased) + this.recoil * 0.035;
    let rx = this.recoil * 0.05 + this.sway.y * 0.6, ry = this.sway.x * 0.8, rz = 0;
    // 切り替え
    if (a.switchT > 0) { const k = a.switchT / Math.max(0.05, a.weapon!.stats.switchTime); py -= k * 0.25; rx -= k * 0.5; }
    // スプリント
    const sprintK = a.sprinting ? 1 : 0;
    this.swX = damp(this.swX, sprintK, 9, dt);
    px += -0.06 * this.swX; py += -0.04 * this.swX; ry += 0.55 * this.swX; rx += -0.25 * this.swX;
    // スライド
    if (a.sliding) { rz += 0.35; py -= 0.03; }
    // リロード
    let healShow = false;
    if (a.reloadT > 0) {
      const p = 1 - a.reloadT / Math.max(0.1, a.reloadDur);
      const dip = Math.sin(clamp(p, 0, 1) * Math.PI);
      rx += -0.55 * dip; rz += 0.5 * dip; py -= 0.07 * dip; px -= 0.04 * dip;
      if (wm.magObj) {
        const mp = p > 0.25 && p < 0.7 ? Math.sin(((p - 0.25) / 0.45) * Math.PI) : 0;
        wm.magObj.position.y = (wm.magObj.userData.y0 ??= wm.magObj.position.y) - mp * 0.2;
      }
    } else if (wm.magObj && wm.magObj.userData.y0 !== undefined) wm.magObj.position.y = wm.magObj.userData.y0;
    if (a.heal) {
      healShow = true;
      const p = a.heal.t / a.heal.dur;
      py -= 0.35; rx -= 0.4;
      this.healItem.position.set(0.1, -0.1 + Math.sin(p * 20) * 0.01, -0.3);
      this.healItem.rotation.set(0.2, 0.4, 0);
    }
    this.healItem.visible = healShow;
    wm.group.visible = !healShow || true;
    wm.group.scale.setScalar(0.8);
    wm.group.position.set(px, py, pz);
    wm.group.rotation.set(rx, ry, rz);
    // マズルフラッシュ
    this.flashT -= dt;
    this.flashSpr.visible = this.flashT > 0 && ads < 0.9;
    if (this.flashSpr.visible) { this.flashSpr.scale.setScalar(0.35 + Math.random() * 0.25); }
    this.camera.fov = 58 + fovKick;
    this.camera.updateProjectionMatrix();
    wm.muzzle.getWorldPosition(this.muzzleWorld);
  }

  render(r: THREE.WebGLRenderer): void {
    if (!this.root.visible) return;
    r.clearDepth();
    r.render(this.scene, this.camera);
  }
}
