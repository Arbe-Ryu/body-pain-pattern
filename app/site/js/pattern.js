/* pattern.js — 패턴 tab: descriptive statistics of the user's own records (no diagnosis, no causal claims). */
(function () {
'use strict';
const P = window.P2C, { $, esc, S, UI, Store } = P, A = window.Analysis, C = window.Charts, L = Store.LABEL;
const f1 = v => v == null ? '-' : (Math.round(v * 10) / 10).toFixed(1);
const dstr = ms => { const d = new Date(ms); return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`; };
const card = (title, body, sub, cls) => `<section class="pcard ${cls || ''}"><h3>${title}</h3>${sub ? `<div class="tiny psub">${sub}</div>` : ''}${body}</section>`;

function renderPattern() {
  const E = P.myEntries(), demo = S.entries.some(e => e.source === 'demo' && e.sex === P.sex());
  if (!E.length) {
    $('#view').innerHTML = `<section class="sec"><div class="eyebrow">PATTERN</div><h1 style="font-size:22px">패턴 보기</h1>
      <p class="small muted">기록이 쌓이면 부위별 빈도, 시간대·요일, 함께 나타난 증상, 경과를 한눈에 볼 수 있어요.</p>
      <div class="card" style="margin:14px 0"><b>아직 기록이 없어요</b><p class="tiny">몸에 통증을 표시하고 “이 기록 저장”을 누르면 여기에 쌓여요. 화면이 어떻게 보이는지 먼저 확인하고 싶다면 예시 데이터를 불러오세요.</p>
      <button class="btn primary block" id="seedP">예시 데이터로 보기</button></div></section>`;
    $('#seedP').onclick = () => P.seedDemo();
    return;
  }
  const sm = A.summary(E), tr = A.trend(E), regs = A.regionStats(E), eps = A.episodes(E), fu = A.followupStats(E), cs = A.contextStats(E, Store.CTX_KEYS), fc = A.flagsAndCands(E);
  const label = id => P.regionLabel(id, 'M');
  const selR = UI.patRegion && regs.some(r => r.region_id === UI.patRegion) ? UI.patRegion : null;
  const trendTxt = tr.delta == null ? `<span class="tiny">비교하려면 최근 7일과 그 이전 7일 모두 기록이 필요해요 (최근 ${tr.nRecent}건 · 이전 ${tr.nPrev}건)</span>`
    : `최근 7일 평균 최고강도 <b>${f1(tr.recent)}</b> (${tr.nRecent}건) · 이전 7일 <b>${f1(tr.prev)}</b> (${tr.nPrev}건) → <b>${tr.delta > 0.4 ? '▲ 높아짐' : tr.delta < -0.4 ? '▼ 낮아짐' : '– 비슷'}</b>`;
  const series = A.series(E, selR);
  const tod = A.todDist(E).map(x => ({ label: L.tod[x.k].replace(/\(.*\)/, ''), n: x.n })), todSub = A.todDist(E).map(x => ({ label: L.tod[x.k].match(/\((.*)\)/)[1], n: 0 }));
  const wd = A.weekdayDist(E).map(x => ({ label: '일월화수목금토'[x.k], n: x.n }));
  const todU = A.todUserDist(E).filter(x => x.n).map(x => ({ label: L.todPattern[x.k], n: x.n }));
  const sc = A.symptomCounts(E).slice(0, 8).map(x => ({ label: P.symKo(x.k), n: x.n })), pairs = A.symptomPairs(E, 4);
  const rsym = selR ? A.regionSymptoms(E, selR, 4) : [];
  const dur = A.durationDist(E).filter(x => x.n).map(x => ({ label: L.duration[x.k], n: x.n }));
  const epDays = eps.filter(e => e.n > 1).map(e => e.days);
  const ctxRows = cs.flags.filter(x => x.withN > 0).map(x => `<div class="crow"><div class="cl2">${esc(L.ctx[x.k])}</div><div class="cv"><span class="cw">있을 때 <b>${x.withN}</b>회 · 평균 ${f1(x.withMean)}</span><span class="cwo">없을 때 <b>${x.withoutN}</b>회 · 평균 ${f1(x.withoutMean)}</span>${x.withN < 5 || x.withoutN < 5 ? '<span class="few">표본 적음</span>' : ''}</div></div>`).join('');
  const phases = cs.phases.map(x => `<span class="chip">${esc(L.menstrual[x.k])} ${x.n}회 · 평균 ${f1(x.mean)}</span>`).join('');
  const outcome = [['better', '나아짐'], ['same', '비슷'], ['worse', '악화']].map(([k, v]) => ({ label: v, n: fu.status[k] || 0, color: k === 'better' ? '#2DD4BF' : k === 'worse' ? '#EF4444' : '#FBBF24' }));
  $('#view').innerHTML = `<div class="patwrap"><section class="sec" style="padding-bottom:6px"><div class="eyebrow">PATTERN</div><h1 style="font-size:22px">내 통증 패턴</h1>
    <div class="descnote"><b>기술 통계(요약)입니다.</b> 진단이 아니며, 함께 나타난 항목이 원인이라는 뜻도 아니에요. 진료 때 보여 드릴 참고 자료로 사용하세요.</div>
    ${demo ? '<div class="demobar">예시 데이터가 포함돼 있어요 <button class="mini" data-rmdemo>예시 삭제</button></div>' : ''}</section>
    <div class="patgrid">
    ${card('요약', `<div class="kpis"><div><b>${sm.entries}</b><span>기록</span></div><div><b>${sm.episodes}</b><span>통증 에피소드</span></div><div><b>${sm.points}</b><span>표시한 부위</span></div><div><b>${Math.max(1, Math.round(sm.spanDays))}</b><span>일 간</span></div></div>
      <div class="small" style="margin-top:8px">${dstr(sm.first)} ~ ${dstr(sm.last)}</div><div class="small" style="margin-top:6px">${trendTxt}</div>`, '', 'span2')}
    ${card('강도 추이', `<div class="chips pchips"><button class="chip ${selR ? '' : 'on'}" data-preg="">전체</button>${regs.slice(0, 6).map(r => `<button class="chip ${selR === r.region_id ? 'on' : ''}" data-preg="${r.region_id}">${esc(label(r.region_id))}</button>`).join('')}</div>
      ${C.line(selR ? series : A.dailySeries(E).map(d => ({ t: d.t, v: d.v })), { label: '통증 강도 추이' })}
      <div class="tiny">${selR ? `${esc(label(selR))}: 기록별 평균 NRS` : '하루 중 가장 높았던 NRS의 평균'} · 점 색은 강도 · 청록 선은 최근 3회 이동평균${selR && rsym.length ? `<br>이 부위 기록에서 자주 함께 있던 증상: ${rsym.map(x => esc(P.symKo(x.k)) + ' ' + x.n + '회').join(', ')}` : ''}</div>`, '', 'span2')}
    ${card('부위별 빈도', C.rows(regs.slice(0, 8).map(r => ({ label: label(r.region_id), n: r.n, sub: `평균 ${f1(r.mean)}` })), { unit: '회' }), '많이 표시한 순서 · 평균은 NRS')}
    ${card('시간대·요일', `<div class="lab0">기록한 시간대</div>${C.cols(tod)}<div class="lab0">기록한 요일</div>${C.cols(wd)}${todU.length ? `<div class="lab0">내가 고른 “주로 아픈 시간대”</div>${C.rows(todU)}` : ''}`, '기록 시각 기준 (통증이 시작된 시각이 아님)')}
    ${card('함께 나타난 증상', `${C.rows(sc, { unit: '회' })}${pairs.length ? `<div class="lab0">자주 같이 체크된 쌍 (2회 이상)</div>${pairs.map(p => `<div class="pair"><span>${esc(P.symKo(p.a))}</span> + <span>${esc(P.symKo(p.b))}</span><b>${p.n}회</b></div>`).join('')}` : ''}`, '기록 안에서 체크된 횟수')}
    ${card('상황 체크 비교', cs.recorded ? `${ctxRows || '<div class="tiny">체크된 항목이 아직 없어요</div>'}${phases ? `<div class="lab0">월경 주기별</div><div class="chips">${phases}</div>` : ''}` : '<div class="tiny">기록할 때 “기록 당시 상황 체크”를 열어 두면 여기에 비교가 나타나요.</div>', `상황이 기록된 ${cs.recorded}건 기준 · 숫자는 개수와 평균 최고 NRS일 뿐 원인을 뜻하지 않아요`)}
    ${card('에피소드 기간', `${eps.length ? `<div class="small">한 에피소드 = 같은 통증을 ‘다시 체크’로 이어 기록한 묶음</div><div class="eplist">${eps.slice(0, 6).map(e => `<div class="ep"><div><b>${esc(e.regions.slice(0, 2).map(label).join(' · '))}</b><div class="tiny">${dstr(e.start)}${e.n > 1 ? ' → ' + dstr(e.end) : ''} · ${e.n}회 기록</div></div><div class="epv">${e.n > 1 ? `${f1(e.days)}일` : '1회'}<small>최고 ${e.peak < 0 ? '-' : e.peak}${e.n > 1 ? ' → 마지막 ' + (e.lastMax == null ? '-' : e.lastMax) : ''}</small></div></div>`).join('')}</div>${epDays.length ? `<div class="small" style="margin-top:6px">이어 기록한 에피소드 기간 중앙값 <b>${f1(A.median(epDays))}일</b> (${epDays.length}건)</div>` : ''}` : ''}${dur.length ? `<div class="lab0">내가 고른 통증 지속 시간</div>${C.rows(dur)}` : ''}`, '')}
    ${card('경과와 병원', `${C.rows(outcome)}<div class="small" style="margin-top:8px">병원 방문 기록 <b>${fu.visited.yes}</b>건${fu.dept.length ? ' · ' + fu.dept.slice(0, 3).map(d => `${esc(d.k)} ${d.n}`).join(', ') : ''}</div>
      ${fu.dx.length ? `<div class="lab0">의사가 알려준 진단명(내가 입력)</div>${fu.dx.slice(0, 5).map(d => `<div class="pair"><span>${esc(d.k)}</span><b>${d.n}회</b></div>`).join('')}` : '<div class="tiny" style="margin-top:6px">진단명을 입력해 두면 나중에 앱의 후보와 비교하는 기준이 돼요.</div>'}`, `재체크 ${fu.followups}건 포함`)}
    ${card('앱이 보여 준 것', `${fc.fired.length ? `<div class="lab0">응급 신호 표시</div>${C.rows(fc.fired.slice(0, 4).map(x => ({ label: P.ruleName(x.k), n: x.n })), { unit: '회' })}` : '<div class="tiny">응급 신호가 표시된 기록은 없어요.</div>'}<div class="lab0">후보로 자주 나온 질환 (상위 3개 기준)</div>${C.rows(fc.cands.slice(0, 5).map(x => ({ label: P.cardName(x.k), n: x.n })), { unit: '회' })}`, '진단 결과가 아니라 당시 화면에 나온 정보의 빈도 · 의사 검수 전 초안')}
    </div></div>`;
  document.querySelectorAll('[data-preg]').forEach(b => b.onclick = () => { UI.patRegion = b.dataset.preg || null; renderPattern(); });
  const rd = document.querySelector('[data-rmdemo]'); if (rd) rd.onclick = () => P.removeDemo();
}
P.registerView('pattern', renderPattern);
})();
