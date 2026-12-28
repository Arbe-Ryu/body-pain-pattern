"""README.md 생성(카드·출처 통계는 실제 파일에서 집계)."""
import os, sys, json, collections
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, ROOT)
import build

cards = build.load_dir("conditions", "KB-COND-*.md"); rules = build.load_dir("redflags", "KB-RF-*.md")
regions = build.load_dir("regions", "KB-REGION-*.md"); sources = build.load_dir("sources", "SRC-*.md")
URG = {"emergency": "응급", "same_day": "당일", "within_days": "수일내", "routine": "일반"}

def group(rid):
    if rid.startswith(("abd", "groin", "perineum", "scrotum")): return "복부·골반"
    if rid.startswith(("chest", "trunk")): return "흉부"
    if rid.startswith(("head", "face", "ear", "throat", "neck")): return "두경부"
    if rid.startswith(("back", "leg_post")): return "등·허리"
    return "팔다리·관절"
GROUPS = ["복부·골반", "흉부", "두경부", "등·허리", "팔다리·관절"]
import yaml
FILEGRP = {"cond_abdomen": "복부·골반", "cond_chest": "흉부", "cond_headneck": "두경부", "cond_back": "등·허리", "cond_limbs": "팔다리·관절"}
CID = {}
import glob
for fp in sorted(glob.glob(os.path.join(ROOT, "spec", "cond_*.yaml"))):
    g0 = FILEGRP.get(os.path.basename(fp)[:-5])
    for x in yaml.safe_load(open(fp, encoding="utf-8")): CID[x["id"]] = x.get("grp") or g0
by = collections.defaultdict(list)
for c in cards: by[CID[c["kb_id"][8:]]].append(c)

def ev_summary(c):
    cl = c["claims"]; g = collections.Counter(x["grounding"] for x in cl)
    n_unv = sum(1 for r in c["body_mapping"]["regions"] if r["evidence"] == "unverified")
    s = f"claim {len(cl)}"
    if g.get("inherited_unverified"): s += f" (이어받음·미검증 {g['inherited_unverified']})"
    if n_unv: s += f" · 영역 미확인 {n_unv}/{len(c['body_mapping']['regions'])}"
    return s

