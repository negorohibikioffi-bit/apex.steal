import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { MapData } from '../sim/mapgen';
import type { Mat } from '../sim/physics';
import { HALF } from '../sim/terrain';
import { Sky, SKY, type TimeOfDay } from './sky';
import { panelTexture, floorTexture, corrugatedTexture, rockTexture, hexTexture } from './textures';
import { lerp, smoothstep } from '../core/math';

interface MatSpec { color: number; tex?: () => THREE.Texture; tile: number; metal?: number; rough?: number; emissive?: number; transparent?: number }
const MAT_SPEC: Record<Mat, MatSpec> = {
  wall: { color: 0xe4ebf5, tex: () => panelTexture('#dfe7f2', '#9aa7bb'), tile: 4 },
  concrete: { color: 0xb3bccb, tex: () => panelTexture('#b7c0ce', '#8590a3'), tile: 4 },
  metal: { color: 0x5c6682, tex: () => panelTexture('#5e6985', '#3d465e'), tile: 3, metal: 0.55, rough: 0.5 },
  accent: { color: 0xffb347, tile: 3 },
  floor: { color: 0x7d88a3, tex: () => floorTexture('#6e7a96', '#8793ae'), tile: 2 },
  crate: { color: 0xd8a35a, tex: () => panelTexture('#d9a65d', '#8a5f2d'), tile: 1.4 },
  rock: { color: 0x8e8ba8, tex: () => rockTexture(), tile: 5 },
  hedge: { color: 0x35a86f, tex: () => rockTexture(), tile: 2 },
  glass: { color: 0x9ae8ff, tile: 4, transparent: 0.35 },
  c1: { color: 0xe05a44, tex: () => corrugatedTexture('#e25b45'), tile: 2.4 },
  c2: { color: 0x3b84e0, tex: () => corrugatedTexture('#3c86e2'), tile: 2.4 },
  c3: { color: 0xe6b83c, tex: () => corrugatedTexture('#e8b93d'), tile: 2.4 },
  c4: { color: 0x3fb27a, tex: () => corrugatedTexture('#40b47c'), tile: 2.4 },
  trunk: { color: 0x6b4f3a, tile: 2 },
  bin: { color: 0x2b3550, tile: 2 },
};

const hash = (x: number, y: number, z: number) => {
  const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return s - Math.floor(s);
};

export class WorldView {
  group = new THREE.Group();
  sky = new Sky();
  sun: THREE.DirectionalLight;
  hemi: THREE.HemisphereLight;
  fog: THREE.Fog;
  private shadowSize = 1024;
  private props = new THREE.Group();
  tod: TimeOfDay = 'day';
  animated: ((t: number) => void)[] = [];
  private t = 0;

