// Игровое время: секунды от J2000 (2000-01-01 12:00 UTC)
const J2000_UNIX = 946728000;

export class Clock {
  constructor() {
    this.t = Date.now() / 1000 - J2000_UNIX;
    this.scale = 1;      // ускорение времени
    this.paused = false;
  }
  step(dtReal) {
    if (!this.paused) this.t += dtReal * this.scale;
    // ограничиваем диапазон дат, поддерживаемый Date
    const lim = 8.0e15;
    if (this.t > lim) this.t = lim; else if (this.t < -lim) this.t = -lim;
  }
  setNow() { this.t = Date.now() / 1000 - J2000_UNIX; }
  date() { return new Date((this.t + J2000_UNIX) * 1000); }
  format() {
    const d = this.date();
    if (isNaN(d.getTime())) return '—';
    const y = d.getUTCFullYear();
    const pad = (n) => String(n).padStart(2, '0');
    const ys = y < 0 ? `${-y} до н.э.` : String(y);
    return `${pad(d.getUTCDate())}.${pad(d.getUTCMonth() + 1)}.${ys} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`;
  }
}
