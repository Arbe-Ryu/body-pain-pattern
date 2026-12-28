/* charts.js — tiny dependency-free SVG/HTML chart helpers (descriptive visuals only). */
(function () {
'use strict';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nrsColor = n => n == null ? '#94A3B8' : n >= 7 ? '#EF4444' : n >= 4 ? '#F97316' : '#FBBF24';
const fd = ms => { const d = new Date(ms); return `${d.getMonth() + 1}/${d.getDate()}`; };
function line(pts, o) {
  o = o || {}; const wide = window.innerWidth >= 900, W = o.w || (wide ? 760 : 360), H = o.h || (wide ? 210 : 170), L = 26, R = 10, T = 10, B = 24;
  if (!pts.length) return `<div class="chart-empty">표시할 기록이 없어요</div>`;
  const t0 = Math.min(...pts.map(p => p.t)), t1 = Math.max(...pts.map(p => p.t)), span = Math.max(t1 - t0, 1);
  const X = t => pts.length === 1 || t1 === t0 ? (L + (W - L - R) / 2) : L + (t - t0) / span * (W - L - R), Y = v => T + (1 - v / 10) * (H - T - B);
  let g = [0, 5, 10].map(v => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(255,255,255,.10)"/><text x="${L - 5}" y="${Y(v) + 4}" text-anchor="end" font-size="10" fill="#6E8499">${v}</text>`).join('');
  const ticks = pts.length === 1 ? [pts[0].t] : [t0, t0 + span / 2, t1];
  g += ticks.map((t, i) => `<text x="${X(t)}" y="${H - 6}" text-anchor="${i === 0 && ticks.length > 1 ? 'start' : i === ticks.length - 1 && ticks.length > 1 ? 'end' : 'middle'}" font-size="10" fill="#6E8499">${fd(t)}</text>`).join('');
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)},${Y(p.v).toFixed(1)}`).join(' ');
  // simple 3-point moving average overlay when enough points
  let ma = ''; if (pts.length >= 6) { const m = pts.map((p, i) => { const a = pts.slice(Math.max(0, i - 2), i + 1).map(q => q.v); return { t: p.t, v: a.reduce((x, y) => x + y, 0) / a.length }; }); ma = `<path d="${m.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)},${Y(p.v).toFixed(1)}`).join(' ')}" fill="none" stroke="#22D3EE" stroke-width="2.5" stroke-linejoin="round"/>`; }
  const dots = pts.map(p => `<circle cx="${X(p.t).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="3.6" fill="${nrsColor(Math.round(p.v))}" stroke="#071629" stroke-width="1"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || '통증 강도 추이')}">${g}<path d="${path}" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.2"/>${ma}${dots}</svg>`;
}
function rows(items, o) { // horizontal bars: [{label, n, sub}]
  o = o || {}; const mx = Math.max(1, ...items.map(i => i.n));
  if (!items.length) return `<div class="chart-empty">데이터 없음</div>`;
  return `<div class="bars">${items.map(i => `<div class="brow"><div class="bl">${esc(i.label)}</div><div class="bt"><div class="bf" style="width:${Math.max(2, i.n / mx * 100)}%;${i.color ? 'background:' + i.color : ''}"></div></div><div class="bn">${i.n}${o.unit || ''}${i.sub ? `<small>${esc(i.sub)}</small>` : ''}</div></div>`).join('')}</div>`;
}
function cols(items) { // vertical columns: [{label, n}]
  const mx = Math.max(1, ...items.map(i => i.n));
  return `<div class="cols">${items.map(i => `<div class="col"><div class="cn">${i.n || ''}</div><div class="cb"><div class="cf" style="height:${i.n ? Math.max(4, i.n / mx * 100) : 0}%"></div></div><div class="cl">${esc(i.label)}</div></div>`).join('')}</div>`;
}
window.Charts = { line, rows, cols, nrsColor };
})();
