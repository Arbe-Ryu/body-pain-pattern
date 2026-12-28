---
kb_id: KB-COND-functional_dyspepsia
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [소화기내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 기능성 소화불량
  name_en: Functional dyspepsia
  icd10_family: [K30]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_epigastric
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality:
  - id: burning
    claims: [C1]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 명치 통증/쓰림이 식사와 무관하게 반복(EPS)되거나, 식후 포만감·조기 포만감(PDS)이 나타남
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: early_satiety
    label_ko: 조기 포만감
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 체중 감소·삼킴곤란·반복 구토·토혈/흑색변 등 알람 증상 → 진료 권고(근거 보강 필요)
    claims: [C4]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [내시경으로 기질적 원인 배제는 의료진 판단]
recommendation:
  specialties: [소화기내과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-32089623, pmid: '32089623', location: INTRODUCTION, source_level: '리뷰(2020, CC BY-NC)', summary_ko: 'Rome 기준상 상복부통증증후군(EPS)은 식사와 무관한 반복 상복부 통증/쓰림, 식후불편증후군(PDS)은 식후 포만감·조기 포만감', anchor_phrase: 'recurrence of epigastric pain or burning, independently from meal', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-35798375, pmid: '35798375', location: Classification and diagnostic criteria, source_level: BSG 2022(CC BY-NC), summary_ko: 증상만으로는 기능성과 기질적 원인을 구별하기 어려움, anchor_phrase: Symptoms alone are not reliable in distinguishing functional from organic causes of dyspepsia, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-35798375, pmid: '35798375', location: Classification and diagnostic criteria, source_level: BSG 2022(CC BY-NC), summary_ko: 소화불량 환자의 약 80%가 내시경 후 기능성 소화불량으로 진단, anchor_phrase: 80% of people with dyspepsia will be diagnosed with FD following endoscopy, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-35061057, pmid: '35061057', location: Diagnosis, source_level: 일본 소화기학회 지침(2021), summary_ko: 경보 징후(alarm sign)가 있어 기질 질환이 의심되면 내시경 등 추가 검사를 시행, anchor_phrase: endoscopy or other investigations should be performed when organic disease is suspected because of a positive alarm sign, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-32089623, type: narrative_review, pmid: '32089623', pmcid: PMC7015717, doi: 10.3748/wjg.v26.i5.456, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7015717/', year: 2020, citation: 'Pesce M, Cargiolli M, Cassarano S, et al. Diet and functional dyspepsia: Clinical correlates and therapeutic perspectives. World J Gastroenterol. 2020;26(5):456-465.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-35798375, type: guideline, pmid: '35798375', pmcid: PMC9380508, doi: 10.1136/gutjnl-2022-327737, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9380508/', year: 2022, citation: 'Black CJ, Paine PA, Agrawal A, et al. British Society of Gastroenterology guidelines on the management of functional dyspepsia. Gut. 2022;71(9):1697-1723.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-35061057, type: guideline, pmid: '35061057', pmcid: PMC8831363, doi: 10.1007/s00535-021-01843-7, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8831363/', year: 2022, citation: 'Miwa H, Nagahara A, Asakawa A, et al. Evidence-based clinical practice guidelines for functional dyspepsia 2021. J Gastroenterol. 2022;57(2):47-61.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [알람 증상 근거 미확보, 국내 지침(대한소화기기능성질환·운동학회) 미수집]
---

# 기능성 소화불량 (Functional dyspepsia) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 상복부(명치) (`abd9_epigastric`) | primary | C1 |

통증 양상 후보: 타는 듯한(C1)

## 2. 증상·소견 (출처 근거)
- 명치 통증/쓰림이 식사와 무관하게 반복(EPS)되거나, 식후 포만감·조기 포만감(PDS)이 나타남 *[C1]*

**동반 증상 후보**: 조기 포만감 [C1]

**레드플래그(응급 안내 후보)**
- 체중 감소·삼킴곤란·반복 구토·토혈/흑색변 등 알람 증상 → 진료 권고(근거 보강 필요) *[C4]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 내시경으로 기질적 원인 배제는 의료진 판단

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | Rome 기준상 상복부통증증후군(EPS)은 식사와 무관한 반복 상복부 통증/쓰림, 식후불편증후군(PDS)은 식후 포만감·조기 포만감 | SRC-PMID-32089623 — INTRODUCTION | 리뷰(2020, CC BY-NC) | verified_in_fulltext |
| C2 | 증상만으로는 기능성과 기질적 원인을 구별하기 어려움 | SRC-PMID-35798375 — Classification and diagnostic criteria | BSG 2022(CC BY-NC) | verified_in_fulltext |
| C3 | 소화불량 환자의 약 80%가 내시경 후 기능성 소화불량으로 진단 | SRC-PMID-35798375 — Classification and diagnostic criteria | BSG 2022(CC BY-NC) | verified_in_fulltext |
| C4 | 경보 징후(alarm sign)가 있어 기질 질환이 의심되면 내시경 등 추가 검사를 시행 | SRC-PMID-35061057 — Diagnosis | 일본 소화기학회 지침(2021) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 소화기내과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-32089623 · PMID 32089623 · PMC7015717 | narrative_review | 2020 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-35798375 · PMID 35798375 · PMC9380508 | guideline | 2022 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-35061057 · PMID 35061057 · PMC8831363 | guideline | 2022 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 알람 증상 근거 미확보
- [ ] 국내 지침(대한소화기기능성질환·운동학회) 미수집
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
