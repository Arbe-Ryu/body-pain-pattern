// Playwright tests + screenshots. Usage: node tools/test.js [url]  (default: local site via file://)
const { chromium } = require('/workspace/tools-pw/node_modules/playwright-core');
const fs = require('fs'), cp = require('child_process');
const OUT = '/workspace/medical-app/app/shots/';
const URL = process.argv[2] || 'file:///workspace/medical-app/app/site/index.html';
const LIVE = !!process.argv[2];
const errs = []; let fails = 0;
const ok = (c, m) => { if (!c) { fails++; errs.push('ASSERT ' + m); console.log('ASSERT FAIL', m); } else console.log('ok', m); };
const V1 = { profile: { sex: 'male', age: 34, consent: true }, cur: { points: [], sym: [], text: '' }, history: [
  { id: 'h_old1', ts: Date.now() - 5 * 86400000, sex: 'male', age: 34, points: [{ id: 'p1', view: 'front', x: 299, y: 580, region: 'abd9_right_iliac', side: 'R', nrs: 7, qual: ['sharp'], onset: 'days', sym: ['nausea_vomiting', 'fever'], ts: 1, fromText: false }], sym: ['nausea_vomiting', 'fever'], text: '오른쪽 아랫배가 콕콕', fired: ['RF-ABD-ACUTE'], top: ['appendicitis', 'acute_pancreatitis'], kb: '0.3.0' },
  { id: 'h_old2', ts: Date.now() - 2 * 86400000, sex: 'male', age: 34, points: [{ id: 'p2', view: 'back', x: 360, y: 520, region: 'back_lumbar', side: 'M', nrs: 4, qual: ['dull'], onset: null, sym: [], ts: 2, fromText: false }, { id: 'p3', view: 'front', x: null, y: null, region: 'abd_diffuse', side: 'M', nrs: 3, qual: [], onset: null, sym: [], ts: 3, fromText: true }], sym: [], text: '', fired: [], top: ['nonspecific_low_back_pain'], kb: '0.3.0' }] };

async function mk(b, w, h, mobile) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, acceptDownloads: true });
  const p = await ctx.newPage();
  p.on('console', m => { if (m.type() === 'error') errs.push(`[${w}] console: ${m.text()}`); }); p.on('pageerror', e => errs.push(`[${w}] PAGEERR ${e.message}`)); p.on('requestfailed', r => errs.push(`[${w}] FAIL ${r.url()}`));
  p.on('response', r => { if (r.status() >= 400) errs.push(`[${w}] ${r.status()} ${r.url()}`); });
  return { ctx, p };
}
const shotFn = (p, tag) => async (n, full) => { await p.waitForTimeout(450); await p.screenshot({ path: `${OUT}${tag}${n}.png`, fullPage: !!full }); console.log('shot', tag + n); };
const tapImg = async (p, x, y) => { const bb = await p.locator('#stageSvg').boundingBox(); await p.mouse.click(bb.x + x / 720 * bb.width, bb.y + y / 1280 * bb.height); };
const S = async p => { await p.waitForFunction(() => window.P2C && window.P2C.S); return p.evaluate(() => JSON.parse(JSON.stringify(window.P2C.S))); };

