import * as THREE from 'three';
import type { GroundItem, Match } from '../sim/match';
import { RARITY_INFO, HEALS, type LootItem, type HealId } from '../data/items';
import { AMMO_INFO, WEAPONS, type AmmoType } from '../data/weapons';
import { buildWeaponModel, mergeLeafMeshes } from './models';

const matCache = new Map<string, THREE.Material>();
function basic(color: number | string, opts: { emissive?: boolean } = {}): THREE.Material {
  const k = String(color) + (opts.emissive ? 'e' : '');
  let m = matCache.get(k);
  if (!m) {
    m = opts.emissive
      ? new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.9, roughness: 0.4 })
      : new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.2 });
    matCache.set(k, m);
  }
  return m;
}
const beamGeo = new THREE.CylinderGeometry(0.035, 0.035, 7, 6, 1, true);
const baseGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.03, 20);

function makeItemMesh(it: LootItem): THREE.Group {
  const g = new THREE.Group();
  const rc = RARITY_INFO[it.tier].color;
  switch (it.kind) {
    case 'weapon': {
      const wm = buildWeaponModel(WEAPONS[it.id], (it.attach ?? {}) as never, true, true);
      wm.group.scale.setScalar(1.15);
      wm.group.rotation.y = Math.PI / 2;
      wm.group.position.y = 0.18;
      g.add(wm.group);
      break;
    }
    case 'ammo': {
      const c = AMMO_INFO[it.id as AmmoType].color;
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.18), basic(c, { emissive: true })); b.position.y = 0.16; g.add(b);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.14), basic(0x222a3a)); b2.position.set(0.05, 0.3, 0.02); g.add(b2);
      break;
    }
    case 'heal': {
      const c = HEALS[it.id as HealId].color;
      const big = it.id === 'kit' || it.id === 'battery';
      const m = new THREE.Mesh(big ? new THREE.BoxGeometry(0.32, 0.2, 0.22) : new THREE.CylinderGeometry(0.09, 0.09, 0.3, 12), basic(c, { emissive: true }));
      if (!big) m.rotation.z = Math.PI / 2;
      m.position.y = 0.2; g.add(m);
      const cr = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.1), basic(0xffffff)); cr.position.y = 0.32; g.add(cr);
      break;
    }
    case 'attach': {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), basic(rc, { emissive: true }));
      m.position.y = 0.3; g.add(m);
      break;
    }
    case 'armor': {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.46, 0.14), basic(rc, { emissive: true }));
      m.position.y = 0.35; g.add(m);
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.16), basic(0x1a2030)); t.position.y = 0.52; g.add(t);
      break;
    }
    case 'helmet': {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.7), basic(rc, { emissive: true }));
      m.position.y = 0.25; g.add(m);
      break;
    }
    case 'pack': {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.2), basic(rc, { emissive: true }));
      m.position.y = 0.3; g.add(m);
      break;
    }
  }
  mergeLeafMeshes(g);
  if (it.tier >= 3 || it.kind === 'weapon') {
    const col = new THREE.Color(rc);
    const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: it.tier >= 3 ? 0.4 : 0.26, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    beam.position.y = 3.5; g.add(beam);
  }
  g.traverse(o => { (o as THREE.Mesh).castShadow = false; });
  const base = new THREE.Mesh(baseGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(rc), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
  base.position.y = 0.01; g.add(base);
  return g;
}

/** 地上アイテムの描画。近くのものだけメッシュ化する。 */
export class LootView {
  group = new THREE.Group();
  private views = new Map<number, { g: THREE.Group; item: GroundItem; t0: number }>();
  private scanT = 0;
  constructor(private m: Match) {}

  update(dt: number, cx: number, cz: number, time: number): void {
    this.scanT -= dt;
    if (this.scanT <= 0) {
      this.scanT = 0.3;
      const live = new Set<number>();
      for (const g of this.m.loot) {
        const d = Math.hypot(g.x - cx, g.z - cz);
        if (d > (g.item.tier >= 3 || g.item.kind === 'weapon' ? 90 : 55)) continue;
        live.add(g.id);
        const cur = this.views.get(g.id);
        if (!cur || cur.item.item !== g.item) {
          if (cur) { this.group.remove(cur.g); }
          const mesh = makeItemMesh(g.item);
          mesh.position.set(g.x, g.y - 0.3, g.z);
          this.group.add(mesh);
          this.views.set(g.id, { g: mesh, item: g, t0: time });
        }
      }
      for (const [id, v] of this.views) {
        if (!live.has(id) || !this.m.loot.includes(v.item)) {
          this.group.remove(v.g);
          v.g.traverse(o => { if ((o as THREE.Mesh).geometry && (o as THREE.Mesh).geometry !== beamGeo && (o as THREE.Mesh).geometry !== baseGeo) { /* 共有キャッシュなので破棄しない */ } });
          this.views.delete(id);
        }
      }
    }
    for (const v of this.views.values()) {
      const g = v.item;
      const pop = g.popFrom !== undefined ? Math.max(0, 1 - (time - g.born) * 3) : 0;
      v.g.position.y = g.y - 0.3 + Math.sin(time * 2 + g.id) * 0.04 + pop * 0.5;
      const inner = v.g.children[0];
      if (inner) inner.rotation.y += dt * 0.8;
    }
  }
}
