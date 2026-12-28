/* Pain-to-Clinic (가칭) — TEST prototype. Static, no backend, no external AI calls.
   Data: window.KB (generated from kb.draft.json — DRAFT, 의사 검수 전). Storage: localStorage only. */
(function () {
'use strict';
const KB = window.KB;
const Store = window.Store;
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = Store.uid;
const IMG_W = 720, IMG_H = 1280;
const LAYER_KO = { skin: '피부', msk: '근골격', organ: '장기' };
const ONSET = [['sudden', '갑자기(수초~수분)'], ['hours', '수 시간에 걸쳐'], ['days', '며칠 전부터'], ['weeks', '몇 주 이상'], ['recurrent', '반복적으로']];
const ONSET_KO = Object.fromEntries(ONSET);
const URG_ORDER = { emergency: 0, same_day: 1, within_days: 2, routine: 3 };
const SIDE_KO = { R: '오른쪽', L: '왼쪽', M: '' };
const INF_CHILD = ['INF-002']; // 소아 대상 추론: 성인 나이 입력 시 숨김
// KB 문장 속 영문 id를 한국어 라벨로 바꿔 보여 줌(표시용, 원문 데이터는 그대로)
function idsToKo(t) { return String(t || '').replace(/\b([a-z][a-z0-9]*(?:_[a-z0-9]+)+|[a-z]{4,})\b/g, m => KB.regions[m] ? KB.regions[m].label : KB.vocab.symptoms[m] ? KB.vocab.symptoms[m].ko : (KB.cards.find(c => c.id === m) || {}).name || m); }

/* ---------- state ---------- */
const S = Store.load();
function save() { Store.save(S); }
const UI = { tab: 'start', view: 'front', layer: 'skin', zoom: 1, hview: 'front', sel: null, textExt: null, lastResults: null, recheck: null, patRegion: null };
const VIEWS = {};
function registerView(name, fn) { VIEWS[name] = fn; }

/* ---------- helpers ---------- */
const sex = () => S.profile && S.profile.sex;
const allowSex = x => !x || x === sex();
const regionLabel = (rid, side) => { const r = KB.regions[rid]; const s = side && SIDE_KO[side] && !/^(head_global|abd_diffuse|trunk_dermatomal)$/.test(rid) && KB.regions[rid].lat !== 'midline' ? SIDE_KO[side] + ' ' : ''; return s + (r ? r.label : rid); };
const symKo = id => (KB.vocab.symptoms[id] || {}).ko || id;
const qualKo = id => KB.vocab.quality[id] || id;
const nrsColor = n => n == null ? '#94A3B8' : n >= 7 ? '#EF4444' : n >= 4 ? '#F97316' : '#FBBF24';
const imgSrc = (view, layer) => `img/${sex()[0]}-${view}-${layer}.jpg`;
const geom = (view) => KB.geometry[`${sex()}-${view}`] || [];
const pmidLink = p => p ? `<a href="https://pubmed.ncbi.nlm.nih.gov/${esc(p)}/" target="_blank" rel="noopener">PMID ${esc(p)}</a>` : '';
function fmtDate(ts) { const d = new Date(ts); return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
function toast(html, ms = 2600, action) {
  const t = $('#toast'); t.innerHTML = html + (action ? ` <button id="toastAct">${esc(action.label)}</button>` : ''); t.hidden = false;
  if (action) $('#toastAct').onclick = () => { action.fn(); t.hidden = true; };
  clearTimeout(toast._t); toast._t = setTimeout(() => t.hidden = true, ms);
}
function shapeCentroid(sh) { if (sh.t === 'e') return [sh.cx, sh.cy]; const n = sh.pts.length; return [sh.pts.reduce((a, p) => a + p[0], 0) / n, sh.pts.reduce((a, p) => a + p[1], 0) / n]; }
function inPoly(x, y, pts) { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; }
function distSeg(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay; const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(px - ax - t * dx, py - ay - t * dy); }
function shapeDist(sh, x, y) { // <0 inside; else approx distance outside (px)
  if (sh.t === 'e') { const v = Math.hypot((x - sh.cx) / sh.rx, (y - sh.cy) / sh.ry); return v <= 1 ? -1 : (v - 1) * Math.min(sh.rx, sh.ry); }
  if (inPoly(x, y, sh.pts)) return -1; let m = 1e9; for (let i = 0; i < sh.pts.length; i++) { const a = sh.pts[i], b = sh.pts[(i + 1) % sh.pts.length]; m = Math.min(m, distSeg(x, y, a[0], a[1], b[0], b[1])); } return m;
}
function shapeSvg(sh, attrs) { return sh.t === 'e' ? `<ellipse cx="${sh.cx}" cy="${sh.cy}" rx="${sh.rx}" ry="${sh.ry}" ${attrs}/>` : `<polygon points="${sh.pts.map(p => p.join(',')).join(' ')}" ${attrs}/>`; }

/* ---------- routing ---------- */
function go(tab) { UI.tab = tab; $('#toast').hidden = true; closeSheet(); render(); window.scrollTo(0, 0); }
function render() {
  const started = !!(S.profile && S.profile.sex);
  if (!started) UI.tab = 'start';
  $('#tabbar').hidden = UI.tab === 'start';
  const pb = $('#btnProfile'); pb.hidden = !started || UI.tab === 'start'; if (started) pb.textContent = (sex() === 'male' ? '남성' : '여성') + (S.profile.age ? ` · ${S.profile.age}세` : '') + ' · 변경';
  document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === (UI.tab === 'recheck' ? 'history' : UI.tab)));
  document.body.dataset.tab = UI.tab; $('#view').dataset.tab = UI.tab;
  if (VIEWS.banner) VIEWS.banner(); else $('#banner').innerHTML = '';
  const nf = UI.tab === 'start' ? 0 : evaluateRules().length;
  const rb = document.querySelector('.tabbar [data-tab=results]'); rb.querySelectorAll('.cnt').forEach(x => x.remove()); if (nf) rb.insertAdjacentHTML('beforeend', `<span class="cnt">!</span>`);
  (VIEWS[UI.tab] || renderStart)();
}

/* ---------- start ---------- */
function renderStart() {
  const p = S.profile || {};
  $('#view').innerHTML = `
  <section class="sec">
    <div class="eyebrow">TEST PROTOTYPE</div>
    <h1>아픈 곳을 <em>몸 위에</em> 찍고,<br>진료 준비를 시작하세요</h1>
    <p class="muted small">통증 위치·강도·양상을 기록하면, 의학 논문 근거로 연결된 “의심해 볼 질환 정보”와 응급 신호를 보여 드려요. 진단이 아닌 진료 준비용 정보입니다.</p>
    <div class="lab">몸 모델 선택</div>
    <div class="sexgrid">
      <button class="sexcard ${p.sex === 'male' ? 'on' : ''}" data-sex="male"><img src="img/m-front-skin.jpg" alt="남성 인체 모델"><div class="lbl">남성<small>남성 전용 부위·질환 포함</small></div></button>
      <button class="sexcard ${p.sex === 'female' ? 'on' : ''}" data-sex="female"><img src="img/f-front-skin.jpg" alt="여성 인체 모델"><div class="lbl">여성<small>여성 전용 부위·질환 포함</small></div></button>
    </div>
    <div class="field"><div><b>나이</b> <span class="tiny">(선택 · 일부 응급 규칙에 사용)</span></div><div><input id="age" type="number" inputmode="numeric" min="0" max="120" placeholder="만 나이" value="${p.age || ''}"> 세</div></div>
    <label class="check"><input type="checkbox" id="consent" ${p.consent ? 'checked' : ''}><span>입력한 건강정보는 <b>이 기기 브라우저에만</b> 저장되고 서버로 보내지지 않는다는 것을 확인했습니다. (기록 화면에서 한 번에 모두 삭제할 수 있어요)</span></label>
    <button class="btn primary block" id="go" ${p.sex ? '' : 'disabled'}>시작하기</button>
    <div class="trust">
      <div><i></i><span>질환 정보는 PubMed 논문·진료지침 문장으로 확인된 근거만 연결 (현재 모두 <b>의사 검수 전 초안</b>)</span></div>
      <div><i></i><span>응급 신호는 AI가 아닌 정해진 규칙으로 판단</span></div>
      <div><i></i><span>AI 추론은 별도 구역에 “추론”으로 표시하고 검증된 근거와 섞지 않음</span></div>
      <div><i></i><span>개발은 항상 임상 의사와 협업으로 진행</span></div>
    </div>
    <p class="tiny" style="margin-top:14px">KB v${esc(KB.meta.kb_version)} (${esc(KB.meta.kb_commit)}) · 질환 카드 ${KB.meta.counts.cards} · 응급 규칙 ${KB.meta.counts.red_flag_rules} · 출처 ${KB.meta.counts.sources} · 추론 ${KB.meta.inf_count} · 배포 승인 카드 0</p>
  </section>`;
  const upd = () => { $('#go').disabled = !(S.profile && S.profile.sex && $('#consent').checked); };
  document.querySelectorAll('[data-sex]').forEach(b => b.onclick = () => {
    const changed = S.profile && S.profile.sex && S.profile.sex !== b.dataset.sex;
    S.profile = Object.assign(S.profile || {}, { sex: b.dataset.sex });
    if (changed) { S.cur = Store.blankCur(); UI.sel = null; UI.textExt = null; }
    document.querySelectorAll('[data-sex]').forEach(x => x.classList.toggle('on', x === b)); upd();
  });
  $('#consent').onchange = upd; upd();
  $('#go').onclick = () => {
    const a = parseInt($('#age').value, 10); S.profile.age = isNaN(a) ? null : a; S.profile.consent = true; save();
    UI.view = 'front'; UI.layer = 'skin'; go('body');
  };
}

/* ---------- body ---------- */
function bodyStage(view, layer, opts = {}) {
  const imgs = ['skin', 'msk', 'organ'].filter(l => !(view === 'back' && l === 'organ')).map(l => `<img class="bodyimg" data-layer="${l}" src="${imgSrc(view, l)}" alt="" style="opacity:${l === layer ? 1 : 0}" draggable="false">`).join('');
  return `<div class="stage" id="${opts.id || 'stage'}" style="height:${(opts.zoom || 1) * 100}%">${imgs}<svg viewBox="0 0 ${IMG_W} ${IMG_H}" id="${opts.id || 'stage'}Svg" preserveAspectRatio="xMidYMid meet">${opts.svg || ''}</svg></div>`;
}
function markersSvg(points, view, selId) {
  return points.filter(p => p.view === view && p.x != null).map((p, i) => {
    const c = nrsColor(p.nrs);
    return `<g class="mk"><circle class="ring" cx="${p.x}" cy="${p.y}" r="17" stroke="${c}"/><circle cx="${p.x}" cy="${p.y}" r="${p.id === selId ? 19 : 16}" fill="${c}" stroke="#fff" stroke-width="3"/><text x="${p.x}" y="${p.y + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="#1A0A00" font-family="Pretendard">${p.nrs == null ? '?' : p.nrs}</text></g>`;
  }).join('');
}
function renderBody() {
  const v = UI.view, L = (v === 'back' && UI.layer === 'organ') ? 'msk' : UI.layer;
  const pts = S.cur.points;
  const selRegion = UI.sel;
  const hl = selRegion ? geom(v).filter(r => r.id === selRegion).map(r => shapeSvg(r.shape, 'class="hit sel"')).join('') : '';
  const extra = KB.extraRegions.map(rid => `<button class="chip ghost" data-extra="${rid}">+ ${esc(KB.regions[rid].label)}</button>`).join('');
  $('#view').innerHTML = `<div class="bodygrid">
  <div class="toolbar">
    <div class="seg"><button data-view="front" class="${v === 'front' ? 'on' : ''}">앞면</button><button data-view="back" class="${v === 'back' ? 'on' : ''}">뒷면</button></div>
    <div class="tiny">${sex() === 'male' ? '남성' : '여성'} 모델 · 아픈 곳을 눌러 표시</div>
  </div>
  <div class="layers">${['skin', 'msk', 'organ'].map(l => `<button class="layer ${l === L ? 'on' : ''}" data-layer="${l}" ${v === 'back' && l === 'organ' ? 'disabled title="뒷면은 피부·근골격만"' : ''}><img src="img/th-${sex()[0]}-front-${l}.jpg" alt=""><span>${LAYER_KO[l]}</span></button>`).join('')}</div>
  <div class="stagewrap" id="wrap">
    <div class="hint">${pts.length ? `통증 ${pts.length}곳 표시됨` : '몸에서 아픈 곳을 눌러주세요'}</div>
    ${bodyStage(v, L, { zoom: UI.zoom, svg: hl + markersSvg(pts, v) })}
    <div class="zoombtns"><button id="zin" aria-label="확대">+</button><button id="zout" aria-label="축소">−</button></div>
  </div>
  <div class="cta"><button class="btn primary block" id="toRes" ${pts.length ? '' : 'disabled'}>${pts.length ? `결과 보기 (${pts.length}곳 표시)` : '아픈 곳을 먼저 표시해 주세요'}</button></div>
  <div class="legend"><span>강도</span><span>0</span><div class="bar"></div><span>10</span></div>
  <div class="pts">${pts.map(p => `<button class="pt" data-pt="${p.id}"><span class="dot" style="background:${nrsColor(p.nrs)}">${p.nrs == null ? '?' : p.nrs}</span>${esc(regionLabel(p.region, p.side))}${p.view === 'back' && p.x != null ? ' <span class="tiny">(뒷면)</span>' : ''}</button>`).join('')}</div>
  <div class="sec" style="padding-top:12px"><div class="lab" style="margin-top:0">점으로 찍기 어려운 통증</div><div class="chips">${extra}</div></div></div>`;
  document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { UI.view = b.dataset.view; UI.sel = null; renderBody(); });
  document.querySelectorAll('[data-layer]').forEach(b => b.onclick = () => {
    UI.layer = b.dataset.layer; document.querySelectorAll('.layer').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('#stage .bodyimg').forEach(im => im.style.opacity = im.dataset.layer === UI.layer ? 1 : 0);
  });
  $('#zin').onclick = () => setZoom(Math.min(2.6, UI.zoom + 0.6));
  $('#zout').onclick = () => setZoom(Math.max(1, UI.zoom - 0.6));
  $('#stageSvg').addEventListener('click', onBodyTap);
  document.querySelectorAll('[data-pt]').forEach(b => b.onclick = () => openEditor(S.cur.points.find(p => p.id === b.dataset.pt)));
  document.querySelectorAll('[data-extra]').forEach(b => b.onclick = () => newPoint({ region: b.dataset.extra, side: 'M', view: UI.view, x: null, y: null }));
  $('#toRes').onclick = () => go('results');
}
function setZoom(z) {
  const wrap = $('#wrap'), cx = (wrap.scrollLeft + wrap.clientWidth / 2) / wrap.scrollWidth, cy = (wrap.scrollTop + wrap.clientHeight / 2) / wrap.scrollHeight;
  UI.zoom = z; $('#stage').style.height = (z * 100) + '%';
  requestAnimationFrame(() => { wrap.scrollLeft = cx * wrap.scrollWidth - wrap.clientWidth / 2; wrap.scrollTop = cy * wrap.scrollHeight - wrap.clientHeight / 2; });
}
function svgPoint(svg, ev) { const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); }
function onBodyTap(ev) {
  const svg = ev.currentTarget, p = svgPoint(svg, ev), v = UI.view;
  const near = 16 / Math.max(1, UI.zoom * 0.8);
  const cands = [];
  geom(v).forEach(r => { if (!allowSex(KB.regions[r.id].sex)) return; const d = shapeDist(r.shape, p.x, p.y); if (d <= near) cands.push({ id: r.id, side: r.side, d }); });
  // dedupe by id+side keeping min distance
  const m = new Map(); cands.forEach(c => { const k = c.id + c.side; if (!m.has(k) || m.get(k).d > c.d) m.set(k, c); });
  const list = [...m.values()].sort((a, b) => a.d - b.d);
  if (!list.length) { toast('몸 위의 아픈 곳을 눌러주세요'); return; }
  const base = { view: v, x: Math.round(p.x), y: Math.round(p.y), layer: (UI.layer === 'organ' && v === 'back') ? 'msk' : UI.layer };
  const inside = list.filter(c => c.d < 0);
  if (list.length === 1 || (inside.length === 1 && list.length <= 2 && list[1].d > 6)) return newPoint(Object.assign(base, { region: list[0].id, side: list[0].side }));
  // ambiguous → chooser (also offer "복부 전체" when abdomen)
  const opts = list.slice(0, 5);
  if (opts.some(o => o.id.startsWith('abd9_'))) opts.push({ id: 'abd_diffuse', side: 'M', d: 99 });
  openSheet(`<div class="grab"></div><h2>어느 부위인가요?</h2><p class="tiny">누른 위치 근처에 여러 부위가 있어요. 가장 가까운 부위를 골라주세요.</p>
    ${opts.map((o, i) => `<button class="choice" data-i="${i}"><span>${esc(regionLabel(o.id, o.side))}</span><small>${o.d < 0 ? '누른 위치' : '근처'}</small></button>`).join('')}`);
  document.querySelectorAll('.choice[data-i]').forEach(b => b.onclick = () => { const o = opts[+b.dataset.i]; closeSheet(); newPoint(Object.assign({}, base, { region: o.id, side: o.side })); });
}
function newPoint(p) {
  const pt = Object.assign({ id: uid(), nrs: 5, qual: [], onset: null, sym: [], ts: Date.now(), _new: true }, p);
  openEditor(pt);
}
function suggestSymptoms(rid) {
  const s = new Set();
  KB.cards.forEach(c => { if (!allowSex(c.sex)) return; if (c.regions.some(r => r.id === rid)) c.sym.forEach(x => s.add(x.id)); });
  KB.rules.forEach(r => (r.trigger.conditions || []).forEach(cd => { const ri = cd.all.find(a => a.region_in); if (ri && ri.region_in.includes(rid)) cd.all.forEach(a => (a.symptom_any || a.symptom_all || []).forEach(x => s.add(x))); }));
  return [...s].filter(id => KB.vocab.symptoms[id] && allowSex(KB.vocab.symptoms[id].sex));
}
function openEditor(pt) {
  const r = KB.regions[pt.region]; const L = UI.layer === 'organ' && pt.view === 'back' ? 'msk' : UI.layer;
  const struct = (r.layers && r.layers[L] || []).join(', ');
  const sug = suggestSymptoms(pt.region);
  const all = Object.keys(KB.vocab.symptoms).filter(id => allowSex(KB.vocab.symptoms[id].sex) && !sug.includes(id));
  const st = { nrs: pt.nrs, qual: [...pt.qual], onset: pt.onset, sym: [...pt.sym], duration: pt.duration || null, todUser: pt.todUser || null };
  openSheet(`<div class="grab"></div>
    <div class="row"><div><div class="tiny">통증 포인트</div><h2 style="margin:0">${esc(regionLabel(pt.region, pt.side))}</h2></div>${pt._new ? '' : '<button class="btn danger" id="del" style="padding:8px 12px">삭제</button>'}</div>
    ${struct ? `<div class="struct"><b>${LAYER_KO[L]} 레이어</b> · 이 위치의 구조: ${esc(struct)} <span class="tiny">(해부학 검수 전)</span></div>` : ''}
    <div class="lab">강도 (NRS 0–10)</div>
    <div class="nrs"><input type="range" min="0" max="10" step="1" id="nrs" value="${st.nrs == null ? 5 : st.nrs}"><b id="nrsv">${st.nrs == null ? 5 : st.nrs}<small>/10</small></b></div>
    <div class="scale"><span>0 없음</span><span>5</span><span>10 극심</span></div>
    <div class="lab">양상 (여러 개 선택 가능)</div>
    <div class="chips" id="qual">${Object.entries(KB.vocab.quality).map(([k, v]) => `<button class="chip ${st.qual.includes(k) ? 'on' : ''}" data-q="${k}">${esc(v)}</button>`).join('')}</div>
    <div class="lab">언제 시작됐나요</div>
    <div class="chips" id="onset">${ONSET.map(([k, v]) => `<button class="chip ${st.onset === k ? 'on' : ''}" data-o="${k}">${v}</button>`).join('')}</div>
    <div class="lab">이번 통증이 얼마나 이어졌나요 <span class="tiny">· 선택</span></div>
    <div class="chips" id="dur">${Object.entries(Store.LABEL.duration).map(([k, v]) => `<button class="chip ${st.duration === k ? 'on' : ''}" data-d="${k}">${v}</button>`).join('')}</div>
    <div class="lab">주로 아픈 시간대 <span class="tiny">· 선택</span></div>
    <div class="chips" id="todp">${Object.entries(Store.LABEL.todPattern).map(([k, v]) => `<button class="chip ${st.todUser === k ? 'on' : ''}" data-t="${k}">${v}</button>`).join('')}</div>
    <div class="lab">함께 있는 증상 <span class="tiny">· 이 부위와 관련된 증상 먼저</span></div>
    <div class="chips" id="sym">${sug.map(id => `<button class="chip sug ${st.sym.includes(id) ? 'on' : ''}" data-s="${id}">${esc(symKo(id))}</button>`).join('')}</div>
    <details><summary>다른 증상 더 보기 (${all.length})</summary><div class="chips" style="margin-top:8px">${all.map(id => `<button class="chip ${st.sym.includes(id) ? 'on' : ''}" data-s="${id}">${esc(symKo(id))}</button>`).join('')}</div></details>
    <div style="display:flex;gap:8px;margin-top:18px"><button class="btn" id="cancel" style="flex:1">취소</button><button class="btn primary" id="ok" style="flex:2">${pt._new ? '이 위치 기록' : '수정 저장'}</button></div>`);
  $('#nrs').oninput = e => { st.nrs = +e.target.value; $('#nrsv').innerHTML = `${st.nrs}<small>/10</small>`; };
  if (st.nrs == null) st.nrs = 5;
  document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const k = b.dataset.q; const i = st.qual.indexOf(k); i < 0 ? st.qual.push(k) : st.qual.splice(i, 1); b.classList.toggle('on'); });
  document.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { st.onset = st.onset === b.dataset.o ? null : b.dataset.o; document.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('on', x.dataset.o === st.onset)); });
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { st.duration = st.duration === b.dataset.d ? null : b.dataset.d; document.querySelectorAll('[data-d]').forEach(x => x.classList.toggle('on', x.dataset.d === st.duration)); });
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { st.todUser = st.todUser === b.dataset.t ? null : b.dataset.t; document.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x.dataset.t === st.todUser)); });
  document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const k = b.dataset.s; const i = st.sym.indexOf(k); i < 0 ? st.sym.push(k) : st.sym.splice(i, 1); document.querySelectorAll(`[data-s="${k}"]`).forEach(x => x.classList.toggle('on', st.sym.includes(k))); });
  $('#cancel').onclick = closeSheet;
  if ($('#del')) $('#del').onclick = () => { S.cur.points = S.cur.points.filter(p => p.id !== pt.id); save(); closeSheet(); UI.sel = null; render(); };
  $('#ok').onclick = () => {
    Object.assign(pt, st); const wasNew = pt._new; delete pt._new;
    if (wasNew) S.cur.points.push(pt);
    save(); closeSheet(); UI.sel = pt.region; if (UI.tab === 'body') renderBody(); else render();
    if (wasNew) toast(`${esc(regionLabel(pt.region, pt.side))} 기록됨 · 강도 ${pt.nrs}/10`);
  };
}
function openSheet(html) { $('#sheetPanel').innerHTML = html; $('#sheet').hidden = false; $('#sheetPanel').scrollTop = 0; }
function closeSheet() { $('#sheet').hidden = true; }
document.addEventListener('click', e => { if (e.target.matches('[data-close]')) closeSheet(); });

