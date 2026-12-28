---
kb_id: KB-COND-carpal_tunnel_syndrome
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 신경과, 재활의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 손목터널증후군
  name_en: Carpal tunnel syndrome
  icd10_family: [G56]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: wrist_hand
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 정중신경 분포(엄지~넷째 손가락 요측)의 저림·감각이상·통증
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: paresthesia
    label_ko: 저림·감각이상
    claims: [C1]
    evidence: sourced
  - id: numbness_hand
    label_ko: 손 저림·감각 저하
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 엄지쪽 근육 위축·지속적 감각 소실은 신경 손상 가능 → 조기 진료(근거 확인 필요)
    claims: [C2]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [신경학적 진찰·신경전도검사(의료진 판단)]
recommendation:
  specialties: [정형외과, 신경과, 재활의학과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-39637428, pmid: '39637428', location: Overview and Rationale, source_level: AAOS/ASSH 임상진료지침(2024), summary_ko: 정중신경이 손목터널을 지나며 눌리는 질환; 초기 증상은 정중신경 분포의 저림·감각이상·통증, anchor_phrase: 'numbness, paresthesias, and pain within the median nerve distribution', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-39637428, pmid: '39637428', location: Overview and Rationale, source_level: AAOS/ASSH 임상진료지침(2024), summary_ko: 치료하지 않고 오래 눌리면 손 기능·감각의 영구 손실 가능, anchor_phrase: may lead to permanent functional and sensory loss in the hand, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-39637428, type: guideline, pmid: '39637428', pmcid: PMC11928260, doi: 10.5435/JAAOS-D-24-01179, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11928260/', year: 2025, citation: 'Shapiro LM, Kamal R, Brault J, et al. American Academy of Orthopaedic Surgeons/ASSH Clinical Practice Guideline Summary Management of Carpal Tunnel Syndrome. J Am Acad Orthop Surg. 2025;33(7):e356-e366.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [진단 검사(Phalen 등) 정확도는 앱에 사용하지 않음, 야간 악화 문장 미확보]
---

# 손목터널증후군 (Carpal tunnel syndrome) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 손목·손·손가락 (`wrist_hand`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 정중신경 분포(엄지~넷째 손가락 요측)의 저림·감각이상·통증 *[C1]*

**동반 증상 후보**: 저림·감각이상 [C1], 손 저림·감각 저하 [C1]

**레드플래그(응급 안내 후보)**
- 엄지쪽 근육 위축·지속적 감각 소실은 신경 손상 가능 → 조기 진료(근거 확인 필요) *[C2]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 신경학적 진찰·신경전도검사(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 정중신경이 손목터널을 지나며 눌리는 질환; 초기 증상은 정중신경 분포의 저림·감각이상·통증 | SRC-PMID-39637428 — Overview and Rationale | AAOS/ASSH 임상진료지침(2024) | verified_in_fulltext |
| C2 | 치료하지 않고 오래 눌리면 손 기능·감각의 영구 손실 가능 | SRC-PMID-39637428 — Overview and Rationale | AAOS/ASSH 임상진료지침(2024) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 신경과, 재활의학과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-39637428 · PMID 39637428 · PMC11928260 | guideline | 2025 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 진단 검사(Phalen 등) 정확도는 앱에 사용하지 않음
- [ ] 야간 악화 문장 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
