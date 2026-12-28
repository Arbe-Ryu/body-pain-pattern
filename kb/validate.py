#!/usr/bin/env python3
"""KB 검증기.  python3 validate.py [--offline]
검사: (1) JSON Schema (2) 모든 claim 의 출처 존재 (3) PMID 실재 확인(E-utilities esummary, ≤3 req/s, 일 1회 캐시)
      (4) claim 근거 문구 검증 상태(not_found=0) (5) 어휘(영역·증상·통증양상·긴급도) 소속 (6) 사용자 노출 문구의 금지 표현
      (7) 라이선스 규칙(발췌는 허용 라이선스만) (8) 색인 일관성 (9) 릴리스 게이트: 미승인 카드는 kb.json 에서 제외 (자체 시험 포함)
종료코드 0=오류 없음, 1=오류 있음. 경고(WARN)는 종료코드에 영향 없음.
"""
import glob, json, os, re, sys, collections
import yaml
from jsonschema import Draft202012Validator

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import build  # noqa: E402

OFFLINE = "--offline" in sys.argv
ERR, WARN = [], []
err = lambda m: ERR.append(m)
warn = lambda m: WARN.append(m)

def schema(name): return Draft202012Validator(json.load(open(os.path.join(ROOT, "schemas", f"{name}.schema.json"), encoding="utf-8")))

def check_schema(name, doc, label):
    for e in sorted(schema(name).iter_errors({k: v for k, v in doc.items() if not k.startswith("_")}), key=lambda e: list(e.path)):
        err(f"[schema:{name}] {label}: {'/'.join(map(str, e.path))}: {e.message[:140]}")

cards = build.load_dir("conditions", "KB-COND-*.md")
rules = build.load_dir("redflags", "KB-RF-*.md")
regions = build.load_dir("regions", "KB-REGION-*.md")
sources = build.load_dir("sources", "SRC-*.md")
vocab = yaml.safe_load(open(os.path.join(ROOT, "spec", "vocab.yaml"), encoding="utf-8"))
reg_spec = yaml.safe_load(open(os.path.join(ROOT, "spec", "regions.yaml"), encoding="utf-8"))
REGION_IDS = {r["id"] for r in reg_spec} if isinstance(reg_spec, list) else set(reg_spec)
SYM = set(vocab["symptoms"]); QUAL = set(vocab["pain_quality"]); URG = set(vocab["urgency"])
SRC_IDS = {s["id"]: s for s in sources}
RULE_IDS = {r["rule_id"] for r in rules}

# (1) 스키마
for c in cards: check_schema("condition_card", c, c["kb_id"])
for r in rules: check_schema("red_flag_rule", r, r["kb_id"])
for r in regions: check_schema("region_map", r, r["kb_id"])
for s in sources: check_schema("source", s, s["id"])
for name, f in [("region_index", "region_to_conditions"), ("symptom_index", "symptom_to_conditions")]:
    d = json.load(open(os.path.join(ROOT, "index", f + ".json"), encoding="utf-8"))
    for e in schema(name).iter_errors(d): err(f"[schema:{name}] {'/'.join(map(str, e.path))}: {e.message[:140]}")

# (2) claim–출처 연결, (5) 어휘, 매핑 증거 일관성
grounding = collections.Counter(); unverified = collections.Counter()
def check_items(doc, items, kind, claims_ids):
    for it in items:
        ev = it.get("evidence")
        cl = it.get("claims", [])
        for c in cl:
            if c not in claims_ids: err(f"{doc['kb_id']} {kind}: 존재하지 않는 claim {c}")
        if ev == "sourced" and not cl: err(f"{doc['kb_id']} {kind}: evidence=sourced 인데 claim 없음")
        if ev == "unverified":
            if cl: err(f"{doc['kb_id']} {kind}: evidence=unverified 인데 claim 있음")
            unverified[kind] += 1