infs = build.load_dir("inferences", "KB-INF-*.md")
import subprocess, ast
_v = subprocess.run([sys.executable, os.path.join(ROOT, "validate.py"), "--offline"], capture_output=True, text=True, cwd=ROOT).stdout
UNV = next((ast.literal_eval(l.split(": ", 1)[1]) for l in _v.splitlines() if l.startswith("출처 미확인 매핑")), {})
gc0 = collections.Counter(x["grounding"] for d in cards + rules for x in d["claims"])
L = ["# 의료 지식베이스(KB) v0.3 — 초안 (+ 별도 추론층)\n",
     "> ⚠️ **전 문서 `review_status: draft` — 의사 검수 전 앱 배포·사용자 노출 금지.** 이 KB는 *가능성 정보·진료 안내* 용도이며 진단이 아닙니다. 긴급도·레드플래그 조건은 AI가 출처에서 정리한 *제안*이고 의사 확정 전입니다.\n",
     f"- 카드 **{len(cards)}** · 레드플래그 규칙 **{len(rules)}** · 영역 **{len(regions)}** · 출처 **{len(sources)}** (생성: gen.py → build.py → validate.py)",
     "- 배포용 번들 `kb.json`은 승인(approved/released)+검수자+모든 claim 검증 통과 문서만 포함 → 현재 **0건(정상)**. 전체 초안은 `kb.draft.json`.\n",
     "## v0.2 → v0.3 변경(3차 보강 + 추론층)\n",
     "| 항목 | v0.2 | v0.3 |", "|---|---|---|",
     "| 카드 | 68 | %d |" % len(cards), "| 레드플래그 규칙 | 8 | %d |" % len(rules), "| 영역 | 45 | %d |" % len(regions),
     "| 출처 | 158 | %d (PMID %d + 비-PMID 웹 %d) |" % (len(sources), sum(1 for x in sources if x.get("pmid")), sum(1 for x in sources if not x.get("pmid"))),
     "| 검증된 claim(문구 대조 통과) | 257 (fulltext 192·abstract 44·웹 21) | %d (fulltext %d·abstract %d·웹 %d), 미검증 %d |" % (sum(v for k, v in gc0.items() if k.startswith("verified")), gc0.get("verified_in_fulltext", 0), gc0.get("verified_in_abstract", 0), gc0.get("verified_in_web_text", 0), sum(v for k, v in gc0.items() if not k.startswith("verified"))),
     "| 출처 없는 영역 매핑 | 41 | %s |" % UNV.get("region_mapping", 0), "| 출처 없는 증상 매핑 | 9 | %s |" % UNV.get("symptom_mapping", 0),
     "| 출처 없는 레드플래그 문구 | 26 | %s |" % UNV.get("red_flag_text", 0), "| 출처 없는 통증양상 | 2 | %s |" % UNV.get("pain_quality", 0),
     "| open_questions | 218 | %d |" % sum(len(d["open_questions"]) for d in cards + rules),
     "| 추론(별도 번들, 검증 안 됨) | 0 | %d |" % len(infs),
     "- 신규 카드 14: 늑간신경통·대전자 통증 증후군·슬개대퇴 통증·내측 경골 스트레스 증후군·모턴 신경종·방아쇠수지·주관 증후군·말초동맥질환·요추관 협착증·고환 염전(응급)·치열·축성 척추관절염·대상포진 후 신경통·급성 위장관염 (`spec/cond_v03.yaml`)",
     "- 신규 영역 `scrotum_testis`(음낭·고환), 신규 레드플래그 `RF-SCROTUM-ACUTE`(급성 음낭 통증, 응급), 신규 증상 어휘 5(파행·손가락 걸림·배변통·음낭 부종·이질통)",
     "- 기존 카드 31개 보강(`spec/amend_v03.yaml`): 출처 없던 영역·증상·레드플래그 문구에 원문 문장 claim 연결, 연관통(담석→오른쪽 어깨·견갑, 결석→사타구니, 월경통→허리·허벅지, 자궁내막증→어깨 등) 추가",
     "- 영역 매핑에 3D 레이어(`layer`: skin/msk/organ) 필드 추가 — 신규 카드·보강 매핑에 표기",
     "- 새로 반영한 한국 학회·국내 지침: 대한혈관외과학회 DVT(2016)·대한자궁내막증학회(2018)·한국 IBS 지침(2017)·상기도감염 항생제 지침(2017)·소아 중이염 지침(2012)·한국 급성췌장염 지침(2023)·대한통증학회 PHN 지침(2026)·대한류마티스학회 축성 척추관절염 권고(2026)·한국 급성 위장관염 지침(2019)·대한비뇨의학회지 음낭통 리뷰(2015)",
     "- validate.py: DOI를 PubMed articleids와 대조하는 검사 + 추론층 분리 검사 추가\n",
     "## ⚠️ 추론층 — 추론 (AI 추론, 검증되지 않음)\n",
     "> **여기의 내용은 사실이 아닙니다.** 검증된 출처 문장(premises)들을 AI가 조합해 세운 *가설*입니다. 앱·사용자에게 사실로 표시하거나 판정에 쓰면 안 됩니다.\n",
     "- 위치: `inferences/KB-INF-INF-*.md` + 번들 `kb.inferences.draft.json`(`bundle_kind: inference_draft`), 원천 `spec/inferences.yaml`. `kb.json`·`kb.draft.json`에는 절대 들어가지 않음(validate.py가 혼입·라벨·빈 검수자·승인 강제 차단을 자체 시험)",
     "- 각 추론: 전제(PMID+원문 문장, 모두 원문 대조 통과) → 추론 사슬 → 신뢰도(low/med/high)+근거 → 확인/반박 조건 → `review_status: draft`, `reviewers: []`",
     "- 추론이 확인되더라도 그대로 승격하지 않음 — 새 출처를 확보해 검증된 claim으로 다시 작성해야 함\n",
     "| id | 종류 | 제목 | 신뢰도 |", "|---|---|---|---|"] + [f"| `{i['inference_id']}` | {i['inference_kind']} | {i['title_ko']} | {i['confidence']} |" for i in sorted(infs, key=lambda x: x['inference_id'])] + ["",
     "## v0.1 → v0.2 변경(2차 보강)\n",
     "| 항목 | v0.1 | v0.2 |", "|---|---|---|",
     "| 카드 | 54 | 68 |", "| 출처 | 120 | 158 (PMID 156 + 비-PMID 웹 2) |",
     "| claim 근거 검증 | 169건 중 161 verified(fulltext 130·abstract 31), 8 이어받음·미검증 | 257건 중 257 verified(fulltext 192·abstract 44·웹본문 21), 이어받음·미검증 0 |",
     "| open_questions | 161 | 218 |",
     "- 추가 카드 14: 회전근개 질환·동결견·외측/내측 상과염·아킬레스건병증/파열·ACL 손상·류마티스 관절염·화농성 관절염·발목 염좌·드퀘르뱅·고관절 골관절염·섬유근통·아급성 갑상선염. (늑간신경통은 증상 출처를 확보하지 못해 미추가)",
     "- 원천은 `spec/cond_msk2.yaml`, `cond_misc2.yaml` + 보강층 `spec/amend_v02*.yaml`(기존 spec은 보존, `tools/common.py: apply_amend`로 덧씌움)",
     "- 비-PMID 출처(`SRC-WEB-*`)는 요약+링크만. 확인 문구·URL·스냅샷 해시는 `sources/web_verification.json`(스냅샷 원문은 저작권 때문에 git 제외)\n",
     "## 폴더\n", "| 폴더 | 내용 |", "|---|---|",
     "| `regions/` | 신체 영역 정의(복부 9분할·흉부·두경부·등·팔다리), 층(피부/근골격/장기), 연관통 링크(출처 있는 것만) |",
     "| `conditions/` | 질환 카드 MD(front matter: ICD-10, 영역, 통증양상, 동반증상, 레드플래그, 진료과, 긴급도, claim↔출처) |",
     "| `redflags/` | 결정론적 응급 규칙(LLM 개입 금지, 문구는 의사 승인 전 초안) |",
     "| `sources/` | 출처 메타 + 재사용 허용 PMC OA 라이선스 출처만 원문 발췌 |",
     "| `index/` | region→conditions, symptom→conditions, redflags JSON |",
     "| `schemas/` | JSON Schema(카드·규칙·영역·출처·색인) |",
     "| `spec/` | 카드·규칙·영역·어휘의 원천 YAML(여기를 고치고 `gen.py` 재실행) |",
     "| `tools/` | E-utilities 헬퍼, 생성기(gen.py), 검색 스크립트 |\n",
     "## 사용법\n", "```bash", "python3 tools/gen.py     # spec/*.yaml → 문서·색인 생성 + 근거 문구 검증(E-utilities, ≤3 req/s, 캐시)", "python3 build.py         # kb.json(배포) / kb.draft.json(초안) 생성", "python3 validate.py      # 스키마·PMID 실재·근거·어휘·금지표현·라이선스·릴리스 게이트 검사 (--offline 가능)", "python3 tools/readme.py  # 이 README 재생성", "```\n",
     "## 영역 그룹별 카드 수\n", "| 그룹 | 카드 수 |", "|---|---|"]
