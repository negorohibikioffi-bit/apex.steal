import * as THREE from 'three';
import { glowSprite } from './textures';
import { RARITY_INFO, type Rarity } from '../data/items';
import { REWARD_BY_ID, type RewardDef } from '../data/rewards';
import { heroDef } from '../data/characters';
import { damp, lerp, clamp } from '../core/math';
import { disposeTree } from './dispose';

export type CapPhase = 'idle' | 'charging' | 'burst' | 'reveal' | 'done';
export interface CapCallbacks { onBurst?: (maxRarity: Rarity) => void; onReveal?: (i: number, r: RewardDef, rarity: Rarity) => void; onDone?: () => void }

function cardTexture(r: RewardDef, dup: boolean, dust: number): THREE.CanvasTexture {
  const W = 512, H = 720;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  const col = RARITY_INFO[r.rarity].color;
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#101a33'); grad.addColorStop(1, '#070b16');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  // 放射ライン
  g.save(); g.translate(W / 2, 300);
  for (let i = 0; i < 24; i++) { g.rotate(Math.PI / 12); g.fillStyle = col + '22'; g.fillRect(0, -10, 380, 20); }
  g.restore();
  g.strokeStyle = col; g.lineWidth = 8; g.strokeRect(10, 10, W - 20, H - 20);
  g.lineWidth = 2; g.strokeRect(24, 24, W - 48, H - 48);
  // プレビュー
  g.save(); g.translate(W / 2, 290);
  if (r.type === 'skin' && r.palette) {
    const hero = heroDef(r.hero!);
    const p = { ...hero.palette, ...r.palette };
    const hex = (n: number) => '#' + n.toString(16).padStart(6, '0');
    const glow = g.createRadialGradient(0, 0, 10, 0, 0, 200); glow.addColorStop(0, hex(p.glow) + 'aa'); glow.addColorStop(1, 'transparent');
    g.fillStyle = glow; g.fillRect(-220, -220, 440, 440);
    // 人型シルエット
    g.fillStyle = hex(p.secondary); g.fillRect(-46, 30, 36, 130); g.fillRect(10, 30, 36, 130);
    g.fillStyle = hex(p.primary); g.beginPath(); g.moveTo(-78, -70); g.lineTo(78, -70); g.lineTo(58, 40); g.lineTo(-58, 40); g.closePath(); g.fill();
    g.fillStyle = hex(p.accent); g.fillRect(-50, -40, 100, 10);
    g.fillStyle = hex(p.skin); g.beginPath(); g.arc(0, -108, 34, 0, 7); g.fill();
    g.fillStyle = hex(p.glow); g.fillRect(-26, -118, 52, 10);
    g.fillStyle = hex(p.primary); g.fillRect(-112, -66, 34, 100); g.fillRect(78, -66, 34, 100);
  } else if (r.type === 'banner' && r.colors) {
    drawBanner(g, -190, -90, 380, 150, r);
  } else if (r.colors) {
    const glow = g.createRadialGradient(0, 0, 10, 0, 0, 160); glow.addColorStop(0, r.colors[0]); glow.addColorStop(1, 'transparent');
    g.fillStyle = glow; g.fillRect(-200, -200, 400, 400);
    g.fillStyle = r.colors[0]; g.fillRect(-6, -150, 12, 300); g.fillRect(-150, -6, 300, 12);
  }
  g.restore();
  g.textAlign = 'center';
  g.fillStyle = col; g.font = 'bold 30px "Noto Sans JP", sans-serif';
  g.fillText(RARITY_INFO[r.rarity].name + '  /  ' + ({ skin: 'スキン', banner: 'バナー', color: 'トレーサー', charm: 'チャーム' }[r.type]), W / 2, 520);
  g.fillStyle = '#fff'; g.font = 'bold 38px "Noto Sans JP", sans-serif';
  g.fillText(r.name, W / 2, 580, 440);
  g.font = '24px "Noto Sans JP", sans-serif'; g.fillStyle = dup ? '#ffb347' : '#45ff9a';
  g.fillText(dup ? `所持済み → エコーダスト +${dust}` : 'NEW', W / 2, 640);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function drawBanner(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: { colors?: [string, string, string]; pattern?: string }): void {
  const [a, b, c] = r.colors ?? ['#16324a', '#38e8ff', '#0b1220'];
  const grad = g.createLinearGradient(x, y, x + w, y + h); grad.addColorStop(0, a); grad.addColorStop(1, c);
  g.fillStyle = grad; g.fillRect(x, y, w, h);
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.strokeStyle = b; g.fillStyle = b; g.lineWidth = Math.max(2, h / 22);
  switch (r.pattern) {
    case 'stripe': for (let i = -h; i < w; i += h / 3) { g.globalAlpha = 0.5; g.beginPath(); g.moveTo(x + i, y + h); g.lineTo(x + i + h, y); g.stroke(); } break;
    case 'wave': for (let k = 0; k < 4; k++) { g.globalAlpha = 0.6 - k * 0.1; g.beginPath(); for (let i = 0; i <= w; i += 4) g.lineTo(x + i, y + h * (0.3 + k * 0.17) + Math.sin(i / (w / 10) + k) * h * 0.1); g.stroke(); } break;
    case 'grid': g.globalAlpha = 0.35; for (let i = 0; i < w; i += h / 3) { g.beginPath(); g.moveTo(x + i, y); g.lineTo(x + i, y + h); g.stroke(); } for (let j = 0; j < h; j += h / 3) { g.beginPath(); g.moveTo(x, y + j); g.lineTo(x + w, y + j); g.stroke(); } break;
    case 'burst': g.globalAlpha = 0.4; for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(x + w * 0.7, y + h / 2); g.lineTo(x + w * 0.7 + Math.cos((i / 18) * 6.28) * w, y + h / 2 + Math.sin((i / 18) * 6.28) * w); g.lineWidth = 3; g.stroke(); } g.globalAlpha = 0.9; g.beginPath(); g.arc(x + w * 0.7, y + h / 2, h * 0.22, 0, 7); g.fill(); break;
    default: break;
  }
  g.restore();
  g.globalAlpha = 1;
}

