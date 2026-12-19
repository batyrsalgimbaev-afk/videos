// Точка входа
import { Game } from './app/game.js';

function fail(msg) {
  const el = document.getElementById('loadMsg');
  if (el) { el.textContent = msg; el.style.color = '#ff9a8a'; el.style.maxWidth = '86vw'; el.style.textAlign = 'center'; }
}

function start() {
  const c = document.createElement('canvas');
  if (!c.getContext('webgl2')) { fail('Ваш браузер не поддерживает WebGL2. Откройте игру в актуальном Chrome.'); return; }
  try {
    window.game = new Game();
  } catch (e) {
    console.error(e);
    fail('Ошибка запуска: ' + (e && e.message ? e.message : e));
  }
}
window.addEventListener('error', (e) => { if (!window.game) fail('Ошибка: ' + e.message); });
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

// офлайн-режим (PWA)
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then((reg) => {
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', () => {
          if (w.state === 'installed' && navigator.serviceWorker.controller && window.game) window.game.ui.toast('Доступна новая версия — перезапустите приложение');
        });
      });
    }).catch(() => {});
  });
}
