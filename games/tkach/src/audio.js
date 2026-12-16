import { Music } from './music.js';
// Procedural sound: wind by speed, silk "thwip", landings, pickups, drones.
export class Audio {
  constructor() { this.ctx = null; this.on = true; }
  init() {
    if (this.ctx) { this.ctx.resume?.(); return; }
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      this.ctx = new C();
    } catch { return; }
    const ctx = this.ctx;
    this.master = ctx.createGain(); this.master.gain.value = 0.7; this.master.connect(ctx.destination);
    // noise buffer
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b = 0.97 * b + 0.03 * w; d[i] = w * 0.5 + b * 2; }
    this.noise = buf;
    // wind loop
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    this.windF = ctx.createBiquadFilter(); this.windF.type = 'bandpass'; this.windF.frequency.value = 400; this.windF.Q.value = 0.6;
    this.windG = ctx.createGain(); this.windG.gain.value = 0;
    src.connect(this.windF).connect(this.windG).connect(this.master);
    src.start();
    // city ambience
    const amb = ctx.createBufferSource(); amb.buffer = buf; amb.loop = true; amb.playbackRate.value = 0.5;
    const af = ctx.createBiquadFilter(); af.type = 'lowpass'; af.frequency.value = 260;
    this.ambG = ctx.createGain(); this.ambG.gain.value = 0.05;
    amb.connect(af).connect(this.ambG).connect(this.master);
    amb.start();
    this._horn = 4;
    this.music = new Music(ctx, this.master, this.noise);
    this.music.start();
  }
  _noise(dur, f0, f1, q, gain, type = 'bandpass') {
    if (!this.ctx || !this.on) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noise; s.playbackRate.value = 1.3;
    const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(this.master);
    s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  _tone(freq, dur, gain, type = 'sine', f1) {
    if (!this.ctx || !this.on) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  thwip() { this._noise(0.16, 4200, 900, 2.5, 0.5); this._tone(1800, 0.08, 0.05, 'triangle', 700); }
  release() { this._noise(0.22, 700, 2400, 1.2, 0.12); }
  jump() { this._noise(0.3, 300, 1200, 0.8, 0.2); }
  land(i) { const k = Math.min(1, i / 40); this._noise(0.25 + k * 0.3, 260, 50, 0.7, 0.25 + k * 0.6, 'lowpass'); if (k > 0.6) this._tone(70, 0.5, 0.4, 'sine', 35); }
  pickup() { [880, 1320, 1760].forEach((f, i) => setTimeout(() => this._tone(f, 0.25, 0.12, 'triangle'), i * 60)); }
  ring() { this._tone(660, 0.18, 0.12, 'square'); setTimeout(() => this._tone(990, 0.3, 0.1, 'square'), 80); }
  zap() { this._tone(900, 0.25, 0.06, 'sawtooth', 200); }
  boom() { this._noise(0.9, 1200, 60, 0.5, 0.9, 'lowpass'); this._tone(60, 0.7, 0.5, 'sine', 30); }
  hurt() { this._tone(220, 0.2, 0.15, 'sawtooth', 110); }
  flutter() { for (let i = 0; i < 6; i++) setTimeout(() => this._noise(0.12, 1800, 700, 1.5, 0.08), i * 45 + Math.random() * 30); }
  kick() { this._noise(0.15, 600, 120, 1, 0.5, 'lowpass'); }
  setOn(v) { this.on = v; if (this.music) v ? this.music.start() : this.music.stop(); }
  update(dt, speed, height) {
    if (!this.ctx) return;
    this.music?.setIntensity(Math.min(1, Math.max(0, (speed - 8) / 45)));
    const k = Math.min(1, Math.max(0, (speed - 6) / 60));
    this.windG.gain.setTargetAtTime(this.on ? k * k * 0.55 : 0, this.ctx.currentTime, 0.1);
    this.windF.frequency.setTargetAtTime(250 + k * 1400, this.ctx.currentTime, 0.1);
    this.ambG.gain.setTargetAtTime(this.on ? 0.07 * Math.max(0.15, 1 - height / 120) : 0, this.ctx.currentTime, 0.3);
    this._horn -= dt;
    if (this._horn < 0) {
      this._horn = 5 + Math.random() * 12;
      if (height < 90 && this.on) { const f = 300 + Math.random() * 150; this._tone(f, 0.35, 0.025 * (1 - height / 90), 'square'); }
    }
  }
}
