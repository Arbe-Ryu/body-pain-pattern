---
kb_id: KB-COND-patellofemoral_pain
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 재활의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 슬개대퇴 통증 증후군
  name_en: Patellofemoral pain
  icd10_family: [M22]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: knee
    role: primary
    claims: [C1]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 무릎뼈(슬개골) 주위나 뒤쪽 통증이 쪼그려 앉기·계단·달리기·점프처럼 관절에 부하가 걸리는 활동에서 악화
    claims: [C1]
    evidence: sourced
  - text: 외상과 무관한 무릎 앞쪽 통증
    claims: [C2]
    evidence: sourced
  associated_symptoms:
  - id: pain_with_use
    label_ko: 쪼그려 앉기·계단에서 악화
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 외상 후 무릎이 붓거나 열·발적이 있으면 다른 원인(인대 손상·감염) 평가(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [진찰(의료진 시행)]
recommendation:
  specialties: [정형외과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-29324820, pmid: '29324820', location: Introduction, source_level: 체계적 고찰(2018), summary_ko: 슬개대퇴 통증은 관절에 부하가 걸리는 활동(쪼그려 앉기·계단·달리기·점프)에서 악화되는 슬개골 주위/뒤 통증으로 재정의, anchor_phrase: self-reported pain around or behind the patella aggravated by activities that loads the joint, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-29324820, pmid: '29324820', location: Introduction, source_level: 체계적 고찰(2018), summary_ko: 외상과 무관하며 쪼그려 앉기·달리기·계단 오르내리기에서 무릎 앞쪽의 넓은 통증, anchor_phrase: 'non-traumatic in nature, with diffuse anterior knee pain on activities that load the joint', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-24221245, pmid: '24221245', location: 초록, source_level: 리뷰(2014), summary_ko: 주로 구조적 변화가 없는 젊은 여성에서 무릎 앞쪽 통증의 원인, anchor_phrase: predominantly affects young female patients without any structural changes, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-29324820, type: meta_analysis, pmid: '29324820', pmcid: PMC5764329, doi: 10.1371/journal.pone.0190892, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5764329/', year: 2018, citation: 'Smith BE, Selfe J, Thacker D, et al. Incidence and prevalence of patellofemoral pain: A systematic review and meta-analysis. PLoS One. 2018;13(1):e0190892.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-24221245, type: narrative_review, pmid: '24221245', pmcid: PMC4169618, doi: 10.1007/s00167-013-2759-6, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4169618/', year: 2014, citation: 'Petersen W, Ellermann A, Gösele-Koppenburg A, et al. Patellofemoral pain syndrome. Knee Surg Sports Traumatol Arthrosc. 2014;22(10):2264-74.', license: CC BY-2.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [무릎 영역 내 '앞쪽' 하위 영역이 3D 모델에 없음 — 무릎 앞/뒤/안쪽/바깥쪽 세분 필요(추론층 참고)]
---

# 슬개대퇴 통증 증후군 (Patellofemoral pain) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 무릎 (`knee`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 무릎뼈(슬개골) 주위나 뒤쪽 통증이 쪼그려 앉기·계단·달리기·점프처럼 관절에 부하가 걸리는 활동에서 악화 *[C1]*
- 외상과 무관한 무릎 앞쪽 통증 *[C2]*

**동반 증상 후보**: 쪼그려 앉기·계단에서 악화 [C1]

**레드플래그(응급 안내 후보)**
- 외상 후 무릎이 붓거나 열·발적이 있으면 다른 원인(인대 손상·감염) 평가(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(의료진 시행)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 슬개대퇴 통증은 관절에 부하가 걸리는 활동(쪼그려 앉기·계단·달리기·점프)에서 악화되는 슬개골 주위/뒤 통증으로 재정의 | SRC-PMID-29324820 — Introduction | 체계적 고찰(2018) | verified_in_fulltext |
| C2 | 외상과 무관하며 쪼그려 앉기·달리기·계단 오르내리기에서 무릎 앞쪽의 넓은 통증 | SRC-PMID-29324820 — Introduction | 체계적 고찰(2018) | verified_in_fulltext |
| C3 | 주로 구조적 변화가 없는 젊은 여성에서 무릎 앞쪽 통증의 원인 | SRC-PMID-24221245 — 초록 | 리뷰(2014) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-29324820 · PMID 29324820 · PMC5764329 | meta_analysis | 2018 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-24221245 · PMID 24221245 · PMC4169618 | narrative_review | 2014 | CC BY-2.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 무릎 영역 내 '앞쪽' 하위 영역이 3D 모델에 없음 — 무릎 앞/뒤/안쪽/바깥쪽 세분 필요(추론층 참고)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
