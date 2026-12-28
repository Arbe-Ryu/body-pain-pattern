/* forms.js — shared small forms: context ticks, follow-up (경과) form, save sheet. */
(function () {
'use strict';
const P = window.P2C, { $, esc, Store } = P, L = Store.LABEL;
const specialties = () => [...new Set(P.KB.cards.flatMap(c => c.spec))].sort((a, b) => a.localeCompare(b, 'ko')).concat(['기타']);

/* context ticks (optional). ctx object is mutated in place. */
function ctxFormHtml(ctx, idp) {
  idp = idp || 'cx';
  const female = P.sex() === 'female';
  return `<div class="ctxform" id="${idp}">
    <div class="chips">${Store.CTX_KEYS.map(k => `<button type="button" class="chip ${ctx[k] ? 'on' : ''}" data-cx="${k}">${esc(L.ctx[k])}</button>`).join('')}</div>
    <div class="medrow" ${ctx.medication_taken ? '' : 'hidden'}><input type="text" data-cxmed placeholder="복용한 약 이름(선택, 예: 타이레놀)" maxlength="80" value="${esc(ctx.medication_names || '')}"></div>
    ${female ? `<div class="lab">월경 주기 <span class="tiny">· 선택</span></div><div class="chips">${Object.entries(L.menstrual).map(([k, v]) => `<button type="button" class="chip ${ctx.menstrual_phase === k ? 'on' : ''}" data-cxm="${k}">${v}</button>`).join('')}</div>` : ''}
    <div class="tiny" style="margin-top:6px">기록 당시 상황을 체크해 두면 나중에 패턴 화면에서 “있을 때/없을 때” 개수를 비교해 볼 수 있어요. (원인을 단정하지 않아요)</div></div>`;
}
function bindCtxForm(ctx, idp) {
  const root = $('#' + (idp || 'cx')); if (!root) return;
  root.querySelectorAll('[data-cx]').forEach(b => b.onclick = () => { const k = b.dataset.cx; ctx[k] = !ctx[k]; b.classList.toggle('on', ctx[k]); if (k === 'medication_taken') root.querySelector('.medrow').hidden = !ctx[k]; });
  root.querySelectorAll('[data-cxm]').forEach(b => b.onclick = () => { ctx.menstrual_phase = ctx.menstrual_phase === b.dataset.cxm ? null : b.dataset.cxm; root.querySelectorAll('[data-cxm]').forEach(x => x.classList.toggle('on', x.dataset.cxm === ctx.menstrual_phase)); });
  const mi = root.querySelector('[data-cxmed]'); if (mi) mi.oninput = () => { ctx.medication_names = mi.value; };
}

/* follow-up (status / visit / department / doctor's diagnosis). fu mutated in place. */
function fuFormHtml(fu, idp, opts) {
  idp = idp || 'fu'; opts = opts || {};
  return `<div class="fuform" id="${idp}">
    ${opts.noStatus ? '' : `<div class="lab">지금 상태는 이전보다 어떤가요</div><div class="seg3">${Object.entries(L.status).map(([k, v]) => `<button type="button" class="${fu.status === k ? 'on ' + k : ''}" data-fus="${k}">${v}</button>`).join('')}</div>`}
    <div class="lab">병원에 다녀왔나요</div>
    <div class="seg3 two"><button type="button" class="${fu.visited === true ? 'on' : ''}" data-fuv="1">다녀왔어요</button><button type="button" class="${fu.visited === false ? 'on' : ''}" data-fuv="0">아직 안 갔어요</button></div>
    <div class="fuvisit" ${fu.visited ? '' : 'hidden'}>
      <div class="lab">진료과 <span class="tiny">· 선택</span></div>
      <div class="chips">${specialties().map(s => `<button type="button" class="chip ${fu.department === s ? 'on' : ''}" data-fud="${esc(s)}">${esc(s)}</button>`).join('')}</div>
      <div class="lab">의사가 알려준 진단명 <span class="tiny">· 선택 · 나중에 분석의 “정답” 기록이 돼요</span></div>
      <input type="text" data-fudx maxlength="60" placeholder="예) 급성 충수염, 요추 염좌" value="${esc(fu.diagnosis_text || '')}">
    </div></div>`;
}
function bindFuForm(fu, idp) {
  const root = $('#' + (idp || 'fu')); if (!root) return;
  root.querySelectorAll('[data-fus]').forEach(b => b.onclick = () => { fu.status = fu.status === b.dataset.fus ? null : b.dataset.fus; root.querySelectorAll('[data-fus]').forEach(x => { const on = x.dataset.fus === fu.status; x.className = on ? 'on ' + x.dataset.fus : ''; }); });
  root.querySelectorAll('[data-fuv]').forEach(b => b.onclick = () => { const v = b.dataset.fuv === '1'; fu.visited = fu.visited === v ? null : v; root.querySelectorAll('[data-fuv]').forEach(x => x.classList.toggle('on', (x.dataset.fuv === '1') === fu.visited && fu.visited !== null)); root.querySelector('.fuvisit').hidden = !fu.visited; if (!fu.visited) { fu.department = null; } });
  root.querySelectorAll('[data-fud]').forEach(b => b.onclick = () => { fu.department = fu.department === b.dataset.fud ? null : b.dataset.fud; root.querySelectorAll('[data-fud]').forEach(x => x.classList.toggle('on', x.dataset.fud === fu.department)); });
  const dx = root.querySelector('[data-fudx]'); if (dx) dx.oninput = () => { fu.diagnosis_text = dx.value.trim() || null; };
}

/* sheet: edit follow-up of an existing entry ("경과 기록") */
function openFollowupSheet(entry) {
  const fu = Object.assign(Store.blankFollowup(), entry.followup || {});
  P.openSheet(`<div class="grab"></div><h2>경과 기록</h2><p class="tiny">${esc(P.fmtDate(entry.ts_ms))} 기록 · ${entry.points.map(p => esc(P.regionLabel(p.region_id, p.side))).join(', ')}</p>
    ${fuFormHtml(fu, 'fuS')}
    <div style="display:flex;gap:8px;margin-top:16px"><button class="btn" id="fuCancel" style="flex:1">취소</button><button class="btn primary" id="fuOk" style="flex:2">저장</button></div>`);
  bindFuForm(fu, 'fuS');
  $('#fuCancel').onclick = P.closeSheet;
  $('#fuOk').onclick = () => { fu.updated_ms = Date.now(); entry.followup = fu; P.save(); P.closeSheet(); P.toast('경과를 기록했어요'); P.render(); };
}

/* sheet: save current result as an entry (initial) with optional context */
function openSaveSheet(R) {
  const ctx = Store.blankContext(); let useCtx = false;
  P.openSheet(`<div class="grab"></div><h2>이 기록 저장</h2>
    <p class="tiny">이 기기에만 저장돼요. 나중에 ‘패턴’ 화면에서 모아 볼 수 있어요.</p>
    <details id="ctxD"><summary>기록 당시 상황 체크 (선택)</summary>${ctxFormHtml(ctx, 'cxS')}</details>
    <div class="lab" style="margin-top:14px">이미 병원에 다녀왔다면 (선택)</div>
    <details><summary>진료과·진단명 입력</summary>${fuFormHtml(Store.blankFollowup(), 'fuN', { noStatus: true })}</details>
    <div style="display:flex;gap:8px;margin-top:16px"><button class="btn" id="svCancel" style="flex:1">취소</button><button class="btn primary" id="svOk" style="flex:2">저장하기</button></div>`);
  const fu = Store.blankFollowup();
  bindCtxForm(ctx, 'cxS'); bindFuForm(fu, 'fuN');
  $('#ctxD').addEventListener('toggle', () => { useCtx = true; });
  $('#svCancel').onclick = P.closeSheet;
  $('#svOk').onclick = () => {
    const touched = Store.CTX_KEYS.some(k => ctx[k]) || ctx.menstrual_phase;
    const e = P.entryFromCur(P.S.cur, { kind: 'initial', context: touched ? ctx : (useCtx ? ctx : null), followup: fu.visited != null || fu.diagnosis_text ? Object.assign(fu, { updated_ms: Date.now() }) : null });
    P.S.entries.unshift(e); P.S.cur = Store.blankCur(); P.UI.sel = null; P.UI.textExt = null; P.save(); P.closeSheet(); P.toast('기록에 저장했어요 (이 기기에만 저장)'); P.go('history');
  };
}
Object.assign(P, { ctxFormHtml, bindCtxForm, fuFormHtml, bindFuForm, openFollowupSheet, openSaveSheet, specialties });
})();