/* ---------- free text (TEST keyword matcher, no AI) ---------- */
const KW = {
  sym: {
    fever: ['열이', '열나', '열 나', '발열', '고열', '미열', '38도', '39도'], chills_rigors: ['오한', '덜덜'], nausea_vomiting: ['구토', '토했', '토할', '메스꺼', '메스껍', '울렁', '구역'], anorexia: ['식욕', '입맛이 없'],
    dyspnea: ['숨이 차', '숨차', '호흡곤란', '숨쉬기 힘', '숨쉬기가 힘', '숨이 막'], diaphoresis: ['식은땀', '진땀'], syncope: ['실신', '기절', '쓰러졌', '정신을 잃', '어지러'], palpitations: ['두근'],
    cough: ['기침'], hemoptysis: ['객혈', '가래에 피', '피 가래'], pleuritic_pain: ['숨 쉴 때', '숨쉴 때', '숨쉴때', '숨을 들이', '깊게 숨'], abdominal_distension: ['더부룩', '팽만', '빵빵', '배가 부풀'],
    constipation: ['변비', '방귀가 안', '방귀도 안', '변이 안'], diarrhea: ['설사', '묽은 변'], bowel_habit_change: ['배변 습관', '변 보는 습관'], gi_bleeding: ['혈변', '흑색변', '검은 변', '토혈', '변에 피', '피를 토'],
    jaundice: ['황달', '눈이 노랗', '피부가 노랗'], heartburn: ['속쓰림', '가슴쓰림', '속이 쓰'], regurgitation: ['역류', '신물'], dysphagia: ['삼키기 힘', '삼킴'], early_satiety: ['금방 배부', '조금만 먹어도'],
    postprandial_pain: ['식후', '먹고 나서', '먹은 후', '먹으면'], dysuria: ['소변 볼 때', '배뇨통', '오줌 눌 때', '소변볼 때'], urinary_frequency: ['소변을 자주', '빈뇨', '화장실을 자주', '절박'], hematuria: ['혈뇨', '소변에 피', '소변이 붉'],
    flank_pain: ['옆구리'], vaginal_bleeding: ['질출혈', '부정출혈', '하혈'], vaginal_discharge: ['분비물', '냉이'], amenorrhea: ['생리가 늦', '생리를 안', '생리 안', '무월경', '생리 지연'],
    dysmenorrhea: ['생리통', '월경통', '생리할 때', '생리 때'], dyspareunia: ['성교통', '관계 시', '관계할 때'], groin_bulge: ['불룩', '혹이 튀어'], pulsatile_mass: ['박동', '뛰는 덩어리', '맥박이 느껴'],
    shock_signs: ['창백', '쇼크', '혈압이 떨어', '혈압이 낮'], peritonitis_signs: ['배가 딱딱', '반발통', '누르면 더', '뗄 때'], radiation_back: ['등으로 뻗', '등까지', '등으로 퍼'],
    radiation_arm_jaw: ['팔로 뻗', '턱으로', '왼팔', '팔까지'], radiation_shoulder: ['어깨로 뻗', '어깨까지'], radiation_leg: ['다리로 뻗', '다리까지', '다리가 저리', '엉덩이에서 다리'],
    headache: ['두통', '머리가 아', '머리 아'], photophobia: ['눈부', '빛에 예민'], phonophobia: ['소리에 예민', '소리가 거슬'], aura: ['전조', '번쩍', '지그재그'], neck_stiffness: ['목이 뻣뻣', '목이 굳', '목을 숙이'],
    altered_consciousness: ['의식', '몽롱', '헛소리'], focal_neuro_deficit: ['마비', '어눌', '한쪽 힘', '얼굴이 비뚤'], seizure: ['경련', '발작'], visual_disturbance: ['시야', '흐릿', '잘 안 보', '무지개', '시력'],
    eye_redness: ['충혈', '눈이 빨갛'], jaw_claudication: ['씹을 때'], scalp_tenderness: ['두피'], autonomic_eye_nose: ['눈물', '콧물', '눈꺼풀'], nasal_congestion: ['코막힘', '코가 막', '누런 콧물'],
    facial_pressure: ['얼굴이 묵직', '얼굴 압박'], ear_pain: ['귀가 아', '귀 통증', '귀앓이'], hearing_loss: ['잘 안 들', '청력', '먹먹'], sore_throat: ['인후통', '침 삼킬 때', '목이 따끔', '목구멍이 아'],
    rash_vesicular: ['물집', '수포', '발진'], paresthesia: ['저림', '저리', '저려', '감각이 이상'], limb_weakness: ['힘이 빠', '힘이 없', '다리에 힘', '팔에 힘'],
    saddle_anesthesia: ['항문 주위 감각', '회음부 감각', '엉덩이 감각', '안장'], bladder_bowel_dysfunction: ['소변이 안 나', '소변을 못', '대소변', '실금', '지리'],
    night_pain: ['밤에', '잘 때 아', '야간'], morning_stiffness: ['아침에 뻣뻣', '아침에 굳'], joint_swelling: ['관절이 부', '무릎이 부', '발목이 부', '손가락이 부', '부었', '붓고', '부어'],
    joint_redness_warmth: ['빨갛고', '열감', '후끈', '뜨거'], limited_motion: ['움직이기 힘', '안 올라', '굽히기', '펴기 힘'], locking_giving_way: ['걸리는', '꺾이', '빠지는 느낌'],
    trauma_history: ['다쳤', '넘어', '부딪', '삐었', '접질', '사고'], limb_swelling: ['다리가 부', '종아리가 부', '부종', '부었', '부어'], calf_tenderness: ['종아리를 누르'],
    weight_loss: ['체중이 줄', '살이 빠'], numbness_hand: ['손이 저', '손 저림', '손가락이 저'], heel_pain_first_steps: ['첫 발', '첫걸음', '첫 걸음'], fatigue: ['피곤', '피로', '기운이 없'],
    sleep_disturbance: ['잠을 못', '불면', '자다가 깨'], popping_sensation: ['뚝', '딱 소리', '툭 하'], widespread_pain: ['온몸', '여기저기', '전신'], neck_swelling: ['목이 부', '목에 혹'],
    stiffness_after_rest: ['쉬고 나면 뻣뻣', '오래 앉았다'], pain_with_use: ['쓰면 아', '운동하면', '움직이면 아', '걸으면 아'], claudication: ['걸으면 다리', '걷다 보면', '쉬면 나아', '쉬면 괜찮'],
    digit_locking: ['손가락이 걸', '딸깍'], pain_on_defecation: ['변 볼 때', '배변 시', '대변 볼 때'], scrotal_swelling: ['고환이 부', '음낭이 부'], allodynia: ['스치기만', '닿기만 해도']
  },
  qual: { sharp: ['콕콕', '찌르', '찌르듯', '날카'], dull: ['둔하', '뻐근', '은은'], colicky: ['쥐어짜', '꼬이', '꼬는', '파도처럼'], burning: ['타는', '화끈', '쓰라'], pressure: ['누르는', '짓누', '압박', '조이는', '묵직', '답답'],
    tearing: ['찢어지', '찢기는'], throbbing: ['욱신', '지끈', '쿵쿵'], electric: ['전기', '찌릿'], aching: ['쑤시', '시큰'], sudden_severe: ['벼락', '태어나서 가장', '가장 심한', '극심', '갑자기 심하', '갑자기 엄청'] },
  onset: { sudden: ['갑자기', '갑작스'], hours: ['몇 시간', '시간 전', '오늘 아침', '아까'], days: ['어제', '며칠', '이틀', '사흘', '일 전'], weeks: ['몇 주', '몇 달', '오래', '만성', '개월', '주 전'], recurrent: ['반복', '재발', '자주 아', '가끔'] },
  region: [
    [['오른쪽 아랫배', '우하복부', '오른 아랫배'], 'abd9_right_iliac', 'R'], [['왼쪽 아랫배', '좌하복부', '왼 아랫배'], 'abd9_left_iliac', 'L'], [['오른쪽 윗배', '오른쪽 갈비뼈 아래', '우상복부'], 'abd9_right_hypochondriac', 'R'],
    [['왼쪽 윗배', '좌상복부'], 'abd9_left_hypochondriac', 'L'], [['아랫배', '하복부', '치골 위'], 'abd9_hypogastric', 'M'], [['배꼽'], 'abd9_umbilical', 'M'], [['명치', '윗배', '상복부'], 'abd9_epigastric', 'M'],
    [['오른쪽 옆구리'], 'abd9_right_lumbar', 'R'], [['왼쪽 옆구리'], 'abd9_left_lumbar', 'L'], [['배 전체', '배가 전체', '배 전체적'], 'abd_diffuse', 'M'],
    [['가슴 가운데', '가슴 중앙', '가슴 한가운데', '흉골'], 'chest_retrosternal', 'M'], [['왼쪽 가슴', '왼 가슴'], 'chest_left', 'L'], [['오른쪽 가슴', '오른 가슴'], 'chest_right', 'R'], [['옆가슴', '갈비뼈'], 'chest_lateral', 'M'],
    [['날개뼈', '견갑', '등 위', '등 가운데', '등이 아'], 'chest_upper_back', 'M'], [['허리'], 'back_lumbar', 'M'], [['엉덩이', '엉치', '꼬리뼈'], 'back_sacral_buttock', 'M'], [['사타구니', '서혜부'], 'groin', 'M'],
    [['고환', '음낭'], 'scrotum_testis', 'M'], [['항문', '회음'], 'perineum_saddle', 'M'], [['머리 전체', '머리가 띠', '머리 전체가'], 'head_global', 'M'], [['이마'], 'head_frontal', 'M'], [['관자놀이'], 'head_temporal', 'M'],
    [['뒤통수', '뒷머리'], 'head_occipital', 'M'], [['정수리'], 'head_vertex', 'M'], [['눈 주위', '눈이 아', '눈 뒤', '눈알'], 'face_periorbital', 'M'], [['광대', '뺨', '코 옆'], 'face_maxillary', 'M'], [['턱'], 'face_jaw', 'M'],
    [['귀가', '귀 ', '귓'], 'ear', 'M'], [['목구멍', '인후', '목이 따끔', '침 삼킬'], 'throat', 'M'], [['앞목', '목 앞'], 'neck_anterior', 'M'], [['뒷목', '목 뒤'], 'neck_posterior', 'M'], [['어깨'], 'shoulder', 'M'],
    [['팔꿈치'], 'elbow', 'M'], [['손목', '손가락', '손바닥'], 'wrist_hand', 'M'], [['아래팔', '전완'], 'forearm', 'M'], [['위팔', '팔뚝'], 'upper_arm', 'M'], [['고관절', '엉덩이 옆'], 'hip', 'M'], [['허벅지'], 'thigh', 'M'],
    [['무릎'], 'knee', 'M'], [['종아리', '정강이'], 'lower_leg_calf', 'M'], [['발목', '아킬레스'], 'ankle', 'M'], [['발뒤꿈치', '뒤꿈치', '발바닥'], 'foot_heel_plantar', 'M'], [['발가락', '발등', '엄지발가락'], 'foot_forefoot_toes', 'M'],
    [['다리 뒤로', '다리 뒤쪽으로', '다리 바깥쪽으로'], 'leg_posterior_radiating', 'M'], [['띠 모양', '띠처럼', '한쪽 몸통'], 'trunk_dermatomal', 'M']
  ]
};
const NEG = /^.{0,8}?(없|안 |않|아니|안나|안 나)/;
function analyzeText(txt) {
  const t = txt.replace(/\s+/g, ' ');
  const hits = { region: [], sym: [], qual: [], onset: [] };
  const find = (kws) => { for (const k of kws) { const i = t.indexOf(k); if (i >= 0) { const after = t.slice(i + k.length, i + k.length + 10); return { kw: k, neg: NEG.test(after) }; } } return null; };
  const used = [];
  KW.region.forEach(([kws, rid, side]) => {
    if (!allowSex(KB.regions[rid].sex)) return;
    for (const k of kws) { const i = t.indexOf(k); if (i >= 0 && !used.some(u => i >= u[0] && i < u[1])) { used.push([i, i + k.length]); if (!hits.region.some(h => h.id === rid)) hits.region.push({ id: rid, side, kw: k }); break; } }
  });
  Object.entries(KW.sym).forEach(([id, kws]) => { if (!allowSex((KB.vocab.symptoms[id] || {}).sex)) return; const f = find(kws); if (f) hits.sym.push({ id, kw: f.kw, neg: f.neg }); });
  Object.entries(KW.qual).forEach(([id, kws]) => { const f = find(kws); if (f) hits.qual.push({ id, kw: f.kw, neg: f.neg }); });
  Object.entries(KW.onset).forEach(([id, kws]) => { const f = find(kws); if (f) hits.onset.push({ id, kw: f.kw }); });
  return hits;
}
const SAMPLE = '어제 저녁부터 배꼽 주변이 아프다가 오늘은 오른쪽 아랫배가 콕콕 찌르듯이 아파요. 메스껍고 열이 나요. 설사는 없어요.';
function renderText() {
  const ex = UI.textExt;
  $('#view').innerHTML = `<section class="sec">
    <div class="eyebrow">DESCRIBE</div><h1>말로 설명해도 돼요</h1>
    <p class="small muted">증상을 편하게 적으면 부위·증상·양상·시작 시점을 찾아 드려요. <span class="tagtest">테스트 버전</span><br><span class="tiny">지금은 AI가 아니라 <b>단순 키워드 매칭</b>입니다(외부 전송 없음). 찾은 항목은 확인 후 적용돼요.</span></p>
    <textarea id="txt" placeholder="예) 어제 저녁부터 배꼽 주변이 아프다가 오른쪽 아랫배로 옮겨갔어요...">${esc(S.cur.text)}</textarea>
    <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" id="sample" style="flex:1">예시 문장</button><button class="btn primary" id="ana" style="flex:2">키워드 찾기</button></div>
    <div id="ext" class="ext">${ex ? extHtml(ex) : ''}</div></section>`;
  $('#sample').onclick = () => { $('#txt').value = SAMPLE; };
  $('#ana').onclick = () => { S.cur.text = $('#txt').value; save(); UI.textExt = analyzeText(S.cur.text); renderText(); };
  bindExt();
}
function extHtml(ex) {
  const n = ex.region.length + ex.sym.length + ex.qual.length + ex.onset.length;
  if (!n) return `<div class="card small muted">찾은 키워드가 없어요. 몸 화면에서 직접 표시해 주세요.</div>`;
  const grp = (title, arr, kind, lab) => arr.length ? `<div class="grp"><div class="lab">${title}</div><div class="chips">${arr.map((h, i) => `<button class="chip ${h.neg ? '' : 'on'}" data-k="${kind}" data-i="${i}">${esc(lab(h))}${h.neg ? ' <span class="tiny">(부정 표현 감지)</span>' : ''}</button>`).join('')}</div></div>` : '';
  return `<div class="card">
    <h3>찾은 항목 <span class="tagtest">키워드 매칭</span></h3><p class="tiny">눌러서 켜고 끌 수 있어요. “없어요” 같은 부정 표현 뒤의 증상은 꺼진 상태로 표시돼요.</p>
    ${grp('부위', ex.region, 'region', h => regionLabel(h.id, h.side))}
    ${grp('증상', ex.sym, 'sym', h => symKo(h.id) + ` · “${h.kw}”`)}
    ${grp('통증 양상', ex.qual, 'qual', h => qualKo(h.id) + ` · “${h.kw}”`)}
    ${grp('시작', ex.onset, 'onset', h => ONSET_KO[h.id] + ` · “${h.kw}”`)}
    <button class="btn primary block" id="apply" style="margin-top:12px">기록에 적용하고 결과 보기</button></div>`;
}
function bindExt() {
  const ex = UI.textExt; if (!ex) return;
  document.querySelectorAll('#ext [data-k]').forEach(b => b.onclick = () => { const h = ex[b.dataset.k][+b.dataset.i]; h.neg = !h.neg; b.classList.toggle('on', !h.neg); });
  const ap = $('#apply'); if (!ap) return;
  ap.onclick = () => {
    const qual = ex.qual.filter(h => !h.neg).map(h => h.id), onset = (ex.onset.find(h => h.id === 'sudden') || ex.onset[0] || {}).id || null;
    ex.sym.filter(h => !h.neg).forEach(h => { if (!S.cur.sym.includes(h.id)) S.cur.sym.push(h.id); });
    ex.region.filter(h => !h.neg).forEach(h => {
      if (S.cur.points.some(p => p.region === h.id)) return;
      let view = 'front', g = geom('front').filter(r => r.id === h.id);
      if (!g.length) { view = 'back'; g = geom('back').filter(r => r.id === h.id); }
      const gg = g.find(r => r.side === h.side) || g[0];
      const c = gg ? shapeCentroid(gg.shape) : [null, null];
      S.cur.points.push({ id: uid(), view, x: c[0] && Math.round(c[0]), y: c[1] && Math.round(c[1]), region: h.id, side: gg ? gg.side : 'M', nrs: null, qual: [...qual], onset, sym: [], ts: Date.now(), fromText: true, layer: null });
    });
    const mo = a => a.map(h => Object.assign({ id: h.id, kw: h.kw, applied: !h.neg }, h.side ? { side: h.side } : {}));
    S.cur.matcher = { version: 'kw-1', regions: mo(ex.region), symptoms: mo(ex.sym), quality: mo(ex.qual), onset: ex.onset.map(h => ({ id: h.id, kw: h.kw, applied: true })) };
    save(); UI.textExt = null; toast('설명에서 찾은 항목을 적용했어요'); go('results');
  };
}

