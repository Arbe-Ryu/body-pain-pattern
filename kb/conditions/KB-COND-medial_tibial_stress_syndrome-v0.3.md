---
kb_id: KB-COND-medial_tibial_stress_syndrome
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 재활의학과, 스포츠의학]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 정강이 통증(내측 경골 스트레스 증후군, 신 스플린트)
  name_en: Medial tibial stress syndrome (shin splints)
  icd10_family: [M76]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: lower_leg_calf
    role: primary
    claims: [C1, C2]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 반복 부하로 생기는 정강이 통증; 진찰에서 경골 뒤·안쪽의 통증과 부기가 확인될 수 있음
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: pain_with_use
    label_ko: 운동(달리기) 시 정강이 통증
    claims: [C3]
    evidence: sourced
  red_flags:
  - text: 한 지점을 누를 때 심한 통증·쉬어도 지속되는 통증은 피로골절 감별 필요(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [진찰·필요 시 영상(의료진 판단)]
recommendation:
  specialties: [정형외과, 재활의학과, 스포츠의학]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-35949792, pmid: '35949792', location: 초록, source_level: 리뷰(2022), summary_ko: 반복 스트레스로 생기는 다리(정강이) 통증을 내측 경골 스트레스 증후군이라 함, anchor_phrase: 'Leg pain caused by recurrent stressors is known as shin pain, also known as the medial tibial stress syndrome (MTSS)', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-35949792, pmid: '35949792', location: 초록, source_level: 리뷰(2022), summary_ko: 진찰에서 경골의 뒤·안쪽 통증과 부기가 발견될 수 있음, anchor_phrase: pain and swelling in the posterior and medial aspects of the tibia, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-33066291, pmid: '33066291', location: Introduction, source_level: 체계적 고찰(2020), summary_ko: 내측 경골 스트레스 증후군은 달리기 하는 사람에서 주된 손상(13.2–17.3%), anchor_phrase: medial tibial stress syndrome (MTSS) is the main injury occurring in runners, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-35949792, type: narrative_review, pmid: '35949792', pmcid: PMC9356648, doi: 10.7759/cureus.26641, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9356648/', year: 2022, citation: 'Deshmukh NS, Phansopkar P. Medial Tibial Stress Syndrome: A Review Article. Cureus. 2022;14(7):e26641.', license: CC BY-3.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-33066291, type: systematic_review, pmid: '33066291', pmcid: PMC7602098, doi: 10.3390/ijerph17207457, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7602098/', year: 2020, citation: 'Menéndez C, Batalla L, Prieto A, et al. Medial Tibial Stress Syndrome in Novice and Recreational Runners: A Systematic Review. Int J Environ Res Public Health. 2020;17(20).', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [피로골절과의 감별 문장 미확보, 종아리 영역(lower_leg_calf)에 DVT·아킬레스건 파열과 함께 매핑 — 감별 질문 필요(추론층 참고)]
---

# 정강이 통증(내측 경골 스트레스 증후군, 신 스플린트) (Medial tibial stress syndrome (shin splints)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 종아리·정강이 (`lower_leg_calf`) | primary | C1, C2 |

## 2. 증상·소견 (출처 근거)
- 반복 부하로 생기는 정강이 통증; 진찰에서 경골 뒤·안쪽의 통증과 부기가 확인될 수 있음 *[C1, C2]*

**동반 증상 후보**: 운동(달리기) 시 정강이 통증 [C3]

**레드플래그(응급 안내 후보)**
- 한 지점을 누를 때 심한 통증·쉬어도 지속되는 통증은 피로골절 감별 필요(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰·필요 시 영상(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 반복 스트레스로 생기는 다리(정강이) 통증을 내측 경골 스트레스 증후군이라 함 | SRC-PMID-35949792 — 초록 | 리뷰(2022) | verified_in_fulltext |
| C2 | 진찰에서 경골의 뒤·안쪽 통증과 부기가 발견될 수 있음 | SRC-PMID-35949792 — 초록 | 리뷰(2022) | verified_in_fulltext |
| C3 | 내측 경골 스트레스 증후군은 달리기 하는 사람에서 주된 손상(13.2–17.3%) | SRC-PMID-33066291 — Introduction | 체계적 고찰(2020) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과, 스포츠의학
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-35949792 · PMID 35949792 · PMC9356648 | narrative_review | 2022 | CC BY-3.0 | excerpt_with_attribution |
| SRC-PMID-33066291 · PMID 33066291 · PMC7602098 | systematic_review | 2020 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 피로골절과의 감별 문장 미확보
- [ ] 종아리 영역(lower_leg_calf)에 DVT·아킬레스건 파열과 함께 매핑 — 감별 질문 필요(추론층 참고)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
