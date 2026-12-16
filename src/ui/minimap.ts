import type { Match } from '../sim/match';
import type { Actor } from '../sim/actor';
import type { MapData } from '../sim/mapgen';
import { HALF } from '../sim/terrain';
import { hex } from './dom';

const SIZE = 500; // 1px = 1m
const terrainCache = new WeakMap<MapData, HTMLCanvasElement>();

/** 地形・建物を事前に1枚の画像へ描く */
export function terrainImage(map: MapData): HTMLCanvasElement {
  let c = terrainCache.get(map);
  if (c) return c;
  c = document.createElement('canvas'); c.width = SIZE; c.height = SIZE;
  const g = c.getContext('2d')!;
  const img = g.createImageData(SIZE, SIZE);
  const w = map.world;
  for (let iz = 0; iz < SIZE; iz++) {
    for (let ix = 0; ix < SIZE; ix++) {
      const x = ix - SIZE / 2 + 0.5, z = iz - SIZE / 2 + 0.5;
      const o = (iz * SIZE + ix) * 4;
      if (Math.abs(x) > HALF || Math.abs(z) > HALF) { img.data[o] = 6; img.data[o + 1] = 10; img.data[o + 2] = 18; img.data[o + 3] = 255; continue; }
      const hh = w.heightAt(x, z);
      const shade = Math.max(0, Math.min(1, (hh + 10) / 24));
      let r = 26 + shade * 40, gg = 70 + shade * 70, b = 76 + shade * 40;
      if (hh < -3) { r = 40 + hh * -1.5; gg = 30; b = 90 + hh * -2; }
      if (map.isTraining) { r = 44; gg = 56; b = 78; }
      const slope = Math.abs(w.heightAt(x + 1, z) - w.heightAt(x - 1, z)) + Math.abs(w.heightAt(x, z + 1) - w.heightAt(x, z - 1));
      const k = 1 - Math.min(0.5, slope * 0.12);
      img.data[o] = r * k; img.data[o + 1] = gg * k; img.data[o + 2] = b * k; img.data[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  // 建物・構造物
  for (const b of w.boxes) {
    if (b.maxY - b.minY < 1.6 && b.mat !== 'rock') continue;
    if (b.mat === 'trunk' || b.mat === 'bin') continue;
    const gh = w.heightAt((b.minX + b.maxX) / 2, (b.minZ + b.maxZ) / 2);
    if (b.minY > gh + 2.2 && b.mat !== 'floor') continue;
    g.fillStyle = b.mat === 'rock' ? '#4a4660' : b.mat.startsWith('c') && b.mat.length === 2 ? '#a07040' : b.mat === 'hedge' ? '#2a8a5a' : '#aab8cc';
    g.fillRect(b.minX + SIZE / 2, b.minZ + SIZE / 2, Math.max(1, b.maxX - b.minX), Math.max(1, b.maxZ - b.minZ));
  }
  // 橋
  g.fillStyle = '#38e8ff';
  for (const br of map.bridges) g.fillRect(br.x - 3 + SIZE / 2, br.z0 + SIZE / 2, 6, br.z1 - br.z0);
  terrainCache.set(map, c);
  return c;
}

export interface MapOpts { showPOI?: boolean; showShip?: boolean; dropTarget?: { x: number; z: number } | null }

function drawOverlay(g: CanvasRenderingContext2D, m: Match, me: Actor, scale: number, opts: MapOpts, labelScale: number): void {
  const O = SIZE / 2;
  // ゾーン
  if (m.zone) {
    const z = m.zone;
    g.lineWidth = 2 / scale * 1.5;
    g.strokeStyle = z.state === 'shrink' ? '#ff6a5a' : '#38b6ff';
    g.beginPath(); g.arc(z.cx + O, z.cz + O, z.r, 0, Math.PI * 2); g.stroke();
    if (z.nr < z.r - 0.5) { g.strokeStyle = '#ffffff'; g.lineWidth = 1.5 / scale; g.beginPath(); g.arc(z.nx + O, z.nz + O, z.nr, 0, Math.PI * 2); g.stroke(); }
    // ゾーン外を暗く
    g.fillStyle = 'rgba(255,40,40,0.16)';
    g.beginPath(); g.rect(-2000, -2000, 5000, 5000); g.arc(z.cx + O, z.cz + O, z.r, 0, Math.PI * 2, true); g.fill('evenodd');
  }
  // 地名
  if (opts.showPOI) {
    g.font = `${Math.round(11 * labelScale)}px "Noto Sans JP", sans-serif`; g.textAlign = 'center';
    for (const p of m.map.pois) {
      if (p.id.startsWith('op')) continue;
      g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillText(p.name, p.x + O + 1, p.z + O + 1);
      g.fillStyle = p.tier === 3 ? '#ffd27a' : '#e8f0ff'; g.fillText(p.name, p.x + O, p.z + O);
    }
  }
  // 降下船
  if (m.ship && opts.showShip !== false) {
    const s = m.ship;
    g.strokeStyle = 'rgba(255,200,60,.7)'; g.lineWidth = 2 / scale; g.setLineDash([8, 6]);
    g.beginPath(); g.moveTo(s.x - s.dx * 400 + O, s.z - s.dz * 400 + O); g.lineTo(s.x + s.dx * 400 + O, s.z + s.dz * 400 + O); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(s.x + O, s.z + O, 5 / scale + 2, 0, 7); g.fill();
  }
  // ピン
  for (const p of m.pings) {
    if (p.team !== me.team) continue;
    g.fillStyle = p.kind === 'enemy' ? '#ff5d5d' : p.kind === 'loot' ? '#ffb347' : '#38e8ff';
    g.beginPath(); g.save(); g.translate(p.x + O, p.z + O); g.rotate(Math.PI / 4); g.fillRect(-4 / scale - 2, -4 / scale - 2, 8 / scale + 4, 8 / scale + 4); g.restore();
  }
  if (opts.dropTarget) {
    g.strokeStyle = '#45ff9a'; g.lineWidth = 2 / scale;
    g.beginPath(); g.arc(opts.dropTarget.x + O, opts.dropTarget.z + O, 6, 0, 7); g.moveTo(opts.dropTarget.x + O - 10, opts.dropTarget.z + O); g.lineTo(opts.dropTarget.x + O + 10, opts.dropTarget.z + O); g.moveTo(opts.dropTarget.x + O, opts.dropTarget.z + O - 10); g.lineTo(opts.dropTarget.x + O, opts.dropTarget.z + O + 10); g.stroke();
  }
  // 敵 (スキャン済み)
  for (const a of m.actors) {
    if (a.state === 'dead' || a.phase === 'ship') continue;
    const mine = a.team === me.team;
    if (!mine && a.status.reveal <= 0) continue;
    const r = Math.max(3, 4 / scale + 1);
    g.fillStyle = mine ? '#38e8ff' : '#ff3b8d';
    g.save(); g.translate(a.x + O, a.z + O); g.rotate(-a.yaw);
    g.beginPath(); g.moveTo(0, -r * 1.6); g.lineTo(r, r); g.lineTo(-r, r); g.closePath();
    if (a.state === 'down') g.fillStyle = '#ff5d5d';
    g.fill(); g.restore();
  }
  // リン: 音の検知
  if (me.heroId === 'rin') {
    for (const n of m.noises) {
      if (n.team === me.team || m.time - n.t > 1.1) continue;
      if (Math.hypot(n.x - me.x, n.z - me.z) > 40) continue;
      g.strokeStyle = `rgba(157,123,255,${1 - (m.time - n.t)})`; g.lineWidth = 2 / scale;
      g.beginPath(); g.arc(n.x + O, n.z + O, 3 + (m.time - n.t) * 8, 0, 7); g.stroke();
    }
  }
  // 自分
  const r = Math.max(4, 5 / scale + 1);
  g.fillStyle = '#ffffff'; g.strokeStyle = '#000'; g.lineWidth = 1 / scale;
  g.save(); g.translate(me.x + O, me.z + O); g.rotate(-me.yaw);
  g.beginPath(); g.moveTo(0, -r * 1.8); g.lineTo(r * 1.1, r); g.lineTo(0, r * 0.4); g.lineTo(-r * 1.1, r); g.closePath(); g.fill(); g.stroke(); g.restore();
}

export function drawMini(canvas: HTMLCanvasElement, m: Match, me: Actor, radius = 90, jam = false): void {
  const g = canvas.getContext('2d')!;
  const sz = canvas.width;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#080d18'; g.fillRect(0, 0, sz, sz);
  if (jam) {
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,59,141,${Math.random() * 0.5})`; g.fillRect(Math.random() * sz, Math.random() * sz, 30 + Math.random() * 40, 2); }
    return;
  }
  const s = sz / 2 / radius;
  g.save();
  g.translate(sz / 2, sz / 2); g.rotate(me.yaw); g.scale(s, s);
  g.translate(-(me.x + SIZE / 2), -(me.z + SIZE / 2));
  g.drawImage(terrainImage(m.map), 0, 0);
  drawOverlay(g, m, me, s, { showPOI: false, showShip: false }, 1 / s * 0.8);
  g.restore();
  // 北マーカー
  g.fillStyle = '#ffb347'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center';
  const nx = sz / 2 + Math.sin(me.yaw) * (sz / 2 - 11), ny = sz / 2 - Math.cos(me.yaw) * (sz / 2 - 11) + 4;
  g.fillText('N', nx, ny);
}

export function drawBig(canvas: HTMLCanvasElement, m: Match, me: Actor, opts: MapOpts): void {
  const g = canvas.getContext('2d')!;
  const sz = canvas.width;
  const s = sz / SIZE;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#05080f'; g.fillRect(0, 0, sz, sz);
  g.save(); g.scale(s, s);
  g.drawImage(terrainImage(m.map), 0, 0);
  drawOverlay(g, m, me, s, { ...opts, showPOI: true }, 1.25);
  g.restore();
}

export function bigMapToWorld(canvas: HTMLCanvasElement, ev: MouseEvent): { x: number; z: number } {
  const r = canvas.getBoundingClientRect();
  const u = (ev.clientX - r.left) / r.width, v = (ev.clientY - r.top) / r.height;
  return { x: u * SIZE - SIZE / 2, z: v * SIZE - SIZE / 2 };
}
void hex;