/* ---------- engine: candidates, rules (deterministic), referred, inferences ---------- */
function ctxs(cur = cur) {
  const g = new Set(cur.sym); cur.points.forEach(p => p.sym.forEach(x => g.add(x)));
  const pts = cur.points.map(p => ({ region: p.region, quals: new Set(p.qual), onset: p.onset, syms: new Set([...p.sym, ...cur.sym]), pt: p }));
  const global = { region: null, quals: new Set(cur.points.flatMap(p => p.qual)), onsets: new Set(cur.points.map(p => p.onset)), syms: g };
  return { pts, global, allSym: g, regions: new Set(cur.points.map(p => p.region)) };
}
function profileOk(v) {
  const p = S.profile || {}; if (v === 'female') return p.sex === 'female';
  if (v === 'female_of_reproductive_age') return p.sex === 'female' && (p.age == null || (p.age >= 12 && p.age <= 55)); // 연령 경계는 TBD_physician (테스트 가정)
  return false;
}
function atomOk(a, c, isGlobal) {
  if (a.region_in) return !isGlobal && a.region_in.includes(c.region);
  if (a.symptom_any) return a.symptom_any.some(x => c.syms.has(x));
  if (a.symptom_all) return a.symptom_all.every(x => c.syms.has(x));
  if (a.quality_in) return a.quality_in.some(x => c.quals.has(x));
  if (a.onset) return isGlobal ? c.onsets.has(a.onset) : c.onset === a.onset;
  if (a.profile) return profileOk(a.profile);
  return false; // unknown atom → not satisfied (logged in console)
}
function evaluateRules(cur = S.cur) {
  if (!S.profile) return [];
  const X = ctxs(cur), fired = [];
  KB.rules.forEach(r => {
    const hit = [];
    (r.trigger.conditions || []).forEach(cd => {
      const hasRegion = cd.all.some(a => a.region_in);
      const ok = hasRegion ? X.pts.some(c => cd.all.every(a => atomOk(a, c, false))) : cd.all.every(a => atomOk(a, X.global, true));
      if (ok) hit.push(cd);
    });
    if (r.trigger.logic === 'ANY' ? hit.length : hit.length === (r.trigger.conditions || []).length) fired.push({ rule: r, hit });
  });
  return fired;
}
function computeResults(cur = S.cur) {
  const X = ctxs(cur), sx = sex();
  const out = [];
  KB.cards.forEach(c => {
    if (!allowSex(c.sex)) return;
    let score = 0; const why = []; const claimIds = new Set(); let regionHit = false;
    cur.points.forEach(p => {
      const m = c.regions.find(r => r.id === p.region);
      if (m) { regionHit = true; score += m.role === 'primary' ? 3 : 2; why.push(`부위 일치: ${KB.regions[p.region].label}${m.role === 'primary' ? ' (주 부위)' : ''}`); m.claims.forEach(x => claimIds.add(x)); }
    });
    const quals = new Set(cur.points.flatMap(p => p.qual));
    c.qual.forEach(q => { if (quals.has(q.id)) { score += 1; why.push(`양상 일치: ${qualKo(q.id)}`); q.claims.forEach(x => claimIds.add(x)); } });
    let symHits = 0;
    c.sym.forEach(s => { if (X.allSym.has(s.id)) { symHits++; score += 1.5; why.push(`증상 일치: ${symKo(s.id)}`); s.claims.forEach(x => claimIds.add(x)); } });
    if (score > 0 && (regionHit || symHits >= 2)) out.push({ c, score, why, claimIds, regionHit, symHits });
  });
  out.sort((a, b) => b.score - a.score || URG_ORDER[a.c.urg] - URG_ORDER[b.c.urg]);
  // referred-pain hints (sourced edges only)
  const refs = new Map();
  X.regions.forEach(rid => {
    KB.cards.forEach(c => { if (!allowSex(c.sex)) return; c.ref.forEach(r => { if (r.id === rid) { const k = c.id + '|' + rid; if (!refs.has(k)) refs.set(k, { c, rid, claims: r.claims, ev: r.evidence }); } }); });
    ((KB.regions[rid] || {}).refLinks || []).forEach(l => { const c = KB.cards.find(x => x.id === l.from_condition); if (c && allowSex(c.sex)) { const k = c.id + '|' + rid; if (!refs.has(k)) refs.set(k, { c, rid, claims: l.claims, ev: l.evidence }); } });
  });
  const candIds = new Set(out.map(o => o.c.id));
  const age = (S.profile || {}).age;
  const infs = KB.inferences.filter(i => allowSex(i.sex) && !(INF_CHILD.includes(i.id) && age != null && age >= 18)).map(i => {
    const rm = i.targets.regions.filter(r => X.regions.has(r)), sm = i.targets.symptoms.filter(s => X.allSym.has(s)), cm = i.targets.conditions.filter(c => candIds.has(c));
    return { i, rm, sm, cm, ok: rm.length && (sm.length || cm.length) };
  }).filter(x => x.ok).sort((a, b) => (b.rm.length + b.sm.length + b.cm.length) - (a.rm.length + a.sm.length + a.cm.length));
  return { cands: out, refs: [...refs.values()], fired: evaluateRules(cur), infs, X };
}

