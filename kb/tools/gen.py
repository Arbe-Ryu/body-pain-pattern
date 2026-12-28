"""spec/*.yaml → sources/, conditions/, regions/, redflags/, index/ 생성. 근거 문구(k)가 실제 출처 텍스트에 있는지 검증."""
import os, sys, re, json, glob, yaml, datetime
sys.path.insert(0, os.path.dirname(__file__))
from common import *

V = load_yaml("vocab.yaml")
REGIONS = {r["id"]: r for r in load_yaml("regions.yaml")}
CONDS = load_specs()
RFS = load_yaml("redflags.yaml") if os.path.exists(os.path.join(ROOT, "spec", "redflags.yaml")) else []
CONDS, RFS = apply_amend(CONDS, RFS)
KBV = "0.3.0"
INFS = load_yaml("inferences.yaml") if os.path.exists(os.path.join(ROOT, "spec", "inferences.yaml")) else []  # v3: 추론층(검증된 claim과 분리)
INF_LABEL = "추론 (AI 추론, 검증되지 않음)"

def w(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w", encoding="utf-8").write(text)

class _D(yaml.SafeDumper):
    def ignore_aliases(self, data): return True
def yml(obj):
    return yaml.dump(obj, Dumper=_D, allow_unicode=True, sort_keys=False, default_flow_style=None, width=1000).rstrip()

# ---------- 1. 출처 수집 ----------
pmids = []
def add(p):
    p = str(p)
    if p.startswith("web:"): return
    if p not in pmids: pmids.append(p)
for c in CONDS:
    for p in c.get("src", []): add(p)
    for cl in c["C"].values(): add(cl["s"])
for r in RFS:
    for p in r.get("src", []): add(p)
    for cl in r["C"].values(): add(cl["s"])
for _i in INFS:                      # 추론 전제(premise)의 출처도 PubMed 실재·문구 검증 대상
    for pr in _i["premises"]:
        if "s" in pr: add(pr["s"])
META = {}
for i in range(0, len(pmids), 25):
    META.update(parse_articles(efetch_xml(pmids[i:i+25])))
missing = [p for p in pmids if p not in META]
if missing: print("!! PubMed에서 못 찾은 PMID:", missing)

def infer_type(m):
    pt = set(m["pubtypes"]); t = m["title"].lower()
    if "Practice Guideline" in pt or "Guideline" in pt: return "guideline"
    if re.search(r"guideline|recommendations|consensus|position paper|practice update|guidance|expert review", t): return "guideline"
    if "Meta-Analysis" in pt: return "meta_analysis"
    if "Systematic Review" in pt: return "systematic_review"
    if "Study Guide" in pt: return "reference_text"
    if "Review" in pt: return "narrative_review"
    return "primary_study"
OVERRIDE_TYPE = {"3963537": "primary_study"}

SRC = {}; TEXT = {}; PARAS = {}
for p in pmids:
    m = META.get(p)
    if not m: continue
    lic_cls = lic_url = None; paras = []
    if m["pmcid"]:
        try:
            root, paras = pmc_fulltext_paras(m["pmcid"])
            lic_cls, lic_url = license_class(root)
        except Exception as e:
            print("PMC 조회 실패", p, m["pmcid"], e)
    TEXT[p] = norm(m["abstract"] + " " + " ".join(paras)); PARAS[p] = paras
    allowed = excerpt_allowed(lic_cls)
    au = m["authors"]; aus = ", ".join(au[:3]) + (", et al" if len(au) > 3 else "")
    cit = f'{aus}. {m["title"].rstrip(".")}. {m["journal"]}. {m["year"]}' + (f';{m["volume"]}' if m["volume"] else "") + (f'({m["issue"]})' if m["issue"] else "") + (f':{m["pages"]}' if m["pages"] else "") + "."
    if m["pmcid"] and lic_cls:
        reuse = "excerpt_with_attribution" if allowed else "summary_and_link_only"
        lic_txt = lic_cls.upper().replace("CC-", "CC ").replace("-", " ", 0)
    elif m["pmcid"]:
        reuse = "summary_and_link_only"; lic_txt = "PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인"
    else:
        reuse = "summary_and_link_only"; lic_txt = "출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지"
    SRC[p] = dict(id=f"SRC-PMID-{p}", type=OVERRIDE_TYPE.get(p, infer_type(m)), pmid=p, pmcid=m["pmcid"], doi=m["doi"],
                  url=(f"https://pmc.ncbi.nlm.nih.gov/articles/{m['pmcid']}/" if m["pmcid"] else f"https://pubmed.ncbi.nlm.nih.gov/{p}/"),
                  year=int(m["year"]) if str(m["year"]).isdigit() else m["year"], title=m["title"], citation=cit, pubtypes=m["pubtypes"],
                  license={"spdx_like": lic_cls, "license_url": lic_url, "text": lic_txt, "reuse": reuse, "excerpt_allowed": allowed,
                           "commercial_use": ("allowed_with_attribution" if allowed else ("no(NC)" if lic_cls and "nc" in lic_cls else "unknown_or_restricted")),
                           "check": {"method": ("PMC 전문 XML <license> 확인" if m["pmcid"] else "PMC 미게재 — 확인 불가"), "checked_on": TODAY}})

# 비-PMID 공개 웹 출처(국내 학회·기관 문서 등): spec/web_sources.yaml 의 source 블록
for _w in (load_yaml("web_sources.yaml") if os.path.exists(os.path.join(ROOT, "spec", "web_sources.yaml")) else []):
    if "source" not in _w: continue
    _s = _w["source"]; _k = "web:" + _w["id"]
    SRC[_k] = dict(id=f"SRC-WEB-{_w['id']}", type=_s["type"], pmid=None, pmcid=None, doi=_s.get("doi"), url=_w["url"], year=_s["year"], title=_s["title"], citation=_s["citation"], pubtypes=[],
                   license={"spdx_like": None, "license_url": None, "text": _s["license_text"], "reuse": "summary_and_link_only", "excerpt_allowed": False, "commercial_use": "unknown_or_restricted",
                            "check": {"method": "웹 페이지 표기 확인(PMC 아님)", "checked_on": TODAY}})
    PARAS[_k] = []; TEXT[_k] = ""

# ---------- 2. claim 근거 검증 ----------
problems = []
CLAIMS_BY_COND = {}
import hashlib
WEB, WEBLOG = {}, []
for _w in (load_yaml("web_sources.yaml") if os.path.exists(os.path.join(ROOT, "spec", "web_sources.yaml")) else []):
    _p = os.path.join(ROOT, "..", "kb-work", "web", _w["id"] + ".txt")
    if os.path.exists(_p):
        _t = open(_p, encoding="utf-8").read()
        WEB[_w["id"]] = {"url": _w["url"], "text": _t, "sha256": hashlib.sha256(_t.encode()).hexdigest(), "retrieved_on": _w["retrieved_on"]}
    else:  # 스냅샷 원문이 없으면(kb-work 유실) 이전 실행에서 기록한 검증 로그로 대체
        WEB[_w["id"]] = {"url": _w["url"], "text": None, "sha256": None, "retrieved_on": _w["retrieved_on"]}
_PRIOR = []
_pp = os.path.join(ROOT, "sources", "web_verification.json")
if os.path.exists(_pp): _PRIOR = json.load(open(_pp, encoding="utf-8")).get("verified_anchors", [])

def ground(owner, cid, cl):
    p = str(cl["s"]); cl["s"] = p
    if p not in SRC:
        problems.append(f"{owner} {cid}: 출처 PMID {p} 없음"); return "no_source"
    k = cl.get("k")
    if cl.get("inh"): return "inherited_unverified"
    if not k: return "not_checked"
    if cl.get("web"):
        W = WEB.get(cl["web"])
        if not W: problems.append(f"{owner} {cid}: web 스냅샷 id {cl['web']} 미등록"); return "not_found"
        if W["text"] is None:
            old = [x for x in _PRIOR if x["snapshot_id"] == cl["web"] and norm(x["anchor_phrase"]) == norm(k)]
            if old:
                WEBLOG.append(dict(old[0], owner=owner, claim=cid)); return "verified_in_web_text"
        elif norm(k) in norm(W["text"]):
            WEBLOG.append({"owner": owner, "claim": cid, "anchor_phrase": k, "pmid": p, "url": W["url"], "snapshot_id": cl["web"], "snapshot_sha256": W["sha256"], "retrieved_on": W["retrieved_on"]})
            return "verified_in_web_text"
        problems.append(f"{owner} {cid}: web 스냅샷에서 근거 문구를 찾지 못함 → \"{k}\""); return "not_found"
    if norm(k) in norm(" ".join(PARAS[p])): return "verified_in_fulltext"
    if norm(k) in norm(META[p]["abstract"]): return "verified_in_abstract"
    problems.append(f"{owner} {cid}: 근거 문구를 출처에서 찾지 못함 → \"{k}\" (PMID {p})"); return "not_found"
for c in CONDS:
    for cid, cl in c["C"].items():
        cl["grounding"] = ground(c["id"], cid, cl)
for r in RFS:
    for cid, cl in r["C"].items():
        cl["grounding"] = ground(r["id"], cid, cl)

# 발췌: 허용 라이선스 출처만 — 초록 + 근거 문구가 들어 있는 본문 단락
EXC = {}
for p, s in SRC.items():
    if not s["license"]["excerpt_allowed"]: continue
    ex = [("초록(PubMed 수록, 저널 CC 라이선스 적용)", META[p]["abstract"])]
    for c in CONDS + RFS:
        for cid, cl in c["C"].items():
            if cl["s"] == p and cl.get("grounding") == "verified_in_fulltext":
                for para in PARAS[p]:
                    if norm(cl["k"]) in norm(para):
                        ex.append((f'{c["id"]} {cid} 근거 단락', para[:900] + ("…" if len(para) > 900 else ""))); break
    EXC[p] = ex

# ---------- 3. 출처 파일 ----------
for f in glob.glob(os.path.join(ROOT, "sources", "SRC-*.md")): os.remove(f)
for p, s in SRC.items():
    body = [f"# {s['id']}\n", f"> {s['citation']}\n", f"- 근거 유형: **{s['type']}** · " + (f"PMID {p}" if s["pmid"] else "비-PMID 공개 웹 출처") + (f" · {s['pmcid']}" if s['pmcid'] else "") + (f" · DOI {s['doi']}" if s['doi'] else ""),
            f"- 링크: {s['url']}", f"- 라이선스: {s['license']['text']} → 재사용 방식: `{s['license']['reuse']}`", ""]
    if p in EXC:
        lic = s["license"]
        body.append(f"## 원문 발췌 (라이선스: {lic['text']} · {lic['license_url']})\n> 저작자·출처 표시 필요. 변경 없음(발췌).\n")
        for t, x in EXC[p]: body.append(f"### {t}\n{x}\n")
    else:
        body.append("## 발췌 없음\n이 출처는 재사용 허용 CC 라이선스(CC0/BY/BY-SA/BY-ND)가 확인되지 않아 원문·초록을 저장하지 않습니다. 카드에는 사실 요약과 링크만 둡니다.\n")
    fm = {k: s[k] for k in ("id", "type", "pmid", "pmcid", "doi", "url", "year", "title", "citation")}; fm["license"] = s["license"]; fm["retrieved_on"] = TODAY
    fm["retrieval"] = {"tool": ("NCBI E-utilities (efetch pubmed/pmc)" if s["pmid"] else "웹 검색·본문 대조(spec/web_sources.yaml, sources/web_verification.json)"), "retrieved_on": TODAY}
    w(os.path.join(ROOT, "sources", s["id"] + ".md"), "---\n" + yml(fm) + "\n---\n\n" + "\n".join(body))
w(os.path.join(ROOT, "sources", "index.json"), json.dumps({"kb_version": KBV, "generated": TODAY, "count": len(SRC), "sources": list(SRC.values())}, ensure_ascii=False, indent=1))

# ---------- 4. 질환 카드 ----------
URG = V["urgency"]
def refs(txt_claims): return ", ".join(txt_claims) if txt_claims else "근거 미확인"
for f in glob.glob(os.path.join(ROOT, "conditions", "KB-COND-*.md")): os.remove(f)
CARDS = {}
for c in CONDS:
    cid_all = list(c["C"].keys())
    def ev(cl): return "sourced" if cl else "unverified"
    regs = [{"id": r[0], "role": r[1], "claims": r[2], "evidence": ev(r[2]), "layer": (r[3] if len(r) > 3 else None)} for r in c.get("reg", [])]
    quals = [{"id": q[0], "claims": q[1], "evidence": ev(q[1])} for q in c.get("qual", [])]
    pains = [{"text": x[0], "claims": x[1], "evidence": ev(x[1])} for x in c.get("pain", [])]
    syms = [{"id": s[0], "label_ko": s[1], "claims": s[2], "evidence": ev(s[2])} for s in c.get("sym", [])]
    reds = [{"text": x[0], "claims": x[1], "rule_ids": x[2], "evidence": ev(x[1])} for x in c.get("red", [])]
    used_src = []
    for p in c.get("src", []) + [cl["s"] for cl in c["C"].values()]:
        if str(p) not in used_src: used_src.append(str(p))
    fm = {
        "kb_id": f"KB-COND-{c['id']}", "kb_version": KBV, "doc_type": "condition_card", "status": "DRAFT_NOT_FOR_RELEASE",
        "review_status": "draft", "reviewers": [],
        "clinical_review": {"required_specialties": c["spec"], "reviewers": [], "approved_at": None},
        "created": TODAY, "created_by": "kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)", "language": "ko",
        "condition": {"name_ko": c["ko"], "name_en": c["en"], "icd10_family": c["icd10"],
                      "icd10_note": "3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움",
                      "icd11": None, "snomed_ct": None},
        "body_mapping": {"regions": regs, "pain_quality": quals, "referred_regions": [{"id": x[0], "claims": x[1], "evidence": ev(x[1])} for x in c.get("refer", [])]},
        "features": {"pain_pattern": pains, "associated_symptoms": syms, "red_flags": reds, "tests_to_confirm_by_clinician": c.get("tests", [])},
        "recommendation": {"specialties": c["spec"], "urgency": c["urg"], "urgency_ko": URG[c["urg"]]["ko"], "urgency_claims": c.get("urg_c", []),
                           "urgency_status": ("sourced_partial_pending_physician" if c.get("urg_c") else "proposed_unverified_pending_physician")},
        "claims": [{"id": k, "source_id": SRC[v["s"]]["id"] if v["s"] in SRC else None, "pmid": (v["s"] if str(v["s"]).isdigit() else None), "location": v["l"], "source_level": v["v"],
                    "summary_ko": v["t"], "anchor_phrase": v.get("k"), "grounding": v["grounding"], "verification_url": (WEB.get(v.get("web"), {}) or {}).get("url")} for k, v in c["C"].items()],
        "sources": [{"id": SRC[p]["id"], "type": SRC[p]["type"], "pmid": (p if str(p).isdigit() else None), "pmcid": SRC[p]["pmcid"], "doi": SRC[p]["doi"], "url": SRC[p]["url"], "year": SRC[p]["year"],
                     "citation": SRC[p]["citation"], "license": SRC[p]["license"]["text"], "reuse": SRC[p]["license"]["reuse"]} for p in used_src if p in SRC],
        "retrieval": {"tool": "NCBI E-utilities (esearch/esummary/efetch), PMC XML", "retrieved_on": TODAY},
        "evidence_tier_app": c["tier"], "tier_note": "앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상",
        "safety": {"red_flag_handoff": bool(reds), "user_facing_wording": "possible_hint_only", "llm_override_of_urgency": "forbidden"},
        "open_questions": c.get("open", []),
    }
    CARDS[c["id"]] = fm
    # 본문
    L = [f"# {c['ko']} ({c['en']}) — 증상·부위 매핑 카드 (초안)\n",
         "> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 \"~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요\" 수준으로 제한합니다.\n",
         "## 1. 신체 매핑 요약", "| 영역 | 역할 | 근거 |", "|---|---|---|"]
    for r in regs: L.append(f"| {REGIONS[r['id']]['ko']} (`{r['id']}`) | {r['role']} | {refs(r['claims'])} |")
    for x in fm["body_mapping"]["referred_regions"]: L.append(f"| (연관·방사) {REGIONS[x['id']]['ko']} (`{x['id']}`) | referred | {refs(x['claims'])} |")
    if quals: L.append(f"\n통증 양상 후보: " + ", ".join(f"{V['pain_quality'][q['id']]}({refs(q['claims'])})" for q in quals))
    L += ["\n## 2. 증상·소견 (출처 근거)"]
    for x in pains: L.append(f"- {x['text']} *[{refs(x['claims'])}]*")
    if syms: L.append("\n**동반 증상 후보**: " + ", ".join(f"{s['label_ko']} [{refs(s['claims'])}]" for s in syms))
    if reds:
        L.append("\n**레드플래그(응급 안내 후보)**")
        for x in reds: L.append(f"- {x['text']} *[{refs(x['claims'])}]* → 규칙 {', '.join(x['rule_ids']) or '미연결'}")
    if c.get("tests"): L += ["\n**진료 시 확인받을 항목(앱이 판정하지 않음)**"] + [f"- {t}" for t in c["tests"]]
    L += ["\n## 3. 근거 요약 (claims)", "| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |", "|---|---|---|---|---|"]
    for k, v in c["C"].items():
        L.append(f"| {k} | {v['t']} | {SRC[v['s']]['id']} — {v['l']} | {v['v']} | {v['grounding']} |")
    L += ["\n## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)",
          f"- 권장 진료과: {', '.join(c['spec'])}", f"- 긴급도(제안): **{URG[c['urg']]['ko']}** — 상태: {fm['recommendation']['urgency_status']}",
          "- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.",
          "\n## 5. 출처·라이선스 메모", "| 출처 | 유형 | 연도 | 라이선스 | 재사용 |", "|---|---|---|---|---|"]
    for s in fm["sources"]:
        L.append(f"| {s['id']} · PMID {s['pmid']}{(' · '+s['pmcid']) if s['pmcid'] else ''} | {s['type']} | {s['year']} | {s['license']} | {s['reuse']} |")
    L += ["\n## 6. 미해결 (확인 필요)"] + [f"- [ ] {o}" for o in c.get("open", [])] + ["- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)", "- [ ] 의사 검수 및 긴급도·레드플래그 확정",
          "\n## 7. 변경 이력", "| 버전 | 일자 | 작성 | 검수 | 내용 |", "|---|---|---|---|---|", f"| {KBV} | {TODAY} | kb-pipeline | (없음) | 초안 생성 |"]
    w(os.path.join(ROOT, "conditions", f"KB-COND-{c['id']}-v{KBV[:-2]}.md"), "---\n" + yml(fm) + "\n---\n\n" + "\n".join(L) + "\n")

# ---------- 5. 레드플래그 ----------
for f in glob.glob(os.path.join(ROOT, "redflags", "KB-RF-*.md")): os.remove(f)
RFCARDS = {}
for r in RFS:
    fm = {"kb_id": f"KB-RF-{r['id'][3:].lower()}", "rule_id": r["id"], "kb_version": KBV, "doc_type": "red_flag_rule", "status": "DRAFT_NOT_FOR_RELEASE", "review_status": "draft", "reviewers": [],
          "clinical_review": {"required_specialties": r["spec"], "reviewers": [], "approved_at": None}, "created": TODAY, "created_by": "kb-pipeline (AI 보조 초안)", "language": "ko",
          "rule_type": "deterministic", "name_ko": r["ko"], "applies_to_regions": r["regions"], "trigger": r["trigger"],
          "output": {"screen": "EMERGENCY_STOP" if r.get("level", "emergency") == "emergency" else "SAME_DAY_ALERT", "message_id": r["msg"], "draft_message_ko": r["draft_msg"],
                     "message_status": "draft_pending_physician_approval", "actions": r["actions"], "llm_override": "forbidden"},
          "claims": [{"id": k, "source_id": SRC[v["s"]]["id"], "pmid": (v["s"] if str(v["s"]).isdigit() else None), "location": v["l"], "source_level": v["v"], "summary_ko": v["t"], "anchor_phrase": v.get("k"), "grounding": v["grounding"], "verification_url": (WEB.get(v.get("web"), {}) or {}).get("url")} for k, v in r["C"].items()],
          "sources": [{"id": SRC[p]["id"], "type": SRC[p]["type"], "pmid": (p if str(p).isdigit() else None), "pmcid": SRC[p]["pmcid"], "doi": SRC[p]["doi"], "url": SRC[p]["url"], "year": SRC[p]["year"], "citation": SRC[p]["citation"], "license": SRC[p]["license"]["text"], "reuse": SRC[p]["license"]["reuse"]}
                      for p in dict.fromkeys([str(x) for x in r.get("src", [])] + [cl["s"] for cl in r["C"].values()])],
          "retrieval": {"tool": "NCBI E-utilities", "retrieved_on": TODAY}, "evidence_tier_app": r["tier"], "safety": {"sensitivity_first": True, "llm_override": "forbidden"},
          "open_questions": r.get("open", [])}
    RFCARDS[r["id"]] = fm
    L = [f"# 레드플래그 규칙 {r['id']} — {r['ko']} (초안)\n", "> ⚠️ **의사 검수 전 초안 — 배포 불가.** 트리거 조건·임계값은 응급의학과 등 자문의사가 확정합니다. 이 문서의 조건은 *출처에 있는 사실을 규칙 구조로 옮긴 후보*입니다.\n",
         "## 1. 목적", r["purpose"], "\n## 2. 트리거(결정론적, 민감도 우선)", "```yaml", yml(r["trigger"]), "```", "\n## 3. 근거 (claims)", "| claim_id | 요약 | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |", "|---|---|---|---|---|"]
    for k, v in r["C"].items(): L.append(f"| {k} | {v['t']} | {SRC[v['s']]['id']} — {v['l']} | {v['v']} | {v['grounding']} |")
    L += ["\n## 4. 출력", f"- 화면: {fm['output']['screen']} · 고정 문구 ID `{r['msg']}` (생성형 아님)", f"- 문구 초안(미승인): {r['draft_msg']}", f"- 동작: {', '.join(r['actions'])}", "- LLM 개입: 금지",
          "\n## 5. 미해결 (확인 필요)"] + [f"- [ ] {o}" for o in r.get("open", [])] + ["- [ ] gold vignette 세트(의사 작성)로 회귀 테스트", "- [ ] 국내 응급 체계(119) 문구 확정"]
    w(os.path.join(ROOT, "redflags", f"{fm['kb_id']}-v{KBV[:-2]}.md"), "---\n" + yml(fm) + "\n---\n\n" + "\n".join(L) + "\n")

# ---------- 6. 영역 ----------
for f in glob.glob(os.path.join(ROOT, "regions", "KB-REGION-*.md")): os.remove(f)
by_region = {rid: [] for rid in REGIONS}
for cid, fm in CARDS.items():
    for r in fm["body_mapping"]["regions"]:
        if r["id"] not in REGIONS: problems.append(f"{cid}: 알 수 없는 영역 {r['id']}"); continue
        by_region[r["id"]].append({"condition_id": cid, "name_ko": fm["condition"]["name_ko"], "role": r["role"], "evidence": r["evidence"], "claims": r["claims"],
                                   "urgency": fm["recommendation"]["urgency"], "evidence_tier_app": fm["evidence_tier_app"], "red_flag_rules": sorted({x for rf in fm["features"]["red_flags"] for x in rf["rule_ids"]})})
REF_IN = {rid: [] for rid in REGIONS}
for cid, fm in CARDS.items():
    for x in fm["body_mapping"]["referred_regions"]:
        REF_IN[x["id"]].append({"from_condition": cid, "claims": x["claims"], "evidence": x["evidence"]})
for rid, rg in REGIONS.items():
    fm = {"kb_id": f"KB-REGION-{rid}", "kb_version": KBV, "doc_type": "region_map", "status": "DRAFT_NOT_FOR_RELEASE", "review_status": "draft", "reviewers": [],
          "clinical_review": {"required_specialties": ["해부학자(영역·구조 검수)", "관련 임상과"], "reviewers": [], "approved_at": None}, "created": TODAY, "language": "ko",
          "region": {"id": rid, "scheme": rg["scheme"], "label_ko": rg["ko"], "label_en": rg["en"], "laterality": rg["lat"], "quadrants": rg.get("quad", [])},
          "layers": {"skin": rg.get("skin", []), "msk": rg.get("msk", []), "organ": rg.get("organ", [])},
          "anatomical_ids": {"fma_id": "TODO", "bodyparts3d_id": "TODO", "snomed_ct": "TODO"},
          "anatomy_basis": "표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.",
          "referred_pain_links": REF_IN[rid], "referred_pain_note": "출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장",
          "conditions_mapped": by_region[rid]}
    L = [f"# {rg['ko']} (`{rid}`)\n", "> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.\n", "| 레이어 | 구조 |", "|---|---|"]
    for lay, key in (("L0 피부 표면", "skin"), ("L1 근골격", "msk"), ("L2 장기", "organ")): L.append(f"| {lay} | {', '.join(rg.get(key, [])) or '-'} |")
    L += ["\n## 이 영역에 매핑된 질환 카드 (자동 생성)", "| 질환 | 역할 | 근거 | 긴급도(제안) |", "|---|---|---|---|"]
    for x in sorted(by_region[rid], key=lambda z: (z['role'] != 'primary', z['condition_id'])): L.append(f"| {x['name_ko']} (`{x['condition_id']}`) | {x['role']} | {x['evidence']} {','.join(x['claims'])} | {URG[x['urgency']]['ko']} |")
    w(os.path.join(ROOT, "regions", f"KB-REGION-{rid}-v{KBV[:-2]}.md"), "---\n" + yml(fm) + "\n---\n\n" + "\n".join(L) + "\n")

# ---------- 7. 인덱스 ----------
quad = {}
for rid, rg in REGIONS.items():
    for q in rg.get("quad", []): quad.setdefault(q, []).append(rid)
w(os.path.join(ROOT, "index", "region_to_conditions.json"), json.dumps({"kb_version": KBV, "generated": TODAY, "status": "DRAFT_NOT_FOR_RELEASE",
    "note": "evidence=unverified 는 출처 문장이 아직 없는 매핑(의사 검수 전 사용 금지). 사용자 UI는 release 번들만 사용.",
    "quadrant_to_regions": quad, "regions": {rid: {"label_ko": REGIONS[rid]["ko"], "scheme": REGIONS[rid]["scheme"], "laterality": REGIONS[rid]["lat"], "conditions": by_region[rid]} for rid in REGIONS}}, ensure_ascii=False, indent=1))
sym = {}
for cid, fm in CARDS.items():
    for s in fm["features"]["associated_symptoms"]:
        sym.setdefault(s["id"], []).append({"condition_id": cid, "name_ko": fm["condition"]["name_ko"], "evidence": s["evidence"], "claims": s["claims"], "urgency": fm["recommendation"]["urgency"]})
    for q in fm["body_mapping"]["pain_quality"]:
        sym.setdefault("quality:" + q["id"], []).append({"condition_id": cid, "name_ko": fm["condition"]["name_ko"], "evidence": q["evidence"], "claims": q["claims"], "urgency": fm["recommendation"]["urgency"]})
w(os.path.join(ROOT, "index", "symptom_to_conditions.json"), json.dumps({"kb_version": KBV, "generated": TODAY, "status": "DRAFT_NOT_FOR_RELEASE",
    "vocab": {**{k: v for k, v in V["symptoms"].items()}, **{"quality:" + k: v for k, v in V["pain_quality"].items()}}, "symptoms": sym}, ensure_ascii=False, indent=1))
w(os.path.join(ROOT, "index", "redflags.json"), json.dumps({"kb_version": KBV, "generated": TODAY, "status": "DRAFT_NOT_FOR_RELEASE", "rules": list(RFCARDS.values())}, ensure_ascii=False, indent=1))
json.dump({"cards": CARDS, "rfs": RFCARDS, "regions": REGIONS, "src": SRC}, open(os.path.join(ROOT, "..", "kb-work", "gen_state.json"), "w"), ensure_ascii=False)
w(os.path.join(ROOT, "sources", "web_verification.json"), json.dumps({"note": "PMC/PubMed에 없는 공개 웹 본문(가이드라인 출판사 사이트 등)으로 근거 문구를 대조한 기록. 원문 스냅샷은 저작권 때문에 저장소에 두지 않고 URL·해시·확인 문구만 기록.", "verified_anchors": WEBLOG}, ensure_ascii=False, indent=1))

# ---------- 8. 추론층 (v3) — 검증된 claim 과 절대 섞지 않음: inferences/ 폴더·별도 번들(kb.inferences.draft.json)만 사용 ----------
for f in glob.glob(os.path.join(ROOT, "inferences", "KB-INF-*.md")): os.remove(f)
CONDBY = {c["id"]: c for c in CONDS}
INFDOCS = {}
for inf in INFS:
    prem = []
    for i, pr in enumerate(inf["premises"], 1):
        if "from" in pr:                                   # 카드의 기존 claim 을 전제로 인용 (cond_id.Cn)
            cid, ck = pr["from"].split(".")
            if cid not in CONDBY or ck not in CONDBY[cid]["C"]:
                problems.append(f"{inf['id']} P{i}: 전제 참조 {pr['from']} 없음"); continue
            cl = CONDBY[cid]["C"][ck]
            g = cl["grounding"]; s_, k_, l_, t_ = cl["s"], cl.get("k"), cl["l"], cl["t"]
        else:
            cl = {"s": str(pr["s"]), "k": pr["k"], "l": pr["l"], "v": pr.get("v", ""), "t": pr["t"]}
            g = ground(inf["id"], f"P{i}", cl); s_, k_, l_, t_ = cl["s"], cl["k"], cl["l"], cl["t"]
        sp = SRC.get(s_)
        prem.append({"id": f"P{i}", "from_claim": pr.get("from"), "source_id": sp["id"] if sp else None, "pmid": (s_ if str(s_).isdigit() else None),
                     "doi": sp["doi"] if sp else None, "location": l_, "quote": k_, "summary_ko": t_, "grounding": g})
    fm = {"kb_id": f"KB-INF-{inf['id']}", "inference_id": inf["id"], "type": "inference", "doc_type": "inference", "label": INF_LABEL,
          "display": {"banner_ko": "⚠️ " + INF_LABEL + " — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.", "must_show_label": True, "user_facing": False},
          "kb_version": KBV, "status": "INFERENCE_NOT_FOR_RELEASE", "review_status": "draft", "reviewers": [],
          "clinical_review": {"required_specialties": inf.get("spec", []), "reviewers": [], "approved_at": None},
          "release_policy": "never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)",
          "created": TODAY, "created_by": "kb-pipeline (AI 추론 — 사람이 검수하지 않음)", "language": "ko",
          "inference_kind": inf["kind"], "title_ko": inf["title"], "hypothesis_ko": inf["hypothesis"],
          "targets": {"conditions": inf.get("conditions", []), "regions": inf.get("regions", []), "symptoms": inf.get("symptoms", []), "layer": inf.get("layer")},
          "premises": prem, "reasoning_chain_ko": inf["reasoning"],
          "confidence": inf["confidence"], "confidence_rationale_ko": inf["confidence_why"],
          "would_confirm_ko": inf["confirm"], "would_refute_ko": inf["refute"], "open_questions": inf.get("open", [])}
    for rid in fm["targets"]["regions"]:
        if rid not in REGIONS: problems.append(f"{inf['id']}: 알 수 없는 영역 {rid}")
    for cid in fm["targets"]["conditions"]:
        if cid not in CONDBY: problems.append(f"{inf['id']}: 알 수 없는 카드 {cid}")
    INFDOCS[inf["id"]] = fm
    L = [f"# [추론] {inf['title']}\n", f"> {fm['display']['banner_ko']}\n> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.\n",
         f"- 유형: `{inf['kind']}` · 신뢰도(AI 자체 평가): **{inf['confidence']}** — {inf['confidence_why']}",
         f"- 대상 카드: {', '.join(inf.get('conditions', [])) or '-'} · 대상 영역(3D): {', '.join(inf.get('regions', [])) or '-'}" + (f" · 레이어: {inf.get('layer')}" if inf.get('layer') else ""),
         "\n## 1. 가설(추론 결론)", inf["hypothesis"], "\n## 2. 전제 — 출처 문장(검증 상태 포함)", "| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |", "|---|---|---|---|---|---|"]
    for x in prem: L.append(f"| {x['id']}{(' ('+x['from_claim']+')') if x['from_claim'] else ''} | {x['source_id']}{(' · DOI '+x['doi']) if x['doi'] else ''} | {x['location']} | \"{x['quote']}\" | {x['summary_ko']} | {x['grounding']} |")
    L += ["\n## 3. 추론 과정(쉬운 말)"] + [f"{n}. {t}" for n, t in enumerate(inf["reasoning"], 1)]
    L += ["\n## 4. 무엇이 확인/반박하나", "**확인 근거가 될 것**"] + [f"- {t}" for t in inf["confirm"]] + ["\n**반박 근거가 될 것**"] + [f"- {t}" for t in inf["refute"]]
    L += ["\n## 5. 미해결"] + [f"- [ ] {o}" for o in inf.get("open", [])] + ["- [ ] 의사 검수(추론 타당성·위험성)", "- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)"]
    w(os.path.join(ROOT, "inferences", f"KB-INF-{inf['id']}-v{KBV[:-2]}.md"), "---\n" + yml(fm) + "\n---\n\n" + "\n".join(L) + "\n")
_ov = {}
for iid, fm in INFDOCS.items():
    for rid in fm["targets"]["regions"]: _ov.setdefault(rid, []).append({"inference_id": iid, "label": INF_LABEL, "kind": fm["inference_kind"], "confidence": fm["confidence"], "conditions": fm["targets"]["conditions"]})
w(os.path.join(ROOT, "inferences", "index.json"), json.dumps({"kb_version": KBV, "generated": TODAY, "status": "INFERENCE_NOT_FOR_RELEASE", "label": INF_LABEL,
    "note": "추론층 전용 색인(3D 영역 오버레이). 검증된 region_to_conditions 색인과 별개이며 사용자 화면에 쓰지 않음.", "region_overlay": _ov, "count": len(INFDOCS)}, ensure_ascii=False, indent=1))
print(f"inferences={len(INFDOCS)}")
print(f"cards={len(CARDS)} rfs={len(RFCARDS)} regions={len(REGIONS)} sources={len(SRC)}")
print("문제:", len(problems))
for p in problems: print(" -", p)
