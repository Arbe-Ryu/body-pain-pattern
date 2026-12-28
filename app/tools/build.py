#!/usr/bin/env python3
"""Build the self-contained static test app into app/site/ (no backend, opens via file:// or any static server).
Reads the KB draft bundle read-only from ../../kb (kb.draft.json, kb.inferences.draft.json, spec/vocab.yaml)."""
import json, os, shutil, subprocess, sys, hashlib, datetime
import yaml
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)
KB = os.path.join(os.path.dirname(APP), 'kb')
SRC = os.path.join(APP, 'src')
SITE = os.path.join(APP, 'site')
sys.path.insert(0, HERE)
import regions_def

FEMALE_ONLY = {"adnexal_torsion", "ectopic_pregnancy", "endometriosis", "pelvic_inflammatory_disease", "primary_dysmenorrhea"}
MALE_ONLY = {"testicular_torsion"}
INF_SEX = {"INF-002": "male", "INF-007": "female", "INF-010": "female", "INF-017": "female", "INF-020": "female"}
SYM_FEMALE = {"vaginal_bleeding", "vaginal_discharge", "amenorrhea", "dysmenorrhea", "dyspareunia", "infertility"}
SYM_MALE = {"scrotal_swelling"}
REGION_MALE = {"scrotum_testis"}

def kb_commit():
    try: return subprocess.check_output(['git', '-C', KB, 'rev-parse', '--short', 'HEAD'], text=True).strip()
    except Exception: return 'unknown'

