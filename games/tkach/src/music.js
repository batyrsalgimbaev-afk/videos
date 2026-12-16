// Generative soundtrack: a laid-back hip-hop beat with warm synth chords,
// sub bass and a sparkling arpeggio that opens up the faster you fly.
const BPM = 90;
const CH = [ // chord tones (midi) — Fm9, Dbmaj7, Abmaj7, Eb6
  [53, 56, 60, 63, 67], [49, 53, 56, 60, 63], [56, 60, 63, 67, 70], [51, 55, 58, 60, 65],
];
const ROOT = [41, 37, 44, 39];
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

export class Music {
  constructor(ctx, out, noise) {
    this.ctx = ctx; this.noise = noise;
    this.bus = ctx.createGain(); this.bus.gain.value = 0.0;
    this.lp = ctx.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 1800; this.lp.Q.value = 0.5;
    this.bus.connect(this.lp).connect(out);
    // simple stereo-ish echo for pads/arp
    this.dly = ctx.createDelay(1); this.dly.delayTime.value = (60 / BPM) * 0.75;
    this.fb = ctx.createGain(); this.fb.gain.value = 0.32;
    this.wet = ctx.createGain(); this.wet.gain.value = 0.35;
    this.dly.connect(this.fb).connect(this.dly); this.dly.connect(this.wet).connect(this.bus);
    this.step = 0; this.next = ctx.currentTime + 0.1; this.intensity = 0; this.on = false;
    this.timer = setInterval(() => this._sched(), 25);
  }
  start() { this.on = true; this.bus.gain.setTargetAtTime(0.42, this.ctx.currentTime, 0.8); }
  stop() { this.on = false; this.bus.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.3); }
  setIntensity(x) { this.intensity = x; this.lp.frequency.setTargetAtTime(1200 + x * 7000, this.ctx.currentTime, 0.4); }
  _sched() {
    const ctx = this.ctx, s16 = 60 / BPM / 4;
    while (this.next < ctx.currentTime + 0.12) {
      const st = this.step % 64, bar = Math.floor(st / 16), b = st % 16;
      const swing = b % 2 ? s16 * 0.16 : 0;
      const t = this.next + swing;
      if (this.on) {
        if (b === 0 || b === 10 || (b === 7 && bar % 2)) this._kick(t);
        if (b === 4 || b === 12) this._snare(t);
        if (b % 2 === 0 || this.intensity > 0.5) this._hat(t, b % 4 === 2 ? 0.09 : 0.05);
        if (b === 0) this._pad(t, CH[bar], s16 * 16);
        if (b === 0 || b === 6 || b === 10) this._bass(t, ROOT[bar] + (b === 10 ? 12 : 0), s16 * (b === 0 ? 5 : 3));
        if (this.intensity > 0.25 && b % 2 === 0) {
          const ch = CH[bar];
          this._pluck(t, ch[(b / 2 + bar) % ch.length] + 12 + (b >= 8 ? 12 : 0), 0.05 * Math.min(1, this.intensity * 1.5));
        }
      }
      this.next += s16; this.step++;
    }
  }
  _env(g, t, a, peak, dur) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
  _kick(t) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    this._env(g, t, 0.004, 0.9, 0.38); o.connect(g).connect(this.bus); o.start(t); o.stop(t + 0.4);
  }
  _snare(t) {
    const s = this.ctx.createBufferSource(); s.buffer = this.noise;
    const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.7;
    const g = this.ctx.createGain(); this._env(g, t, 0.003, 0.5, 0.22);
    s.connect(f).connect(g).connect(this.bus); s.start(t, Math.random()); s.stop(t + 0.25);
    const o = this.ctx.createOscillator(), g2 = this.ctx.createGain(); o.frequency.value = 190;
    this._env(g2, t, 0.002, 0.25, 0.1); o.connect(g2).connect(this.bus); o.start(t); o.stop(t + 0.12);
  }
  _hat(t, v) {
    const s = this.ctx.createBufferSource(); s.buffer = this.noise;
    const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7500;
    const g = this.ctx.createGain(); this._env(g, t, 0.002, v, 0.05);
    s.connect(f).connect(g).connect(this.bus); s.start(t, Math.random()); s.stop(t + 0.06);
  }
  _pad(t, notes, dur) {
    for (const n of notes) for (const det of [-7, 7]) {
      const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(n); o.detune.value = det;
      const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(600, t); f.frequency.linearRampToValueAtTime(1400, t + dur * 0.5); f.frequency.linearRampToValueAtTime(700, t + dur);
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.018, t + 0.4); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.2);
      o.connect(f).connect(g); g.connect(this.bus); g.connect(this.dly);
      o.start(t); o.stop(t + dur + 0.3);
    }
  }
  _bass(t, n, dur) {
    const o = this.ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(n);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.bus); o.start(t); o.stop(t + dur + 0.05);
  }
  _pluck(t, n, v) {
    const o = this.ctx.createOscillator(); o.type = 'square'; o.frequency.value = mtof(n);
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(4000, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.25);
    const g = this.ctx.createGain(); this._env(g, t, 0.003, v, 0.3);
    o.connect(f).connect(g); g.connect(this.bus); g.connect(this.dly);
    o.start(t); o.stop(t + 0.32);
  }
}
