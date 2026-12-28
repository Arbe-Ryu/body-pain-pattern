/* history.js — 기록 tab: body heat-map, timeline of entries, per-entry actions (다시 체크 / 경과 기록 / 삭제). */
(function () {
'use strict';
const P = window.P2C, { $, esc, S, UI, Store } = P, L = Store.LABEL;
const fuLine = e => {
  const f = e.followup || {}; const bits = [];
  if (f.status) bits.push(`<span class="st ${f.status}">${L.status[f.status]}</span>`);
  if (f.visited) bits.push(`병원 방문${f.department ? ' · ' + esc(f.department) : ''}`); else if (f.visited === false) bits.push('병원 안 감');
  if (f.diagnosis_text) bits.push(`의사 진단명: <b>${esc(f.diagnosis_text)}</b>`);
  return bits.length ? `<div class="small fu">${bits.join(' · ')}</div>` : '';
};
function entryHtml(e) {
  const demo = e.source === 'demo';
  return `<div class="ent ${e.red_flags_fired.length ? 'rf' : ''} ${e.kind === 'followup' ? 'fup' : ''}">
    <div class="row"><span class="date">${P.fmtDate(e.ts_ms)}${e.kind === 'followup' ? ' <span class="kindtag">재체크</span>' : ''}${demo ? ' <span class="kindtag demo">예시</span>' : ''}</span></div>
    <div class="small">${e.points.map(p => `${esc(P.regionLabel(p.region_id, p.side))}${p.nrs == null ? '' : ' <b>' + p.nrs + '</b>'}`).join(' · ')}</div>
    ${e.red_flags_fired.length ? `<div class="tiny" style="color:#FCA5A5">응급 신호: ${e.red_flags_fired.map(id => esc(P.ruleName(id))).join(', ')}</div>` : ''}
    ${e.candidates_shown.length ? `<div class="tiny">당시 후보: ${e.candidates_shown.slice(0, 3).map(c => esc(P.cardName(c.id))).join(', ')}</div>` : ''}
    ${fuLine(e)}
    <div class="eact"><button class="mini" data-recheck="${e.id}">다시 체크</button><button class="mini" data-fu="${e.id}">경과 기록</button><button class="mini dim" data-delh="${e.id}">삭제</button></div></div>`;
}
function renderHistory() {
  const H = P.myEntries(), v = UI.hview;
  const all = H.flatMap(h => h.points.filter(p => p.view === v && p.x != null).map(p => ({ p, ts: h.ts_ms })));
  const heat = `<defs>${[0, 1, 2].map(i => `<radialGradient id="hg${i}"><stop offset="0" stop-color="${['#FBBF24', '#F97316', '#EF4444'][i]}" stop-opacity=".85"/><stop offset="1" stop-color="${['#FBBF24', '#F97316', '#EF4444'][i]}" stop-opacity="0"/></radialGradient>`).join('')}</defs>` +
    all.map(({ p }) => `<circle cx="${p.x}" cy="${p.y}" r="${34 + (p.nrs || 3) * 3}" fill="url(#hg${p.nrs == null ? 0 : p.nrs >= 7 ? 2 : p.nrs >= 4 ? 1 : 0})"/>`).join('');
  const rc = {}; H.forEach(h => h.points.forEach(p => { const k = P.regionLabel(p.region_id, p.side); rc[k] = (rc[k] || 0) + 1; }));
  const top = Object.entries(rc).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const hasDemo = S.entries.some(e => e.source === 'demo');
  $('#view').innerHTML = `<div class="histgrid">
    <div class="hcol-a"><section class="sec" style="padding-bottom:4px"><div class="eyebrow">HISTORY</div><h1 style="font-size:22px">나의 통증 기록</h1>
      <p class="tiny">기록은 이 기기 브라우저(localStorage)에만 있어요. 서버 전송 없음.</p>${hasDemo ? '<div class="demobar">예시 데이터가 들어 있어요 (내 기록이 아님) <button class="mini" data-rmdemo>예시 삭제</button></div>' : ''}</section>
      <div class="toolbar" style="padding-top:0"><div class="seg"><button data-hv="front" class="${v === 'front' ? 'on' : ''}">앞면</button><button data-hv="back" class="${v === 'back' ? 'on' : ''}">뒷면</button></div><div class="tiny">기록 ${H.length}건 · 표시 ${all.length}곳</div></div>
      <div class="stagewrap hwrap">${P.bodyStage(v, 'skin', { id: 'hstage', svg: heat })}</div>
      <div class="legend"><span>약</span><div class="bar"></div><span>강</span></div>
      ${top.length ? `<div class="sec" style="padding-bottom:0"><div class="lab" style="margin-top:0">자주 아픈 부위</div><div class="chips">${top.map(([k, n]) => `<span class="chip">${esc(k)} · ${n}회</span>`).join('')}</div></div>` : ''}</div>
    <div class="hcol-b"><div class="tl">${H.length ? H.map(entryHtml).join('') : '<div class="empty small">저장된 기록이 없어요. 결과 화면에서 “이 기록 저장”을 누르거나, 아래 “예시 데이터로 보기”로 화면을 먼저 살펴보세요.</div>'}</div>
      ${P.dataToolsHtml ? P.dataToolsHtml() : ''}</div></div>`;
  document.querySelectorAll('[data-hv]').forEach(b => b.onclick = () => { UI.hview = b.dataset.hv; renderHistory(); });
  document.querySelectorAll('[data-delh]').forEach(b => b.onclick = () => { S.entries = S.entries.filter(h => h.id !== b.dataset.delh); P.save(); P.render(); });
  document.querySelectorAll('[data-recheck]').forEach(b => b.onclick = () => P.startRecheck(b.dataset.recheck));
  document.querySelectorAll('[data-fu]').forEach(b => b.onclick = () => P.openFollowupSheet(S.entries.find(e => e.id === b.dataset.fu)));
  if (P.bindDataTools) P.bindDataTools();
}
P.registerView('history', renderHistory);
})();
