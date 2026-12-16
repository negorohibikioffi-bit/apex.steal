import type { V3 } from '../core/math';
import type { WeaponDef } from '../data/weapons';

export interface PlayOpts { pos?: V3; vol?: number; pitch?: number; dur?: number }

/** WebAudio によるプロシージャル効果音。外部の音声ファイルは一切使用しない。 */
export class AudioEngine {
  ctx: AudioContext | null = null;
  master!: GainNode;
  sfxBus!: GainNode;
  bgmBus!: GainNode;
  private comp!: DynamicsCompressorNode;
  private noiseBuf!: AudioBuffer;
  private active = 0;
  volMaster = 0.8; volSfx = 0.9; volBgm = 0.5;
  private lastPlay = new Map<string, number>();
  private windNode: { src: AudioBufferSourceNode; gain: GainNode; filt: BiquadFilterNode } | null = null;
  private riser: { stop: () => void } | null = null;
  ready = false;

  /** ユーザー操作の後に呼ぶ */
  unlock(): void {
    if (this.ctx) { if (this.ctx.state === 'suspended') void this.ctx.resume(); return; }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    const c = this.ctx;
    this.comp = c.createDynamicsCompressor();
    this.comp.threshold.value = -14; this.comp.ratio.value = 4; this.comp.attack.value = 0.004; this.comp.release.value = 0.2;
    this.master = c.createGain(); this.sfxBus = c.createGain(); this.bgmBus = c.createGain();
    this.sfxBus.connect(this.master); this.bgmBus.connect(this.master);
    this.master.connect(this.comp); this.comp.connect(c.destination);
    this.applyVolumes();
    const len = c.sampleRate * 1.5;
    this.noiseBuf = c.createBuffer(1, len, c.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.ready = true;
  }
  setVolumes(master: number, sfx: number, bgm: number): void {
    this.volMaster = master; this.volSfx = sfx; this.volBgm = bgm;
    this.applyVolumes();
  }
  private applyVolumes(): void {
    if (!this.ctx) return;
    this.master.gain.value = this.volMaster;
    this.sfxBus.gain.value = this.volSfx;
    this.bgmBus.gain.value = this.volBgm;
  }
  setListener(p: V3, fx: number, fy: number, fz: number): void {
    const c = this.ctx; if (!c) return;
    const L = c.listener;
    if (L.positionX) {
      L.positionX.value = p.x; L.positionY.value = p.y; L.positionZ.value = p.z;
      L.forwardX.value = fx; L.forwardY.value = fy; L.forwardZ.value = fz;
      L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0;
    }
  }

  // ---------------------------------------------------------------- 基本部品
  private out(opts: PlayOpts, t: number): { node: AudioNode; vol: number } {
    const c = this.ctx!;
    if (!opts.pos) return { node: this.sfxBus, vol: 1 };
    const l = c.listener;
    const dx = opts.pos.x - (l.positionX?.value ?? 0), dy = opts.pos.y - (l.positionY?.value ?? 0), dz = opts.pos.z - (l.positionZ?.value ?? 0);
    const dist = Math.hypot(dx, dy, dz);
    const p = c.createPanner();
    p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 5; p.rolloffFactor = 1.35; p.maxDistance = 400;
    p.positionX.value = opts.pos.x; p.positionY.value = opts.pos.y; p.positionZ.value = opts.pos.z;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = Math.max(1400, 14000 - dist * 70);
    lp.connect(p); p.connect(this.sfxBus);
    void t;
    return { node: lp, vol: 1 };
  }
  private gate(name: string, minGap: number): boolean {
    const now = this.ctx!.currentTime;
    const last = this.lastPlay.get(name) ?? -9;
    if (now - last < minGap) return false;
    this.lastPlay.set(name, now);
    return this.active < 44;
  }
  private track(src: AudioScheduledSourceNode): void {
    this.active++;
    src.onended = () => { this.active--; };
  }
  tone(freq: number, type: OscillatorType, t: number, dur: number, vol: number, dest: AudioNode, endFreq?: number, attack = 0.005): void {
    const c = this.ctx!;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.05);
    this.track(o);
  }
  noise(t: number, dur: number, vol: number, dest: AudioNode, type: BiquadFilterType, f0: number, f1?: number, q = 1, attack = 0.002): void {
    const c = this.ctx!;
    const s = c.createBufferSource(); s.buffer = this.noiseBuf;
    s.playbackRate.value = 0.7 + Math.random() * 0.6;
    const f = c.createBiquadFilter(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t);
    if (f1) f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
    this.track(s);
  }