def main():
    d = json.load(open(os.path.join(KB, 'kb.draft.json')))
    inf = json.load(open(os.path.join(KB, 'kb.inferences.draft.json')))
    vocab = yaml.safe_load(open(os.path.join(KB, 'spec', 'vocab.yaml')))
    src_index = {s['id']: s for s in d['sources']}
    def reuse(sid):
        s = src_index.get(sid)
        return (s or {}).get('license', {}).get('reuse', 'summary_and_link_only')

    cards = []
    for c in d['cards']:
        cid = c['kb_id'].replace('KB-COND-', '')
        claims = {}
        for cl in c['claims']:
            ex = reuse(cl['source_id']) == 'excerpt_with_attribution'
            claims[cl['id']] = {"pmid": cl.get('pmid'), "src": cl['source_id'], "loc": cl.get('location'), "lvl": cl.get('source_level'),
                                "sum": cl['summary_ko'], "quote": cl.get('anchor_phrase') if ex else None,
                                "grounding": cl.get('grounding'), "vurl": cl.get('verification_url')}
        srcs = {s['id']: {"cite": s['citation'], "url": s.get('url'), "pmid": s.get('pmid'), "doi": s.get('doi'), "year": s.get('year'),
                          "type": s.get('type'), "reuse": s.get('reuse'), "lic": s.get('license') if isinstance(s.get('license'), str) else ''} for s in c['sources']}
        bm, ft, rec = c['body_mapping'], c['features'], c['recommendation']
        cards.append({
            "id": cid, "name": c['condition']['name_ko'], "en": c['condition']['name_en'], "icd": c['condition'].get('icd10_family', []),
            "sex": "female" if cid in FEMALE_ONLY else "male" if cid in MALE_ONLY else None,
            "urg": rec['urgency'], "urgKo": rec.get('urgency_ko'), "spec": rec.get('specialties', []),
            "regions": bm['regions'], "qual": bm.get('pain_quality', []), "ref": bm.get('referred_regions', []),
            "sym": ft.get('associated_symptoms', []), "pattern": ft.get('pain_pattern', []), "rf": ft.get('red_flags', []),
            "tests": ft.get('tests_to_confirm_by_clinician', []), "tier": c.get('evidence_tier_app'),
            "claims": claims, "sources": srcs, "review": c['review_status'], "openq": c.get('open_questions', [])})

    rules = []
    for r in d['red_flag_rules']:
        claims = {cl['id']: {"pmid": cl.get('pmid'), "sum": cl['summary_ko'], "lvl": cl.get('source_level'),
                             "quote": cl.get('anchor_phrase') if reuse(cl['source_id']) == 'excerpt_with_attribution' else None} for cl in r.get('claims', [])}
        rules.append({"id": r['rule_id'], "name": r['name_ko'], "trigger": r['trigger'], "msg": r['output']['draft_message_ko'],
                      "screen": r['output'].get('screen'), "claims": claims, "review": r['review_status']})

    regions = {}
    for r in d['regions']:
        rid = r['region']['id']
        regions[rid] = {"label": r['region']['label_ko'], "lat": r['region'].get('laterality'), "scheme": r['region'].get('scheme'),
                        "layers": r.get('layers', {}), "refLinks": r.get('referred_pain_links', []),
                        "sex": "male" if rid in REGION_MALE else None}

    infs = []
    for i in inf['inferences']:
        prem = []
        for p in i['premises']:
            ex = reuse(p.get('source_id')) == 'excerpt_with_attribution'
            prem.append({"id": p['id'], "pmid": p.get('pmid'), "sum": p.get('summary_ko'), "quote": p.get('quote') if ex else None, "loc": p.get('location')})
        infs.append({"id": i['inference_id'], "label": i['label'], "banner": i['display']['banner_ko'], "kind": i['inference_kind'],
                     "title": i['title_ko'], "hyp": i['hypothesis_ko'], "targets": i['targets'], "conf": i.get('confidence'),
                     "confWhy": i.get('confidence_rationale_ko'), "chain": i.get('reasoning_chain_ko', []), "confirm": i.get('would_confirm_ko', []),
                     "refute": i.get('would_refute_ko', []), "premises": prem, "sex": INF_SEX.get(i['inference_id'])})

    syms = {k: {"ko": v, "sex": "female" if k in SYM_FEMALE else "male" if k in SYM_MALE else None} for k, v in vocab['symptoms'].items()}
    out = {"meta": {"kb_version": d['kb_version'], "kb_commit": kb_commit(), "kb_sha256": d.get('sha256'), "bundle": d['bundle_kind'],
                    "release_gate": d['release_gate'], "counts": d['counts'], "inf_count": len(infs),
                    "built_at": datetime.datetime.now().isoformat(timespec='seconds')},
           "cards": cards, "rules": rules, "regions": regions, "inferences": infs,
           "vocab": {"quality": vocab['pain_quality'], "symptoms": syms, "urgency": vocab['urgency']},
           "geometry": regions_def.build(), "extraRegions": regions_def.EXTRA}
    # sanity: geometry ids must exist in KB
    for k, regs in out['geometry'].items():
        for r in regs: assert r['id'] in regions, (k, r['id'])
    for x in regions_def.EXTRA: assert x in regions

    if os.path.isdir(SITE): shutil.rmtree(SITE)
    os.makedirs(os.path.join(SITE, 'data')); os.makedirs(os.path.join(SITE, 'img'))
    with open(os.path.join(SITE, 'data', 'kb-data.js'), 'w') as f:
        f.write('/* AUTO-GENERATED by tools/build.py from kb.draft.json — DRAFT, 의사 검수 전. Do not edit. */\nwindow.KB=')
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')
    for fn in ('index.html', 'app.js', 'styles.css', 'manifest.webmanifest', 'robots.txt', '_headers', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'):
        shutil.copy(os.path.join(SRC, fn), SITE)
    fontsrc = os.path.join(os.path.dirname(APP), 'deck', 'fonts')
    os.makedirs(os.path.join(SITE, 'fonts'))
    shutil.copy(os.path.join(fontsrc, 'LICENSE.txt'), os.path.join(SITE, 'fonts', 'LICENSE.txt'))
    # subset Pretendard to the characters the app can show (Hangul syllables KS X 1001 + all chars in site text + Latin/punct) -> small phone download
    chars = set(chr(c) for c in range(0x20, 0x7f)) | set('·•–—‘’“”…→←↑↓▸▾≥≤±×℃°％%①②③④⑤⚠️')
    for fn in ('src/index.html', 'src/app.js'):
        chars |= set(open(os.path.join(APP, fn)).read())
    chars |= set(open(os.path.join(SITE, 'data', 'kb-data.js'), encoding='utf-8').read())
    ksx = [bytes([a, b]).decode('euc-kr', 'ignore') for a in range(0xB0, 0xC9) for b in range(0xA1, 0xFF)]
    chars |= set(c for c in ksx if c)
    from fontTools import subset
    opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['*']; opts.notdef_outline = True
    f = subset.load_font(os.path.join(fontsrc, 'PretendardVariable.woff2'), opts)
    sub = subset.Subsetter(opts); sub.populate(text=''.join(sorted(chars))); sub.subset(f)
    subset.save_font(f, os.path.join(SITE, 'fonts', 'PretendardVariable.woff2'), opts)
    for fn in sorted(os.listdir(os.path.join(SRC, 'img'))):
        if not fn.endswith('.jpg'): continue
        im = Image.open(os.path.join(SRC, 'img', fn)).convert('RGB')
        im.save(os.path.join(SITE, 'img', fn), quality=82, optimize=True, progressive=True)
        # layer thumbnail (torso crop) like slide 4
        im.crop((180, 220, 540, 620)).resize((120, 133)).save(os.path.join(SITE, 'img', 'th-' + fn), quality=80)
    shutil.copytree(os.path.join(SRC, 'js'), os.path.join(SITE, 'js'))
    shutil.copy(os.path.join(SRC, 'NOTICE.md'), SITE)
    shutil.copy(os.path.join(APP, 'docs', 'data-schema.schema.json'), os.path.join(SITE, 'data', 'data-schema.schema.json'))
    print('built', SITE, 'cards', len(cards), 'rules', len(rules), 'regions', len(regions), 'inferences', len(infs))

if __name__ == '__main__':
    main()
