---
kb_id: KB-COND-acute_rhinosinusitis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [이비인후과, 가정의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 부비동염
  name_en: Acute rhinosinusitis
  icd10_family: [J01]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: face_maxillary
    role: possible
    claims: [C1]
    evidence: sourced
    layer: organ
  - id: head_frontal
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  - id: face_periorbital
    role: possible
    claims: [C2, C3]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 코막힘/콧물에 안면 통증·압박감 또는 후각 저하가 동반되는 경우
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: nasal_congestion
    label_ko: 코막힘·콧물
    claims: [C1]
    evidence: sourced
  - id: facial_pressure
    label_ko: 안면 통증·압박감
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 눈 주위 부종·시력 변화·심한 두통/의식 변화·고열 → 응급(근거 확인 필요)
    claims: [C3, C4]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [진찰(대부분 영상 불필요 — 의료진 판단)]
recommendation:
  specialties: [이비인후과, 가정의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-32495003, pmid: '32495003', location: Diagnosis, source_level: EPOS 2020 요약, summary_ko: '코 증상 2개 이상 중 하나는 코막힘 또는 콧물이며, 다른 하나는 안면 통증/압박 또는 후각 감소/소실일 때 급성 부비동염 의심', anchor_phrase: ARS should be suspected when there are two or more nasal symptoms, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-21310056, pmid: '21310056', location: Complications, source_level: 리뷰(2011), summary_ko: 안와 주위·안와 봉와직염이 급성 세균성 부비동염의 가장 흔한 합병증, anchor_phrase: Periorbital or orbital cellulitis is the most common complication of ABRS, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-21310056, pmid: '21310056', location: Complications, source_level: 리뷰(2011), summary_ko: 안와 주위 봉와직염은 눈 주위 통증·부종·고열로 나타남, anchor_phrase: 'manifests as orbital pain, edema, and high fever', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-26770282, pmid: '26770282', location: Complications, source_level: 리뷰(2015), summary_ko: 시력 저하·안압 상승·안구운동 마비가 있으면 즉시 수술이 필요, anchor_phrase: 'Immediate surgery is needed in any case of reduced vision, intraocular pressure elevation, or ophthalmoplegia', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-32495003, type: narrative_review, pmid: '32495003', pmcid: PMC7266914, doi: 10.1007/s11882-020-00917-5, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7266914/', year: 2020, citation: 'Jaume F, Valls-Mateus M, Mullol J. Common Cold and Acute Rhinosinusitis: Up-to-Date Management in 2020. Curr Allergy Asthma Rep. 2020;20(7):28.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-21310056, type: guideline, pmid: '21310056', pmcid: PMC3055847, doi: 10.1186/1710-1492-7-2, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3055847/', year: 2011, citation: 'Desrosiers M, Evans GA, Keith PK, et al. Canadian clinical practice guidelines for acute and chronic rhinosinusitis. Allergy Asthma Clin Immunol. 2011;7(1):2.', license: CC BY-2.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-26770282, type: narrative_review, pmid: '26770282', pmcid: PMC4702057, doi: 10.3205/cto000123, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4702057/', year: 2015, citation: 'Weber RK, Hosemann W. Comprehensive review on endonasal endoscopic sinus surgery. GMS Curr Top Otorhinolaryngol Head Neck Surg. 2015;14:Doc08.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: ['AAO-HNS 지침(25832968, 40742114) 초록 미검토', 통증 위치(상악·전두·안와)의 구체 근거 미확보 — 영역 매핑 unverified, 'v3: 눈 주위 영역은 ''합병증'' 근거 — 단순 부비동염의 통증 부위로 쓰지 말고 레드플래그 문맥에서만 사용']
---

# 급성 부비동염 (Acute rhinosinusitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 볼·광대(상악) 부위 (`face_maxillary`) | possible | C1 |
| 이마 (`head_frontal`) | possible | C1 |
| 눈 주위·눈 뒤 (`face_periorbital`) | possible | C2, C3 |

## 2. 증상·소견 (출처 근거)
- 코막힘/콧물에 안면 통증·압박감 또는 후각 저하가 동반되는 경우 *[C1]*

**동반 증상 후보**: 코막힘·콧물 [C1], 안면 통증·압박감 [C1]

**레드플래그(응급 안내 후보)**
- 눈 주위 부종·시력 변화·심한 두통/의식 변화·고열 → 응급(근거 확인 필요) *[C3, C4]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(대부분 영상 불필요 — 의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 코 증상 2개 이상 중 하나는 코막힘 또는 콧물이며, 다른 하나는 안면 통증/압박 또는 후각 감소/소실일 때 급성 부비동염 의심 | SRC-PMID-32495003 — Diagnosis | EPOS 2020 요약 | verified_in_fulltext |
| C2 | 안와 주위·안와 봉와직염이 급성 세균성 부비동염의 가장 흔한 합병증 | SRC-PMID-21310056 — Complications | 리뷰(2011) | verified_in_fulltext |
| C3 | 안와 주위 봉와직염은 눈 주위 통증·부종·고열로 나타남 | SRC-PMID-21310056 — Complications | 리뷰(2011) | verified_in_fulltext |
| C4 | 시력 저하·안압 상승·안구운동 마비가 있으면 즉시 수술이 필요 | SRC-PMID-26770282 — Complications | 리뷰(2015) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 이비인후과, 가정의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-32495003 · PMID 32495003 · PMC7266914 | narrative_review | 2020 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-21310056 · PMID 21310056 · PMC3055847 | guideline | 2011 | CC BY-2.0 | excerpt_with_attribution |
| SRC-PMID-26770282 · PMID 26770282 · PMC4702057 | narrative_review | 2015 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] AAO-HNS 지침(25832968, 40742114) 초록 미검토
- [ ] 통증 위치(상악·전두·안와)의 구체 근거 미확보 — 영역 매핑 unverified
- [ ] v3: 눈 주위 영역은 '합병증' 근거 — 단순 부비동염의 통증 부위로 쓰지 말고 레드플래그 문맥에서만 사용
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
