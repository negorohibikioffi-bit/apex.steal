import type { AudioEngine } from './audio';

export type Track = 'lobby' | 'match' | 'result' | 'none';

/** 完全オリジナルの生成BGM。コード進行とパターンをその場で合成して鳴らす。 */
export class Music {
  private track: Track = 'none';
  private timer: number | null = null;
  private nextT = 0;
  private step = 0;
  private bar = 0;
  private tension = 0;
  private padNodes: { stop: () => void }[] = [];
  constructor(private a: AudioEngine) {}

  setTension(v: number): void { this.tension = Math.max(0, Math.min(1, v)); }

  private want: Track | null = null;
  /** 音声の初期化(ユーザー操作)後に、保留していた曲を開始する */
  tryResume(): void {
    if (this.want && this.a.ctx) { const w = this.want; this.want = null; this.track = 'none'; this.play(w); }
  }
  play(t: Track): void {
    if (!this.a.ctx) { this.want = t === 'none' ? null : t; return; }
    this.want = null;
    if (t === this.track) return;
    this.track = t;
    this.stopPads();
    this.step = 0; this.bar = 0;
    if (this.timer !== null) { clearInterval(this.timer); this.timer = null; }
    if (t === 'none' || !this.a.ctx) return;
    this.nextT = this.a.ctx.currentTime + 0.1;
    this.timer = window.setInterval(() => this.schedule(), 90);
  }
  stop(): void { this.play('none'); }

  private stopPads(): void { for (const p of this.padNodes) p.stop(); this.padNodes = []; }

  private pad(freqs: number[], t: number, dur: number, vol: number): void {
    const c = this.a.ctx!;
    const g = c.createGain(), f = c.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1800, t + dur * 0.5); f.frequency.linearRampToValueAtTime(600, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.35); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    f.connect(g); g.connect(this.a.bgmBus);
    for (const fr of freqs) {
      for (const det of [-6, 6]) {
        const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr; o.detune.value = det;
        o.connect(f); o.start(t); o.stop(t + dur + 0.1);
      }
    }
  }
  private kick(t: number, v = 0.5): void { this.a.tone(120, 'sine', t, 0.18, v, this.a.bgmBus, 40); }
  private hat(t: number, v = 0.08): void { this.a.noise(t, 0.04, v, this.a.bgmBus, 'highpass', 7000); }
  private snare(t: number, v = 0.18): void { this.a.noise(t, 0.14, v, this.a.bgmBus, 'bandpass', 2200, 1200, 0.8); this.a.tone(190, 'triangle', t, 0.1, v * 0.6, this.a.bgmBus, 120); }
  private bass(f: number, t: number, d: number, v = 0.2): void { this.a.tone(f, 'sawtooth', t, d, v, this.a.bgmBus, f * 0.98); }
  private pluck(f: number, t: number, v = 0.1): void { this.a.tone(f, 'triangle', t, 0.4, v, this.a.bgmBus, f * 0.995); this.a.tone(f * 2, 'sine', t, 0.25, v * 0.5, this.a.bgmBus); }

  private schedule(): void {
    const c = this.a.ctx;
    if (!c || this.track === 'none') return;
    const bpm = this.track === 'match' ? 98 + this.tension * 14 : this.track === 'lobby' ? 84 : 72;
    const sixteenth = 60 / bpm / 4;
    while (this.nextT < c.currentTime + 0.35) {
      this.play16(this.nextT, sixteenth);
      this.nextT += sixteenth;
      this.step++;
      if (this.step % 16 === 0) this.bar++;
    }
  }

  // Am9 - Fmaj7 - Cmaj7 - G6
  private static CH = [
    { root: 110.0, notes: [220.0, 261.63, 329.63, 392.0, 493.88] },
    { root: 87.31, notes: [174.61, 220.0, 261.63, 329.63, 392.0] },
    { root: 130.81, notes: [261.63, 329.63, 392.0, 493.88, 587.33] },
    { root: 98.0, notes: [196.0, 246.94, 293.66, 329.63, 392.0] },
  ];
  private static SCALE = [220.0, 246.94, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

  private play16(t: number, s16: number): void {
    const s = this.step % 16;
    const ch = Music.CH[this.bar % 4];
    if (this.track === 'lobby') {
      if (s === 0) this.pad(ch.notes, t, s16 * 16 * 1.05, 0.05);
      if (s === 0) this.bass(ch.root, t, s16 * 8, 0.16);
      if (s === 8) this.bass(ch.root * 1.5, t, s16 * 4, 0.1);
      if ([0, 3, 6, 10, 12, 14].includes(s) && ((this.bar + s) % 3 !== 1)) this.pluck(Music.SCALE[(s * 3 + this.bar * 2) % Music.SCALE.length] * (s > 8 ? 1 : 0.5) * 2, t, 0.06);
      if (s % 4 === 2) this.hat(t, 0.025);
      if (s === 0 || s === 8) this.kick(t, 0.28);
      if (s === 12) this.snare(t, 0.06);
    } else if (this.track === 'match') {
      const k = 0.5 + this.tension * 0.5;
      if (s === 0) this.pad(ch.notes.map(n => n * 0.5), t, s16 * 16 * 1.05, 0.045);
      if (s % 4 === 0) this.kick(t, 0.32 * k);
      if (s % 2 === 1) this.hat(t, 0.035 + this.tension * 0.04);
      if (s === 4 || s === 12) this.snare(t, 0.1 * k);
      if (s % 2 === 0) this.bass(ch.root * (s % 8 === 6 ? 1.5 : 1), t, s16 * 1.6, 0.14 * k);
      if (this.tension > 0.4 && [3, 7, 10, 14].includes(s)) this.pluck(Music.SCALE[(s + this.bar) % 8] , t, 0.05 * this.tension);
    } else if (this.track === 'result') {
      if (s === 0) { this.pad(ch.notes, t, s16 * 16 * 1.05, 0.055); this.bass(ch.root, t, s16 * 12, 0.12); }
      if ([0, 4, 8, 12].includes(s)) this.pluck(ch.notes[(s / 4 + this.bar) % ch.notes.length] * 2, t, 0.07);
    }
  }
}