for c in cards:
    cid = c["kb_id"]; cl_ids = {x["id"] for x in c["claims"]}
    srcs_in_card = {s["id"] for s in c["sources"]}
    for x in c["claims"]:
        grounding[x["grounding"]] += 1
        if x["source_id"] not in SRC_IDS: err(f"{cid} {x['id']}: source_id {x['source_id']} 가 sources/ 에 없음")
        if x["source_id"] not in srcs_in_card: err(f"{cid} {x['id']}: source_id 가 카드 sources 목록에 없음")
        if x["grounding"] == "not_found": err(f"{cid} {x['id']}: 근거 문구가 출처에서 확인되지 않음")
        if x["grounding"] == "not_checked": err(f"{cid} {x['id']}: 근거 문구 미검증")
    check_items(c, c["body_mapping"]["regions"], "region_mapping", cl_ids)
    check_items(c, c["body_mapping"]["referred_regions"], "referred_mapping", cl_ids)
    check_items(c, c["features"]["pain_pattern"], "pain_pattern", cl_ids)
    check_items(c, c["features"]["associated_symptoms"], "symptom_mapping", cl_ids)
    check_items(c, c["features"]["red_flags"], "red_flag_text", cl_ids)
    for r in c["body_mapping"]["regions"] + c["body_mapping"]["referred_regions"]:
        if r["id"] not in REGION_IDS: err(f"{cid}: 알 수 없는 영역 id {r['id']}")
    for q in c["body_mapping"]["pain_quality"]:
        qid = q["id"] if isinstance(q, dict) else q
        if qid not in QUAL: err(f"{cid}: 알 수 없는 통증 양상 {qid}")
        if isinstance(q, dict) and q.get("evidence") == "unverified": unverified["pain_quality"] += 1
    for s in c["features"]["associated_symptoms"]:
        if s["id"] not in SYM: err(f"{cid}: 알 수 없는 증상 id {s['id']}")
    for f in c["features"]["red_flags"]:
        for rid in f.get("rule_ids", []):
            if rid not in RULE_IDS: err(f"{cid}: 정의되지 않은 레드플래그 규칙 {rid}")
    if c["recommendation"]["urgency"] not in URG: err(f"{cid}: 긴급도 어휘 오류")
    if c["status"] != "DRAFT_NOT_FOR_RELEASE" and c["review_status"] not in build.APPROVED: err(f"{cid}: status/review_status 불일치")
    used_src = {x["source_id"] for x in c["claims"]}
    unused = [s["id"] for s in c["sources"] if s["id"] not in used_src]
    if unused: unverified["consulted_source_without_claim"] += len(unused)

for r in rules:
    rid = r["rule_id"]; cl_ids = {x["id"] for x in r["claims"]}
    for x in r["claims"]:
        grounding[x["grounding"]] += 1
        if x["source_id"] not in SRC_IDS: err(f"{rid} {x['id']}: source 없음")
        if x["grounding"] in ("not_found", "not_checked"): err(f"{rid} {x['id']}: 근거 문구 미확인")
    for t in r["trigger"]["conditions"]:
        for cl in t.get("claims", []):
            if cl not in cl_ids: err(f"{rid} {t['id']}: 존재하지 않는 claim {cl}")
        if not t.get("claims"): unverified["rf_trigger_without_claim"] += 1
        for cond in t["all"]:
            for key, val in cond.items():
                if key == "region_in":
                    for x in val:
                        if x not in REGION_IDS: err(f"{rid} {t['id']}: 알 수 없는 영역 {x}")
                elif key in ("symptom_any", "symptom_all"):
                    for x in val:
                        if x not in SYM: err(f"{rid} {t['id']}: 알 수 없는 증상 {x}")
                elif key == "quality_in":
                    for x in val:
                        if x not in QUAL: err(f"{rid} {t['id']}: 알 수 없는 통증 양상 {x}")
                elif key in ("onset", "profile"): pass
                else: err(f"{rid} {t['id']}: 알 수 없는 조건 키 {key}")
    for x in r["applies_to_regions"]:
        if x not in REGION_IDS: err(f"{rid}: applies_to_regions 알 수 없는 id {x}")

# (6) 금지 표현 린트(사용자 노출 가능 필드)
BANNED = ["확진", "진단됩니다", "진단입니다", "~입니다 확실", "괜찮습니다", "걱정하지 않아도", "병원에 갈 필요 없", "반드시 낫", "100%", "자가 치료로 충분", "처방"]
def lint(label, text):
    for b in BANNED:
        if b in text: err(f"[금지표현] {label}: '{b}' 포함 → {text[:60]}")
