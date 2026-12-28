/* analysis.js — pure descriptive statistics over schema entries. No UI, no inference. */
(function () {
'use strict';
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const median = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const DAY = 86400000;
const nrsVals = e => e.points.map(p => p.nrs).filter(v => v != null);
const entryMax = e => { const v = nrsVals(e); return v.length ? Math.max(...v) : null; };
const count = (arr, key) => { const m = {}; arr.forEach(x => { const k = key(x); if (k != null) m[k] = (m[k] || 0) + 1; }); return m; };
const sortedCounts = m => Object.entries(m).sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ k, n }));

function summary(E) {
  const ts = E.map(e => e.ts_ms);
  return { entries: E.length, episodes: new Set(E.map(e => e.episode_id)).size, points: E.reduce((s, e) => s + e.points.length, 0),
    first: ts.length ? Math.min(...ts) : null, last: ts.length ? Math.max(...ts) : null, spanDays: ts.length ? (Math.max(...ts) - Math.min(...ts)) / DAY : 0 };
}
function regionStats(E) {
  const m = {};
  E.forEach(e => e.points.forEach(p => { const r = m[p.region_id] || (m[p.region_id] = { region_id: p.region_id, n: 0, vals: [], entries: new Set(), first: e.ts_ms, last: e.ts_ms }); r.n++; r.entries.add(e.id); if (p.nrs != null) r.vals.push(p.nrs); r.first = Math.min(r.first, e.ts_ms); r.last = Math.max(r.last, e.ts_ms); }));
  return Object.values(m).map(r => ({ region_id: r.region_id, n: r.n, entries: r.entries.size, mean: mean(r.vals), max: r.vals.length ? Math.max(...r.vals) : null, first: r.first, last: r.last })).sort((a, b) => b.n - a.n);
}
function series(E, regionId) { // one value per entry: mean NRS of points (in region if given)
  return E.map(e => { const v = e.points.filter(p => !regionId || p.region_id === regionId).map(p => p.nrs).filter(x => x != null); return v.length ? { t: e.ts_ms, v: mean(v), id: e.id } : null; }).filter(Boolean).sort((a, b) => a.t - b.t);
}
function dailySeries(E) { // mean of entry-max by local day
  const m = {}; E.forEach(e => { const mx = entryMax(e); if (mx == null) return; const d = new Date(e.ts_ms); const k = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); (m[k] = m[k] || []).push(mx); });
  return Object.entries(m).map(([t, v]) => ({ t: +t, v: mean(v) })).sort((a, b) => a.t - b.t);
}
function trend(E, now) { // last 7 days vs previous 7 days (mean entry-max)
  now = now || Date.now(); const a = [], b = [];
  E.forEach(e => { const mx = entryMax(e); if (mx == null) return; const age = now - e.ts_ms; if (age >= 0 && age < 7 * DAY) a.push(mx); else if (age >= 7 * DAY && age < 14 * DAY) b.push(mx); });
  return { recent: mean(a), prev: mean(b), nRecent: a.length, nPrev: b.length, delta: a.length && b.length ? mean(a) - mean(b) : null };
}
function todDist(E) { const c = count(E, e => e.local.time_of_day); return ['morning', 'afternoon', 'evening', 'night'].map(k => ({ k, n: c[k] || 0 })); }
function todUserDist(E) { const c = count(E.flatMap(e => e.points), p => p.time_of_day_pattern); return ['morning', 'afternoon', 'evening', 'night', 'all_day'].map(k => ({ k, n: c[k] || 0 })); }
function weekdayDist(E) { const c = count(E, e => e.local.weekday); return [1, 2, 3, 4, 5, 6, 0].map(k => ({ k, n: c[k] || 0 })); } // Mon..Sun
function symptomCounts(E) { const c = count(E.flatMap(e => [...new Set([...e.symptoms, ...e.points.flatMap(p => p.symptoms)])]), s => s); return sortedCounts(c); }
function symptomPairs(E, top) {
  const m = {}; E.forEach(e => { const s = [...new Set([...e.symptoms, ...e.points.flatMap(p => p.symptoms)])].sort(); for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) { const k = s[i] + '|' + s[j]; m[k] = (m[k] || 0) + 1; } });
  return sortedCounts(m).filter(x => x.n >= 2).slice(0, top || 5).map(x => ({ a: x.k.split('|')[0], b: x.k.split('|')[1], n: x.n }));
}
function regionSymptoms(E, regionId, top) { const c = count(E.filter(e => e.points.some(p => p.region_id === regionId)).flatMap(e => [...new Set([...e.symptoms, ...e.points.filter(p => p.region_id === regionId).flatMap(p => p.symptoms)])]), s => s); return sortedCounts(c).slice(0, top || 4); }
function contextStats(E, keys) {
  const R = E.filter(e => e.context && e.context.recorded);
  const out = keys.map(k => {
    const w = R.filter(e => e.context[k] === true || (k === 'menstrual_phase' ? false : false)), wo = R.filter(e => !w.includes(e));
    const mw = mean(w.map(entryMax).filter(v => v != null)), mo = mean(wo.map(entryMax).filter(v => v != null));
    return { k, withN: w.length, withoutN: wo.length, withMean: mw, withoutMean: mo };
  });
  const mp = {}; R.forEach(e => { const p = e.context.menstrual_phase; if (p) (mp[p] = mp[p] || []).push(entryMax(e)); });
  const phases = Object.entries(mp).map(([k, v]) => ({ k, n: v.length, mean: mean(v.filter(x => x != null)) }));
  return { recorded: R.length, flags: out, phases };
}
function episodes(E) {
  const m = {}; E.forEach(e => (m[e.episode_id] = m[e.episode_id] || []).push(e));
  return Object.entries(m).map(([id, es]) => {
    es.sort((a, b) => a.ts_ms - b.ts_ms); const first = es[0], last = es[es.length - 1];
    return { id, n: es.length, start: first.ts_ms, end: last.ts_ms, days: (last.ts_ms - first.ts_ms) / DAY, firstMax: entryMax(first), lastMax: entryMax(last), peak: Math.max(...es.map(x => entryMax(x) == null ? -1 : entryMax(x))),
      regions: [...new Set(es.flatMap(x => x.points.map(p => p.region_id)))], lastStatus: last.followup && last.followup.status, visited: es.some(x => x.followup && x.followup.visited === true) };
  }).sort((a, b) => b.start - a.start);
}
function durationDist(E) { const c = count(E.flatMap(e => e.points), p => p.duration); return ['lt1h', 'h1_6', 'h6_24', 'd1_3', 'd3_7', 'w1_4', 'gt1m'].map(k => ({ k, n: c[k] || 0 })); }
function followupStats(E) {
  const f = E.map(e => e.followup).filter(Boolean);
  const status = count(f, x => x.status), visited = { yes: f.filter(x => x.visited === true).length, no: f.filter(x => x.visited === false).length };
  const dept = sortedCounts(count(f, x => x.visited ? x.department : null)), dx = sortedCounts(count(f, x => x.diagnosis_text ? x.diagnosis_text.trim() : null));
  return { status, visited, dept, dx, followups: E.filter(e => e.kind === 'followup').length };
}
function flagsAndCands(E) { return { fired: sortedCounts(count(E.flatMap(e => e.red_flags_fired), x => x)), cands: sortedCounts(count(E.flatMap(e => e.candidates_shown.slice(0, 3)), c => c.id)) }; }

window.Analysis = { mean, median, entryMax, summary, regionStats, series, dailySeries, trend, todDist, todUserDist, weekdayDist, symptomCounts, symptomPairs, regionSymptoms, contextStats, episodes, durationDist, followupStats, flagsAndCands };
})();
