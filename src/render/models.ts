import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { WeaponDef } from '../data/weapons';
import type { AttachSet } from '../data/attachments';
import type { HeroDef, Palette } from '../data/characters';

const _geo = new Map<string, THREE.BufferGeometry>();
function boxG(w: number, h: number, d: number): THREE.BufferGeometry {
  const k = `b${w}_${h}_${d}`;
  let g = _geo.get(k);
  if (!g) _geo.set(k, (g = new THREE.BoxGeometry(w, h, d)));
  return g;
}
function cylG(rt: number, rb: number, h: number, seg = 10): THREE.BufferGeometry {
  const k = `c${rt}_${rb}_${h}_${seg}`;
  let g = _geo.get(k);
  if (!g) _geo.set(k, (g = new THREE.CylinderGeometry(rt, rb, h, seg)));
  return g;
}
function sphG(r: number, seg = 14): THREE.BufferGeometry {
  const k = `s${r}_${seg}`;
  let g = _geo.get(k);
  if (!g) _geo.set(k, (g = new THREE.SphereGeometry(r, seg, Math.max(6, seg - 4))));
  return g;
}

function mesh(g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, parent?: THREE.Object3D): THREE.Mesh {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = true;
  parent?.add(o);
  return o;
}

/** 同じ親・同じマテリアルのメッシュを1つに統合して描画コールを減らす (userData.keep は除外) */
export function mergeLeafMeshes(root: THREE.Object3D): void {
  const nodes: THREE.Object3D[] = [];
  root.traverse(o => nodes.push(o));
  for (const g of nodes) {
    const byMat = new Map<THREE.Material, THREE.Mesh[]>();
    for (const c of g.children) {
      const m = c as THREE.Mesh;
      if (!m.isMesh || c.userData.keep || (m as unknown as THREE.InstancedMesh).isInstancedMesh || Array.isArray(m.material)) continue;
      let l = byMat.get(m.material as THREE.Material);
      if (!l) byMat.set(m.material as THREE.Material, (l = []));
      l.push(m);
    }
    for (const [mat, list] of byMat) {
      if (list.length < 2) continue;
      const geos = list.map(m => { const gg = m.geometry.clone(); m.updateMatrix(); gg.applyMatrix4(m.matrix); return gg; });
      const merged = mergeGeometries(geos, false);
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = true;
      for (const m of list) g.remove(m);
      g.add(mesh);
    }
  }
}

// ============================================================================ 武器
export interface WeaponModel { group: THREE.Group; muzzle: THREE.Object3D; sightY: number; magObj: THREE.Object3D | null }