for c in cards:
    f = c["features"]
    for it in f["pain_pattern"] + f["red_flags"]: lint(c["kb_id"], it["text"])
    for it in f["associated_symptoms"]: lint(c["kb_id"], it["label_ko"])
for r in rules: lint(r["rule_id"], r["output"]["draft_message_ko"])

# (7) 라이선스: 발췌 허용 출처만 원문 발췌 포함
for p in glob.glob(os.path.join(ROOT, "sources", "SRC-*.md")):
    txt = open(p, encoding="utf-8").read(); fm = build.front(p)
    has_excerpt = "## 원문 발췌" in txt
    if has_excerpt and not fm["license"]["excerpt_allowed"]: err(f"{fm['id']}: 발췌 불허 라이선스인데 원문 발췌 포함")
    if fm["license"]["excerpt_allowed"] and fm["license"]["spdx_like"] not in ("cc0", "cc-by-4.0", "cc-by-3.0", "cc-by-2.0", "cc-by-sa-4.0", "cc-by-sa-3.0", "cc-by-nd-4.0", "cc-by-nd-3.0", "cc-by-2.5", "cc-by-1.0", "cc-by-sa-2.0", "cc-by-nd-2.0"):
        err(f"{fm['id']}: 발췌 허용인데 라이선스가 허용 목록 밖: {fm['license']['spdx_like']}")

# (8) 색인 일관성
card_ids = {c["kb_id"].replace("KB-COND-", "") for c in cards}
ri = json.load(open(os.path.join(ROOT, "index", "region_to_conditions.json"), encoding="utf-8"))
for rid, v in ri["regions"].items():
    if rid not in REGION_IDS: err(f"index/region: 알 수 없는 영역 {rid}")
    for x in v["conditions"]:
        if x["condition_id"] not in card_ids: err(f"index/region {rid}: 없는 카드 {x['condition_id']}")
si = json.load(open(os.path.join(ROOT, "index", "symptom_to_conditions.json"), encoding="utf-8"))
for sid, lst in si["symptoms"].items():
    if sid.startswith("quality:"):
        if sid[8:] not in QUAL: err(f"index/symptom: 알 수 없는 통증 양상 {sid}")
    elif sid not in SYM: err(f"index/symptom: 알 수 없는 증상 {sid}")
    for x in lst:
        if x["condition_id"] not in card_ids: err(f"index/symptom {sid}: 없는 카드 {x['condition_id']}")

# (3) PMID 실재 확인 (esummary, 100개씩, tools/eutils 의 속도 제한 ≤2.5 req/s)
pmids = sorted({s["pmid"] for s in sources if s["pmid"]}, key=int)
web_src = [s for s in sources if not s["pmid"]]
pm_ok = pm_bad = 0
doi_ok = doi_bad = doi_unk = 0
if OFFLINE:
    warn("--offline: PMID 실재 확인 생략")
else:
    import eutils, urllib.parse
    for i in range(0, len(pmids), 100):
        chunk = pmids[i:i + 100]
        q = urllib.parse.urlencode({"db": "pubmed", "id": ",".join(chunk), "retmode": "json", "tool": "kb-validate", "email": "kb@example.invalid"})
        res = json.loads(eutils._get(eutils.BASE + "esummary.fcgi?" + q))["result"]
        for p in chunk:
            rec = res.get(p)
            src = SRC_IDS.get(f"SRC-PMID-{p}")
            if not rec or "error" in rec or "title" not in rec: err(f"PMID {p}: PubMed 에 없음"); pm_bad += 1; continue
            t1 = re.sub(r"\W+", "", rec["title"].lower())[:40]; t2 = re.sub(r"\W+", "", src["title"].lower())[:40]
            if t1 != t2: err(f"PMID {p}: 제목 불일치(저장={src['title'][:40]} / PubMed={rec['title'][:40]})"); pm_bad += 1
            else: pm_ok += 1
            # v3: DOI 도 PubMed 레코드와 대조(조작·오기 방지)
            pdoi = next((a["value"] for a in rec.get("articleids", []) if a.get("idtype") == "doi"), None)
            if src.get("doi") and pdoi and src["doi"].lower() != pdoi.lower(): err(f"PMID {p}: DOI 불일치(저장={src['doi']} / PubMed={pdoi})"); doi_bad += 1
            elif src.get("doi") and pdoi: doi_ok += 1
            elif src.get("doi") and not pdoi: doi_unk += 1