async function mobileSuite(b) {
  const { ctx, p } = await mk(b, 390, 844, true); const shot = shotFn(p, ''); 
  // ---- migration from v1 ----
  await p.goto(URL); await p.evaluate(v1 => { localStorage.clear(); localStorage.setItem('p2c_test_v1', JSON.stringify(v1)); }, V1); await p.reload(); await p.evaluate(() => document.fonts.ready);
  let st = await S(p);
  ok(st.schema_version === 2 && st.entries.length === 2, 'v1 migrated: 2 entries');
  const o1 = st.entries.find(e => e.id === 'h_old1');
  ok(o1 && o1.points[0].region_id === 'abd9_right_iliac' && o1.points[0].nrs === 7 && o1.points[0].character[0] === 'sharp' && o1.symptoms.includes('fever') && o1.free_text.includes('콕콕') && o1.red_flags_fired[0] === 'RF-ABD-ACUTE' && o1.candidates_shown[0].id === 'appendicitis' && o1.kb_version === '0.3.0', 'v1 entry fields preserved');
  ok(o1.age_bracket === '30-39' && o1.migration.legacy.age === 34 && /\+|-\d\d:\d\d$/.test(o1.ts), 'age bracket + legacy age + ISO tz');
  const o2 = st.entries.find(e => e.id === 'h_old2'); ok(o2.points.length === 2 && o2.points[1].from_text === true && o2.points[1].x === null, 'v1 second entry preserved incl null coords');
  const keys = await p.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('p2c_')).sort()); ok(keys.includes('p2c_backup_v1') && keys.includes('p2c_test_v2') && !keys.includes('p2c_test_v1'), 'v1 backup kept, v2 written: ' + keys);
  await p.evaluate(() => window.P2C.go('history')); await shot('20-history-migrated');
  // ---- clean start ----
  await p.evaluate(() => { localStorage.clear(); }); await p.reload(); await p.evaluate(() => document.fonts.ready);
  await shot('01-sex-select');
  await p.click('[data-sex=male]'); await p.fill('#age', '34'); await p.check('#consent'); await p.click('#go');
  await shot('02-male-body');
  await p.click('.layer[data-layer=organ]'); await shot('03-male-organs');
  await tapImg(p, 299, 580); if (await p.locator('.choice').count()) await p.locator('.choice', { hasText: '우측 장골부' }).first().click();
  await p.waitForSelector('#nrs'); await p.locator('#nrs').fill('7'); await p.click('[data-q=sharp]'); await p.click('[data-o=days]'); await p.click('[data-d=d1_3]'); await p.click('[data-t=evening]');
  for (const s of ['nausea_vomiting', 'fever', 'peritonitis_signs']) { const l = p.locator(`#sheetPanel [data-s=${s}]`).first(); if (!(await l.isVisible())) await p.click('#sheetPanel summary'); await l.click(); }
  await shot('04-pain-marking'); await p.click('#ok');
  await tapImg(p, 360, 500); if (await p.locator('.choice').count()) await p.locator('.choice', { hasText: '배꼽' }).first().click();
  await p.waitForSelector('#nrs'); await p.locator('#nrs').fill('4'); await p.click('[data-o=days]'); await p.click('#ok');
  await shot('05-male-marked');
  await p.click('.tabbar [data-tab=results]');
  ok(await p.locator('.emerg').count() === 1, 'emergency banner'); ok(await p.locator('.cond h3', { hasText: '충수염' }).count() >= 1, 'appendicitis candidate'); ok(await p.locator('#infSec .inf').count() >= 1, 'inference section');
  await shot('06-results-redflag');
  // save with context + follow-up
  await p.click('#saveH'); await p.waitForSelector('#ctxD'); await p.click('#ctxD summary'); await p.click('[data-cx=stress]'); await p.click('[data-cx=sleep_poor]'); await p.click('[data-cx=medication_taken]'); await p.fill('[data-cxmed]', '타이레놀');
  await shot('21-save-sheet'); await p.click('#svOk');
  st = await S(p); const e1 = st.entries[0];
  ok(st.entries.length === 1 && e1.kind === 'initial' && e1.episode_id === e1.id && e1.parent_id === null && e1.source === 'user', 'entry saved initial');
  ok(e1.points.length === 2 && e1.points[0].duration === 'd1_3' && e1.points[0].time_of_day_pattern === 'evening' && e1.points[0].layer === 'organ' && e1.points[0].x != null && e1.points[0].nrs === 7, 'point fields (duration, tod, layer, xy, nrs)');
  ok(e1.red_flags_fired.includes('RF-ABD-ACUTE') && e1.candidates_shown.length > 0 && e1.kb_version === '0.3.0' && e1.symptoms.includes('fever'), 'red flags + candidates + kb version recorded');
  ok(e1.context && e1.context.stress && e1.context.sleep_poor && e1.context.medication_taken && e1.context.medication_names === '타이레놀', 'context saved');
  ok(/\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d[+-]\d\d:\d\d/.test(e1.ts) && e1.tz.name && e1.local.time_of_day, 'timestamp ISO + tz + local fields');
  ok(st.cur.points.length === 0, 'working state cleared after save');
  await shot('09-history');
  // ---- re-check ----
  await p.click('[data-recheck]'); await p.waitForSelector('.rcp'); await shot('22-recheck');
  ok(await p.locator('.rcp').count() === 2, 'recheck prefilled both regions'); ok(await p.locator('#rcSave').isDisabled(), 'recheck save needs status');
  await p.locator('[data-rn="0"]').fill('3'); await p.click('[data-rst=better]');
  await p.click('#view details:has-text("병원에 다녀왔다면") summary'); await p.click('[data-fuv="1"]'); await p.click('[data-fud="소화기내과"]'); await p.fill('[data-fudx]', '급성 위장관염');
  await p.click('#rcSave'); await p.waitForTimeout(300);
  st = await S(p); const fe = st.entries.find(e => e.kind === 'followup');
  ok(fe && fe.episode_id === e1.episode_id && fe.parent_id === e1.id && fe.points[0].region_id === 'abd9_right_iliac' && fe.points[0].nrs === 3 && fe.followup.status === 'better' && fe.followup.visited === true && fe.followup.department === '소화기내과' && fe.followup.diagnosis_text === '급성 위장관염', 'followup entry linked to episode with status/visit/diagnosis');
  ok(fe.red_flags_fired.length >= 0 && fe.symptoms.includes('fever'), 'followup keeps symptoms');
  await shot('23-history-after-recheck');
  // edit follow-up of original
  await p.locator('[data-fu]').last().click(); await p.waitForSelector('#fuS'); await p.click('[data-fus=same]'); await shot('24-followup-sheet'); await p.click('#fuOk');
  st = await S(p); ok(st.entries.find(e => e.id === e1.id).followup.status === 'same', 'followup sheet edits entry');
  // ---- check-in banner ----
  await p.evaluate(() => { const S = window.P2C.S; S.entries.forEach(e => { e.ts_ms -= 30 * 3600000; }); S.entries.find(e => e.kind === 'followup').followup.status = 'same'; window.P2C.save(); });
  await p.reload(); await p.waitForSelector('.checkin'); ok(true, 'daily check-in banner shows when >24h & ongoing'); await p.evaluate(() => window.scrollTo(0, 0)); await shot('25-checkin-banner');
  await p.click('[data-ci=skip]'); await p.reload(); ok(await p.locator('.checkin').count() === 0, 'skip snoozes banner');
  await p.evaluate(() => { const S = window.P2C.S; S.settings.snooze_until = 0; S.settings.reminder = false; window.P2C.save(); }); await p.reload(); ok(await p.locator('.checkin').count() === 0, 'reminder can be turned off');
  await p.evaluate(() => { const S = window.P2C.S; S.settings.reminder = true; window.P2C.save(); }); await p.reload(); await p.waitForSelector('.checkin');
  await p.click('[data-ci=better]'); await p.reload(); ok(await p.locator('.checkin').count() === 0, 'better closes ongoing episode');
  // ---- export / import ----
  await p.click('.tabbar [data-tab=history]'); 
  const [dj] = await Promise.all([p.waitForEvent('download'), p.click('[data-dt=json]')]); const jp = '/tmp/p2c-export.json'; await dj.saveAs(jp);
  const [dc] = await Promise.all([p.waitForEvent('download'), p.click('[data-dt=csv]')]); const cpth = '/tmp/p2c-export.csv'; await dc.saveAs(cpth);
  const exp = JSON.parse(fs.readFileSync(jp, 'utf8')); ok(exp.schema_version === 2 && exp.entries.length === 2 && exp.profile.age_bracket === '30-39' && exp.entries.every(e => e.source === 'user'), 'json export content');
  const v = cp.spawnSync('python3', ['-c', `import json,jsonschema;jsonschema.validate(json.load(open('${jp}')),json.load(open('/workspace/medical-app/app/docs/data-schema.schema.json')));print('VALID')`], { encoding: 'utf8' });
  ok(v.stdout.includes('VALID'), 'export validates against JSON Schema ' + (v.stderr || '').slice(-200));
  const csv = fs.readFileSync(cpth, 'utf8'); const lines = csv.replace(/^\uFEFF/,'').trim().split(/\r?\n/); const pts = exp.entries.reduce((s, e) => s + e.points.length, 0);
  ok(csv.charCodeAt(0) === 0xFEFF && lines.length === pts + 1 && lines[0].startsWith('entry_id,episode_id'), `csv: BOM + header + ${pts} point rows (got ${lines.length - 1})`);
  // import: delete one entry then merge-import
  await p.evaluate(() => { window.P2C.S.entries = window.P2C.S.entries.slice(1); window.P2C.save(); window.P2C.render(); });
  await p.setInputFiles('#impFile', jp); await p.waitForSelector('#imMerge'); await shot('26-import-sheet'); await p.click('#imMerge'); await p.waitForTimeout(300);
  st = await S(p); ok(st.entries.length === 2, 'import merge restored missing entry, skipped duplicate');
  fs.writeFileSync('/tmp/bad.json', '{"schema_version":2,"entries":[{"id":"x"}]}'); await p.setInputFiles('#impFile', '/tmp/bad.json'); await p.waitForSelector('#sheetPanel'); ok(await p.locator('#sheetPanel', { hasText: '가져올 수 없어요' }).count() === 1, 'invalid import rejected'); await p.click('[data-close]');
  fs.writeFileSync('/tmp/notjson.json', 'hello'); await p.setInputFiles('#impFile', '/tmp/notjson.json'); await p.waitForTimeout(300); ok((await S(p)).entries.length === 2, 'non-json import ignored');
  // ---- demo + pattern ----
  await p.click('[data-dt=demo]'); await p.waitForSelector('.patgrid'); st = await S(p); const nd = st.entries.filter(e => e.source === 'demo').length; ok(nd >= 25, 'demo seeded: ' + nd);
  ok(await p.locator('.demobar').count() >= 1, 'demo labelled'); ok(st.entries.filter(e => e.source === 'demo').every(e => !Object.keys(e).includes('x')) , 'demo entries valid shape');
  await shot('10-pattern-top'); await p.evaluate(() => window.scrollTo(0, 700)); await shot('11-pattern-mid'); await p.evaluate(() => window.scrollTo(0, 1500)); await shot('12-pattern-low'); await p.screenshot({ path: OUT + '13-pattern-full.png', fullPage: true });
  await p.click('[data-preg]:nth-child(2)'); await p.evaluate(() => window.scrollTo(0, 250)); await shot('14-pattern-region');
  const vld = await p.evaluate(() => window.P2C.S.entries.map(e => window.Store.validateEntry(e).length).reduce((a, b) => a + b, 0)); ok(vld === 0, 'all entries (incl demo) pass validator');
  const [dj2] = await Promise.all([p.waitForEvent('download'), p.evaluate(() => window.P2C.exportJSON())]); await dj2.saveAs('/tmp/exp2.json'); ok(JSON.parse(fs.readFileSync('/tmp/exp2.json', 'utf8')).entries.every(e => e.source === 'user'), 'demo excluded from export');
  await p.click('.tabbar [data-tab=history]'); await shot('27-history-with-data-tools', true);
  await p.click('[data-rmdemo]'); st = await S(p); ok(st.entries.filter(e => e.source === 'demo').length === 0 && st.entries.length === 2, 'demo removed in one tap, real data intact');
  // female
  await p.click('#btnProfile'); await p.click('[data-sex=female]'); await p.fill('#age', '29'); await p.click('#go'); await shot('11-female-body');
  await p.click('.layer[data-layer=organ]'); await shot('12-female-organs'); await p.click('[data-view=back]'); await p.click('.layer[data-layer=skin]'); await shot('13-female-back');
  await p.click('.tabbar [data-tab=pattern]'); ok(await p.locator('.patgrid').count() === 0, 'other-sex entries hidden for female model (empty state)'); await p.click('#seedP'); await p.waitForSelector('.patgrid');
  ok(await p.locator('.pcard', { hasText: '월경 주기별' }).count() === 1, 'female demo shows menstrual phase counts'); await shot('15-pattern-female');
  // wipe
  await p.click('.tabbar [data-tab=history]'); await p.click('[data-dt=wipe]'); const left = await p.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('p2c_'))); ok(left.length === 0, 'wipe clears all p2c_ keys');
  await p.click('#toast button'); st = await S(p); ok(st.entries.length >= 2, 'wipe undo restores'); await p.click('[data-dt=wipe]'); await shot('16-after-wipe');
  await ctx.close();
}