export function buildWeaponModel(def: WeaponDef, att: AttachSet = {}, hand = false, merge = false): WeaponModel {
  const v = def.view;
  const body = new THREE.MeshStandardMaterial({ color: v.body, roughness: 0.5, metalness: 0.25 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x252c3c, roughness: 0.6, metalness: 0.3 });
  const accent = new THREE.MeshStandardMaterial({ color: v.accent, emissive: v.accent, emissiveIntensity: 0.9, roughness: 0.4 });
  const g = new THREE.Group();
  const len = v.len, h = v.height;
  // レシーバー
  mesh(boxG(0.058, h, len * 0.62), body, 0, 0, -len * 0.28, g);
  // ハンドガード
  mesh(boxG(0.05, h * 0.72, len * 0.34), dark, 0, -h * 0.08, -len * 0.74, g);
  // 発光ライン
  mesh(boxG(0.062, 0.012, len * 0.5), accent, 0, h * 0.28, -len * 0.3, g);
  // バレル
  const bar = new THREE.Mesh(cylG(0.014, 0.014, v.barrel, 8), dark);
  bar.rotation.x = Math.PI / 2; bar.position.set(0, h * 0.2, -len - v.barrel * 0.4);
  g.add(bar);
  // グリップ
  const grip = mesh(boxG(0.045, 0.13, 0.05), dark, 0, -h * 0.5 - 0.05, 0.03, g);
  grip.rotation.x = 0.28;
  // ストック
  if (v.stock) mesh(boxG(0.05, h * 0.95, 0.2 + (att.stock ? 0.04 : 0)), body, 0, -h * 0.05, 0.2, g);
  // マガジン
  let magObj: THREE.Object3D | null = null;
  const extra = att.mag ? 1.0 + (att.mag.endsWith('3') || att.mag === 'quick' ? 0.5 : att.mag.endsWith('2') ? 0.35 : 0.2) : 1;
  if (v.magStyle === 'box') {
    magObj = mesh(boxG(0.042, 0.16 * extra, 0.07), dark, 0, -h * 0.5 - 0.06 * extra, -len * 0.3, g);
    magObj.rotation.x = 0.08;
  } else if (v.magStyle === 'drum') {
    const d = new THREE.Mesh(cylG(0.085 * (extra > 1 ? 1.12 : 1), 0.085 * (extra > 1 ? 1.12 : 1), 0.09, 16), dark);
    d.rotation.z = Math.PI / 2; d.position.set(0, -h * 0.5 - 0.07, -len * 0.3); d.castShadow = true;
    g.add(d); magObj = d;
  } else if (v.magStyle === 'cell') {
    magObj = mesh(boxG(0.05, 0.07, 0.16 * extra), new THREE.MeshStandardMaterial({ color: 0x9af0ff, emissive: 0x38e8ff, emissiveIntensity: 1.4, transparent: true, opacity: 0.85 }), 0, -h * 0.5 - 0.02, -len * 0.5, g);
  } else if (v.magStyle === 'tube') {
    const t = new THREE.Mesh(cylG(0.022, 0.022, len * 0.6, 8), dark);
    t.rotation.x = Math.PI / 2; t.position.set(0, -h * 0.28, -len * 0.7); g.add(t); magObj = t;
  } else {
    // ハンドガン: スライド
    mesh(boxG(0.05, 0.05, len * 0.9), body, 0, h * 0.35, -len * 0.4, g);
  }
  // 照準器
  let sightY = h * 0.5 + 0.03;
  const scope = att.scope;
  if (!scope) {
    mesh(boxG(0.01, 0.025, 0.012), dark, 0, h * 0.5 + 0.012, -len * 0.08, g);
    mesh(boxG(0.008, 0.03, 0.01), dark, 0, h * 0.5 + 0.015, -len * 0.88, g);
    sightY = h * 0.5 + 0.03;
  } else if (scope === 'holo1') {
    mesh(boxG(0.045, 0.05, 0.05), dark, 0, h * 0.5 + 0.03, -len * 0.3, g);
    mesh(boxG(0.03, 0.03, 0.006), new THREE.MeshBasicMaterial({ color: 0xff5050 }), 0, h * 0.5 + 0.045, -len * 0.3 - 0.026, g);
    sightY = h * 0.5 + 0.055;
  } else {
    const long = scope === 'scope4' || scope === 'scope6';
    const L = scope === 'scope6' ? 0.3 : long ? 0.24 : scope === 'scope3' ? 0.16 : 0.12;
    const sc = new THREE.Mesh(cylG(0.026, 0.026, L, 12), dark);
    sc.rotation.x = Math.PI / 2; sc.position.set(0, h * 0.5 + 0.045, -len * 0.3); sc.castShadow = true; g.add(sc);
    const lens = new THREE.Mesh(cylG(0.022, 0.022, 0.004, 12), new THREE.MeshBasicMaterial({ color: 0x66e6ff }));
    lens.rotation.x = Math.PI / 2; lens.position.set(0, h * 0.5 + 0.045, -len * 0.3 - L / 2 - 0.002); g.add(lens);
    sightY = h * 0.5 + 0.075;
  }
  // 銃口
  const muz = new THREE.Object3D();
  let muzZ = -len - v.barrel * 0.85;
  if (att.barrel === 'suppressor') {
    const s = new THREE.Mesh(cylG(0.026, 0.026, 0.2, 10), dark);
    s.rotation.x = Math.PI / 2; s.position.set(0, h * 0.2, muzZ - 0.06); g.add(s);
    muzZ -= 0.16;
  } else if (att.barrel === 'stab1' || att.barrel === 'stab2' || att.barrel === 'brake' || att.barrel === 'choke' || att.barrel === 'lens') {
    const c = att.barrel === 'lens' ? new THREE.MeshBasicMaterial({ color: 0x6af7ff }) : accent;
    mesh(boxG(0.045, 0.045, 0.05), c, 0, h * 0.2, muzZ + 0.02, g);
  }
  muz.position.set(0, h * 0.2, muzZ);
  g.add(muz);
  if (hand) g.scale.setScalar(0.9);
  if (merge) mergeLeafMeshes(g);
  return { group: g, muzzle: muz, sightY, magObj };
}

