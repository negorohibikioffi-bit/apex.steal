import * as THREE from 'three';

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')!];
}
function finish(c: HTMLCanvasElement, repeat = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function noise(ctx: CanvasRenderingContext2D, w: number, h: number, amt: number) {
  const img = ctx.getImageData(0, 0, w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * amt;
    img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

/** 壁パネル: 継ぎ目と小さなライン */
export function panelTexture(base = '#d6deea', line = '#8c98ab'): THREE.Texture {
  const [c, g] = canvas(256, 256);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  noise(g, 256, 256, 10);
  g.strokeStyle = line; g.lineWidth = 3;
  g.strokeRect(2, 2, 252, 252);
  g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(128, 2); g.lineTo(128, 254); g.moveTo(2, 128); g.lineTo(254, 128); g.stroke();
  g.fillStyle = line;
  for (const [x, y] of [[12, 12], [244, 12], [12, 244], [244, 244], [116, 116], [140, 140]]) { g.beginPath(); g.arc(x, y, 2.2, 0, 7); g.fill(); }
  return finish(c);
}
export function floorTexture(base = '#566079', line = '#6b7893'): THREE.Texture {
  const [c, g] = canvas(256, 256);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  noise(g, 256, 256, 14);
  g.strokeStyle = line; g.lineWidth = 2;
  for (let i = 0; i <= 256; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
  return finish(c);
}
export function corrugatedTexture(base: string): THREE.Texture {
  const [c, g] = canvas(256, 256);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 16) {
    const grd = g.createLinearGradient(i, 0, i + 16, 0);
    grd.addColorStop(0, 'rgba(0,0,0,0.28)'); grd.addColorStop(0.5, 'rgba(255,255,255,0.10)'); grd.addColorStop(1, 'rgba(0,0,0,0.0)');
    g.fillStyle = grd; g.fillRect(i, 0, 16, 256);
  }
  noise(g, 256, 256, 10);
  return finish(c);
}
export function rockTexture(): THREE.Texture {
  const [c, g] = canvas(256, 256);
  g.fillStyle = '#cfcde0'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 120; i++) {
    g.fillStyle = `rgba(${60 + Math.random() * 60},${60 + Math.random() * 50},${90 + Math.random() * 60},0.22)`;
    const x = Math.random() * 256, y = Math.random() * 256, r = 8 + Math.random() * 30;
    g.beginPath(); g.ellipse(x, y, r, r * 0.6, Math.random() * 3, 0, 7); g.fill();
  }
  noise(g, 256, 256, 22);
  return finish(c);
}
export function hexTexture(): THREE.Texture {
  const [c, g] = canvas(128, 128);
  g.clearRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3;
  const r = 30;
  for (let row = -1; row < 4; row++) {
    for (let col = -1; col < 4; col++) {
      const cx = col * r * 1.5 * 1.15, cy = row * r * 1.732 + (col % 2 ? r * 0.866 : 0);
      g.beginPath();
      for (let k = 0; k < 6; k++) { const a = (Math.PI / 3) * k; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
      g.closePath(); g.stroke();
    }
  }
  return finish(c);
}
export function glowSprite(): THREE.Texture {
  const [c, g] = canvas(64, 64);
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.35, 'rgba(255,255,255,0.45)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  return finish(c, false);
}
export function chevronTexture(): THREE.Texture {
  const [c, g] = canvas(64, 128);
  g.clearRect(0, 0, 64, 128);
  g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(10, 90); g.lineTo(32, 50); g.lineTo(54, 90); g.stroke();
  return finish(c);
}
