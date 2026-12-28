---
kb_id: KB-COND-acute_pharyngitis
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
  name_ko: 급성 인두염(목 통증)
  name_en: Acute pharyngitis
  icd10_family: [J02]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: throat
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 인두와 주변 조직의 염증으로 인한 목 통증
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: sore_throat
    label_ko: 인후통
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 침을 삼키기 어렵거나 침 흘림·입 벌리기 어려움·호흡곤란 → 응급(근거 확인 필요)
    claims: [C2]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: ['진찰, 필요 시 신속항원검사(의료진 판단)']
recommendation:
  specialties: [이비인후과, 가정의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-32273409, pmid: '32273409', location: Introduction, source_level: 리뷰(2020), summary_ko: 인두염은 인두 및 주변 조직의 염증으로 인한 인후통, anchor_phrase: inflammation of the pharynx and surrounding tissues, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-29299900, pmid: '29299900', location: Pharyngotonsillitis, source_level: 대한감염학회 등 한국 상기도감염 항생제 지침(2017), summary_ko: '증상이 심하고 지속되거나 삼키기 어렵고, 기도 폐쇄를 시사하는 증상이 있으면 급성 합병증을 고려', anchor_phrase: 'Acute complications of pharyngotonsillitis should be considered when the patient shows severe and persistent symptoms, has difficulty swallowing', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-29299900, pmid: '29299900', location: Pharyngotonsillitis, source_level: 한국 상기도감염 지침(2017), summary_ko: A군 연쇄상구균 인두편도염은 중이염·편도주위농양 같은 화농성 합병증으로 이어질 수 있음, anchor_phrase: 'may lead to acute suppurative complications, such as otitis media and peritonsillar abscess', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-32273409, type: narrative_review, pmid: '32273409', pmcid: PMC7145142, doi: null, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7145142/', year: 2020, citation: 'Sykes EA, Wu V, Beyea MM, et al. Pharyngitis: Approach to diagnosis and treatment. Can Fam Physician. 2020;66(4):251-257.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-22965026, type: guideline, pmid: '22965026', pmcid: PMC7108032, doi: 10.1093/cid/cis629, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7108032/', year: 2012, citation: 'Shulman ST, Bisno AL, Clegg HW, et al. Clinical practice guideline for the diagnosis and management of group A streptococcal pharyngitis: 2012 update by the Infectious Diseases Society of America. Clin Infect Dis. 2012;55(10):e86-102.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-29299900, type: guideline, pmid: '29299900', pmcid: PMC5754344, doi: 10.3947/ic.2017.49.4.326, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5754344/', year: 2017, citation: 'Yoon YK, Park CS, Kim JW, et al. Guidelines for the Antibiotic Use in Adults with Acute Upper Respiratory Tract Infections. Infect Chemother. 2017;49(4):326-352.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [원인(바이러스/세균/진균) 구분과 항생제 필요성은 앱 범위 밖, IDSA 2012(22965026) 초록 미검토, 깊은 목 감염/후두개염 경고 증상 근거 미확보]
---

# 급성 인두염(목 통증) (Acute pharyngitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 목구멍(인후) (`throat`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 인두와 주변 조직의 염증으로 인한 목 통증 *[C1]*

**동반 증상 후보**: 인후통 [C1]

**레드플래그(응급 안내 후보)**
- 침을 삼키기 어렵거나 침 흘림·입 벌리기 어려움·호흡곤란 → 응급(근거 확인 필요) *[C2]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰, 필요 시 신속항원검사(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 인두염은 인두 및 주변 조직의 염증으로 인한 인후통 | SRC-PMID-32273409 — Introduction | 리뷰(2020) | verified_in_fulltext |
| C2 | 증상이 심하고 지속되거나 삼키기 어렵고, 기도 폐쇄를 시사하는 증상이 있으면 급성 합병증을 고려 | SRC-PMID-29299900 — Pharyngotonsillitis | 대한감염학회 등 한국 상기도감염 항생제 지침(2017) | verified_in_fulltext |
| C3 | A군 연쇄상구균 인두편도염은 중이염·편도주위농양 같은 화농성 합병증으로 이어질 수 있음 | SRC-PMID-29299900 — Pharyngotonsillitis | 한국 상기도감염 지침(2017) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 이비인후과, 가정의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-32273409 · PMID 32273409 · PMC7145142 | narrative_review | 2020 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-22965026 · PMID 22965026 · PMC7108032 | guideline | 2012 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-29299900 · PMID 29299900 · PMC5754344 | guideline | 2017 | CC BY-NC-3.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 원인(바이러스/세균/진균) 구분과 항생제 필요성은 앱 범위 밖
- [ ] IDSA 2012(22965026) 초록 미검토
- [ ] 깊은 목 감염/후두개염 경고 증상 근거 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
