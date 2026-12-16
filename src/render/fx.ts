import * as THREE from 'three';
import { glowSprite } from './textures';
import type { V3 } from '../core/math';

const MAXP = 2400;

/** 加算合成の粒子 (Points + カスタムシェーダ) */
export class ParticleSystem {
  points: THREE.Points;
  private pos = new Float32Array(MAXP * 3);
  private col = new Float32Array(MAXP * 4);
  private siz = new Float32Array(MAXP);
  private vel = new Float32Array(MAXP * 3);
  private life = new Float32Array(MAXP);
  private maxLife = new Float32Array(MAXP);
  private grav = new Float32Array(MAXP);
  private drag = new Float32Array(MAXP);
  private base = new Float32Array(MAXP * 4);
  private size0 = new Float32Array(MAXP);
  private next = 0;
  mat: THREE.ShaderMaterial;
  density = 1;
  constructor() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('size', new THREE.BufferAttribute(this.siz, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uScale: { value: 400 } },
      vertexShader: `attribute vec4 color; attribute float size; varying vec4 vC; uniform float uScale;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = max(1.0, size * uScale / -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec4 vC; void main(){ vec2 p = gl_PointCoord - 0.5; float d = length(p); if (d > 0.5) discard; float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC.rgb, vC.a * a); }`,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.life.fill(0);
    for (let i = 0; i < MAXP; i++) this.pos[i * 3 + 1] = -9999;
  }
  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, r: number, g: number, b: number, a: number, size: number, life: number, grav = 0, drag = 0): void {
    const i = this.next; this.next = (this.next + 1) % MAXP;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.base[i * 4] = r; this.base[i * 4 + 1] = g; this.base[i * 4 + 2] = b; this.base[i * 4 + 3] = a;
    this.size0[i] = size; this.life[i] = life; this.maxLife[i] = life; this.grav[i] = grav; this.drag[i] = drag;
  }
  burst(p: V3, n: number, color: number, speed: number, size: number, life: number, grav = 8, spread = 1, dir?: V3): void {
    n = Math.round(n * this.density);
    const r = ((color >> 16) & 255) / 255, g = ((color >> 8) & 255) / 255, b = (color & 255) / 255;
    for (let k = 0; k < n; k++) {
      let vx = (Math.random() - 0.5) * 2, vy = (Math.random() - 0.3) * 2, vz = (Math.random() - 0.5) * 2;
      const l = Math.hypot(vx, vy, vz) || 1;
      vx /= l; vy /= l; vz /= l;
      const s = speed * (0.3 + Math.random() * 0.7);
      if (dir) { vx = vx * spread + dir.x; vy = vy * spread + dir.y; vz = vz * spread + dir.z; }
      this.emit(p.x, p.y, p.z, vx * s, vy * s, vz * s, r, g, b, 1, size * (0.6 + Math.random() * 0.8), life * (0.6 + Math.random() * 0.6), grav, 0.5);
    }
  }
  update(dt: number, scale: number): void {
    this.mat.uniforms.uScale.value = scale;
    for (let i = 0; i < MAXP; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      if (this.life[i] <= 0) { this.pos[i * 3 + 1] = -9999; this.col[i * 4 + 3] = 0; this.siz[i] = 0; continue; }
      const k = this.life[i] / this.maxLife[i];
      const d = Math.max(0, 1 - this.drag[i] * dt);
      this.vel[i * 3] *= d; this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * d - this.grav[i] * dt; this.vel[i * 3 + 2] *= d;
      this.pos[i * 3] += this.vel[i * 3] * dt; this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt; this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.col[i * 4] = this.base[i * 4]; this.col[i * 4 + 1] = this.base[i * 4 + 1]; this.col[i * 4 + 2] = this.base[i * 4 + 2];
      this.col[i * 4 + 3] = this.base[i * 4 + 3] * Math.min(1, k * 2.2);
      this.siz[i] = this.size0[i] * (0.5 + k * 0.5);
    }
    const g = this.points.geometry;
    (g.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (g.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    (g.attributes.size as THREE.BufferAttribute).needsUpdate = true;
  }
}

interface Tracer { mesh: THREE.Mesh; t: number; len: number; dx: number; dy: number; dz: number; ox: number; oy: number; oz: number; speed: number; seg: number; alive: boolean }
interface Ring { mesh: THREE.Mesh; t: number; dur: number; r0: number; r1: number; alive: boolean; mat: THREE.MeshBasicMaterial; vertical: boolean }

export class FX {
  group = new THREE.Group();
  particles = new ParticleSystem();
  private tracers: Tracer[] = [];
  private rings: Ring[] = [];
  private flashes: { spr: THREE.Sprite; t: number; dur: number; s: number; alive: boolean }[] = [];
  private tex = glowSprite();
  private tmpV = new THREE.Vector3();
  private tmpQ = new THREE.Quaternion();
  constructor() {
    this.group.add(this.particles.points);
    const tg = new THREE.BoxGeometry(0.018, 0.018, 1);
    tg.translate(0, 0, -0.5);
    for (let i = 0; i < 48; i++) {
      const m = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      m.visible = false; m.frustumCulled = false;
      this.group.add(m);
      this.tracers.push({ mesh: m, t: 0, len: 0, dx: 0, dy: 0, dz: 0, ox: 0, oy: 0, oz: 0, speed: 280, seg: 4, alive: false });
    }
    const rg = new THREE.RingGeometry(0.92, 1, 48);
    for (let i = 0; i < 20; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      const m = new THREE.Mesh(rg, mat); m.visible = false; m.frustumCulled = false;
      this.group.add(m);
      this.rings.push({ mesh: m, t: 0, dur: 1, r0: 0, r1: 1, alive: false, mat, vertical: false });
    }
    for (let i = 0; i < 16; i++) {
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex, color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      spr.visible = false;
      this.group.add(spr);
      this.flashes.push({ spr, t: 0, dur: 0.1, s: 1, alive: false });
    }
  }

  tracer(from: V3, dir: V3, len: number, color: string, dim: boolean, startOffset: V3 | null): void {
    const t = this.tracers.find(x => !x.alive) ?? this.tracers[0];
    t.alive = true;
    t.ox = from.x + (startOffset?.x ?? 0); t.oy = from.y + (startOffset?.y ?? 0); t.oz = from.z + (startOffset?.z ?? 0);
    // 補正: オフセット位置から着弾点へ向ける
    const ex = from.x + dir.x * len, ey = from.y + dir.y * len, ez = from.z + dir.z * len;
    let dx = ex - t.ox, dy = ey - t.oy, dz = ez - t.oz;
    const l = Math.hypot(dx, dy, dz) || 1;
    dx /= l; dy /= l; dz /= l;
    t.dx = dx; t.dy = dy; t.dz = dz; t.len = l; t.t = 0;
    t.seg = Math.min(6, Math.max(1.5, l * 0.25));
    (t.mesh.material as THREE.MeshBasicMaterial).color.set(color);
    (t.mesh.material as THREE.MeshBasicMaterial).opacity = dim ? 0.22 : 0.9;
    t.mesh.visible = true;
    t.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), this.tmpV.set(dx, dy, dz));
  }
  flash(p: V3, color: number, size: number, dur = 0.07): void {
    const f = this.flashes.find(x => !x.alive) ?? this.flashes[0];
    f.alive = true; f.t = 0; f.dur = dur; f.s = size;
    f.spr.position.set(p.x, p.y, p.z);
    (f.spr.material as THREE.SpriteMaterial).color.setHex(color);
    f.spr.visible = true; f.spr.scale.setScalar(size);
  }
  ring(p: V3, color: number, r0: number, r1: number, dur: number, vertical = false, normalYaw = 0, opacity = 0.8): void {
    const r = this.rings.find(x => !x.alive) ?? this.rings[0];
    r.alive = true; r.t = 0; r.dur = dur; r.r0 = r0; r.r1 = r1; r.vertical = vertical;
    r.mat.color.setHex(color); r.mat.opacity = opacity;
    r.mesh.position.set(p.x, p.y, p.z);
    r.mesh.rotation.set(vertical ? 0 : -Math.PI / 2, vertical ? normalYaw : 0, 0);
    r.mesh.visible = true; r.mesh.scale.setScalar(r0);
  }

  impact(p: V3, n: V3, kind: 'world' | 'actor' | 'shield', mat: string): void {
    let color = 0xd8dde8, count = 6, speed = 4, size = 0.12, g = 9;
    if (kind === 'actor') { color = mat === 'holo' ? 0x7cf0ff : 0xffe6e0; count = 7; speed = 3; size = 0.14; g = 4; }
    else if (kind === 'shield') { color = 0x7ad0ff; count = 10; speed = 5; size = 0.16; g = 0; }
    else {
      switch (mat) {
        case 'metal': case 'accent': color = 0xffd890; count = 8; speed = 6; break;
        case 'hedge': case 'trunk': color = 0x6fe09a; break;
        case 'rock': case 'ground': color = 0xb7aa8c; size = 0.18; g = 5; break;
        case 'crate': color = 0xe0b070; break;
        default: color = 0xcfd6e6;
      }
    }
    this.particles.burst(p, count, color, speed, size, 0.45, g, 0.9, { x: n.x * 2.2, y: n.y * 2.2, z: n.z * 2.2 });
    this.flash({ x: p.x + n.x * 0.05, y: p.y + n.y * 0.05, z: p.z + n.z * 0.05 }, color, 0.35, 0.08);
  }

  update(dt: number, camFov: number, viewH: number): void {
    this.particles.update(dt, viewH * 0.5 / Math.tan((camFov * Math.PI) / 360));
    for (const t of this.tracers) {
      if (!t.alive) continue;
      t.t += dt * t.speed;
      const head = Math.min(t.t, t.len), tail = Math.max(0, t.t - t.seg);
      if (tail >= t.len) { t.alive = false; t.mesh.visible = false; continue; }
      t.mesh.position.set(t.ox + t.dx * head, t.oy + t.dy * head, t.oz + t.dz * head);
      t.mesh.scale.set(1, 1, Math.max(0.05, head - tail));
    }
    for (const r of this.rings) {
      if (!r.alive) continue;
      r.t += dt;
      const k = r.t / r.dur;
      if (k >= 1) { r.alive = false; r.mesh.visible = false; continue; }
      r.mesh.scale.setScalar(r.r0 + (r.r1 - r.r0) * (1 - Math.pow(1 - k, 2)));
      r.mat.opacity = (1 - k) * 0.8;
    }
    for (const f of this.flashes) {
      if (!f.alive) continue;
      f.t += dt;
      if (f.t >= f.dur) { f.alive = false; f.spr.visible = false; continue; }
      const k = 1 - f.t / f.dur;
      f.spr.scale.setScalar(f.s * (0.6 + k));
      (f.spr.material as THREE.SpriteMaterial).opacity = k;
    }
  }
}
