// Генератор произносимых имён (детерминированный)
import { RNG } from '../core/rng.js';

const ON = ['', '', 'к', 'т', 'в', 'с', 'л', 'м', 'н', 'р', 'д', 'з', 'б', 'г', 'х', 'ф', 'ш', 'тр', 'кр', 'ст', 'св', 'дж', 'вл', 'гр', 'зв', 'пр', 'бр'];
const NU = ['а', 'о', 'е', 'и', 'у', 'я', 'ю', 'э', 'ы', 'ай', 'ей', 'ау', 'ия', 'ео'];
const CO = ['', '', '', 'н', 'р', 'л', 'с', 'м', 'т', 'к', 'рн', 'нт', 'ст', 'кс', 'рт', 'лм', 'нд'];
const END = ['', 'а', 'ия', 'он', 'ус', 'ис', 'ея', 'ар', 'ор', 'ен', 'ум', 'ан', 'ина', 'ель', 'ада', 'ос', 'ира', 'ет'];

export function properName(seed, minSyl = 2, maxSyl = 3) {
  const r = new RNG(seed ^ 0x51ed27);
  const n = r.int(minSyl, maxSyl);
  let s = '';
  for (let i = 0; i < n; i++) {
    let on = r.pick(ON);
    if (i === 0 && on === '' && r.chance(0.5)) on = r.pick(ON.slice(2));
    s += on + r.pick(NU);
    if (i < n - 1 && r.chance(0.35)) s += r.pick(CO);
  }
  s += r.pick(END);
  // убрать тройные гласные и двойные мягкие сочетания
  s = s.replace(/([аоеиуяюэы])([аоеиуяюэы])([аоеиуяюэы])/g, '$1$2');
  if (s.length < 3) s += r.pick(['ра', 'он', 'ис']);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
export const roman = (i) => ROMAN[i] || String(i + 1);
export const planetLetter = (i) => 'bcdefghijklmnopqrstuvwxyz'[i] || String(i);

// имя процедурной галактики: только у части — собственное, остальные по каталожному номеру
export function galaxyName(seed) {
  const s = seed >>> 0;
  if (s % 5 === 0) return 'Галактика ' + properName(s ^ 0x9a1, 2, 3);
  return null;
}