async function desktopSuite(b) {
  const { ctx, p } = await mk(b, 1366, 768, false); const shot = shotFn(p, 'd-');
  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.evaluate(() => document.fonts.ready);
  await shot('01-start'); await p.click('[data-sex=male]'); await p.fill('#age', '41'); await p.check('#consent'); await p.click('#go');
  await shot('02-body');
  await tapImg(p, 299, 580); if (await p.locator('.choice').count()) await p.locator('.choice', { hasText: '우측 장골부' }).first().click();
  await p.waitForSelector('#nrs'); await p.locator('#nrs').fill('6'); await p.click('[data-q=sharp]'); await shot('03-editor'); await p.click('#ok'); await shot('04-marked');
  await p.click('.tabbar [data-tab=results]'); await shot('05-results');
  await p.click('#saveH'); await p.waitForSelector('#svOk'); await p.click('#svOk');
  await p.click('.tabbar [data-tab=history]'); await p.click('[data-dt=demo]'); await p.waitForSelector('.patgrid'); await p.waitForTimeout(300);
  await shot('10-pattern'); await p.screenshot({ path: OUT + 'd-11-pattern-full.png', fullPage: true });
  const ov = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2); ok(!ov, 'desktop pattern: no horizontal overflow');
  await p.click('.tabbar [data-tab=history]'); await shot('12-history', true);
  await p.evaluate(() => { const S = window.P2C.S; const e = S.entries.find(x => x.source === 'user'); e.ts_ms -= 40 * 3600000; window.P2C.save(); });
  await p.click('[data-recheck]:not([hidden])'); await p.waitForSelector('.rcp'); await shot('13-recheck');
  await ctx.close();
}
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  await mobileSuite(b); await desktopSuite(b);
  // mobile overflow check on pattern
  console.log('FAILS', fails); console.log('ERRORS:\n' + errs.join('\n')); await b.close(); process.exit(fails || errs.some(e => !e.startsWith('ASSERT')) ? 1 : 0);
})();
