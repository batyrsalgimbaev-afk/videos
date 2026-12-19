// Интерфейс: HUD, панели, тосты
import { fmtDist, fmtSpeed, fmtMass, fmtRadius, fmtTime, fmtTemp, fmtNum } from '../core/format.js';

const $ = (id) => document.getElementById(id);

export class UI {
  constructor(game) {
    this.g = game;
    this.open = null;
    this._toastT = 0;
    this.onceShown = new Set();
    document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => this.close(b.dataset.close)));
    $('bSearch').onclick = () => this.toggle('searchPanel');
    $('bTime').onclick = () => this.toggle('timePanel');
    $('bSet').onclick = () => this.toggle('settingsPanel');
    $('bMap').onclick = () => { this.close(); this.g.map.show(); };
    $('bHome').onclick = () => this.g.goHome();
    $('pGo').onclick = () => { const s = this.g.selected; if (s) { this.g.flyToSelected(); this.close('panel'); } };
    $('pMore').onclick = () => this.g.selectedMore();
    $('bLand').onclick = () => this.g.cam.takeoff();
    $('bStop').onclick = () => this.g.cam.cancelAuto();
    $('bSlow').onclick = () => this.g.speedStep(-1);
    $('bFast').onclick = () => this.g.speedStep(1);
    this._buildTime();
    this._buildSettings();
    this._buildSearch();
    // не пропускать касания через панели к холсту
    for (const id of ['panel', 'searchPanel', 'timePanel', 'settingsPanel', 'side', 'vbtns', 'speedbar', 'ctx']) {
      const el = $(id);
      el.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
    }
  }
  toggle(id) { if (this.open === id) this.close(id); else { this.close(); $(id).classList.remove('hidden'); this.open = id; if (id === 'searchPanel') { this.renderSearch(''); setTimeout(() => $('sInput').focus(), 50); } if (id === 'timePanel') this.refreshTime(); if (id === 'settingsPanel') this._buildSettings(); } }
  close(id) {
    const ids = id ? [id] : ['panel', 'searchPanel', 'timePanel', 'settingsPanel'];
    if (id === 'mapPanel') { this.g.map.hide(); return; }
    for (const i of ids) $(i).classList.add('hidden');
    if (!id || id === this.open) this.open = null;
    if (id === 'panel' || !id) this.g.selectedPanelClosed?.();
  }
  toast(text, once) {
    if (once) { if (this.onceShown.has(once)) return; this.onceShown.add(once); }
    const t = $('toast');
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => t.classList.remove('show'), 2600);
  }
  loading(msg, done) {
    const el = $('loading');
    if (done) { el.style.opacity = '0'; setTimeout(() => el.remove(), 700); return; }
    $('loadMsg').textContent = msg;
  }
  hud(h) {
    $('locName').textContent = h.loc;
    $('locSub').textContent = h.locSub;
    $('spdVal').textContent = h.speed;
    $('spdSub').textContent = h.speedSub;
    $('speedTxt').textContent = h.speedSet;
    $('dateVal').textContent = h.date;
    $('tsVal').textContent = h.ts;
    $('fps').textContent = h.fps;
    $('bLand').classList.toggle('hidden', !h.landed);
    $('bStop').classList.toggle('hidden', !h.auto);
    if (this.open === 'timePanel') $('tDate').textContent = h.date;
  }
  // ----- панель объекта
  showObject(info) {
    $('pName').textContent = info.name;
    $('pClass').textContent = info.cls || '';
    const rows = info.rows.filter((r) => r && r[1] != null && r[1] !== '').map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');
    $('pBody').innerHTML = `${rows ? `<table class="kv">${rows}</table>` : ''}${info.note ? `<div class="note">${info.note}</div>` : ''}`;
    if (info.list) {
      for (const it of info.list) {
        const d = document.createElement('div');
        d.className = 'res';
        d.innerHTML = `<div>${it.name}<div class="k" style="text-align:left">${it.sub || ''}</div></div><div class="k">›</div>`;
        d.onclick = it.onClick;
        $('pBody').appendChild(d);
      }
    }
    $('pBody').scrollTop = 0;
    $('pGo').textContent = info.goText || 'Лететь сюда';
    $('pGo').classList.toggle('hidden', !!info.noGo);
    $('pMore').textContent = info.moreText || '';
    $('pMore').classList.toggle('hidden', !info.moreText);
    if (this.open !== 'panel') { this.close(); $('panel').classList.remove('hidden'); this.open = 'panel'; }
  }
  // ----- время
  _buildTime() {
    const steps = [['◼ Пауза', 0], ['×1', 1], ['×10', 10], ['×100', 100], ['×1000', 1e3], ['×10⁴', 1e4], ['×10⁵', 1e5], ['×10⁶', 1e6], ['×10⁷', 1e7], ['−×1000', -1e3], ['−×10⁵', -1e5], ['Сейчас', 'now']];
    const el = $('tBtns');
    el.innerHTML = '';
    for (const [label, v] of steps) {
      const b = document.createElement('button');
      b.textContent = label;
      b.onclick = () => { this.g.setTimeScale(v); this.refreshTime(); };
      b.dataset.v = v;
      el.appendChild(b);
    }
  }
  refreshTime() {
    const c = this.g.clock;
    for (const b of $('tBtns').children) {
      const v = b.dataset.v;
      b.classList.toggle('sel', v === 'now' ? false : (Number(v) === 0 ? c.paused : (!c.paused && Number(v) === c.scale)));
    }
  }
  // ----- настройки
  _buildSettings() {
    const s = this.g.settings;
    const seg = (key, opts) => `<div class="seg">${opts.map(([v, l]) => `<button data-k="${key}" data-v="${v}" class="${String(s[key]) === String(v) ? 'sel' : ''}">${l}</button>`).join('')}</div>`;
    $('setBody').innerHTML = `
      <div class="row"><div>Графика</div>${seg('preset', [['low', 'Низкая'], ['medium', 'Средняя'], ['high', 'Высокая']])}</div>
      <div class="row"><div>Адаптивное разрешение</div>${seg('adaptive', [[true, 'Вкл'], [false, 'Выкл']])}</div>
      <div class="row"><div>Цель FPS</div>${seg('fpsTarget', [[30, '30'], [45, '45'], [60, '60']])}</div>
      <div class="row"><div>Орбиты</div>${seg('orbits', [[true, 'Вкл'], [false, 'Выкл']])}</div>
      <div class="row"><div>Подписи</div>${seg('labels', [[true, 'Вкл'], [false, 'Выкл']])}</div>
      <div class="row"><div>Ограничитель скорости у планет</div>${seg('limiter', [[true, 'Вкл'], [false, 'Выкл']])}</div>
      <div class="row"><div>Облака</div>${seg('clouds', [[true, 'Вкл'], [false, 'Выкл']])}</div>
      <div class="row"><div>Показывать FPS</div>${seg('showFps', [[true, 'Да'], [false, 'Нет']])}</div>
      <div class="row"><div>Чувствительность взгляда</div>${seg('sens', [[0.6, 'Низк'], [1, 'Сред'], [1.6, 'Выс']])}</div>
      <div class="note">Управление: один палец — осмотреться, джойстик — лететь, щипок двумя пальцами — скорость, тап по объекту — информация. На ПК: мышь, WASD, R/F — вверх/вниз, колесо — скорость.</div>
      <div class="note">Безбрежье · все текстуры и объекты генерируются процедурно.</div>`;
    $('setBody').querySelectorAll('button[data-k]').forEach((b) => {
      b.onclick = () => {
        let v = b.dataset.v;
        if (v === 'true') v = true; else if (v === 'false') v = false; else if (!isNaN(Number(v))) v = Number(v);
        this.g.setSetting(b.dataset.k, v);
        this._buildSettings();
      };
    });
  }
  // ----- поиск
  _buildSearch() {
    const inp = $('sInput');
    inp.addEventListener('input', () => this.renderSearch(inp.value));
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const r = this._results && this._results[0]; if (r) this._pick(r); } });
    const chips = this.g.searchChips();
    $('sChips').innerHTML = '';
    for (const [l, k] of chips) {
      const b = document.createElement('button');
      b.textContent = l;
      b.onclick = () => this.g.findNearest(k);
      $('sChips').appendChild(b);
    }
  }
  renderSearch(q) {
    const res = this.g.search(q);
    this._results = res;
    $('sResults').innerHTML = res.length ? '' : `<div class="note">${q ? 'Ничего не найдено среди ближайших объектов. Код звезды имеет вид «МП 5:-1003:2:15:0».' : 'Введите название. Ниже — объекты рядом.'}</div>`;
    for (const r of res) {
      const d = document.createElement('div');
      d.className = 'res';
      d.innerHTML = `<div>${r.name}<div class="k" style="text-align:left">${r.kind}</div></div><div class="k">${r.dist || ''}</div>`;
      d.onclick = () => this._pick(r);
      $('sResults').appendChild(d);
    }
  }
  _pick(r) { this.close('searchPanel'); this.g.select(r.sel); }
}

export const F = { fmtDist, fmtSpeed, fmtMass, fmtRadius, fmtTime, fmtTemp, fmtNum };
