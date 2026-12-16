import * as THREE from 'three';
import type { Match } from '../sim/match';
import type { Deployable } from '../sim/abilities';
import { buildHeroModel, type HeroRig, IDLE_STATE } from './models';
import { hexTexture, chevronTexture } from './textures';

interface View { g: THREE.Group; upd: (dt: number, t: number) => void; dep: Deployable; rig?: HeroRig }

const hexTex = hexTexture();
const chevTex = chevronTexture();

function add(g: THREE.Group, o: THREE.Object3D): THREE.Object3D { g.add(o); return o; }

/** 能力で設置される物 (壁・ドーム・ポッド・機雷など) の描画 */
export class DeployView {
  group = new THREE.Group();
  private views = new Map<number, View>();
  private t = 0;
  constructor(private m: Match) {}

  private make(d: Deployable): View | null {
    const g = new THREE.Group();
    const col = new THREE.Color(d.color);
    const mkBasic = (opacity: number, side: THREE.Side = THREE.DoubleSide) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity, depthWrite: false, side, blending: THREE.AdditiveBlending });
    let upd: View['upd'] = () => {};
    let rig: HeroRig | undefined;
    switch (d.type) {
      case 'wall': {
        const w = d.data.w, h = d.data.h;
        const tex = hexTex.clone(); tex.repeat.set(w / 1.3, h / 1.3); tex.needsUpdate = true;
        const mat = new THREE.MeshBasicMaterial({ color: col, map: tex, transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); panel.position.y = h / 2; add(g, panel);
        const frame = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, 0.1), mkBasic(0.9)); frame.position.y = 0.04; add(g, frame);
        const top = frame.clone(); top.position.y = h; add(g, top);
        for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, 0.1), mkBasic(0.9)); p.position.set(s * w / 2, h / 2, 0); add(g, p); }
        g.position.set(d.x, d.y, d.z); g.rotation.y = d.yaw;
        upd = (_dt, t) => { mat.opacity = 0.3 + (d.data.hit > 0 ? 0.5 : 0) + Math.sin(t * 6) * 0.05; tex.offset.y = -t * 0.2; g.position.y = d.y; };
        break;
      }
      case 'dome': {
        const r = d.data.r;
        const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: col, map: hexTex, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
        add(g, dome);
        const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.25, r, 64), mkBasic(0.8)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; add(g, ring);
        const floor = new THREE.Mesh(new THREE.CircleGeometry(r, 48), mkBasic(0.06)); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.04; add(g, floor);
        g.position.set(d.x, d.y, d.z);
        upd = (_dt, t) => { dome.rotation.y = t * 0.1; (dome.material as THREE.MeshBasicMaterial).opacity = 0.16 + Math.sin(t * 2) * 0.04; };
        break;
      }
      case 'pod': {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 0.3, 20), new THREE.MeshStandardMaterial({ color: 0xeef6f2, emissive: col, emissiveIntensity: 0.4 }));
        base.position.y = 0.15; add(g, base);
        const cross = new THREE.Group();
        const a = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.14), mkBasic(0.95)); const b = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.5, 0.14), mkBasic(0.95));
        cross.add(a, b); cross.position.y = 1.2; add(g, cross);
        const ring = new THREE.Mesh(new THREE.RingGeometry(d.data.r - 0.12, d.data.r, 64), mkBasic(0.5)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06; add(g, ring);
        const disc = new THREE.Mesh(new THREE.CircleGeometry(d.data.r, 48), mkBasic(0.07)); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.05; add(g, disc);
        g.position.set(d.x, d.y, d.z);
        upd = (_dt, t) => { cross.rotation.y = t * 2; cross.position.y = 1.2 + Math.sin(t * 3) * 0.12; };
        break;
      }
      case 'mine': {
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.1, 12), new THREE.MeshStandardMaterial({ color: 0x20222c, emissive: col, emissiveIntensity: 0.3 }));
        add(g, disc);
        const led = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: col })); led.position.y = 0.09; add(g, led);
        const ring = new THREE.Mesh(new THREE.RingGeometry(3.1, 3.2, 40), mkBasic(0.25)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; add(g, ring);
        g.position.set(d.x, d.y, d.z);
        upd = (_dt, t) => { (led.material as THREE.MeshBasicMaterial).opacity = 1; led.visible = Math.sin(t * (d.armed > 0 ? 18 : 5)) > 0; g.position.set(d.x, d.y, d.z); ring.visible = d.armed <= 0; };
        break;
      }
      case 'bomb': {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), new THREE.MeshBasicMaterial({ color: col }));
        add(g, s);
        g.position.set(d.x, d.y, d.z);
        upd = () => { g.position.set(d.x, d.y, d.z); };
        break;
      }
      case 'drone': {
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10), new THREE.MeshStandardMaterial({ color: 0x1b2230, emissive: col, emissiveIntensity: 0.6 }));
        add(g, body);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.03, 6, 24), mkBasic(0.95)); add(g, ring);
        const scan = new THREE.Mesh(new THREE.RingGeometry(0.98, 1, 64), mkBasic(0.4)); scan.rotation.x = -Math.PI / 2; add(g, scan);
        g.position.set(d.x, d.y, d.z);
        upd = (_dt, t) => {
          ring.rotation.x = t * 2; ring.rotation.y = t * 1.3;
          const k = (t * 0.6) % 1; scan.scale.setScalar(d.data.r * k); (scan.material as THREE.MeshBasicMaterial).opacity = (1 - k) * 0.35;
          g.position.y = d.y + Math.sin(t * 2) * 0.12;
        };
        break;
      }
      case 'pad': {
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.0, 0.16, 28), new THREE.MeshStandardMaterial({ color: 0x1d2536, emissive: col, emissiveIntensity: 0.35 }));
        disc.position.y = 0.08; add(g, disc);
        const tex = chevTex.clone(); tex.repeat.set(1, 1); tex.needsUpdate = true;
        const arrow = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshBasicMaterial({ color: col, map: tex, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending }));
        arrow.rotation.x = -Math.PI / 2; arrow.position.y = 0.18; add(g, arrow);
        const ring = new THREE.Mesh(new THREE.RingGeometry(1.85, 2.1, 40), mkBasic(0.9)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.17; add(g, ring);
        g.position.set(d.x, d.y, d.z); g.rotation.y = d.yaw;
        upd = (_dt, t) => { ring.scale.setScalar(1 + Math.sin(t * 5) * 0.03); };
        break;
      }
      case 'lane': {
        const len = d.data.len, w = d.data.w;
        const tex = chevTex.clone(); tex.repeat.set(1, len / 3); tex.needsUpdate = true;
        const strip = new THREE.Mesh(new THREE.PlaneGeometry(w, len), new THREE.MeshBasicMaterial({ color: col, map: tex, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
        strip.rotation.x = -Math.PI / 2; strip.position.y = 0.12; add(g, strip);
        const edge = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.5, len), mkBasic(0.18)); edge.rotation.x = -Math.PI / 2; edge.position.y = 0.1; add(g, edge);
        g.position.set(d.x, d.y, d.z); g.rotation.y = d.yaw;
        // 地形に沿わせるため、細かく分割はせず高めに浮かせる
        g.position.y = d.y + 0.25;
        upd = (_dt, t) => { tex.offset.y = (t * 1.5) % 1; };
        break;
      }
      case 'decoy': {
        rig = buildHeroModel(d.owner.hero);
        rig.setTint(0x7cf0ff, 0.9);
        for (const m of rig.materials) { (m as THREE.MeshStandardMaterial).transparent = true; (m as THREE.MeshStandardMaterial).opacity = 0.55; }
        g.add(rig.group);
        g.position.set(d.x, d.y, d.z);
        let ph = 0;
        upd = (dt) => {
          ph += dt;
          g.position.set(d.x, d.y, d.z);
          const sp = Math.hypot(d.body?.vx ?? 0, d.body?.vz ?? 0);
          rig!.group.rotation.y = d.yaw;
          rig!.animate(dt, { ...IDLE_STATE, speed: sp, sprint: sp > 5, moving: sp > 1 });
          // animate が不透明度を戻すため再適用
          for (const m of rig!.materials) { (m as THREE.MeshStandardMaterial).transparent = true; (m as THREE.MeshStandardMaterial).opacity = 0.5 + Math.sin(ph * 14) * 0.08; }
        };
        break;
      }
      case 'fx': {
        const kind = d.data.kind;
        const R = d.data.r;
        if (kind === 1 || kind === 3) {
          const ring = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 80), mkBasic(0.9)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.3; add(g, ring);
          let dome: THREE.Mesh | null = null;
          if (kind === 3) { dome = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: col, map: hexTex, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); add(g, dome); }
          g.position.set(d.x, d.y, d.z);
          upd = () => {
            const k = 1 - d.ttl / d.maxTtl;
            ring.scale.setScalar(Math.max(0.1, R * Math.min(1, k * 2.2)));
            (ring.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - k);
            if (dome) { dome.scale.setScalar(Math.max(0.1, R * Math.min(1, k * 2))); (dome.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.5 - k * 0.5); }
          };
        } else {
          const col2 = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 30, 24, 1, true), mkBasic(0.5)); col2.position.y = 15; add(g, col2);
          const ring = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 80), mkBasic(0.9)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.3; add(g, ring);
          g.position.set(d.x, d.y, d.z);
          upd = () => {
            const k = 1 - d.ttl / d.maxTtl;
            ring.scale.setScalar(Math.max(0.1, R * Math.min(1, k * 2.5)));
            col2.scale.set(2.2 * (1 - k * 0.7), 1, 2.2 * (1 - k * 0.7));
            (col2.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.6 - k * 0.6);
            (ring.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - k);
          };
        }
        break;
      }
    }
    return { g, upd, dep: d, rig };
  }

  update(dt: number): void {
    this.t += dt;
    const deps = this.m.abilities.deps;
    const seen = new Set<number>();
    for (const d of deps) {
      seen.add(d.id);
      let v = this.views.get(d.id);
      if (v && v.dep.type !== d.type) { this.group.remove(v.g); this.views.delete(d.id); v = undefined; }
      if (!v) {
        const nv = this.make(d);
        if (!nv) continue;
        this.group.add(nv.g);
        this.views.set(d.id, nv);
        v = nv;
      }
      v.upd(dt, this.t);
    }
    for (const [id, v] of this.views) {
      if (!seen.has(id)) { this.group.remove(v.g); this.views.delete(id); }
    }
  }
}
