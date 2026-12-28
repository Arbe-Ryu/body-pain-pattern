/* recheck.js — quick follow-up ("다시 체크") flow and the in-app daily check-in prompt. */
(function () {
'use strict';
const P = window.P2C, { $, esc, S, UI, Store } = P, L = Store.LABEL, A = window.Analysis;
const DAY = 86400000;

function episodeLatest(entryId) {
  const e = S.entries.find(x => x.id === entryId); if (!e) return null;
  return S.entries.filter(x => x.episode_id === e.episode_id).sort((a, b) => b.ts_ms - a.ts_ms)[0];
}
function startRecheck(entryId) {
  const base = episodeLatest(entryId); if (!base) return;
  UI.rc = { base: base.id, episode_id: base.episode_id, parent_id: base.id,
    cur: { points: base.points.map(p => Object.assign(Store.fromEntryPoint(p), { id: Store.uid() })), sym: [], text: '', matcher: null },
    prev: Object.fromEntries(base.points.map(p => [p.region_id + p.side, p.nrs])),
    sym: new Set(base.symptoms), ctx: Store.blankContext(), fu: Store.blankFollowup() };
  P.go('recheck');
}
function renderRecheck() {
  const R = UI.rc; if (!R) return P.go('history');
  const base = S.entries.find(e => e.id === R.base);
  const allSym = Object.keys(P.KB.vocab.symptoms).filter(id => P.allowSex(P.KB.vocab.symptoms[id].sex));
  const chip = id => `<button class="chip ${R.sym.has(id) ? 'on' : ''}" data-rs="${id}">${esc(P.symKo(id))}</button>`;
  const prior = [...R.sym].filter(id => P.KB.vocab.symptoms[id]);
  $('#view').innerHTML = `<section class="sec rc"><div class="eyebrow">RE-CHECK</div><h1 style="font-size:22px">다시 체크</h1>
    <p class="small muted">이전 기록(${esc(P.fmtDate(base.ts_ms))})과 같은 부위예요. <b>지금 강도</b>만 맞춰 주세요.</p>
    ${R.cur.points.map((p, i) => `<div class="card rcp"><div class="row"><b>${esc(P.regionLabel(p.region, p.side))}</b><span class="tiny">이전 ${R.prev[p.region + p.side] == null ? '-' : R.prev[p.region + p.side]}/10</span></div>
      <div class="nrs"><input type="range" min="0" max="10" step="1" data-rn="${i}" value="${p.nrs == null ? 0 : p.nrs}"><b id="rnv${i}">${p.nrs == null ? 0 : p.nrs}<small>/10</small></b></div>
      <div class="row"><button class="mini" data-rzero="${i}">이제 안 아파요(0)</button><span class="tiny">0 없음 · 10 극심</span></div></div>`).join('')}
    <div class="lab">이전보다 어떤가요 <span class="tiny">(필수)</span></div>
    <div class="seg3">${Object.entries(L.status).map(([k, v]) => `<button class="${R.fu.status === k ? 'on ' + k : ''}" data-rst="${k}">${v}</button>`).join('')}</div>
    <div class="lab">지금 있는 증상 <span class="tiny">· 이전 기록 증상이 미리 선택돼 있어요</span></div>
    <div class="chips" id="rsyms">${prior.map(chip).join('') || '<span class="tiny">이전 기록에 증상이 없어요</span>'}</div>
    <details><summary>다른 증상 더 보기</summary><div class="chips" style="margin-top:8px">${allSym.filter(id => !prior.includes(id)).map(chip).join('')}</div></details>
    <details><summary>기록 당시 상황 체크 (선택)</summary>${P.ctxFormHtml(R.ctx, 'cxR')}</details>
    <details><summary>병원에 다녀왔다면 (선택)</summary>${P.fuFormHtml(R.fu, 'fuR', { noStatus: true })}</details>
    <div style="display:flex;gap:8px;margin-top:18px"><button class="btn" id="rcCancel" style="flex:1">취소</button><button class="btn primary" id="rcSave" style="flex:2" ${R.fu.status ? '' : 'disabled'}>이 체크 저장</button></div></section>`;
  document.querySelectorAll('[data-rn]').forEach(inp => inp.oninput = () => { const i = +inp.dataset.rn; R.cur.points[i].nrs = +inp.value; $('#rnv' + i).innerHTML = `${inp.value}<small>/10</small>`; });
  document.querySelectorAll('[data-rzero]').forEach(b => b.onclick = () => { const i = +b.dataset.rzero; R.cur.points[i].nrs = 0; renderRecheck(); });
  document.querySelectorAll('[data-rst]').forEach(b => b.onclick = () => { R.fu.status = b.dataset.rst; renderRecheck(); });
  document.querySelectorAll('[data-rs]').forEach(b => b.onclick = () => { const id = b.dataset.rs; R.sym.has(id) ? R.sym.delete(id) : R.sym.add(id); b.classList.toggle('on'); });
  P.bindCtxForm(R.ctx, 'cxR'); P.bindFuForm(R.fu, 'fuR');
  $('#rcCancel').onclick = () => { UI.rc = null; P.go('history'); };
  $('#rcSave').onclick = () => saveRecheck();
  // nrs null -> 0 default for untouched sliders
  R.cur.points.forEach(p => { if (p.nrs == null) p.nrs = 0; });
}
function saveRecheck() {
  const R = UI.rc, cur = { points: R.cur.points, sym: [...R.sym], text: '', matcher: null };
  const touchedCtx = Store.CTX_KEYS.some(k => R.ctx[k]) || R.ctx.menstrual_phase;
  const fu = Object.assign({}, R.fu, { updated_ms: Date.now() });
  const e = P.entryFromCur(cur, { kind: 'followup', episode_id: R.episode_id, parent_id: R.parent_id, context: touchedCtx ? R.ctx : null, followup: fu });
  S.entries.unshift(e); UI.rc = null; P.save();
  if (e.red_flags_fired.length) {
    P.openSheet(`<div class="grab"></div><div class="emerg" style="margin:0" role="alert"><h2><span class="siren">!</span>응급 신호가 확인됐어요</h2><p style="margin:4px 0;font-size:14px;color:#FEE2E2">지금 바로 <b>119</b>에 전화하거나 <b>가까운 응급실</b>로 가세요.</p>
      <div class="acts"><a class="call" href="tel:119">119 전화</a><a class="er" href="https://www.e-gen.or.kr/egen/search_emergency_room.do" target="_blank" rel="noopener">응급실 찾기</a></div>
      ${e.red_flags_fired.map(id => `<div class="rule"><b>${esc(P.ruleName(id))}</b><br>${esc((P.KB.rules.find(r => r.id === id) || {}).msg || '')}</div>`).join('')}</div>
      <button class="btn block" id="rcOk" style="margin-top:12px">확인</button>`);
    $('#rcOk').onclick = P.closeSheet;
  } else P.toast('다시 체크를 저장했어요');
  P.go('history');
}

/* ---- daily check-in prompt (in-app only; shown when opening the app) ---- */
function ongoing() {
  const mine = S.entries.filter(e => e.sex === P.sex() && e.source !== 'demo');
  if (!mine.length) return null;
  const last = mine.reduce((a, b) => b.ts_ms > a.ts_ms ? b : a);
  const eps = A.episodes(mine).filter(ep => { const l = mine.filter(e => e.episode_id === ep.id).sort((a, b) => b.ts_ms - a.ts_ms)[0]; return !(l.followup && l.followup.status === 'better') && (A.entryMax(l) == null || A.entryMax(l) > 0); });
  if (!eps.length) return null;
  const ep = eps[0], latest = mine.filter(e => e.episode_id === ep.id).sort((a, b) => b.ts_ms - a.ts_ms)[0];
  return { last, latest, ep };
}
function banner() {
  const el = $('#banner'); el.innerHTML = '';
  if (!S.profile || !S.profile.sex || !S.profile.consent || UI.tab === 'start' || UI.tab === 'recheck') return;
  if (S.settings.reminder === false || (S.settings.snooze_until || 0) > Date.now()) return;
  const o = ongoing(); if (!o || Date.now() - o.last.ts_ms < DAY) return;
  const hrs = Math.floor((Date.now() - o.last.ts_ms) / 3600000);
  el.innerHTML = `<div class="checkin" role="status"><div><b>오늘 상태는 어떤가요?</b><div class="tiny">마지막 기록이 ${hrs >= 48 ? Math.floor(hrs / 24) + '일' : hrs + '시간'} 전이에요. 아직 아프다면 1분이면 다시 체크할 수 있어요.</div></div>
    <div class="ci-act"><button class="mini pri" data-ci="re">다시 체크</button><button class="mini" data-ci="better">나아졌어요</button><button class="mini dim" data-ci="skip">오늘은 건너뛰기</button></div></div>`;
  el.querySelectorAll('[data-ci]').forEach(b => b.onclick = () => {
    const k = b.dataset.ci;
    if (k === 're') return startRecheck(o.latest.id);
    if (k === 'better') { o.latest.followup = Object.assign(Store.blankFollowup(), o.latest.followup, { status: 'better', updated_ms: Date.now() }); S.settings.snooze_until = 0; P.save(); P.toast('나아졌다고 기록했어요'); return P.render(); }
    S.settings.snooze_until = Date.now() + DAY; P.save(); el.innerHTML = '';
  });
}
P.registerView('recheck', renderRecheck); P.registerView('banner', banner);
Object.assign(P, { startRecheck, ongoing });
})();