# (9) 릴리스 게이트 + 자체 시험
rel = json.load(open(os.path.join(ROOT, "kb.json"), encoding="utf-8"))
leak = [c["kb_id"] for c in rel["cards"] + rel["red_flag_rules"] + rel["regions"] if c.get("review_status") not in build.APPROVED]
if leak: err(f"kb.json 에 미승인 문서 포함: {leak[:5]}")
import copy
fake_draft = copy.deepcopy(cards[0]); fake_draft["review_status"] = "draft"
fake_ok = copy.deepcopy(cards[0]); fake_ok.update(review_status="approved", reviewers=["테스트검수자"]); fake_ok["clinical_review"]["approved_at"] = "2099-01-01"
fake_ok["claims"] = [dict(x, grounding="verified_in_abstract") for x in fake_ok["claims"]]
fake_inh = copy.deepcopy(fake_ok); fake_inh["claims"][0]["grounding"] = "inherited_unverified"
sel = build.release_filter([fake_draft, fake_ok, fake_inh])
if sel != [fake_ok]: err("릴리스 게이트 자체 시험 실패(draft/inherited 가 통과하거나 approved 가 차단됨)")
if any(not c["status"].startswith("DRAFT") for c in cards if c["review_status"] == "draft"): err("draft 카드의 status 가 DRAFT_* 가 아님")

# (10) v3 추론층 분리 규칙
INF_LABEL = "추론 (AI 추론, 검증되지 않음)"
infs = build.load_dir("inferences", "KB-INF-*.md")
inf_ids = set()
for d in infs:
    check_schema("inference", d, d["kb_id"]); inf_ids.add(d["inference_id"])
    body = open(os.path.join(ROOT, d["_path"]), encoding="utf-8").read().split("---", 2)[2]
    if INF_LABEL not in body.split("\n## 1.")[0]: err(f"{d['kb_id']}: 본문 상단에 추론 라벨 배너 없음")
    if d.get("reviewers"): err(f"{d['kb_id']}: 추론 문서에 검수자 기재(초안 단계에서 금지)")
    for pr in d["premises"]:
        if pr["source_id"] not in SRC_IDS: err(f"{d['kb_id']} {pr['id']}: 전제 출처 {pr['source_id']} 가 sources/ 에 없음(PMID 미검증)")
        if pr["grounding"] not in build.GROUND_OK: err(f"{d['kb_id']} {pr['id']}: 전제 인용문이 출처에서 확인되지 않음")
    if len({pr["source_id"] for pr in d["premises"]}) < 2 and d["inference_kind"] != "layer_mapping":
        warn(f"{d['kb_id']}: 전제가 단일 출처 — '여러 출처 조합' 추론인지 확인")
    for rid in d["targets"]["regions"]:
        if rid not in REGION_IDS: err(f"{d['kb_id']}: 알 수 없는 영역 {rid}")
    for cid_ in d["targets"]["conditions"]:
        if cid_ not in card_ids: err(f"{d['kb_id']}: 없는 카드 {cid_}")
    for sid in d["targets"]["symptoms"]:
        if sid not in SYM: err(f"{d['kb_id']}: 알 수 없는 증상 {sid}")
    if build.release_gate(dict(d, review_status="approved", reviewers=["x"], clinical_review={"approved_at": "2099-01-01"}))[0]:
        err(f"{d['kb_id']}: 승인 상태로 바꿔도 릴리스 게이트를 통과하면 안 됨")