interface Card { mesh: THREE.Mesh; t: number; target: THREE.Vector3; rarity: Rarity; tex: THREE.CanvasTexture; glow: THREE.Sprite }

/** 報酬カプセルの3D開封演出: 「共鳴コア」を長押しで励起 → 殻が割れて光が溢れ、カードが順番に現れる */
export class CapsuleScene {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 200);
  phase: CapPhase = 'idle';
  private core = new THREE.Group();
  private shellA!: THREE.Mesh; private shellB!: THREE.Mesh; private inner!: THREE.Mesh;
  private ringA!: THREE.Mesh; private ringB!: THREE.Mesh; private beams: THREE.Mesh[] = [];
  private glow: THREE.Sprite;
  private light: THREE.PointLight;
  private t = 0;
  private charge = 0;
  private cards: Card[] = [];
  private pending: { r: RewardDef; rarity: Rarity; dup: boolean; dust: number }[] = [];
  private revealIdx = 0;
  private revealT = 0;
  private burstT = 0;
  private maxRarity: Rarity = 1;
  private cb: CapCallbacks = {};
  private sparks: THREE.Points;
  private sPos: Float32Array; private sVel: Float32Array; private sLife: Float32Array;
  private shake = 0;
  private flash = 0;
  private bg: THREE.Mesh;
  private shock: THREE.Mesh;
  private pillar: THREE.Mesh;
  private holdIn: THREE.Points;
  private hPos: Float32Array;

  constructor() {
    const s = this.scene;
    s.background = new THREE.Color(0x04060e);
    s.fog = new THREE.FogExp2(0x04060e, 0.035);
    s.add(new THREE.AmbientLight(0x6070a0, 0.8));
    const key = new THREE.DirectionalLight(0xbfdfff, 1.6); key.position.set(3, 5, 4); s.add(key);
    this.light = new THREE.PointLight(0x38e8ff, 6, 18, 1.6); this.light.position.set(0, 1.4, 0); s.add(this.light);
    // 台座
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.8, 0.35, 48), new THREE.MeshStandardMaterial({ color: 0x0e1526, metalness: 0.85, roughness: 0.3 }));
    base.position.y = -1.6; s.add(base);
    for (let i = 0; i < 3; i++) {
      const r = new THREE.Mesh(new THREE.RingGeometry(1.0 + i * 0.6, 1.06 + i * 0.6, 64), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xff4fd8 : 0x38e8ff, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }));
      r.rotation.x = -Math.PI / 2; r.position.y = -1.42; s.add(r);
    }
    // コア: 内部の光球 + 2枚の殻
    this.inner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 2), new THREE.MeshBasicMaterial({ color: 0x9af6ff }));
    this.core.add(this.inner);
    const shellMat = new THREE.MeshStandardMaterial({ color: 0x182340, metalness: 0.9, roughness: 0.22, emissive: 0x0a2a5a, emissiveIntensity: 0.6 });
    const half = new THREE.SphereGeometry(0.95, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2);
    this.shellA = new THREE.Mesh(half, shellMat); this.shellB = new THREE.Mesh(half, shellMat); this.shellB.rotation.x = Math.PI;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.04, 8, 48), new THREE.MeshBasicMaterial({ color: 0x38e8ff }));
    band.rotation.x = Math.PI / 2;
    this.core.add(this.shellA, this.shellB, band);
    this.ringA = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.03, 8, 80), new THREE.MeshBasicMaterial({ color: 0x38e8ff }));
    this.ringB = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.025, 8, 80), new THREE.MeshBasicMaterial({ color: 0xff4fd8 }));
    this.core.add(this.ringA, this.ringB);
    this.core.position.y = 0.4;
    s.add(this.core);
    this.glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowSprite(), color: 0x38e8ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.8 }));
    this.glow.scale.setScalar(5); this.glow.position.set(0, 0.4, 0); s.add(this.glow);
    // ビーム
    for (let i = 0; i < 14; i++) {
      const b = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 30), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      b.position.set(0, 0.4, 0); b.rotation.z = (i / 14) * Math.PI; b.rotation.y = i * 0.4; this.beams.push(b); s.add(b);
    }
    this.shock = new THREE.Mesh(new THREE.RingGeometry(0.96, 1, 96), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.shock.position.set(0, 0.4, 0); s.add(this.shock);
    this.pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 40, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    this.pillar.position.y = 18; s.add(this.pillar);
    this.bg = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 12), new THREE.MeshBasicMaterial({ color: 0x0a1230, side: THREE.BackSide, transparent: true, opacity: 1 }));
    s.add(this.bg);
    // 火花
    const N = 500;
    this.sPos = new Float32Array(N * 3); this.sVel = new Float32Array(N * 3); this.sLife = new Float32Array(N);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(this.sPos, 3));
    this.sparks = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    for (let i = 0; i < N; i++) this.sPos[i * 3 + 1] = -99;
    s.add(this.sparks);
    // 吸い込み粒子
    const HN = 160;
    this.hPos = new Float32Array(HN * 3);
    for (let i = 0; i < HN; i++) this.resetHold(i);
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.BufferAttribute(this.hPos, 3));
    this.holdIn = new THREE.Points(hg, new THREE.PointsMaterial({ color: 0x9af6ff, size: 0.07, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
    s.add(this.holdIn);
  }
  private resetHold(i: number): void {
    const a = Math.random() * Math.PI * 2, b = Math.acos(Math.random() * 2 - 1), r = 3 + Math.random() * 3;
    this.hPos[i * 3] = Math.sin(b) * Math.cos(a) * r; this.hPos[i * 3 + 1] = 0.4 + Math.cos(b) * r; this.hPos[i * 3 + 2] = Math.sin(b) * Math.sin(a) * r;
  }

  /** 開封する結果を渡して演出を準備 (保存は呼び出し側で済ませてある) */
  prepare(items: { id: string; dup: boolean; dust: number }[], cb: CapCallbacks): void {
    this.reset();
    this.cb = cb;
    this.pending = items.map(it => ({ r: REWARD_BY_ID[it.id], rarity: REWARD_BY_ID[it.id].rarity as Rarity, dup: it.dup, dust: it.dust }));
    this.maxRarity = (this.pending.length ? Math.max(...this.pending.map(p => p.rarity)) : 1) as Rarity;
    this.phase = 'idle';
  }
  private reset(): void {
    for (const c of this.cards) { this.scene.remove(c.mesh); this.scene.remove(c.glow); disposeTree(c.mesh); c.glow.material.dispose(); }
    this.cards = [];
    this.phase = 'idle'; this.charge = 0; this.revealIdx = 0; this.revealT = 0; this.burstT = 0; this.flash = 0;
    this.shellA.position.set(0, 0, 0); this.shellB.position.set(0, 0, 0); this.shellA.visible = this.shellB.visible = true; this.inner.visible = true;
    this.core.visible = true; this.glow.visible = true;
  }

  /** 長押しの進行 (0..1)。ホールド中に呼ぶ */
  hold(on: boolean, dt: number): number {
    if (this.phase === 'idle' || this.phase === 'charging') {
      if (on) { this.phase = 'charging'; this.charge = Math.min(1, this.charge + dt / 1.6); }
      else { this.charge = Math.max(0, this.charge - dt * 1.8); if (this.charge === 0) this.phase = 'idle'; }
      if (this.charge >= 1) this.burst();
    }
    return this.charge;
  }
  private rarityColor(): THREE.Color { return new THREE.Color(RARITY_INFO[this.maxRarity].color); }
  private burst(): void {
    this.phase = 'burst'; this.burstT = 0; this.flash = 1; this.shake = 1;
    this.cb.onBurst?.(this.maxRarity);
    const col = this.rarityColor();
    for (let i = 0; i < this.sLife.length; i++) {
      const a = Math.random() * Math.PI * 2, b = Math.acos(Math.random() * 2 - 1), sp = 4 + Math.random() * (8 + this.maxRarity * 4);
      this.sPos[i * 3] = 0; this.sPos[i * 3 + 1] = 0.4; this.sPos[i * 3 + 2] = 0;
      this.sVel[i * 3] = Math.sin(b) * Math.cos(a) * sp; this.sVel[i * 3 + 1] = Math.cos(b) * sp; this.sVel[i * 3 + 2] = Math.sin(b) * Math.sin(a) * sp;
      this.sLife[i] = 1 + Math.random() * 1.2;
    }
    (this.sparks.material as THREE.PointsMaterial).color.copy(col);
    (this.shock.material as THREE.MeshBasicMaterial).color.copy(col);
    (this.pillar.material as THREE.MeshBasicMaterial).color.copy(col);
    for (const b of this.beams) (b.material as THREE.MeshBasicMaterial).color.copy(col);
  }

  skip(): void { if (this.phase === 'reveal') { while (this.revealIdx < this.pending.length) this.spawnCard(); this.revealT = 99; } }
  get busy(): boolean { return this.phase === 'burst' || this.phase === 'reveal'; }

  private spawnCard(): void {
    const p = this.pending[this.revealIdx];
    const i = this.revealIdx++;
    const n = this.pending.length;
    const tex = cardTexture(p.r, p.dup, p.dust);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.25), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
    mesh.position.set(0, 0.6, 0.5); mesh.scale.setScalar(0.1);
    const col = new THREE.Color(RARITY_INFO[p.rarity].color);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowSprite(), color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.9 }));
    glow.scale.setScalar(5); glow.position.copy(mesh.position);
    this.scene.add(mesh, glow);
    const x = (i - (n - 1) / 2) * 2.0;
    this.cards.push({ mesh, t: 0, target: new THREE.Vector3(x, 0.8, 1.2), rarity: p.rarity, tex, glow });
    this.cb.onReveal?.(i, p.r, p.rarity);
    this.flash = Math.max(this.flash, 0.25 + p.rarity * 0.15);
    if (p.rarity >= 3) this.shake = Math.max(this.shake, 0.4 + (p.rarity - 3) * 0.4);
    // 最高レア時は放射パルス
    (this.shock.material as THREE.MeshBasicMaterial).color.copy(col);
    this.burstT = 0.0001;
  }

  update(dt: number, aspect: number): void {
    this.t += dt;
    this.camera.aspect = aspect; this.camera.updateProjectionMatrix();
    const ch = this.phase === 'charging' || this.phase === 'idle' ? this.charge : 1;
    // コア
    const shakeAmp = this.phase === 'charging' ? this.charge * 0.07 : 0;
    this.core.position.set((Math.random() - 0.5) * shakeAmp, 0.4 + Math.sin(this.t * 1.6) * 0.08 * (1 - this.charge) + (Math.random() - 0.5) * shakeAmp, (Math.random() - 0.5) * shakeAmp);
    this.core.rotation.y += dt * (0.4 + this.charge * 6);
    this.ringA.rotation.x += dt * (1 + this.charge * 8); this.ringA.rotation.y += dt * 0.7;
    this.ringB.rotation.z += dt * (1.4 + this.charge * 9); this.ringB.rotation.x += dt * 0.5;
    const col = this.phase === 'charging' || this.phase === 'idle' ? new THREE.Color(0x38e8ff).lerp(this.pending.length ? this.rarityColor() : new THREE.Color(0x38e8ff), clamp(this.charge * 1.3, 0, 1)) : this.rarityColor();
    (this.inner.material as THREE.MeshBasicMaterial).color.copy(col).lerp(new THREE.Color(0xffffff), this.charge * 0.5);
    this.inner.scale.setScalar(0.9 + this.charge * 0.5 + Math.sin(this.t * 14) * 0.03 * this.charge);
    (this.glow.material as THREE.SpriteMaterial).color.copy(col);
    this.glow.scale.setScalar(4 + this.charge * 4.5 + (this.phase === "burst" ? 5 : 0));
    (this.glow.material as THREE.SpriteMaterial).opacity = 0.5 + this.charge * 0.5;
    this.light.color.copy(col); this.light.intensity = 5 + this.charge * 60 + this.flash * 160;
    (this.ringA.material as THREE.MeshBasicMaterial).color.copy(col);
    // カメラ
    const dolly = this.phase === 'charging' || this.phase === 'idle' ? this.charge * 1.4 : 0;
    const shk = this.shake * 0.25;
    this.camera.position.set((Math.random() - 0.5) * shk, 1.2 + (Math.random() - 0.5) * shk, 7.2 - dolly - (this.phase === 'reveal' ? -1 : 0));
    this.camera.lookAt(0, 0.7, 0);
    this.camera.fov = 45 - this.charge * 6 + (this.phase === 'burst' ? 8 * (1 - this.burstT) : 0);
    this.shake = damp(this.shake, 0, 4, dt);
    this.flash = damp(this.flash, 0, 5, dt);
    // 吸い込み粒子
    (this.holdIn.material as THREE.PointsMaterial).opacity = this.phase === 'charging' ? this.charge : 0;
    (this.holdIn.material as THREE.PointsMaterial).color.copy(col);
    if (this.phase === 'charging') {
      for (let i = 0; i < this.hPos.length / 3; i++) {
        const x = this.hPos[i * 3], y = this.hPos[i * 3 + 1] - 0.4, z = this.hPos[i * 3 + 2];
        const l = Math.hypot(x, y, z), k = Math.min(1, dt * (2 + this.charge * 10));
        this.hPos[i * 3] -= x * k; this.hPos[i * 3 + 1] -= y * k; this.hPos[i * 3 + 2] -= z * k;
        if (l < 0.6) this.resetHold(i);
      }
      (this.holdIn.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
    // バースト
    if (this.phase === 'burst') {
      this.burstT += dt * 1.1;
      const k = this.burstT;
      this.shellA.position.y = k * 7; this.shellB.position.y = -k * 7;
      this.shellA.rotation.z = k * 1.2; this.shellB.rotation.z = -k * 1.2;
      if (k > 0.5) { this.shellA.visible = this.shellB.visible = false; }
      this.inner.visible = k < 0.3; this.ringA.visible = this.ringB.visible = k < 0.4;
      (this.shock.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - k * 1.2);
      this.shock.scale.setScalar(0.5 + k * 22); this.shock.rotation.x = Math.PI / 2 * 0.0 + 1.2;
      (this.pillar.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.9 - k * 1.3);
      this.pillar.scale.set(1 + k * 3, 1, 1 + k * 3);
      for (const [i, b] of this.beams.entries()) { (b.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - k * 1.1)) * 0.6; b.rotation.y += dt * (0.5 + i * 0.03); }
      if (k > 0.95) { this.phase = 'reveal'; this.revealT = 0; this.spawnCard(); }
    } else if (this.phase === 'reveal') {
      this.revealT += dt;
      for (const b of this.beams) (b.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (b.material as THREE.MeshBasicMaterial).opacity - dt * 0.6);
      (this.pillar.material as THREE.MeshBasicMaterial).opacity = Math.max(0, (this.pillar.material as THREE.MeshBasicMaterial).opacity - dt);
      const gap = 1.1 + (this.cards.length ? (this.cards[this.cards.length - 1].rarity >= 3 ? 0.9 : 0) : 0);
      if (this.revealIdx < this.pending.length && this.revealT > gap) { this.revealT = 0; this.spawnCard(); }
      if (this.revealIdx >= this.pending.length && this.cards.every(c => c.t > 1.2) && this.revealT > 0.8) {
        this.phase = 'done'; this.cb.onDone?.();
      }
      if (this.burstT > 0) {
        this.burstT += dt;
        (this.shock.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.8 - this.burstT * 1.4);
        this.shock.scale.setScalar(0.5 + this.burstT * 14);
      }
    }
    // カード
    for (const c of this.cards) {
      c.t += dt;
      const k = clamp(c.t / 0.7, 0, 1);
      const e = 1 - Math.pow(1 - k, 3);
      c.mesh.position.set(lerp(0, c.target.x, e), lerp(0.6, c.target.y, e) + Math.sin(this.t * 1.4 + c.target.x) * 0.05 * k, lerp(0.5, c.target.z, e));
      const sc = lerp(0.1, 1, e) * (1 + (c.t < 0.9 ? Math.sin(c.t / 0.9 * Math.PI) * 0.18 : 0));
      c.mesh.scale.setScalar(sc);
      c.mesh.rotation.y = (1 - e) * Math.PI * 2 * (c.target.x >= 0 ? 1 : -1);
      c.glow.position.copy(c.mesh.position); c.glow.position.z -= 0.05;
      c.glow.scale.setScalar((2.8 + c.rarity * 0.9) * sc);
      (c.glow.material as THREE.SpriteMaterial).opacity = 0.35 + 0.15 * Math.sin(this.t * 3) + (c.rarity >= 4 ? 0.2 : 0);
    }
    // 火花
    let any = false;
    for (let i = 0; i < this.sLife.length; i++) {
      if (this.sLife[i] <= 0) continue;
      any = true;
      this.sLife[i] -= dt;
      this.sVel[i * 3 + 1] -= 5 * dt;
      this.sPos[i * 3] += this.sVel[i * 3] * dt; this.sPos[i * 3 + 1] += this.sVel[i * 3 + 1] * dt; this.sPos[i * 3 + 2] += this.sVel[i * 3 + 2] * dt;
      if (this.sLife[i] <= 0) this.sPos[i * 3 + 1] = -99;
    }
    if (any) (this.sparks.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    // 背景の脈動 (最高レアの色に染まる)
    const bgc = (this.bg.material as THREE.MeshBasicMaterial).color;
    const target = this.phase === 'reveal' || this.phase === 'done' ? new THREE.Color(RARITY_INFO[this.maxRarity].color).multiplyScalar(0.12 + this.flash * 0.3) : new THREE.Color(0x0a1230).lerp(col, this.charge * 0.25);
    bgc.lerp(target, Math.min(1, dt * 4));
    this.core.visible = this.phase !== 'done' && !(this.phase === 'reveal');
    this.glow.visible = this.phase === 'idle' || this.phase === 'charging' || this.phase === 'burst';
  }

  /** 画面全体のフラッシュ強度 (DOM 側で白フラッシュに使う) */
  get flashAmount(): number { return this.flash; }
}
