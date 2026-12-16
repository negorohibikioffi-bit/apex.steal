import * as THREE from 'three';

export type TimeOfDay = 'day' | 'dusk' | 'night';
export interface SkyPreset {
  top: number; horizon: number; bottom: number; sun: number; sunInt: number; hemiSky: number; hemiGround: number; hemiInt: number;
  fog: number; fogNear: number; fogFar: number; sunDir: [number, number, number]; stars: number; exposure: number;
}
export const SKY: Record<TimeOfDay, SkyPreset> = {
  day: { top: 0x2f7fd8, horizon: 0xbfe6f5, bottom: 0x8fb4c8, sun: 0xfff2d6, sunInt: 2.6, hemiSky: 0xbfe0ff, hemiGround: 0x5a6a5a, hemiInt: 1.15, fog: 0xa8d4e8, fogNear: 90, fogFar: 520, sunDir: [-0.5, 0.75, 0.35], stars: 0, exposure: 1.0 },
  dusk: { top: 0x2a1f5c, horizon: 0xff9b6a, bottom: 0x7a4a6a, sun: 0xffb27a, sunInt: 2.2, hemiSky: 0xb48cc8, hemiGround: 0x4a3a50, hemiInt: 0.95, fog: 0xd9857a, fogNear: 70, fogFar: 460, sunDir: [-0.85, 0.28, 0.4], stars: 0.35, exposure: 1.0 },
  night: { top: 0x040716, horizon: 0x16254a, bottom: 0x0a1020, sun: 0x8fb4ff, sunInt: 0.55, hemiSky: 0x3a5088, hemiGround: 0x141a2c, hemiInt: 0.75, fog: 0x0c1430, fogNear: 50, fogFar: 380, sunDir: [0.4, 0.6, -0.5], stars: 1, exposure: 1.1 },
};

export class Sky {
  mesh: THREE.Mesh;
  stars: THREE.Points;
  mat: THREE.ShaderMaterial;
  constructor() {
    this.mat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        top: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, bottom: { value: new THREE.Color() },
        sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Color() },
      },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: `varying vec3 vP; uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunCol;
        void main(){
          float h = vP.y;
          vec3 c = h > 0.0 ? mix(horizon, top, pow(clamp(h,0.0,1.0), 0.55)) : mix(horizon, bottom, pow(clamp(-h*2.5,0.0,1.0), 0.6));
          float s = max(dot(normalize(vP), normalize(sunDir)), 0.0);
          c += sunCol * (pow(s, 600.0) * 3.0 + pow(s, 12.0) * 0.18);
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), this.mat);
    this.mesh.renderOrder = -10;
    this.mesh.frustumCulled = false;
    const n = 600, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u);
      pos[i * 3] = Math.cos(a) * r * 850; pos[i * 3 + 1] = Math.abs(u) * 850 * 0.9 + 40; pos[i * 3 + 2] = Math.sin(a) * r * 850;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    this.stars.frustumCulled = false;
  }
  apply(p: SkyPreset): void {
    const u = this.mat.uniforms;
    u.top.value.setHex(p.top); u.horizon.value.setHex(p.horizon); u.bottom.value.setHex(p.bottom);
    u.sunDir.value.set(...p.sunDir); u.sunCol.value.setHex(p.sun);
    (this.stars.material as THREE.PointsMaterial).opacity = p.stars;
  }
}