for g in GROUPS: L.append(f"| {g} | {len(by[g])} |")
L.append(f"| **합계** | **{len(cards)}** |\n")
for g in GROUPS:
    L += [f"### {g}\n", "| 카드(id) | 질환 | 긴급도(제안) | 앱 등급 | 검증 요약 |", "|---|---|---|---|---|"]
    for c in sorted(by[g], key=lambda c: c["kb_id"]):
        L.append(f"| `{c['kb_id'][8:]}` | {c['condition']['name_ko']} | {URG[c['recommendation']['urgency']]} | {c['evidence_tier_app']} | {ev_summary(c)} |")
    L.append("")
L += ["## 영역별 매핑된 질환 수\n", "| 영역 id | 이름 | primary/initial | possible |", "|---|---|---|---|"]
for r in regions:
    cm = r["conditions_mapped"]
    a = sum(1 for x in cm if x["role"] in ("primary", "initial")); b = sum(1 for x in cm if x["role"] == "possible")
    L.append(f"| `{r['region']['id']}` | {r['region']['label_ko']} | {a} | {b} |")
L += ["\n## 레드플래그 규칙\n", "| 규칙 | 이름 | 수준 | claim | 열린 항목 |", "|---|---|---|---|---|"]
for r in rules:
    L.append(f"| `{r['rule_id']}` | {r['name_ko']} | {r['output']['screen']} | {len(r['claims'])} | {len(r['open_questions'])} |")