  // ---------------------------------------------------------------- 武器
  gunshot(def: WeaponDef, o: PlayOpts & { silenced?: boolean }): void {
    if (!this.ready || !this.gate('gun' + def.id + (o.pos ? 'w' : 'l'), 0.025)) return;
    const c = this.ctx!, t = c.currentTime;
    const { node } = this.out(o, t);
    const v = (o.vol ?? 1) * (o.silenced ? 0.35 : 1);
    const s = def.sfx;
    const pitch = o.pitch ?? 1;
    if (def.cls === 'energy') {
      this.tone(s.freq * 2.2 * pitch, 'sawtooth', t, 0.22, 0.22 * v, node, s.freq * 0.5);
      this.tone(s.freq * 4.4 * pitch, 'sine', t, 0.28, 0.18 * v, node, s.freq * 1.2);
      this.noise(t, 0.12, 0.2 * v, node, 'highpass', 5000, 2000);
      return;
    }
    // ノイズバースト (炸薬)
    this.noise(t, s.decay, 0.9 * v * s.noise, node, 'bandpass', s.bright, s.bright * 0.25, 0.8);
    this.noise(t, s.decay * 0.5, 0.5 * v, node, 'highpass', 2500, 900);
    // 低音のパンチ
    this.tone(s.freq * pitch, 'sine', t, s.decay * 1.6, 0.9 * s.thump * v, node, s.freq * 0.35);
    if (def.cls === 'sg' || def.cls === 'sniper' || def.cls === 'lmg') this.noise(t + 0.02, s.decay * 2.2, 0.35 * v, node, 'lowpass', 900, 150);
    if (!o.silenced && def.cls === 'sniper') this.tone(1800, 'sine', t, 0.5, 0.05 * v, node, 600);
  }
  reload(o: PlayOpts, dur: number, empty: boolean): void {
    if (!this.ready) return;
    const c = this.ctx!, t = c.currentTime;
    const { node } = this.out(o, t);
    const v = o.vol ?? 1;
    this.noise(t + 0.05, 0.05, 0.4 * v, node, 'bandpass', 2400, 1500, 4);
    this.tone(700, 'square', t + 0.05, 0.04, 0.05 * v, node, 300);
    this.noise(t + dur * 0.55, 0.06, 0.5 * v, node, 'bandpass', 1600, 900, 3);
    this.tone(420, 'square', t + dur * 0.55, 0.06, 0.07 * v, node, 200);
    if (empty) { this.noise(t + dur * 0.85, 0.05, 0.45 * v, node, 'bandpass', 3000, 1800, 5); this.tone(900, 'triangle', t + dur * 0.85, 0.05, 0.05 * v, node, 500); }
    this.noise(t + dur - 0.1, 0.05, 0.3 * v, node, 'bandpass', 2000, 1200, 4);
  }
  dry(o: PlayOpts): void {
    if (!this.ready || !this.gate('dry', 0.1)) return;
    const t = this.ctx!.currentTime; const { node } = this.out(o, t);
    this.noise(t, 0.04, 0.3, node, 'bandpass', 3000, 2000, 5);
  }
  switchWeapon(o: PlayOpts): void {
    if (!this.ready || !this.gate('sw', 0.08)) return;
    const t = this.ctx!.currentTime; const { node } = this.out(o, t);
    this.noise(t, 0.12, 0.25, node, 'bandpass', 800, 2400, 2, 0.03);
    this.noise(t + 0.1, 0.04, 0.3, node, 'bandpass', 2000, 1400, 4);
  }

