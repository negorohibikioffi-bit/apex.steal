import * as THREE from 'three';

/** シーン内のジオメトリ/マテリアル/テクスチャをGPUから解放する (試合終了・キャラ再構築時のリーク防止) */
export function disposeTree(root: THREE.Object3D): void {
  root.traverse(o => {
    const m = o as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
    for (const mat of mats) {
      for (const v of Object.values(mat as unknown as Record<string, unknown>)) {
        if (v && (v as THREE.Texture).isTexture) (v as THREE.Texture).dispose();
      }
      mat.dispose();
    }
    const inst = o as THREE.InstancedMesh;
    if (inst.isInstancedMesh) inst.dispose();
    const spr = o as THREE.Sprite;
    if (spr.isSprite && spr.material) { (spr.material as THREE.SpriteMaterial).map?.dispose(); spr.material.dispose(); }
  });
}