/* ---------- results ---------- */
function claimHtml(card, cid) {
  const cl = card.claims[cid]; if (!cl) return '';
  const src = card.sources[cl.src] || {};
  return `<div class="ev"><div>${esc(cl.sum)}</div>${cl.quote ? `<q>${esc(cl.quote)}</q>` : ''}
    <div class="meta">${esc(cl.lvl || '')} · ${pmidLink(cl.pmid)}${src.url && !cl.pmid ? ` <a href="${esc(src.url)}" target="_blank" rel="noopener">원문</a>` : ''} · ${cl.grounding === 'verified_in_fulltext' ? '본문 문장 대조 확인' : cl.grounding === 'verified_in_abstract' ? '초록 문장 대조 확인' : esc(cl.grounding || '')}${cl.quote ? '' : ' · 인용 미허용(요약+링크)'}</div>
    <div class="meta">${esc(src.cite || '')}</div></div>`;
}
function renderResults() {
  if (!S.cur.points.length) {
    $('#view').innerHTML = `<div class="empty"><h2>아직 표시한 통증이 없어요</h2><p class="small">몸 화면에서 아픈 곳을 누르거나, 증상 설명 탭에서 말로 적어 주세요.</p><button class="btn primary" id="gb">몸에 표시하러 가기</button></div>`;
    $('#gb').onclick = () => go('body'); return;
  }
  const R = computeResults(); UI.lastResults = R;
  const emerg = R.fired.length ? `<div class="emerg" role="alert">
      <h2><span class="siren">!</span>응급 신호가 확인됐어요</h2>
      <p style="margin:4px 0 0;font-size:14px;color:#FEE2E2">지금 바로 <b>119</b>에 전화하거나 <b>가까운 응급실</b>로 가세요. 이 앱의 다른 정보를 기다리지 마세요.</p>
      <div class="acts"><a class="call" href="tel:119">119 전화</a><a class="er" href="https://www.e-gen.or.kr/egen/search_emergency_room.do" target="_blank" rel="noopener">응급실 찾기</a></div>
      ${R.fired.map(f => `<div class="rule"><b>${esc(f.rule.name)}</b> <span style="opacity:.7">(${esc(f.rule.id)} · 조건 ${f.hit.map(h => h.id).join(', ')})</span><br>${esc(f.rule.msg)}
        <details><summary style="color:#FECACA">규칙 근거 보기</summary>${f.hit.flatMap(h => h.claims || []).filter((v, i, a) => a.indexOf(v) === i).map(cid => { const c = f.rule.claims[cid]; return c ? `<div class="ev" style="border-color:rgba(254,202,202,.6)"><div>${esc(c.sum)}</div>${c.quote ? `<q>${esc(c.quote)}</q>` : ''}<div class="meta">${esc(c.lvl || '')} · ${pmidLink(c.pmid)}</div></div>` : ''; }).join('') || '<div class="tiny">이 조건은 아직 직접 근거 문장 미확보(의사 결정 대상)</div>'}</details></div>`).join('')}
      <p class="tiny" style="color:#FCA5A5;margin:8px 0 0">AI가 아닌 정해진 규칙(결정론적)으로 판정 · 규칙과 문구는 의사 확정 전 초안</p></div>` : '';
  const input = S.cur.points.map(p => `<span>${esc(regionLabel(p.region, p.side))} ${p.nrs == null ? '' : p.nrs + '/10'}${p.qual.length ? ' · ' + p.qual.map(qualKo).join('/') : ''}${p.onset ? ' · ' + ONSET_KO[p.onset] : ''}</span>`).join('');
  const syms = [...R.X.allSym].map(symKo);
  const cands = R.cands.slice(0, 12).map((o, idx) => {
    const c = o.c;
    return `<div class="card cond" ${idx === 0 ? 'id="firstCond"' : ''}>
      <div class="hd"><div><h3>${esc(c.name)}</h3><div class="tiny">${esc(c.en)}${c.icd.length ? ' · ICD-10 ' + esc(c.icd.join(', ')) : ''} · 근거등급(안) ${esc(c.tier || '-')}</div></div><span class="urg ${c.urg}">${esc(c.urgKo || c.urg)} (제안)</span></div>
      <div class="why">${o.why.map(w => `<span>${esc(w)}</span>`).join('')}</div>
      <div class="small muted" style="margin-top:6px">${c.pattern.slice(0, 1).map(p => esc(p.text)).join('')}</div>
      <div class="tiny" style="margin-top:4px">권장 진료과(제안): ${esc(c.spec.join(', '))}</div>
      <details ${idx === 0 ? 'open' : ''}><summary>논문 근거 ${o.claimIds.size}개 보기</summary>${[...o.claimIds].map(cid => claimHtml(c, cid)).join('')}</details>
      <div class="draftnote">의사 검수 전 초안 · 응급도는 AI 제안(의사 확정 필요)</div></div>`;
  }).join('');
  const refs = R.refs.length ? `<div class="secthead"><h2>연관통 힌트</h2><span class="verified-tag">출처 확인된 경로만</span></div>
    ${R.refs.map(r => `<div class="refhint"><b>${esc(KB.regions[r.rid].label)}</b> 통증은 <b>${esc(r.c.name)}</b>에서 번져 오는 경우도 있어요 <span class="urg ${r.c.urg}" style="margin-left:4px">${esc(r.c.urgKo)}(제안)</span>
      <details><summary>근거</summary>${r.claims.map(cid => claimHtml(r.c, cid)).join('')}</details></div>`).join('')}` : '';
  const infs = `<div class="inf-wrap" id="infSec">
      <div class="inf-head"><span class="ic">?</span>추론 (AI 추론, 검증되지 않음)</div>
      <div class="inf-banner">⚠️ 아래 내용은 출처 문장들을 AI가 조합해 세운 <b>가설</b>입니다. 검증된 근거가 아니며 사실로 받아들이면 안 됩니다. 의사 검수 전이며, 실제 서비스 데이터(kb.json)에는 들어가지 않습니다.</div>
      ${R.infs.length ? R.infs.map(x => { const i = x.i; return `<div class="inf"><span class="lbl">${esc(i.label)}</span><span class="conf">신뢰도(AI 자체 평가) ${esc({ high: '높음', med: '중간', low: '낮음' }[i.conf] || i.conf)}</span>
        <h3 style="margin-top:4px">${esc(idsToKo(i.title))}</h3><p class="small muted" style="margin:6px 0">${esc(idsToKo(i.hyp))}</p>
        <div class="tiny">연결: ${[...x.rm.map(r => KB.regions[r].label), ...x.sm.map(symKo)].map(esc).join(' · ')}</div>
        <details><summary style="color:#FCD34D">추론 과정·전제 논문 보기</summary>
          ${i.chain.map(c => `<div class="small" style="margin:4px 0">${esc(idsToKo(c))}</div>`).join('')}
          ${i.premises.map(p => `<div class="ev unv"><div>${esc(p.id)}: ${esc(p.sum)}</div>${p.quote ? `<q>${esc(p.quote)}</q>` : ''}<div class="meta">${pmidLink(p.pmid)}${p.loc ? ' · ' + esc(p.loc) : ''}</div></div>`).join('')}
          <div class="tiny">확인되려면: ${esc(i.confirm.join(' / '))}</div><div class="tiny">반박되려면: ${esc(i.refute.join(' / '))}</div>
        </details></div>`; }).join('') : `<div class="tiny">현재 입력과 연결된 추론이 없어요.</div>`}
    </div>`;
  $('#view').innerHTML = `${emerg}
    <section class="sec" style="padding-bottom:0"><div class="eyebrow">RESULT · 진료 준비 정보</div><h1 style="font-size:22px">의심해 볼 수 있는 질환 정보</h1>
      <div class="why">${input}</div>${syms.length ? `<div class="tiny" style="margin-top:6px">동반 증상: ${esc(syms.join(', '))}</div>` : ''}
      <p class="tiny" style="margin-top:8px">진단이 아닙니다. 부위·증상이 논문 근거와 겹치는 질환을 보여 줄 뿐이며 순서는 확률이 아닙니다.</p></section>
    <div class="secthead"><h2>후보 질환 ${R.cands.length}</h2><span class="verified-tag">논문 문장 확인 근거</span></div>
    ${cands || '<div class="empty small">일치하는 질환 카드가 없어요. 부위나 증상을 더 입력해 보세요.</div>'}
    ${refs}${infs}
    <div class="sec"><button class="btn primary block" id="saveH">이 기록 저장</button><button class="btn block" id="newRec" style="margin-top:8px">새 기록 시작</button></div>`;
  $('#saveH').onclick = () => P2C.openSaveSheet(R);
  $('#newRec').onclick = () => { S.cur = Store.blankCur(); save(); UI.sel = null; go('body'); };
}
/* ---------- shared API for feature modules (history / recheck / pattern / data tools) ---------- */
function analyzeCur(cur) { const R = computeResults(cur); return { R, fired: R.fired.map(f => f.rule.id), cands: R.cands.slice(0, 12).map(o => ({ id: o.c.id, score: Math.round(o.score * 10) / 10 })), symptoms: [...R.X.allSym] }; }
function myEntries() { return S.entries.filter(e => e.sex === sex()).sort((a, b) => b.ts_ms - a.ts_ms); }
function entryFromCur(cur, o) {
  const A = analyzeCur(cur);
  return Store.buildEntry(Object.assign({ sex: sex(), age_bracket: Store.ageBracket(S.profile && S.profile.age), points: cur.points, symptoms: A.symptoms, free_text: cur.text || '', matcher: cur.matcher || null,
    red_flags_fired: A.fired, candidates_shown: A.cands, kb_version: KB.meta.kb_version, kb_commit: KB.meta.kb_commit }, o));
}
const cardName = id => (KB.cards.find(c => c.id === id) || {}).name || id;
const ruleName = id => (KB.rules.find(r => r.id === id) || {}).name || id;
registerView('start', renderStart); registerView('body', renderBody); registerView('text', renderText); registerView('results', renderResults);
window.P2C = { KB, S, UI, Store, $, esc, uid, regionLabel, symKo, qualKo, fmtDate, toast, openSheet, closeSheet, go, render, save, sex, allowSex, geom, shapeCentroid, bodyStage, nrsColor, pmidLink,
  computeResults, evaluateRules, analyzeText, analyzeCur, myEntries, entryFromCur, cardName, ruleName, ONSET_KO, LAYER_KO, VIEWS, registerView, renderBody,
  boot() { document.querySelectorAll('.tabbar button').forEach(b => b.onclick = () => { if (b.dataset.tab !== 'results' || true) go(b.dataset.tab); }); $('#btnProfile').onclick = () => go('start');
    UI.tab = S.profile && S.profile.sex && S.profile.consent ? 'body' : 'start'; render(); } };
})();