  // ---------------------------------------------------------------- 動作
  footstep(o: PlayOpts, loud: number): void {
    if (!this.ready || !this.gate('step' + (o.pos ? 'w' : 'l') + (o.pos ? Math.round(o.pos.x / 8) : ''), 0.07)) return;
    const t = this.ctx!.currentTime; const { node } = this.out(o, t);
    const v = (o.vol ?? 1) * (loud === 2 ? 0.55 : loud === 1 ? 0.38 : 0.18);
    this.tone(95 + Math.random() * 20, 'sine', t, 0.09, 0.6 * v, node, 55);
    this.noise(t, 0.07, 0.35 * v, node, 'lowpass', 1400 + Math.random() * 600, 500, 1);
  }
  jump(o: PlayOpts): void {
    if (!this.ready || !this.gate('jump', 0.1)) return;
    const t = this.ctx!.currentTime; const { node } = this.out(o, t);
    this.noise(t, 0.12, 0.2 * (o.vol ?? 1), node, 'bandpass', 500, 1100, 1.5, 0.03);
  }
  land(o: PlayOpts, hard: boolean): void {
    if (!this.ready || !this.gate('land', 0.1)) return;
    const t = this.ctx!.currentTime; const { node } = this.out(o, t);
    const v = (o.vol ?? 1) * (hard ? 1 : 0.55);
    this.tone(80, 'sine', t, 0.18, 0.9 * v, node, 40);
    this.noise(t, 0.12, 0.5 * v, node, 'lowpass', 1200, 300);
  }
  slide(o: PlayOpts): void {
    if (!this.ready || !this.gate('slide', 0.3)) return;
    const t = this.ctx!.currentTime; const { node } = this.out(o, t);
    this.noise(t, 0.55, 0.28 * (o.vol ?? 1), node, 'bandpass', 2200, 500, 0.9, 0.05);
  }
  vault(o: PlayOpts): void {
    if (!this.ready || !this.gate('vault', 0.3)) return;
    const t = this.ctx!.currentTime; const { node } = this.out(o, t);
    this.noise(t, 0.2, 0.25 * (o.vol ?? 1), node, 'bandpass', 700, 1500, 1.2, 0.05);
    this.tone(120, 'sine', t + 0.18, 0.1, 0.4 * (o.vol ?? 1), node, 60);
  }