  constructor(public map: MapData, scene: THREE.Scene) {
    scene.add(this.group);
    this.fog = new THREE.Fog(0xa8d4e8, 80, 520);
    scene.fog = this.fog;
    scene.add(this.sky.mesh, this.sky.stars);
    this.hemi = new THREE.HemisphereLight(0xbfe0ff, 0x5a6a5a, 1.1);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff2d6, 2.4);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(this.shadowSize, this.shadowSize);
    const sc = this.sun.shadow.camera;
    sc.left = -70; sc.right = 70; sc.top = 70; sc.bottom = -70; sc.near = 1; sc.far = 400;
    this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.05;
    scene.add(this.sun, this.sun.target);
    this.buildTerrain();
    this.buildBoxes();
    this.buildDeco();
    this.buildProps();
    this.buildBins();
    this.buildMisc();
    this.group.add(this.props);
    this.setTime('day');
  }

  setShadows(on: boolean, size = 2048): void {
    this.sun.castShadow = on;
    if (on && size !== this.shadowSize) {
      this.shadowSize = size;
      this.sun.shadow.map?.dispose();
      this.sun.shadow.map = null;
      this.sun.shadow.mapSize.set(size, size);
    }
  }

  setTime(t: TimeOfDay): void {
    this.tod = t;
    const p = SKY[t];
    this.sky.apply(p);
    this.hemi.color.setHex(p.hemiSky); this.hemi.groundColor.setHex(p.hemiGround); this.hemi.intensity = p.hemiInt;
    this.sun.color.setHex(p.sun); this.sun.intensity = p.sunInt;
    this.fog.color.setHex(p.fog); this.fog.near = p.fogNear; this.fog.far = p.fogFar;
    this.sunDir.set(...p.sunDir).normalize();
  }
  sunDir = new THREE.Vector3(-0.5, 0.75, 0.35);

  /** 影カメラを注視点へ追従 (テクセルスナップでチラつき防止) */
  followShadow(x: number, y: number, z: number): void {
    const step = 140 / this.shadowSize;
    const sx = Math.round(x / step) * step, sz = Math.round(z / step) * step;
    this.sun.target.position.set(sx, y, sz);
    this.sun.position.set(sx + this.sunDir.x * 160, y + this.sunDir.y * 160, sz + this.sunDir.z * 160);
    this.sun.target.updateMatrixWorld();
  }

  // ------------------------------------------------------------ 地形
  private buildTerrain(): void {
    const w = this.map.world;
    const size = (HALF + 70) * 2, N = 8, seg = 36;
    const cs = size / N;
    const c = new THREE.Color();
    const grassA = new THREE.Color(0x3fb083), grassB = new THREE.Color(0x2a8c7a), rock = new THREE.Color(0x6f6b88);
    const rift = new THREE.Color(0x3a2f66), pad = new THREE.Color(0x56627a), sand = new THREE.Color(0xb7a57a);
    const train = this.map.isTraining;
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.terrainGroup = new THREE.Group();
    for (let cz = 0; cz < N; cz++) {
      for (let cx = 0; cx < N; cx++) {
        const g = new THREE.PlaneGeometry(cs, cs, seg, seg);
        g.rotateX(-Math.PI / 2);
        g.translate(-size / 2 + (cx + 0.5) * cs, 0, -size / 2 + (cz + 0.5) * cs);
        const pos = g.attributes.position as THREE.BufferAttribute;
        const col = new Float32Array(pos.count * 3);
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), z = pos.getZ(i);
          const px = Math.max(-HALF - 40, Math.min(HALF + 40, x)), pz = Math.max(-HALF - 40, Math.min(HALF + 40, z));
          const h = w.heightAt(x, z);
          pos.setY(i, h);
          if (train) { c.set(0x44506a); c.multiplyScalar(0.9 + hash(Math.floor(x * 2), 0, Math.floor(z * 2)) * 0.12); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; continue; }
          const e = 0.8;
          const sl = Math.max(Math.abs(w.heightAt(px + e, pz) - w.heightAt(px - e, pz)), Math.abs(w.heightAt(px, pz + e) - w.heightAt(px, pz - e))) / (2 * e);
          const n = hash(Math.floor(x / 3), 1, Math.floor(z / 3));
          c.copy(grassA).lerp(grassB, n * 0.8 + Math.sin(x * 0.03) * 0.2);
          if (h < -2) c.lerp(rift, smoothstep(-2, -9, h));
          if (h > 6) c.lerp(sand, smoothstep(6, 12, h) * 0.4);
          c.lerp(rock, smoothstep(0.35, 0.75, sl));
          for (const p of w.terrain.pads) {
            const d = Math.hypot(x - p.x, z - p.z);
            if (d < p.r) c.lerp(pad, 0.7 * (p.name ? 1 : 0.5));
            else if (d < p.r + p.blend * 0.5) c.lerp(pad, 0.2);
          }
          c.multiplyScalar(0.92 + hash(Math.floor(x), 2, Math.floor(z)) * 0.14);
          col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
        }
        g.setAttribute('color', new THREE.BufferAttribute(col, 3));
        g.computeVertexNormals();
        g.computeBoundingSphere();
        const m = new THREE.Mesh(g, mat);
        m.receiveShadow = true;
        this.terrainGroup.add(m);
      }
    }
    this.group.add(this.terrainGroup);
  }
  terrainGroup!: THREE.Group;

  // ------------------------------------------------------------ 箱
  private buildBoxes(): void {
    const byMat = new Map<Mat, THREE.BufferGeometry[]>();
    for (const b of this.map.world.boxes) {
      if (b.mat === 'bin') continue;
      const sx = b.maxX - b.minX, sy = b.maxY - b.minY, sz = b.maxZ - b.minZ;
      const g = new THREE.BoxGeometry(sx, sy, sz);
      g.translate((b.minX + b.maxX) / 2, (b.minY + b.maxY) / 2, (b.minZ + b.maxZ) / 2);
      const spec = MAT_SPEC[b.mat];
      const tile = spec.tile;
      const pos = g.attributes.position as THREE.BufferAttribute, nor = g.attributes.normal as THREE.BufferAttribute;
      const uv = g.attributes.uv as THREE.BufferAttribute;
      const cols = new Float32Array(pos.count * 3);
      const tint = 0.9 + hash(b.minX, b.minY, b.minZ) * 0.14;
      for (let i = 0; i < pos.count; i++) {
        const nx = Math.abs(nor.getX(i)), ny = Math.abs(nor.getY(i));
        const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        if (ny > 0.5) uv.setXY(i, x / tile, z / tile);
        else if (nx > 0.5) uv.setXY(i, z / tile, y / tile);
        else uv.setXY(i, x / tile, y / tile);
        // 下ほど少し暗く (擬似AO)
        const ao = lerp(0.72, 1, Math.min(1, Math.max(0, (y - b.minY) / 1.2)) * (b.minY < -1 ? 0.5 : 1) + (b.minY < -1 ? 0.5 : 0));
        const k = tint * (ny > 0.5 && nor.getY(i) > 0 ? 1.06 : 1) * ao;
        cols[i * 3] = k; cols[i * 3 + 1] = k; cols[i * 3 + 2] = k;
      }
      g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      let arr = byMat.get(b.mat);
      if (!arr) byMat.set(b.mat, (arr = []));
      arr.push(g);
    }
    for (const [mat, geos] of byMat) {
      const spec = MAT_SPEC[mat];
      const merged = mergeGeometries(geos, false)!;
      const tex = spec.tex?.();
      const m = spec.metal !== undefined
        ? new THREE.MeshStandardMaterial({ color: spec.color, map: tex, vertexColors: true, metalness: spec.metal, roughness: spec.rough ?? 0.6 })
        : new THREE.MeshLambertMaterial({ color: spec.color, map: tex, vertexColors: true, emissive: spec.emissive ?? 0, transparent: !!spec.transparent, opacity: spec.transparent ?? 1 });
      if (mat === 'accent') (m as THREE.MeshLambertMaterial).emissive = new THREE.Color(0x4a2a00);
      const mesh = new THREE.Mesh(merged, m);
      mesh.castShadow = mat !== 'glass';
      mesh.receiveShadow = true;
      this.group.add(mesh);
    }
  }

  private buildDeco(): void {
    const byColor = new Map<number, THREE.BufferGeometry[]>();
    for (const d of this.map.deco) {
      const g = new THREE.BoxGeometry(d.maxX - d.minX, d.maxY - d.minY, d.maxZ - d.minZ);
      g.translate((d.minX + d.maxX) / 2, (d.minY + d.maxY) / 2, (d.minZ + d.maxZ) / 2);
      let a = byColor.get(d.color);
      if (!a) byColor.set(d.color, (a = []));
      a.push(g);
    }
    for (const [color, geos] of byColor) {
      const m = new THREE.MeshBasicMaterial({ color, fog: true });
      this.group.add(new THREE.Mesh(mergeGeometries(geos, false)!, m));
    }
  }

  // ------------------------------------------------------------ 小物・ランドマーク
  private buildProps(): void {
    const treeLeaf: { x: number; y: number; z: number; r: number; h: number; color: number }[] = [];
    for (const p of this.map.props) {
      if (p.kind === 'tree') { treeLeaf.push(p); continue; }
      const col = new THREE.Color(p.color);
      let mesh: THREE.Mesh;
      const mat = p.glow ? new THREE.MeshBasicMaterial({ color: col }) : new THREE.MeshLambertMaterial({ color: col });
      if (p.kind === 'cyl') {
        mesh = new THREE.Mesh(new THREE.CylinderGeometry(p.r2 ?? p.r, p.r, p.h, 20, 1), mat);
        mesh.position.set(p.x, p.y + p.h / 2, p.z);
        mesh.castShadow = true;
      } else if (p.kind === 'cone') {
        mesh = new THREE.Mesh(new THREE.ConeGeometry(p.r, p.h, 12), mat);
        mesh.position.set(p.x, p.y + p.h / 2, p.z);
      } else if (p.kind === 'ring') {
        mesh = new THREE.Mesh(new THREE.TorusGeometry(p.r, Math.max(0.12, p.h * 0.35), 8, 48), mat);
        mesh.rotation.x = Math.PI / 2;
        mesh.position.set(p.x, p.y, p.z);
        const spin = (t: number) => { mesh.rotation.z = t * 0.4; };
        this.animated.push(spin);
      } else if (p.kind === 'dome') {
        mesh = new THREE.Mesh(new THREE.SphereGeometry(p.r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: col, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
        mesh.scale.y = p.h / p.r;
        mesh.position.set(p.x, p.y, p.z);
      } else { // disc
        mesh = new THREE.Mesh(new THREE.CylinderGeometry(p.r, p.r, p.h, 24), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.7 }));
        mesh.position.set(p.x, p.y, p.z);
      }
      this.props.add(mesh);
    }
    // 木 (インスタンス)
    if (treeLeaf.length) {
      const trunkG = new THREE.CylinderGeometry(0.22, 0.34, 3.4, 6); trunkG.translate(0, 1.7, 0);
      const leafG = new THREE.ConeGeometry(1, 1, 7); leafG.translate(0, 0.5, 0);
      const trunks = new THREE.InstancedMesh(trunkG, new THREE.MeshLambertMaterial({ color: 0x6b4f3a }), treeLeaf.length);
      const leaves = new THREE.InstancedMesh(leafG, new THREE.MeshLambertMaterial({ color: 0xffffff }), treeLeaf.length * 2);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), c = new THREE.Color();
      treeLeaf.forEach((t, i) => {
        m4.compose(v.set(t.x, t.y, t.z), q.identity(), s.set(1, 1, 1)); trunks.setMatrixAt(i, m4);
        m4.compose(v.set(t.x, t.y + 2.2, t.z), q.identity(), s.set(t.r, t.h * 0.62, t.r)); leaves.setMatrixAt(i * 2, m4);
        c.setHex(t.color).multiplyScalar(0.85 + hash(t.x, 0, t.z) * 0.3); leaves.setColorAt(i * 2, c);
        m4.compose(v.set(t.x, t.y + 2.2 + t.h * 0.35, t.z), q.identity(), s.set(t.r * 0.7, t.h * 0.5, t.r * 0.7)); leaves.setMatrixAt(i * 2 + 1, m4);
        leaves.setColorAt(i * 2 + 1, c);
      });
      trunks.castShadow = true; leaves.castShadow = true;
      this.props.add(trunks, leaves);
    }
  }

  // ------------------------------------------------------------ 物資ビン (インスタンス化)
  private binBody!: THREE.InstancedMesh; private binLid!: THREE.InstancedMesh; private binLight!: THREE.InstancedMesh;
  private binOpen: number[] = [];
  private binAnim = new Set<number>();
  private binM = new THREE.Matrix4(); private binQ = new THREE.Quaternion(); private binV = new THREE.Vector3(); private binS = new THREE.Vector3(1, 1, 1);
  private binE = new THREE.Euler();
  private buildBins(): void {
    const bins = this.map.bins;
    const n = Math.max(1, bins.length);
    this.binBody = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.945, 0.9), new THREE.MeshLambertMaterial({ color: 0x2b3550 }), n);
    this.binLid = new THREE.InstancedMesh(new THREE.BoxGeometry(1.04, 0.14, 0.94), new THREE.MeshLambertMaterial({ color: 0x4a5878 }), n);
    this.binLight = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.05, 0.06), new THREE.MeshBasicMaterial({ color: 0xffffff }), n);
    this.binBody.count = this.binLid.count = this.binLight.count = bins.length;
    const col = new THREE.Color();
    bins.forEach((b, i) => {
      this.binM.compose(this.binV.set(b.x, b.y - 0.475, b.z), this.binQ.identity(), this.binS);
      this.binBody.setMatrixAt(i, this.binM);
      this.setBinLid(i, 0);
      col.setHex(b.tier === 3 ? 0xb66bff : b.tier === 2 ? 0x4aa8ff : 0x7affea);
      this.binLight.setColorAt(i, col);
      this.binOpen.push(0);
    });
    this.binBody.castShadow = false;
    this.props.add(this.binBody, this.binLid, this.binLight);
  }
  private setBinLid(i: number, open: number): void {
    const b = this.map.bins[i];
    const ang = -open * 1.9;
    // ヒンジ (x, y-0.03, z-0.45) を中心に回転
    this.binQ.setFromEuler(this.binE.set(ang, 0, 0));
    const hx = b.x, hy = b.y - 0.03, hz = b.z - 0.45;
    const rot = (ox: number, oy: number, oz: number, out: THREE.Matrix4, mesh: THREE.InstancedMesh) => {
      const v = this.binV.set(ox, oy, oz).applyQuaternion(this.binQ);
      out.compose(v.set(hx + v.x, hy + v.y, hz + v.z), this.binQ, this.binS);
      return mesh;
    };
    rot(0, 0.05, 0.47, this.binM, this.binLid).setMatrixAt(i, this.binM);
    rot(0, 0.14, 0.47, this.binM, this.binLight).setMatrixAt(i, this.binM);
    this.binLid.instanceMatrix.needsUpdate = true; this.binLight.instanceMatrix.needsUpdate = true;
  }
  openBin(id: number): void {
    if (!this.map.bins[id] || this.binOpen[id] > 0) return;
    this.binOpen[id] = 0.001; this.binAnim.add(id);
    this.binLight.setColorAt(id, new THREE.Color(0x222222));
    if (this.binLight.instanceColor) this.binLight.instanceColor.needsUpdate = true;
  }

  // ------------------------------------------------------------ 雲海・峡谷光
  private buildMisc(): void {
    if (this.map.isTraining) return;
    // 峡谷の底に漂う霧
    const mist = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), new THREE.MeshBasicMaterial({ color: 0x7a5cff, transparent: true, opacity: 0.16, depthWrite: false }));
    mist.rotation.x = -Math.PI / 2; mist.position.y = -6.5;
    this.group.add(mist);
    // 外周の発光フェンス
    const ringG = new THREE.RingGeometry(HALF + 6, HALF + 70, 4, 1);
    void ringG;
  }

  update(dt: number): void {
    this.t += dt;
    for (const fn of this.animated) fn(this.t);
    for (const id of this.binAnim) {
      this.binOpen[id] = Math.min(1, this.binOpen[id] + dt * 3);
      this.setBinLid(id, this.binOpen[id]);
      if (this.binOpen[id] >= 1) this.binAnim.delete(id);
    }
  }

  /** 安全地帯の壁と次の円を描く */
  static makeZoneWall(): { group: THREE.Group; update: (cx: number, cz: number, r: number, nx: number, nz: number, nr: number, shrinking: boolean, t: number, camX?: number, camZ?: number) => void } {
    const group = new THREE.Group();
    const hex = hexTexture();
    hex.repeat.set(24, 3);
    const wallMat = new THREE.MeshBasicMaterial({ color: 0x38b6ff, map: hex, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 220, 96, 1, true), wallMat);
    wall.position.y = 60;
    wall.frustumCulled = false;
    const nextMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) pts.push(new THREE.Vector3(Math.cos((i / 128) * Math.PI * 2), 0, Math.sin((i / 128) * Math.PI * 2)));
    const next = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), nextMat);
    next.position.y = 2;
    const nextWall = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 60, 96, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false }));
    nextWall.position.y = 25;
    group.add(wall, next, nextWall);
    return {
      group,
      update(cx, cz, r, nx, nz, nr, shrinking, t, camX = 0, camZ = 0) {
        const dWall = Math.abs(r - Math.hypot(camX - cx, camZ - cz));
        wallMat.opacity = 0.42 * Math.max(0.05, 1 - dWall / 160);
        wall.visible = r < 500;
        wall.position.x = cx; wall.position.z = cz; wall.scale.set(r, 1, r);
        hex.offset.y = -t * 0.05; hex.repeat.x = Math.max(8, r / 6);
        wallMat.color.setHex(shrinking ? 0xff6a5a : 0x38b6ff);
        next.position.x = nx; next.position.z = nz; next.scale.set(Math.max(0.01, nr), 1, Math.max(0.01, nr));
        nextWall.position.x = nx; nextWall.position.z = nz; nextWall.scale.set(Math.max(0.01, nr), 1, Math.max(0.01, nr));
        nextWall.visible = next.visible = nr < r - 0.5;
      },
    };
  }
}