# 검증 문서(카드·규칙·영역)와 배포/초안 번들에 추론이 섞였는지 검사
INF_RE = re.compile(r"\bINF-\d{3}\b|KB-INF-|\"type\": \"inference\"|추론 \(AI 추론")
for sub, pat in (("conditions", "KB-COND-*.md"), ("redflags", "KB-RF-*.md"), ("regions", "KB-REGION-*.md"), ("index", "*.json")):
    for p in glob.glob(os.path.join(ROOT, sub, pat)):
        if INF_RE.search(open(p, encoding="utf-8").read()): err(f"{os.path.relpath(p, ROOT)}: 추론(INF) 내용이 검증 문서/색인에 섞임")
for bname in ("kb.json", "kb.draft.json"):
    if INF_RE.search(open(os.path.join(ROOT, bname), encoding="utf-8").read()): err(f"{bname}: 추론(INF) 내용 포함 — 금지")
for c in cards:
    for x in c["claims"]:
        if str(x.get("source_level", "")).startswith("추론") or "inference" in str(x.get("grounding")): err(f"{c['kb_id']} {x['id']}: claim 이 추론으로 표기됨(추론은 inferences/ 에만)")
ib_path = os.path.join(ROOT, "kb.inferences.draft.json")
if infs:
    if not os.path.exists(ib_path): err("kb.inferences.draft.json 없음(build.py 실행 필요)")
    else:
        ib = json.load(open(ib_path, encoding="utf-8"))
        if ib.get("bundle_kind") != "inference_draft" or ib.get("label") != INF_LABEL: err("kb.inferences.draft.json: bundle_kind/label 오류")
        if {x["inference_id"] for x in ib["inferences"]} != inf_ids: err("kb.inferences.draft.json: inferences/ 폴더와 불일치")
        if any(k in ib for k in ("cards", "red_flag_rules")): err("kb.inferences.draft.json: 검증 문서가 섞임")
# 자체 시험: 가짜 추론 문서를 승인 처리해도 release_filter 가 막는지
_fake_inf = {"doc_type": "inference", "type": "inference", "review_status": "approved", "reviewers": ["x"], "clinical_review": {"approved_at": "2099"}, "claims": []}
if build.release_filter([_fake_inf]): err("자체 시험 실패: 추론 문서가 릴리스 게이트를 통과함")
ov = os.path.join(ROOT, "inferences", "index.json")
if os.path.exists(ov):
    o = json.load(open(ov, encoding="utf-8"))
    for rid, lst in o["region_overlay"].items():
        if rid not in REGION_IDS: err(f"inferences/index.json: 알 수 없는 영역 {rid}")
        for x in lst:
            if x["inference_id"] not in inf_ids or x["label"] != INF_LABEL: err(f"inferences/index.json: {x['inference_id']} 라벨/id 오류")
# v3: 영역 매핑 레이어 어휘
for c in cards:
    for r in c["body_mapping"]["regions"]:
        if r.get("layer") not in (None, "skin", "msk", "organ"): err(f"{c['kb_id']}: 알 수 없는 레이어 {r.get('layer')}")

# 보고
print(f"추론(inference) {len(infs)}건 — 별도 번들 kb.inferences.draft.json, kb.json/kb.draft.json 혼입 검사 완료")
print(f"카드 {len(cards)} · 레드플래그 {len(rules)} · 영역 {len(regions)} · 출처 {len(sources)}")
print("claim 근거 검증 상태:", dict(grounding))
print("출처 미확인 매핑(evidence=unverified 등):", dict(unverified))
print(f"비-PMID 웹 출처 {len(web_src)}건(URL·확인 문구는 sources/web_verification.json)")
print(f"PMID 실재 확인: OK {pm_ok} / 문제 {pm_bad}" + (" (생략)" if OFFLINE else ""))
print(f"DOI 대조(PubMed articleids): 일치 {doi_ok} / 불일치 {doi_bad} / PubMed에 DOI 없음 {doi_unk}" + (" (생략)" if OFFLINE else ""))
print(f"릴리스 게이트: kb.json 카드 {len(rel['cards'])}건(승인 문서 없음이면 0이 정상), 자체 시험 {'통과' if sel == [fake_ok] else '실패'}")
for w in WARN: print("WARN", w)
for e in ERR[:80]: print("ERR ", e)
print(f"\n결과: 오류 {len(ERR)}건, 경고 {len(WARN)}건")
sys.exit(1 if ERR else 0)