  // ---------------------------------------------------------------- 戦闘フィードバック
  hitMarker(head: boolean, shieldBreak: boolean, kill: boolean): void {
    if (!this.ready) return;
    const c = this.ctx!, t = c.currentTime;
    const d = this.sfxBus;
    if (kill) { this.tone(1200, 'triangle', t, 0.18, 0.28, d, 900); this.tone(1800, 'triangle', t + 0.06, 0.22, 0.26, d, 1400); return; }
    if (shieldBreak) { this.noise(t, 0.3, 0.35, d, 'highpass', 3000, 7000, 1.5); this.tone(1400, 'sine', t, 0.25, 0.2, d, 400); return; }
    if (head) { this.tone(2400, 'sine', t, 0.07, 0.3, d); this.tone(3200, 'sine', t + 0.03, 0.08, 0.2, d); return; }
    this.tone(1700, 'sine', t, 0.05, 0.22, d);
  }
  damageTaken(shield: boolean, big: boolean): void {
    if (!this.ready || !this.gate('dmg', 0.06)) return;
    const t = this.ctx!.currentTime;
    if (shield) { this.noise(t, 0.12, 0.35, this.sfxBus, 'bandpass', 3500, 1800, 3); this.tone(520, 'triangle', t, 0.1, 0.18, this.sfxBus, 260); }
    else { this.tone(120, 'sine', t, 0.2, big ? 0.9 : 0.6, this.sfxBus, 55); this.noise(t, 0.1, 0.4, this.sfxBus, 'lowpass', 700, 200); }
  }
  shieldBreakSelf(): void {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    this.noise(t, 0.5, 0.5, this.sfxBus, 'highpass', 5000, 1200, 1.2);
    this.tone(900, 'sawtooth', t, 0.4, 0.25, this.sfxBus, 120);
  }
  down(self: boolean): void {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    this.tone(220, 'sawtooth', t, 0.6, self ? 0.35 : 0.2, this.sfxBus, 55);
    this.noise(t, 0.4, 0.3, this.sfxBus, 'lowpass', 1500, 200);
  }
  revive(): void {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 'triangle', t + i * 0.07, 0.3, 0.2, this.sfxBus));
  }
  heal(done: boolean): void {
    if (!this.ready || !this.gate('heal', 0.08)) return;
    const t = this.ctx!.currentTime;
    if (done) { this.tone(660, 'sine', t, 0.25, 0.25, this.sfxBus, 990); this.tone(990, 'sine', t + 0.1, 0.3, 0.2, this.sfxBus, 1320); }
    else this.tone(330, 'sine', t, 0.4, 0.12, this.sfxBus, 520, 0.1);
  }
  pickup(rarity: number): void {
    if (!this.ready || !this.gate('pickup', 0.05)) return;
    const t = this.ctx!.currentTime;
    const base = 520 + rarity * 90;
    this.tone(base, 'triangle', t, 0.1, 0.2, this.sfxBus);
    this.tone(base * 1.5, 'triangle', t + 0.06, 0.14, 0.2, this.sfxBus);
    if (rarity >= 3) this.tone(base * 2, 'sine', t + 0.12, 0.25, 0.14, this.sfxBus);
  }
  binOpen(o: PlayOpts): void {
    if (!this.ready) return;
    const t = this.ctx!.currentTime; const { node } = this.out(o, t);
    this.tone(90, 'sine', t, 0.2, 0.7, node, 50);
    this.noise(t, 0.35, 0.3, node, 'bandpass', 600, 2400, 1.5, 0.05);
    this.tone(660, 'triangle', t + 0.12, 0.3, 0.14, node, 1320);
  }
  ping(kind: string): void {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    if (kind === 'enemy') { this.tone(520, 'square', t, 0.08, 0.1, this.sfxBus); this.tone(520, 'square', t + 0.12, 0.08, 0.1, this.sfxBus); }
    else { this.tone(880, 'sine', t, 0.18, 0.2, this.sfxBus, 1175); }
  }
  zoneWarn(): void {
    if (!this.ready || !this.gate('zonew', 1.5)) return;
    const t = this.ctx!.currentTime;
    this.tone(150, 'sawtooth', t, 0.5, 0.18, this.sfxBus, 110);
    this.noise(t, 0.5, 0.12, this.sfxBus, 'lowpass', 400, 200);
  }
  zoneShrink(): void {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    this.tone(70, 'sawtooth', t, 2.2, 0.28, this.sfxBus, 38, 0.4);
    this.noise(t, 2.0, 0.2, this.sfxBus, 'lowpass', 500, 120, 1, 0.4);
  }

  // ---------------------------------------------------------------- 能力
  ability(id: string, o: PlayOpts): void {
    if (!this.ready) return;
    const c = this.ctx!, t = c.currentTime; const { node } = this.out(o, t);
    const v = o.vol ?? 1;
    switch (id) {
      case 'dash': this.noise(t, 0.3, 0.5 * v, node, 'bandpass', 400, 3500, 1.2, 0.02); this.tone(300, 'sawtooth', t, 0.25, 0.14 * v, node, 900); break;
      case 'lane': this.tone(440, 'triangle', t, 0.6, 0.2 * v, node, 880); this.tone(660, 'triangle', t + 0.1, 0.6, 0.15 * v, node, 1320); break;
      case 'wall': this.tone(120, 'sawtooth', t, 0.6, 0.25 * v, node, 360, 0.1); this.noise(t, 0.4, 0.2 * v, node, 'bandpass', 1500, 4000, 2); break;
      case 'dome': this.tone(80, 'sine', t, 1.2, 0.5 * v, node, 160, 0.3); this.tone(240, 'triangle', t + 0.2, 1.0, 0.18 * v, node, 480); break;
      case 'pulse': this.tone(900, 'sine', t, 0.8, 0.28 * v, node, 300); this.tone(900, 'sine', t + 0.25, 0.7, 0.16 * v, node, 300); break;
      case 'drone': this.tone(300, 'square', t, 0.12, 0.12 * v, node); this.tone(600, 'square', t + 0.14, 0.12, 0.12 * v, node); this.tone(900, 'square', t + 0.28, 0.2, 0.12 * v, node); break;
      case 'pod': this.tone(523, 'sine', t, 0.5, 0.2 * v, node); this.tone(784, 'sine', t + 0.1, 0.6, 0.18 * v, node); break;
      case 'beacon': [392, 523, 659, 784, 1047].forEach((f, i) => this.tone(f, 'triangle', t + i * 0.08, 0.7, 0.2 * v, node)); break;
      case 'mine': this.tone(250, 'square', t, 0.1, 0.15 * v, node, 150); this.noise(t, 0.15, 0.3 * v, node, 'bandpass', 800, 400); break;
      case 'emp': this.tone(1200, 'sawtooth', t, 0.9, 0.35 * v, node, 60); this.noise(t, 0.9, 0.5 * v, node, 'highpass', 2000, 6000); this.tone(60, 'sine', t, 0.8, 0.8 * v, node, 30); break;
      case 'lift': this.tone(200, 'sawtooth', t, 0.35, 0.22 * v, node, 1200); this.noise(t, 0.3, 0.3 * v, node, 'bandpass', 600, 3000, 1); break;
      case 'pad': this.tone(150, 'square', t, 0.5, 0.2 * v, node, 600); this.tone(300, 'sine', t + 0.2, 0.5, 0.2 * v, node, 900); break;
      case 'charge': this.tone(90, 'sawtooth', t, 0.5, 0.4 * v, node, 180); this.noise(t, 0.4, 0.4 * v, node, 'lowpass', 1500, 300); break;
      case 'overdrive': this.tone(120, 'sawtooth', t, 0.8, 0.3 * v, node, 960, 0.2); this.tone(240, 'square', t + 0.2, 0.5, 0.12 * v, node, 1200); break;
      case 'decoy': this.tone(700, 'sine', t, 0.1, 0.15 * v, node); this.tone(1050, 'sine', t + 0.08, 0.15, 0.15 * v, node); break;
      case 'cloak': this.tone(1500, 'sine', t, 0.7, 0.2 * v, node, 200); this.noise(t, 0.6, 0.2 * v, node, 'highpass', 4000, 1000); break;
      default: this.tone(600, 'sine', t, 0.2, 0.2 * v, node);
    }
  }
  explosion(o: PlayOpts): void {
    if (!this.ready) return;
    const t = this.ctx!.currentTime; const { node } = this.out(o, t);
    this.tone(70, 'sine', t, 0.5, 1.0 * (o.vol ?? 1), node, 30);
    this.noise(t, 0.6, 0.8 * (o.vol ?? 1), node, 'lowpass', 2500, 200);
  }
  abilityReady(): void {
    if (!this.ready) return;
    const t = this.ctx!.currentTime;
    this.tone(880, 'sine', t, 0.08, 0.12, this.sfxBus); this.tone(1320, 'sine', t + 0.07, 0.12, 0.1, this.sfxBus);
  }
  denied(): void {
    if (!this.ready || !this.gate('deny', 0.2)) return;
    const t = this.ctx!.currentTime;
    this.tone(180, 'square', t, 0.12, 0.12, this.sfxBus, 120);
  }

  // ---------------------------------------------------------------- UI
  ui(kind: 'hover' | 'click' | 'back' | 'confirm' | 'error' | 'swoosh' | 'start' | 'tab'): void {
    if (!this.ready) return;
    if (!this.gate('ui' + kind, kind === 'hover' ? 0.04 : 0.03)) return;
    const t = this.ctx!.currentTime, d = this.sfxBus;
    switch (kind) {
      case 'hover': this.tone(1500, 'sine', t, 0.04, 0.05, d); break;
      case 'click': this.tone(900, 'triangle', t, 0.06, 0.16, d, 600); this.noise(t, 0.03, 0.1, d, 'highpass', 4000); break;
      case 'tab': this.tone(700, 'triangle', t, 0.07, 0.12, d, 1000); break;
      case 'back': this.tone(600, 'triangle', t, 0.08, 0.14, d, 360); break;
      case 'confirm': this.tone(660, 'triangle', t, 0.1, 0.16, d); this.tone(990, 'triangle', t + 0.07, 0.16, 0.16, d); break;
      case 'error': this.tone(200, 'square', t, 0.15, 0.12, d, 140); break;
      case 'swoosh': this.noise(t, 0.3, 0.22, d, 'bandpass', 400, 3000, 1, 0.08); break;
      case 'start': this.tone(220, 'sawtooth', t, 0.6, 0.2, d, 880, 0.1); this.noise(t, 0.5, 0.3, d, 'bandpass', 300, 4000, 1, 0.1); this.tone(880, 'triangle', t + 0.3, 0.4, 0.15, d); break;
    }
  }

  // ---------------------------------------------------------------- 降下の風切り音
  wind(level: number): void {
    if (!this.ready) return;
    const c = this.ctx!;
    if (!this.windNode) {
      const src = c.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
      const filt = c.createBiquadFilter(); filt.type = 'bandpass'; filt.Q.value = 0.6; filt.frequency.value = 600;
      const gain = c.createGain(); gain.gain.value = 0;
      src.connect(filt); filt.connect(gain); gain.connect(this.sfxBus); src.start();
      this.windNode = { src, gain, filt };
    }
    this.windNode.gain.gain.setTargetAtTime(level * 0.5, c.currentTime, 0.1);
    this.windNode.filt.frequency.setTargetAtTime(400 + level * 1800, c.currentTime, 0.1);
  }

  // ---------------------------------------------------------------- 報酬カプセル
  charge(on: boolean): void {
    if (!this.ready) return;
    const c = this.ctx!;
    if (on && !this.riser) {
      const t = c.currentTime;
      const o1 = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
      o1.type = 'sawtooth'; o2.type = 'square'; o1.frequency.setValueAtTime(80, t); o2.frequency.setValueAtTime(120, t);
      o1.frequency.exponentialRampToValueAtTime(900, t + 2.2); o2.frequency.exponentialRampToValueAtTime(1350, t + 2.2);
      f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(5000, t + 2.2);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.28, t + 2.0);
      o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.sfxBus);
      o1.start(t); o2.start(t);
      this.riser = { stop: () => { const n = c.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0.0001, n, 0.05); o1.stop(n + 0.3); o2.stop(n + 0.3); } };
    } else if (!on && this.riser) { this.riser.stop(); this.riser = null; }
  }
  capsuleBurst(rarity: number): void {
    if (!this.ready) return;
    const t = this.ctx!.currentTime, d = this.sfxBus;
    this.tone(60, 'sine', t, 1.0, 1.2, d, 28);
    this.noise(t, 0.9, 0.7 + rarity * 0.1, d, 'bandpass', 800, 7000, 0.8, 0.01);
    if (rarity >= 3) this.noise(t + 0.05, 1.6, 0.4, d, 'highpass', 3000, 9000, 1);
  }
  reveal(rarity: number): void {
    if (!this.ready) return;
    const t = this.ctx!.currentTime, d = this.sfxBus;
    const notes = [[523, 659], [523, 659, 784], [523, 659, 784, 1047], [523, 659, 784, 1047, 1319, 1568]][rarity - 1] ?? [523];
    notes.forEach((f, i) => { this.tone(f, 'triangle', t + i * 0.06, 0.6 + rarity * 0.2, 0.16, d); this.tone(f * 2, 'sine', t + i * 0.06, 0.4, 0.07, d); });
    if (rarity >= 3) this.tone(130, 'sine', t, 0.8, 0.5, d, 60);
    if (rarity >= 4) { this.noise(t, 1.2, 0.35, d, 'highpass', 4000, 10000); this.tone(1047, 'sawtooth', t + 0.3, 1.4, 0.1, d, 2093); }
  }
}