// ============================================================================ ヒーロー
export interface RigState {
  speed: number; grounded: boolean; crouch: boolean; sliding: boolean; down: boolean; sprint: boolean;
  aimPitch: number; firing: boolean; reloading: boolean; healing: boolean; vault: boolean; cloak: number; moving: boolean;
}
export interface HeroRig {
  group: THREE.Group;
  setWeapon(def: WeaponDef | null, att: AttachSet): void;
  animate(dt: number, s: RigState): void;
  setPalette(p: Palette): void;
  headWorld(out: THREE.Vector3): THREE.Vector3;
  materials: THREE.Material[];
  setTint(color: number | null, intensity?: number): void;
}

export function buildHeroModel(hero: HeroDef, palOverride?: Partial<Palette>): HeroRig {
  const pal: Palette = { ...hero.palette, ...(palOverride ?? {}) };
  const mP = new THREE.MeshStandardMaterial({ color: pal.primary, roughness: 0.5, metalness: 0.15 });
  const mS = new THREE.MeshStandardMaterial({ color: pal.secondary, roughness: 0.6, metalness: 0.2 });
  const mA = new THREE.MeshStandardMaterial({ color: pal.accent, emissive: pal.accent, emissiveIntensity: 0.55, roughness: 0.4 });
  const mG = new THREE.MeshStandardMaterial({ color: pal.glow, emissive: pal.glow, emissiveIntensity: 1.3 });
  const mK = new THREE.MeshStandardMaterial({ color: pal.skin, roughness: 0.7 });
  const mats = [mP, mS, mA, mG, mK];
  const b = hero.build;
  const group = new THREE.Group();
  const root = new THREE.Group();
  group.add(root);
  root.scale.setScalar(b.height * 0.93);
  const SW = b.shoulder, TW = b.torso;

  // 脚
  const mkLeg = (side: number): { piv: THREE.Group; low: THREE.Group } => {
    const piv = new THREE.Group(); piv.position.set(side * 0.12 * SW, 0.93, 0);
    const up = mesh(cylG(0.115, 0.09, 0.46 * b.legs, 8), mS, 0, -0.23 * b.legs, 0, piv);
    up.castShadow = true;
    const low = new THREE.Group(); low.position.set(0, -0.46 * b.legs, 0);
    mesh(cylG(0.09, 0.075, 0.46 * b.legs, 8), mP, 0, -0.23 * b.legs, 0, low);
    mesh(boxG(0.15, 0.09, 0.27), mA, 0, -0.46 * b.legs + 0.045, -0.05, low);
    piv.add(low); root.add(piv);
    return { piv, low };
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  const legH = 0.93 * 1.0;
  const hipY = legH * (b.legs > 1 ? 1 : 1);

  // 胴
  const torso = new THREE.Group(); torso.position.set(0, hipY, 0); root.add(torso);
  mesh(boxG(0.4 * TW, 0.24, 0.27), mS, 0, 0.1, 0, torso);
  const chest = mesh(boxG(0.52 * SW * TW, 0.42, 0.31), mP, 0, 0.4, 0, torso);
  mesh(boxG(0.34 * TW, 0.1, 0.02), mA, 0, 0.44, -0.16, torso);
  void chest;
  // 頭
  const headG = new THREE.Group(); headG.position.set(0, 0.76, 0); torso.add(headG);
  mesh(cylG(0.045, 0.05, 0.1, 8), mK, 0, -0.04, 0, headG);
  mesh(sphG(0.145), b.head === 'helm' ? mS : mK, 0, 0.1, 0, headG);
  switch (b.head) {
    case 'round':
      mesh(sphG(0.132), mP, 0, 0.14, 0.015, headG).scale.set(1, 0.7, 1.02);
      mesh(boxG(0.18, 0.04, 0.02), mG, 0, 0.09, -0.12, headG);
      break;
    case 'helm': {
      mesh(boxG(0.28, 0.2, 0.28), mP, 0, 0.13, 0, headG);
      mesh(boxG(0.22, 0.06, 0.02), mG, 0, 0.11, -0.145, headG);
      break;
    }
    case 'hood': {
      const hd = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.3, 8), mP); hd.position.set(0, 0.2, 0.03); hd.castShadow = true; headG.add(hd);
      mesh(boxG(0.17, 0.07, 0.02), mG, 0, 0.09, -0.12, headG);
      break;
    }
    case 'visor': {
      mesh(boxG(0.27, 0.07, 0.1), mG, 0, 0.1, -0.08, headG);
      mesh(sphG(0.132), mP, 0, 0.15, 0.02, headG).scale.set(1, 0.65, 1);
      break;
    }
    case 'mask': {
      mesh(sphG(0.135), mP, 0, 0.12, 0.02, headG).scale.set(1, 0.85, 1);
      mesh(boxG(0.14, 0.05, 0.02), mG, 0, 0.1, -0.125, headG);
      mesh(boxG(0.12, 0.09, 0.05), mS, 0, 0.02, -0.09, headG);
      break;
    }
  }
  // 腕
  const mkArm = (side: number): { piv: THREE.Group; fore: THREE.Group } => {
    const piv = new THREE.Group(); piv.position.set(side * (0.27 * SW + 0.06), 0.55, 0);
    mesh(sphG(0.095), mP, 0, 0, 0, piv);
    mesh(cylG(0.075, 0.065, 0.3, 8), mP, 0, -0.15, 0, piv);
    const fore = new THREE.Group(); fore.position.set(0, -0.3, 0);
    mesh(cylG(0.065, 0.055, 0.28, 8), mS, 0, -0.14, 0, fore);
    mesh(boxG(0.1, 0.1, 0.12), mA, 0, -0.32, 0, fore);
    piv.add(fore); torso.add(piv);
    return { piv, fore };
  };
  const armL = mkArm(-1), armR = mkArm(1);
  const weaponMount = new THREE.Group(); torso.add(weaponMount);
  weaponMount.position.set(0.14 * SW, 0.3, -0.4);

  // 特徴パーツ
  const sway: { o: THREE.Object3D; amp: number; ph: number; ax: 'x' | 'z' }[] = [];
  const spin: THREE.Object3D[] = [];
  for (const f of b.features) {
    switch (f) {
      case 'ponytail': {
        const p = new THREE.Group(); p.position.set(0, 0.15, 0.11); headG.add(p);
        const t = mesh(sphG(0.05), mA, 0, 0, 0.04, p);
        const t2 = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.4, 8), mA); t2.position.set(0, -0.22, 0.08); t2.rotation.x = -0.25; p.add(t2);
        void t;
        sway.push({ o: p, amp: 0.35, ph: 0, ax: 'x' });
        break;
      }
      case 'antenna':
        for (const s of [-1, 1]) {
          const a = mesh(cylG(0.008, 0.008, 0.28, 5), mS, s * 0.15, 0.3, 0, headG); a.rotation.z = -s * 0.25;
          mesh(sphG(0.025, 8), mG, s * 0.19, 0.43, 0, headG);
        }
        break;
      case 'shieldplates':
        for (const s of [-1, 1]) {
          const pl = mesh(boxG(0.2, 0.08, 0.28), mA, s * (0.29 * SW + 0.08), 0.56, 0, torso); pl.rotation.z = s * 0.2;
          mesh(boxG(0.08, 0.2, 0.2), mA, s * (0.25 * SW + 0.12), 0.5, -0.02, torso).castShadow = true;
        }
        mesh(boxG(0.3, 0.3, 0.06), mS, 0, 0.4, -0.16, torso);
        break;
      case 'pack':
        mesh(boxG(0.34 * TW, 0.38, 0.16), mS, 0, 0.36, 0.2, torso);
        mesh(boxG(0.3 * TW, 0.04, 0.02), mA, 0, 0.5, 0.29, torso);
        break;
      case 'cross': {
        mesh(boxG(0.16, 0.05, 0.02), mG, 0, 0.4, -0.145, torso);
        mesh(boxG(0.05, 0.16, 0.02), mG, 0, 0.4, -0.145, torso);
        break;
      }
      case 'spikes':
        for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.22, 6), mA); c.position.set(s * (0.3 * SW), 0.68, 0.02); c.rotation.z = -s * 0.5; c.castShadow = true; torso.add(c); }
        for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.2, 6), mA); c.position.set(0, 0.5 - i * 0.1, 0.18); c.rotation.x = 1.2; torso.add(c); }
        break;
      case 'rings':
        for (let i = 0; i < 2; i++) {
          const r = new THREE.Mesh(new THREE.TorusGeometry(0.34 + i * 0.07, 0.012, 6, 30), mG); r.position.set(0, 0.2 + i * 0.28, 0); r.rotation.x = Math.PI / 2; r.userData.keep = true; torso.add(r); spin.push(r);
        }
        break;
      case 'horns':
        for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.28, 8), mA); c.position.set(s * 0.14, 0.3, 0.0); c.rotation.z = -s * 0.5; c.castShadow = true; headG.add(c); }
        break;
      case 'cloak': {
        const c = mesh(boxG(0.5 * SW, 0.95, 0.04), mS, 0, 0.15, 0.17, torso); c.position.y = 0.0;
        c.geometry = new THREE.CylinderGeometry(0.22, 0.38, 1.0, 8, 1, true, Math.PI * 0.6, Math.PI * 0.8);
        (c.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
        c.position.set(0, 0.2, 0.05); c.userData.keep = true;
        sway.push({ o: c, amp: 0.12, ph: 1, ax: 'x' });
        break;
      }
      case 'scarf': {
        const s = new THREE.Group(); s.position.set(0, 0.7, 0.12); torso.add(s);
        mesh(boxG(0.1, 0.42, 0.03), mA, 0, -0.2, 0.02, s);
        sway.push({ o: s, amp: 0.25, ph: 2, ax: 'x' });
        mesh(cylG(0.11, 0.11, 0.06, 10), mA, 0, 0.7, 0, torso);
        break;
      }
      case 'visorWide': mesh(boxG(0.3, 0.05, 0.02), mG, 0, 0.1, -0.14, headG); break;
      case 'jets':
        for (const s of [-1, 1]) { mesh(cylG(0.04, 0.05, 0.12, 8), mG, s * 0.2, 0.2, 0.2, torso); }
        break;
      case 'headphones':
        for (const s of [-1, 1]) { mesh(cylG(0.07, 0.07, 0.05, 10), mA, s * 0.14, 0.1, 0, headG).rotation.z = Math.PI / 2; }
        mesh(new THREE.TorusGeometry(0.14, 0.012, 6, 16, Math.PI), mS, 0, 0.1, 0, headG);
        break;
      case 'tail': {
        const t = new THREE.Group(); t.position.set(0, 0.1, 0.16); torso.add(t);
        for (let i = 0; i < 5; i++) mesh(sphG(0.04 - i * 0.004, 6), i % 2 ? mA : mS, 0, -i * 0.09, 0.05 + i * 0.03, t);
        sway.push({ o: t, amp: 0.3, ph: 3, ax: 'x' });
        break;
      }
    }
  }

  mergeLeafMeshes(group);
  // 武器
  let weaponObj: THREE.Group | null = null;
  const setWeapon = (def: WeaponDef | null, att: AttachSet) => {
    if (weaponObj) { weaponMount.remove(weaponObj); weaponObj = null; }
    if (!def) return;
    const wm = buildWeaponModel(def, att, true, true);
    wm.group.rotation.y = 0;
    wm.group.scale.setScalar(1.3);
    weaponMount.add(wm.group);
    weaponObj = wm.group;
  };

  let cyc = 0, crouchK = 0, downK = 0, slideK = 0, tmp = 0;
  const animate = (dt: number, s: RigState) => {
    tmp += dt;
    const sp = Math.min(1, s.speed / 6);
    cyc += dt * (4 + s.speed * 1.5) * (s.grounded ? 1 : 0.2);
    crouchK += ((s.crouch ? 1 : 0) - crouchK) * Math.min(1, dt * 12);
    downK += ((s.down ? 1 : 0) - downK) * Math.min(1, dt * 8);
    slideK += ((s.sliding ? 1 : 0) - slideK) * Math.min(1, dt * 12);
    const swing = Math.sin(cyc) * 0.9 * sp * (s.grounded ? 1 : 0.2);
    legL.piv.rotation.x = swing; legR.piv.rotation.x = -swing;
    legL.low.rotation.x = Math.min(0, swing) * 1.3; legR.low.rotation.x = Math.min(0, -swing) * 1.3;
    // しゃがみ/スライド: 股関節を下げ、膝を曲げる
    const crouchDrop = 0.38 * crouchK + 0.5 * slideK;
    const kneeBend = 1.2 * crouchK + 1.3 * slideK;
    if (crouchK > 0.01 || slideK > 0.01) {
      const k = Math.min(1, crouchK + slideK);
      legL.piv.rotation.x = kneeBend * 0.55 + swing * (1 - k); legR.piv.rotation.x = kneeBend * 0.55 - swing * (1 - k);
      legL.low.rotation.x = -kneeBend; legR.low.rotation.x = -kneeBend;
    }
    legL.piv.position.y = legR.piv.position.y = 0.93 - crouchDrop;
    torso.position.y = hipY - crouchDrop + Math.abs(Math.sin(cyc)) * 0.03 * sp;
    torso.rotation.x = (s.sprint ? -0.22 : 0) + slideK * 0.45;
    // 腕: 武器を構える (回転 +x で前方へ上がる)
    const aim = Math.max(-0.7, Math.min(0.7, s.aimPitch));
    armR.piv.rotation.set(1.28 + aim * 0.6, 0, -0.16);
    armR.fore.rotation.x = 0.3;
    armL.piv.rotation.set(1.18 + aim * 0.6, 0, 0.3);
    armL.fore.rotation.x = 0.55;
    weaponMount.rotation.x = aim * 0.6;
    if (s.sprint) { armR.piv.rotation.x = 0.7; armL.piv.rotation.x = 0.5 - swing * 0.5; weaponMount.rotation.x = -0.5; }
    if (s.healing) { armR.piv.rotation.x = 1.7; armL.piv.rotation.x = 1.6; }
    headG.rotation.x = aim * 0.6;
    // ダウン: 伏せ
    group.rotation.x = -Math.PI / 2 * downK;
    group.position.y = 0.18 * downK;
    // 揺れもの
    for (const o of sway) o.o.rotation[o.ax] = o.amp * (0.4 + sp * 0.8) * Math.sin(tmp * 5 + o.ph) * 0.5 + (s.speed > 3 ? 0.4 : 0.1);
    for (const o of spin) o.rotation.z += dt * 2.5;
    // 透明化 (クローク)
    const op = s.cloak > 0 ? 0.06 + (Math.sin(tmp * 12) * 0.5 + 0.5) * 0.04 : 1;
    for (const m of mats) { const mm = m as THREE.MeshStandardMaterial; mm.transparent = op < 1; mm.opacity = op; }
  };

  const tintMat = new THREE.Color();
  return {
    group,
    setWeapon, animate,
    materials: mats,
    setPalette(p: Palette) {
      mP.color.setHex(p.primary); mS.color.setHex(p.secondary); mA.color.setHex(p.accent); mA.emissive.setHex(p.accent);
      mG.color.setHex(p.glow); mG.emissive.setHex(p.glow); mK.color.setHex(p.skin);
    },
    headWorld(out) { return headG.getWorldPosition(out); },
    setTint(color, intensity = 0.6) {
      for (const m of [mP, mS, mK]) { if (color === null) m.emissive.setHex(0); else { tintMat.setHex(color); m.emissive.copy(tintMat); m.emissiveIntensity = intensity; } }
    },
  };
}

/** ロビー等で使うための待機ポーズ用 state */
export const IDLE_STATE: RigState = { speed: 0, grounded: true, crouch: false, sliding: false, down: false, sprint: false, aimPitch: 0, firing: false, reloading: false, healing: false, vault: false, cloak: 0, moving: false };
