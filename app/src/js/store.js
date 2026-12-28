/* store.js — versioned, analysis-ready local data model (device-only, localStorage). No UI code here.
   Schema doc: docs/data-schema.md · JSON Schema: docs/data-schema.schema.json */
(function () {
'use strict';
const SCHEMA_VERSION = 2;
const KEY = 'p2c_test_v2', KEY_V1 = 'p2c_test_v1', BACKUP_V1 = 'p2c_backup_v1';
const ENUM = {
  tod: ['night', 'morning', 'afternoon', 'evening'],
  todPattern: ['morning', 'afternoon', 'evening', 'night', 'all_day'],
  onset: ['sudden', 'hours', 'days', 'weeks', 'recurrent'],
  duration: ['lt1h', 'h1_6', 'h6_24', 'd1_3', 'd3_7', 'w1_4', 'gt1m'],
  status: ['better', 'same', 'worse'],
  menstrual: ['period', 'pms', 'ovulation', 'none'],
  side: ['R', 'L', 'M'], view: ['front', 'back'], layer: ['skin', 'msk', 'organ'], sex: ['male', 'female'], kind: ['initial', 'followup'], source: ['user', 'demo'],
  age: ['0-17', '18-29', '30-39', '40-49', '50-59', '60-69', '70+']
};
const LABEL = {
  tod: { night: '새벽·밤(0–5시)', morning: '아침(6–11시)', afternoon: '낮(12–17시)', evening: '저녁(18–23시)' },
  todPattern: { morning: '아침', afternoon: '낮', evening: '저녁', night: '밤·새벽', all_day: '하루 종일' },
  duration: { lt1h: '1시간 미만', h1_6: '1–6시간', h6_24: '6–24시간', d1_3: '1–3일', d3_7: '3–7일', w1_4: '1–4주', gt1m: '1개월 이상' },
  status: { better: '나아짐', same: '비슷', worse: '악화' },
  menstrual: { period: '월경 중', pms: '월경 전(PMS)', ovulation: '배란기 무렵', none: '해당 없음' },
  ctx: { sleep_poor: '수면 부족·못 잠', ate_recently: '식사 직후·식후', exercised: '운동·활동 후', stress: '스트레스', medication_taken: '약 복용' }
};
const CTX_KEYS = ['sleep_poor', 'ate_recently', 'exercised', 'stress', 'medication_taken'];

const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const pad = n => String(n).padStart(2, '0');
function tzInfo(ms) { const d = new Date(ms); let name = 'unknown'; try { name = Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown'; } catch (e) { } return { name, offset_min: -d.getTimezoneOffset() }; }
function isoLocal(ms) {
  const d = new Date(ms), off = -d.getTimezoneOffset(), a = Math.abs(off);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${off >= 0 ? '+' : '-'}${pad(Math.floor(a / 60))}:${pad(a % 60)}`;
}
function todOf(h) { return h < 6 ? 'night' : h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'; }
function ageBracket(a) { if (a == null || isNaN(a)) return null; return a < 18 ? '0-17' : a < 30 ? '18-29' : a < 40 ? '30-39' : a < 50 ? '40-49' : a < 60 ? '50-59' : a < 70 ? '60-69' : '70+'; }
function timeFields(ms) { const d = new Date(ms); return { ts: isoLocal(ms), ts_ms: ms, tz: tzInfo(ms), local: { weekday: d.getDay(), hour: d.getHours(), time_of_day: todOf(d.getHours()) } }; }
function blankCur() { return { points: [], sym: [], text: '', matcher: null }; }
function blank() { return { schema_version: SCHEMA_VERSION, profile: null, cur: blankCur(), entries: [], settings: { reminder: true, snooze_until: 0 } }; }
function blankContext() { return { recorded: true, sleep_poor: false, ate_recently: false, exercised: false, stress: false, menstrual_phase: null, medication_taken: false, medication_names: '' }; }
function blankFollowup() { return { status: null, visited: null, department: null, diagnosis_text: null, updated_ms: null }; }

/* working point (UI) <-> schema point */
function toEntryPoint(p) {
  return { id: p.id, region_id: p.region, side: p.side || 'M', view: p.view || 'front', layer: p.layer || null, x: p.x == null ? null : p.x, y: p.y == null ? null : p.y,
    nrs: p.nrs == null ? null : p.nrs, character: [...(p.qual || [])], onset: p.onset || null, duration: p.duration || null, time_of_day_pattern: p.todUser || null,
    symptoms: [...(p.sym || [])], from_text: !!p.fromText };
}
function fromEntryPoint(e) {
  return { id: e.id, region: e.region_id, side: e.side, view: e.view, layer: e.layer, x: e.x, y: e.y, nrs: e.nrs, qual: [...e.character], onset: e.onset, duration: e.duration, todUser: e.time_of_day_pattern, sym: [...e.symptoms], fromText: e.from_text, ts: Date.now() };
}

/* build one schema entry */
function buildEntry(o) {
  const ms = o.tsMs || Date.now(), id = o.id || uid();
  const e = Object.assign({ id, schema_version: SCHEMA_VERSION }, timeFields(ms), {
    kind: o.kind || 'initial', episode_id: o.episode_id || id, parent_id: o.parent_id || null, source: o.source || 'user',
    sex: o.sex, age_bracket: o.age_bracket == null ? null : o.age_bracket,
    points: o.points.map(toEntryPoint), symptoms: [...(o.symptoms || [])], free_text: o.free_text || '', matcher: o.matcher || null,
    red_flags_fired: [...(o.red_flags_fired || [])], candidates_shown: (o.candidates_shown || []).map(c => ({ id: c.id, score: c.score == null ? null : c.score })),
    kb_version: o.kb_version || null, kb_commit: o.kb_commit || null,
    context: o.context || null, followup: Object.assign(blankFollowup(), o.followup || {})
  });
  return e;
}

/* validation (lightweight mirror of docs/data-schema.schema.json) */
function validateEntry(e) {
  const er = [], isS = x => typeof x === 'string', inE = (v, a) => a.includes(v), arrS = a => Array.isArray(a) && a.every(isS);
  if (!e || typeof e !== 'object') return ['entry not object'];
  if (!isS(e.id) || !e.id) er.push('id');
  if (!Number.isFinite(e.ts_ms)) er.push('ts_ms'); if (!isS(e.ts)) er.push('ts');
  if (!inE(e.kind, ENUM.kind)) er.push('kind'); if (!isS(e.episode_id)) er.push('episode_id');
  if (!inE(e.source, ENUM.source)) er.push('source'); if (!inE(e.sex, ENUM.sex)) er.push('sex');
  if (!(e.age_bracket === null || inE(e.age_bracket, ENUM.age))) er.push('age_bracket');
  if (!Array.isArray(e.points)) er.push('points'); else e.points.forEach((p, i) => {
    if (!isS(p.region_id)) er.push(`points[${i}].region_id`); if (!inE(p.side, ENUM.side)) er.push(`points[${i}].side`); if (!inE(p.view, ENUM.view)) er.push(`points[${i}].view`);
    if (!(p.layer === null || inE(p.layer, ENUM.layer))) er.push(`points[${i}].layer`);
    if (!(p.nrs === null || (Number.isInteger(p.nrs) && p.nrs >= 0 && p.nrs <= 10))) er.push(`points[${i}].nrs`);
    if (!arrS(p.character)) er.push(`points[${i}].character`); if (!arrS(p.symptoms)) er.push(`points[${i}].symptoms`);
    if (!(p.onset === null || inE(p.onset, ENUM.onset))) er.push(`points[${i}].onset`); if (!(p.duration === null || inE(p.duration, ENUM.duration))) er.push(`points[${i}].duration`);
    if (!(p.time_of_day_pattern === null || inE(p.time_of_day_pattern, ENUM.todPattern))) er.push(`points[${i}].time_of_day_pattern`);
  });
  if (!arrS(e.symptoms)) er.push('symptoms'); if (!arrS(e.red_flags_fired)) er.push('red_flags_fired');
  if (!Array.isArray(e.candidates_shown)) er.push('candidates_shown');
  if (!e.local || !(e.local.weekday >= 0 && e.local.weekday <= 6) || !(e.local.hour >= 0 && e.local.hour <= 23) || !inE(e.local.time_of_day, ENUM.tod)) er.push('local');
  if (!(e.context === null || (typeof e.context === 'object' && (e.context.menstrual_phase === null || inE(e.context.menstrual_phase, ENUM.menstrual))))) er.push('context');
  if (!e.followup || typeof e.followup !== 'object' || !(e.followup.status === null || inE(e.followup.status, ENUM.status))) er.push('followup');
  return er;
}

/* migration v1 -> v2 (no data loss: legacy fields kept under entry.migration.legacy) */
function migrateV1(old) {
  const S = blank();
  old = old || {};
  const pr = old.profile || null;
  S.profile = pr ? { sex: pr.sex, age: pr.age == null ? null : pr.age, consent: !!pr.consent } : null;
  const conv = (p, ts) => ({ id: p.id || uid(), region: p.region, side: p.side || 'M', view: p.view || 'front', layer: null, x: p.x == null ? null : p.x, y: p.y == null ? null : p.y,
    nrs: p.nrs == null ? null : p.nrs, qual: p.qual || [], onset: p.onset || null, duration: null, todUser: null, sym: p.sym || [], fromText: !!p.fromText, ts: p.ts || ts });
  S.cur = { points: ((old.cur && old.cur.points) || []).map(p => conv(p, Date.now())), sym: (old.cur && old.cur.sym) || [], text: (old.cur && old.cur.text) || '', matcher: null };
  S.entries = (old.history || []).map(h => {
    const e = buildEntry({ id: h.id, tsMs: h.ts, sex: h.sex, age_bracket: ageBracket(h.age), points: (h.points || []).map(p => conv(p, h.ts)), symptoms: h.sym || [], free_text: h.text || '',
      red_flags_fired: h.fired || [], candidates_shown: (h.top || []).map(id => ({ id, score: null })), kb_version: h.kb || null, context: null });
    e.migration = { from_schema: 1, tz_assumed_device_local: true, legacy: { age: h.age == null ? null : h.age } };
    return e;
  }).sort((a, b) => b.ts_ms - a.ts_ms);
  return S;
}

function save(S) { S.schema_version = SCHEMA_VERSION; try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { return false; } }
function load() {
  let raw = null; try { raw = localStorage.getItem(KEY); } catch (e) { }
  if (raw) { try { const s = JSON.parse(raw); if (s && s.schema_version === SCHEMA_VERSION && Array.isArray(s.entries)) { s.settings = Object.assign({ reminder: true, snooze_until: 0 }, s.settings); s.cur = s.cur || blankCur(); return s; } } catch (e) { } }
  let v1 = null; try { v1 = localStorage.getItem(KEY_V1); } catch (e) { }
  if (v1) { try { const old = JSON.parse(v1); if (old && (old.cur || old.history)) { const S = migrateV1(old); localStorage.setItem(BACKUP_V1, v1); localStorage.removeItem(KEY_V1); save(S); return S; } } catch (e) { } }
  return blank();
}
function wipeAll() { const keys = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('p2c_')) keys.push(k); } const snap = {}; keys.forEach(k => { snap[k] = localStorage.getItem(k); localStorage.removeItem(k); }); return snap; }
function restoreSnap(snap) { Object.entries(snap || {}).forEach(([k, v]) => localStorage.setItem(k, v)); }

/* export / import payloads */
function exportPayload(S, kb) {
  return { schema_version: SCHEMA_VERSION, export_kind: 'p2c-export', exported_at: isoLocal(Date.now()), tz: tzInfo(Date.now()), app: 'Pain-to-Clinic (가칭) TEST',
    kb: kb || null, profile: S.profile ? { sex: S.profile.sex, age_bracket: ageBracket(S.profile.age) } : null,
    note: '테스트 버전 데이터 · 의학적 진단 아님 · 예시(demo) 항목은 내보내지 않음', entries: S.entries.filter(e => e.source !== 'demo') };
}
function normalizeImported(obj) { // returns {entries, profile, errors}
  const errors = [];
  if (!obj || typeof obj !== 'object') return { entries: [], profile: null, errors: ['JSON 형식이 아닙니다'] };
  let entries = [], profile = null;
  if (obj.schema_version === 2 && Array.isArray(obj.entries)) { entries = obj.entries; profile = obj.profile ? { sex: obj.profile.sex, age: null, age_bracket: obj.profile.age_bracket } : null; }
  else if (obj.cur !== undefined || Array.isArray(obj.history)) { const S = migrateV1(obj); entries = S.entries; profile = S.profile; }
  else errors.push('알 수 없는 형식(schema_version 2 또는 v1 필요)');
  const ok = [];
  entries.forEach((e, i) => { const er = validateEntry(e); if (er.length) errors.push(`#${i + 1} ${e && e.id || ''}: ${er.slice(0, 4).join(', ')}`); else ok.push(e); });
  return { entries: ok, profile, errors, total: entries.length };
}
function mergeEntries(S, incoming, mode) {
  if (mode === 'replace') { const demo = []; S.entries = incoming.slice(); return { added: incoming.length, skipped: 0 }; }
  const have = new Set(S.entries.map(e => e.id)); let added = 0, skipped = 0;
  incoming.forEach(e => { if (have.has(e.id)) skipped++; else { S.entries.push(e); have.add(e.id); added++; } });
  return { added, skipped };
}

/* CSV: one row per pain point */
const CSV_COLS = ['entry_id', 'episode_id', 'kind', 'timestamp', 'weekday', 'local_hour', 'time_of_day', 'sex', 'age_bracket', 'point_no', 'region_id', 'side', 'view', 'layer', 'x', 'y', 'nrs',
  'character', 'onset', 'duration', 'time_of_day_pattern', 'point_symptoms', 'entry_symptoms', 'free_text', 'red_flags_fired', 'candidates_shown', 'kb_version',
  'ctx_recorded', 'ctx_sleep_poor', 'ctx_ate_recently', 'ctx_exercised', 'ctx_stress', 'ctx_menstrual_phase', 'ctx_medication_taken', 'ctx_medication_names',
  'followup_status', 'followup_visited', 'followup_department', 'followup_diagnosis_text', 'source'];
function csvCell(v) { if (v == null) return ''; const s = String(v); return /[",\n\r;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
function toCSV(entries) {
  const rows = [CSV_COLS.join(',')];
  entries.filter(e => e.source !== 'demo').slice().sort((a, b) => a.ts_ms - b.ts_ms).forEach(e => {
    const c = e.context, f = e.followup || {};
    (e.points.length ? e.points : [null]).forEach((p, i) => {
      const r = [e.id, e.episode_id, e.kind, e.ts, e.local.weekday, e.local.hour, e.local.time_of_day, e.sex, e.age_bracket, p ? i + 1 : '', p && p.region_id, p && p.side, p && p.view, p && p.layer, p && p.x, p && p.y, p && p.nrs,
        p && p.character.join('|'), p && p.onset, p && p.duration, p && p.time_of_day_pattern, p && p.symptoms.join('|'), e.symptoms.join('|'), e.free_text, e.red_flags_fired.join('|'),
        e.candidates_shown.map(x => x.id).join('|'), e.kb_version, c ? 1 : 0, c ? +c.sleep_poor : '', c ? +c.ate_recently : '', c ? +c.exercised : '', c ? +c.stress : '', c && c.menstrual_phase, c ? +c.medication_taken : '', c && c.medication_names,
        f.status, f.visited == null ? '' : +f.visited, f.department, f.diagnosis_text, e.source];
      rows.push(r.map(csvCell).join(','));
    });
  });
  return '\ufeff' + rows.join('\r\n') + '\r\n';
}

window.Store = { SCHEMA_VERSION, KEY, KEY_V1, BACKUP_V1, ENUM, LABEL, CTX_KEYS, CSV_COLS, uid, tzInfo, isoLocal, todOf, ageBracket, timeFields, blank, blankCur, blankContext, blankFollowup,
  toEntryPoint, fromEntryPoint, buildEntry, validateEntry, migrateV1, load, save, wipeAll, restoreSnap, exportPayload, normalizeImported, mergeEntries, toCSV };
})();
