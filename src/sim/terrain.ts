import { smoothstep, lerp } from '../core/math';

export const HALF = 240; // マップ半径(正方形)

export interface Pad { x: number; z: number; r: number; blend: number; h: number; name?: string }

function hash2(ix: number, iz: number): number {
  let h = Math.imul(ix | 0, 374761393) + Math.imul(iz | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function vnoise(x: number, z: number): number {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz), b = hash2(ix + 1, iz), c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uz) * 2 - 1;
}

/** リフト(裂け目)の中心線 z(x) */
export const riftZ = (x: number) => 80 * Math.sin(x / 85 + 0.6) + 10;
const riftSlope = (x: number) => (80 / 85) * Math.cos(x / 85 + 0.6);

/** 地形の解析的な高さ関数。マップは起伏・リフト峡谷・各拠点の平地パッドで構成される。 */
export class Terrain {
  pads: Pad[] = [];
  flat = false;
  heightAt(x: number, z: number): number {
    if (this.flat) return 0;
    let h = vnoise(x / 60, z / 60) * 3.4 + vnoise(x / 23 + 7.3, z / 23 - 3.1) * 1.0 + vnoise(x / 9, z / 9) * 0.18;
    // 外周は緩やかに盛り上がる(壁として見せる)
    const edge = Math.max(Math.abs(x), Math.abs(z)) - (HALF - 10);
    if (edge > 0) h += Math.min(edge * edge * 0.04, 28);
    // リフト峡谷
    const d = Math.abs(z - riftZ(x)) / Math.sqrt(1 + riftSlope(x) ** 2);
    h -= 9.5 * (1 - smoothstep(6, 21, d));
    // 平地パッド
    for (const p of this.pads) {
      const dd = Math.hypot(x - p.x, z - p.z);
      if (dd < p.r + p.blend) {
        const w = 1 - smoothstep(p.r, p.r + p.blend, dd);
        h = lerp(h, p.h, w);
      }
    }
    return h;
  }
  /** リフト峡谷の底付近か */
  inRift(x: number, z: number): boolean {
    const d = Math.abs(z - riftZ(x)) / Math.sqrt(1 + riftSlope(x) ** 2);
    return d < 12;
  }
}
