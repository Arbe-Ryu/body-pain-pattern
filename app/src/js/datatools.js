/* datatools.js — export (JSON/CSV), import (JSON), demo data, reminder toggle, delete-all. Nothing leaves the device unless the user exports. */
(function () {
'use strict';
const P = window.P2C, { $, esc, S, UI, Store, KB } = P, L = Store.LABEL;
const stamp = () => { const d = new Date(); return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`; };
function download(name, text, mime) {
  const blob = new Blob([text], { type: mime }), url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1500);
}
const realCount = () => S.entries.filter(e => e.source !== 'demo').length;
function exportJSON() {
  if (!realCount()) return P.toast('내보낼 내 기록이 없어요 (예시 데이터는 내보내지 않아요)');
  download(`p2c-export-${stamp()}.json`, JSON.stringify(Store.exportPayload(S, { version: KB.meta.kb_version, commit: KB.meta.kb_commit }), null, 2), 'application/json'); P.toast('JSON 파일로 내보냈어요');
}
function exportCSV() {
  if (!realCount()) return P.toast('내보낼 내 기록이 없어요 (예시 데이터는 내보내지 않아요)');
  download(`p2c-export-${stamp()}.csv`, Store.toCSV(S.entries), 'text/csv;charset=utf-8'); P.toast('CSV 파일로 내보냈어요 (부위 1개 = 1행)');
}
function importFile(file) {
  const rd = new FileReader();
  rd.onerror = () => P.toast('파일을 읽지 못했어요');
  rd.onload = () => {
    let obj; try { obj = JSON.parse(String(rd.result).replace(/^\ufeff/, '')); } catch (e) { return P.toast('JSON 파일이 아니에요'); }
    const r = Store.normalizeImported(obj);
    if (!r.entries.length) return P.openSheet(`<div class="grab"></div><h2>가져올 수 없어요</h2><p class="small muted">${r.errors.slice(0, 5).map(esc).join('<br>') || '유효한 기록이 없어요'}</p><button class="btn block" data-close>닫기</button>`);
    const other = r.entries.filter(e => e.sex !== P.sex()).length, dup = r.entries.filter(e => S.entries.some(x => x.id === e.id)).length;
    P.openSheet(`<div class="grab"></div><h2>기록 가져오기</h2>
      <p class="small">파일에서 <b>${r.entries.length}건</b>을 확인했어요${r.errors.length ? ` (형식 오류 ${r.errors.length}건은 건너뜀)` : ''}.${dup ? `<br>이미 있는 기록 ${dup}건은 합치기에서 건너뛰어요.` : ''}${other ? `<br><span class="tiny">현재 선택한 몸 모델과 다른 성별 기록 ${other}건은 데이터로는 유지되지만 목록·패턴에는 보이지 않아요.</span>` : ''}</p>
      <div class="tiny">${r.entries.slice(0, 3).map(e => esc(P.fmtDate(e.ts_ms)) + ' ' + e.points.map(p => esc(P.regionLabel(p.region_id, p.side))).join(',')).join('<br>')}${r.entries.length > 3 ? '<br>…' : ''}</div>
      <div style="display:grid;gap:8px;margin-top:14px"><button class="btn primary" id="imMerge">합치기 (내 기록 유지 + 추가)</button><button class="btn danger" id="imReplace">내 기록을 이 파일로 덮어쓰기</button><button class="btn" data-close>취소</button></div>`);
    const apply = mode => {
      const demo = S.entries.filter(e => e.source === 'demo');
      const res = Store.mergeEntries(S, r.entries, mode); if (mode === 'replace') S.entries = S.entries.concat(demo.filter(d => !S.entries.some(x => x.id === d.id)));
      if (!S.profile && r.profile) S.profile = { sex: r.profile.sex, age: null, consent: false };
      S.entries.sort((a, b) => b.ts_ms - a.ts_ms); P.save(); P.closeSheet(); P.toast(`가져왔어요 · 추가 ${res.added}건${res.skipped ? ` · 중복 ${res.skipped}건 건너뜀` : ''}`); P.render();
    };
    $('#imMerge').onclick = () => apply('merge'); $('#imReplace').onclick = () => apply('replace');
  };
  rd.readAsText(file);
}

/* ---- demo data (clearly labelled, source:"demo", never exported) ---- */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function seedDemo() {
  if (!S.profile) S.profile = { sex: 'male', age: null, consent: false };
  const sx = P.sex(), r = rng(20261130), DAY = 86400000, now = Date.now();
  const rint = (a, b) => a + Math.floor(r() * (b - a + 1)), pick = a => a[Math.floor(r() * a.length)], chance = p => r() < p;
  const dept = pick => (P.specialties().includes(pick) ? pick : '기타');
  const ptOf = (rid, view, nrs, o) => {
    const g = P.geom(view).filter(x => x.id === rid); const gg = g[0]; const c = gg ? P.shapeCentroid(gg.shape) : [null, null];
    return Object.assign({ id: Store.uid(), region: rid, side: gg ? gg.side : 'M', view, layer: 'skin', x: c[0] == null ? null : Math.round(c[0] + rint(-6, 6)), y: c[1] == null ? null : Math.round(c[1] + rint(-6, 6)), nrs, qual: [], onset: null, duration: null, todUser: null, sym: [], fromText: false }, o);
  };
  const out = [];
  const ep = (daysAgo, spec) => { // spec: {n, gapDays[], hours[], mk(i, ctxFlags)->points, sym, ctxProb:{}, nrs[]}
    const id = Store.uid(); let prev = null, t = now - daysAgo * DAY;
    for (let i = 0; i < spec.n; i++) {
      const h = pick(spec.hours), d = new Date(t); d.setHours(h, rint(0, 59), 0, 0); const ms = Math.min(d.getTime(), now - 3600000);
      const ctx = Object.assign(Store.blankContext(), { sleep_poor: chance(spec.p.sleep || 0.3), ate_recently: chance(spec.p.ate || 0.1), exercised: chance(spec.p.ex || 0.15), stress: chance(spec.p.stress || 0.4) });
      if (sx === 'female' && spec.phase) ctx.menstrual_phase = spec.phase;
      let nrs = spec.nrs[Math.min(i, spec.nrs.length - 1)] + (ctx.stress ? 1 : 0) + (ctx.sleep_poor ? 1 : 0) - (ctx.exercised && spec.exHelp ? 1 : 0); nrs = Math.max(0, Math.min(10, nrs));
      ctx.medication_taken = nrs >= 6 && chance(0.6); ctx.medication_names = ctx.medication_taken ? pick(['타이레놀', '이부프로펜']) : '';
      const pts = spec.mk(i, nrs), cur = { points: pts, sym: spec.sym(i), text: '', matcher: null };
      const last = i === spec.n - 1;
      const status = i === 0 ? null : nrs < prev ? 'better' : nrs > prev ? 'worse' : 'same';
      const fu = { status: last && spec.resolved ? 'better' : status, visited: spec.visit && last ? true : null, department: spec.visit && last ? dept(spec.visit.dept) : null, diagnosis_text: spec.visit && last ? spec.visit.dx : null, updated_ms: ms };
      const e = P.entryFromCur(cur, { tsMs: ms, kind: i === 0 ? 'initial' : 'followup', episode_id: id, parent_id: i === 0 ? null : out[out.length - 1].id, context: ctx, followup: fu, source: 'demo', id: Store.uid() });
      out.push(e); prev = nrs; t += rint(spec.gap[0], spec.gap[1]) * DAY * 0.5 * 2;
    }
  };
  // A: recurring lower-back pain, evenings, stress/sleep-related; one visit
  [[54, 3], [40, 2], [26, 4], [13, 3], [4, 3]].forEach(([d, n], k) => ep(d, { n, gap: [0.6, 1.6], hours: [18, 19, 20, 21, 22, 10, 15], p: { stress: 0.6, sleep: 0.45 }, nrs: [4, 5, 3, 2], exHelp: true,
    mk: (i, nrs) => [ptOf('back_lumbar', 'back', nrs, { qual: ['dull', 'aching'], onset: 'days', duration: pick(['h6_24', 'd1_3']), todUser: pick(['evening', 'evening', 'afternoon']), sym: nrs >= 5 && chance(0.4) ? ['radiation_leg'] : [] })],
    sym: () => (chance(0.5) ? ['stiffness_after_rest'] : []), resolved: k < 4, visit: k === 2 ? { dept: '정형외과', dx: '요추 염좌' } : null }));
  // B: tension-type headaches, afternoons, stress
  [[47, 2], [31, 2], [17, 3], [6, 2]].forEach(([d, n]) => ep(d, { n, gap: [0.8, 1.4], hours: [13, 14, 15, 16, 17], p: { stress: 0.75, sleep: 0.4 }, nrs: [4, 3, 2],
    mk: (i, nrs) => [ptOf('head_global', 'front', nrs, { qual: ['pressure', 'dull'], onset: 'hours', duration: 'h1_6', todUser: 'afternoon', sym: ['headache'] })],
    sym: () => (chance(0.3) ? ['photophobia'] : []), resolved: true }));
  // C: umbilical -> right lower abdomen episode ~a week ago, resolved after visit
  ep(8, { n: 4, gap: [0.4, 0.9], hours: [20, 8, 14, 9], p: { stress: 0.2, sleep: 0.3, ate: 0.4 }, nrs: [4, 6, 3, 1],
    mk: (i, nrs) => [ptOf(i === 0 ? 'abd9_umbilical' : 'abd9_right_iliac', 'front', nrs, { qual: i === 0 ? ['dull'] : ['sharp'], onset: 'days', duration: 'd1_3', todUser: 'all_day' })],
    sym: i => (i > 0 ? ['nausea_vomiting', 'anorexia'] : ['nausea_vomiting']), resolved: true, visit: { dept: '소화기내과', dx: '급성 위장관염' } });
  if (sx === 'female') [[37, 2], [9, 2]].forEach(([d, n]) => ep(d, { n, gap: [0.8, 1.2], hours: [7, 8, 21, 22], p: { stress: 0.4, sleep: 0.3 }, nrs: [6, 4], phase: 'period',
    mk: (i, nrs) => [ptOf('abd9_hypogastric', 'front', nrs, { qual: ['colicky'], onset: 'hours', duration: 'h6_24', todUser: 'all_day', sym: ['dysmenorrhea'] })], sym: () => ['dysmenorrhea'], resolved: true }));
  S.entries = S.entries.filter(e => e.source !== 'demo').concat(out).sort((a, b) => b.ts_ms - a.ts_ms);
  P.save(); UI.patRegion = null; P.toast(`예시 데이터 ${out.length}건을 넣었어요 (내 기록 아님)`, 3200); P.go('pattern');
}
function removeDemo() { const n = S.entries.filter(e => e.source === 'demo').length; S.entries = S.entries.filter(e => e.source !== 'demo'); P.save(); UI.patRegion = null; P.toast(`예시 데이터 ${n}건을 삭제했어요`); P.render(); }
function wipeAll() {
  const snap = Store.wipeAll(); Object.assign(S, Store.blank()); UI.tab = 'start'; UI.rc = null; P.render();
  P.toast('모든 데이터를 삭제했어요', 6000, { label: '되돌리기', fn: () => { Store.restoreSnap(snap); Object.assign(S, Store.load()); UI.tab = 'history'; P.render(); } });
}
function dataToolsHtml() {
  const hasDemo = S.entries.some(e => e.source === 'demo'), n = realCount();
  return `<section class="datatools"><h3>내 데이터</h3><p class="tiny">모든 기록은 이 기기 브라우저에만 저장돼요. 내보내기를 누르기 전에는 어디로도 나가지 않아요. 저장 형식 v${Store.SCHEMA_VERSION} · 내 기록 ${n}건</p>
    <div class="dt-grid"><button class="btn" data-dt="json">JSON 내보내기</button><button class="btn" data-dt="csv">CSV 내보내기</button><button class="btn" data-dt="import">JSON 가져오기</button></div>
    <input type="file" id="impFile" accept=".json,application/json" hidden>
    <div class="dt-demo">${hasDemo ? '<button class="btn" data-dt="rmdemo">예시 데이터 삭제</button>' : '<button class="btn" data-dt="demo">예시 데이터로 보기</button>'}<span class="tiny">예시 데이터는 화면 확인용 가짜 기록이며 내보내기에 포함되지 않아요.</span></div>
    <label class="check" style="margin:12px 0 4px"><input type="checkbox" id="remToggle" ${S.settings.reminder === false ? '' : 'checked'}><span>아직 아픈 통증이 있으면, 앱을 열 때 24시간 넘게 기록이 없으면 다시 체크하라고 알려주기 <span class="tiny">(앱 안에서만 · 푸시 알림 아님)</span></span></label>
    <button class="btn danger block" data-dt="wipe" style="margin-top:10px">모든 데이터 삭제</button><p class="tiny" style="text-align:center;margin-top:6px">한 번 누르면 이 기기의 기록·입력·설정이 모두 지워져요(6초 안에 되돌리기 가능).</p></section>`;
}
function bindDataTools() {
  const root = document.querySelector('.datatools'); if (!root) return;
  root.querySelectorAll('[data-dt]').forEach(b => b.onclick = () => ({ json: exportJSON, csv: exportCSV, import: () => $('#impFile').click(), demo: seedDemo, rmdemo: removeDemo, wipe: wipeAll })[b.dataset.dt]());
  $('#impFile').onchange = e => { const f = e.target.files[0]; if (f) importFile(f); e.target.value = ''; };
  $('#remToggle').onchange = e => { S.settings.reminder = e.target.checked; P.save(); };
  const rd = document.querySelector('[data-rmdemo]'); if (rd) rd.onclick = removeDemo;
}
Object.assign(P, { dataToolsHtml, bindDataTools, seedDemo, removeDemo, exportJSON, exportCSV, importFile, wipeAll });
})();
