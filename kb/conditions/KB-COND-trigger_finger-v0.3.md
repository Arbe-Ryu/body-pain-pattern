---
kb_id: KB-COND-trigger_finger
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 수부외과, 재활의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 방아쇠수지(협착성 굴건 건초염)
  name_en: Trigger finger (stenosing flexor tenosynovitis)
  icd10_family: [M65]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: wrist_hand
    role: primary
    claims: [C1, C2]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 손가락이 걸리거나 딸깍거리거나 잠기는 증상
    claims: [C1]
    evidence: sourced
  - text: 손바닥 쪽 손가락 뿌리(중수지관절)의 A1 활차가 가장 흔히 침범
    claims: [C2]
    evidence: sourced
  associated_symptoms:
  - id: digit_locking
    label_ko: 손가락 걸림·딸깍거림·잠김
    claims: [C1, C3]
    evidence: sourced
  red_flags: []
  tests_to_confirm_by_clinician: [진찰(의료진 시행)]
recommendation:
  specialties: [정형외과, 수부외과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-37705066, pmid: '37705066', location: Introduction, source_level: 체계적 고찰(2023), summary_ko: 방아쇠수지는 손가락이 걸리거나 딸깍거리거나 잠기는 흔한 손 질환, anchor_phrase: 'characterized by catching, clicking, or locking of the fingers', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-39716186, pmid: '39716186', location: Anatomy, source_level: 리뷰(2024), summary_ko: 중수지관절의 A1 활차가 가장 흔히 침범, anchor_phrase: The A1 pulley at the metacarpophalangeal (MCP) joint is the most commonly involved, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-39716186, pmid: '39716186', location: Clinical presentation, source_level: 리뷰(2024), summary_ko: 굽힐 때나 펼 때 손가락이 잠기며 보통 펼 때가 더 아프고 제한됨, anchor_phrase: Patients may complain of locking of the digit during either flexion or extension, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-37705066, type: meta_analysis, pmid: '37705066', pmcid: PMC10498646, doi: 10.1186/s13018-023-04127-3, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10498646/', year: 2023, citation: 'Liang YS, Chen LY, Cui YY, et al. Ultrasound-guided acupotomy for trigger finger: a systematic review and meta-analysis. J Orthop Surg Res. 2023;18(1):678.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-39716186, type: narrative_review, pmid: '39716186', pmcid: PMC11664832, doi: 10.1186/s12891-024-08192-5, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11664832/', year: 2024, citation: 'Donati D, Ricci V, Boccolari P, et al. From diagnosis to rehabilitation of trigger finger: a narrative review. BMC Musculoskelet Disord. 2024;25(1):1061.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: false, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [당뇨 등 위험인자 문장 미확보]
---

# 방아쇠수지(협착성 굴건 건초염) (Trigger finger (stenosing flexor tenosynovitis)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 손목·손·손가락 (`wrist_hand`) | primary | C1, C2 |

## 2. 증상·소견 (출처 근거)
- 손가락이 걸리거나 딸깍거리거나 잠기는 증상 *[C1]*
- 손바닥 쪽 손가락 뿌리(중수지관절)의 A1 활차가 가장 흔히 침범 *[C2]*

**동반 증상 후보**: 손가락 걸림·딸깍거림·잠김 [C1, C3]

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(의료진 시행)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 방아쇠수지는 손가락이 걸리거나 딸깍거리거나 잠기는 흔한 손 질환 | SRC-PMID-37705066 — Introduction | 체계적 고찰(2023) | verified_in_fulltext |
| C2 | 중수지관절의 A1 활차가 가장 흔히 침범 | SRC-PMID-39716186 — Anatomy | 리뷰(2024) | verified_in_fulltext |
| C3 | 굽힐 때나 펼 때 손가락이 잠기며 보통 펼 때가 더 아프고 제한됨 | SRC-PMID-39716186 — Clinical presentation | 리뷰(2024) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 수부외과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-37705066 · PMID 37705066 · PMC10498646 | meta_analysis | 2023 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-39716186 · PMID 39716186 · PMC11664832 | narrative_review | 2024 | CC BY-NC-ND-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 당뇨 등 위험인자 문장 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