tc = collections.Counter(s["type"] for s in sources); lc = collections.Counter(s["license"]["text"] for s in sources); rc = collections.Counter(s["license"]["reuse"] for s in sources)
gc = collections.Counter(x["grounding"] for d in cards + rules for x in d["claims"])
L += ["\n## 출처 통계\n", f"- 유형: {dict(tc)}", f"- 재사용: {dict(rc)}", f"- 라이선스(상위): {dict(lc.most_common(8))}", f"- claim 근거 문구 검증: {dict(gc)}  (`inherited_unverified` = 이전 샘플에서 이어받았으나 이번에 원문 재확인 못 한 것 — 검수 전 필수 대조)\n",
      "## 확인 필요(요약)\n"]
op = collections.Counter(); 
for d in cards + rules: op[d["kb_id"]] = len(d["open_questions"])
L.append(f"- 열린 항목(open_questions) 총 {sum(op.values())}건 — 카드별 문서 하단 '확인 필요' 참고")
L += ["- `evidence: unverified` 매핑(영역·증상·레드플래그 문구)은 출처 문장이 아직 없는 후보 — 의사 검수 전 사용 금지",
      "- 긴급도(응급/당일/수일내/일반)는 전부 '제안' — 근거 claim이 연결된 경우에도 의사 확정 필요",
      "- ICD-10은 3단위 분류만 기재(KCD 코딩 전문가 검수 필요), ICD-11/SNOMED 미기재",
      "- FMA/BodyParts3D id는 TODO (3D 모델과 매핑 시 해부학자 검수)",
      "- 앱 근거 등급 A–D는 설계안(자문위원회 승인 필요). 출처 자체의 근거수준은 claim 별로 별도 보존",
      "- 한국 학회 지침: v0.2(GERD·소화성궤양·기능성소화불량·통풍·SAH 2018·요로감염 2018·질병관리청 편두통·대한내과학회지 흉통 리뷰) + v0.3(위 10건). 대한심장학회·대한두통학회·대한정형외과학회 지침은 증상 문장 확보 실패/미반영",
      "- 추론층(`inferences/`)은 전부 가설 — 앱 노출 금지, 라벨 \"추론 (AI 추론, 검증되지 않음)\" 필수 표시",
      "- AHA/ACC 2021 흉통 인용은 공개 웹 발췌로 대조(원문 PDF 절·권고 번호 최종 확인 필요)", "- 초안 작성: AI 보조(kb-pipeline). 모든 수치는 출처 문장에서만 옮김; 확인 못 한 수치는 '확인 필요'로 표기\n"]
open(os.path.join(ROOT, "README.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")
print("README.md written", {g: len(by[g]) for g in GROUPS})
