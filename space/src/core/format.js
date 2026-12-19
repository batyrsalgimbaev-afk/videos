import { LY, AU, C, M_EARTH, M_JUP, M_SUN, R_EARTH, DAY, YEAR } from './const.js';

const nf = (v, d = 2) => {
  if (!isFinite(v)) return '∞';
  const a = Math.abs(v);
  if (a !== 0 && (a >= 1e6 || a < 1e-3)) return v.toExponential(d).replace('e+', '·10^').replace('e-', '·10^-');
  return v.toLocaleString('ru-RU', { maximumFractionDigits: d, minimumFractionDigits: 0 });
};
export const fmtNum = nf;

export function fmtDist(m) {
  const a = Math.abs(m);
  if (a < 1000) return `${nf(m, 1)} м`;
  if (a < 1e7 * 1000 && a < 0.05 * AU) return `${nf(m / 1000, a < 1e5 ? 2 : 0)} км`;
  if (a < 0.2 * LY) return `${nf(m / AU, a < 10 * AU ? 3 : 1)} а.е.`;
  if (a < 1e3 * LY) return `${nf(m / LY, 2)} св. лет`;
  if (a < 1e6 * LY) return `${nf(m / LY / 1e3, 2)} тыс. св. лет`;
  if (a < 1e9 * LY) return `${nf(m / LY / 1e6, 2)} млн св. лет`;
  return `${nf(m / LY / 1e9, 2)} млрд св. лет`;
}
export function fmtSpeed(v) {
  const a = Math.abs(v);
  if (a < 0.05) return '0 м/с';
  if (a < 1000) return `${nf(v, 1)} м/с`;
  if (a < 0.01 * C) return `${nf(v / 1000, 1)} км/с`;
  if (a < 100 * C) return `${nf(v / C, 2)} c`;
  if (a < 0.1 * LY) return `${nf(v / AU, 2)} а.е./с`;
  if (a < 1e3 * LY) return `${nf(v / LY, 2)} св.г./с`;
  if (a < 1e6 * LY) return `${nf(v / LY / 1e3, 2)} тыс. св.г./с`;
  return `${nf(v / LY / 1e6, 2)} млн св.г./с`;
}
export function fmtMass(kg) {
  if (kg > 0.05 * M_SUN) return `${nf(kg / M_SUN, 3)} M☉`;
  if (kg > 0.1 * M_JUP) return `${nf(kg / M_JUP, 3)} M♃`;
  if (kg > 1e-4 * M_EARTH) return `${nf(kg / M_EARTH, 3)} M⊕`;
  return `${nf(kg, 2)} кг`;
}
export function fmtRadius(m) {
  if (m > 2e8) return `${nf(m / 6.957e8, 3)} R☉ (${fmtDist(m)})`;
  if (m > 0.3 * R_EARTH) return `${nf(m / 1000, 0)} км (${nf(m / R_EARTH, 2)} R⊕)`;
  return fmtDist(m);
}
export function fmtTime(s) {
  const a = Math.abs(s);
  const sign = s < 0 ? '−' : '';
  if (a < 120) return `${sign}${nf(a, 1)} с`;
  if (a < 2 * 3600) return `${sign}${nf(a / 60, 1)} мин`;
  if (a < 2 * DAY) return `${sign}${nf(a / 3600, 2)} ч`;
  if (a < YEAR) return `${sign}${nf(a / DAY, 2)} сут`;
  return `${sign}${nf(a / YEAR, 2)} лет`;
}
export function fmtTemp(k) {
  return `${nf(k, 0)} K (${nf(k - 273.15, 0)} °C)`;
}
