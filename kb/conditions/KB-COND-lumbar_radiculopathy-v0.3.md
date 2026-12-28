---
kb_id: KB-COND-lumbar_radiculopathy
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 신경외과, 재활의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 요추 추간판탈출증 등 신경근병증(좌골신경통)
  name_en: Lumbar radiculopathy (disc herniation / sciatica)
  icd10_family: [M51, M54]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: back_lumbar
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  - id: leg_posterior_radiating
    role: primary
    claims: [C2]
    evidence: sourced
    layer: null
  pain_quality:
  - id: electric
    claims: [C2]
    evidence: sourced
  - id: burning
    claims: [C2]
    evidence: sourced
  referred_regions:
  - id: leg_posterior_radiating
    claims: [C2]
    evidence: sourced
features:
  pain_pattern:
  - text: 허리통증과 함께 다리로 퍼지는 통증(방사통)이 흔하며 전기가 오는 듯하거나 타는 듯한 양상으로 묘사됨
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: radiation_leg
    label_ko: 다리로 퍼지는 통증
    claims: [C2]
    evidence: sourced
  red_flags:
  - text: 다리 힘 빠짐이 진행하거나 안장 부위 감각 이상·배뇨/배변 이상이 있으면 응급 규칙 우선
    claims: [C4]
    rule_ids: [RF-CAUDA-EQUINA]
    evidence: sourced
  tests_to_confirm_by_clinician: [신경학적 진찰(근력·감각·반사·하지직거상검사), MRI(의료진 판단)]
recommendation:
  specialties: [정형외과, 신경외과, 재활의학과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-31788391, pmid: '31788391', location: Introduction, source_level: 리뷰(2019), summary_ko: 환자는 흔히 방사통과 연관된 허리통증을 호소, anchor_phrase: Patients commonly present with back pain that is associated with their radiculopathy, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-31788391, pmid: '31788391', location: Introduction, source_level: 리뷰(2019), summary_ko: 신경근병증은 다리로 퍼지는 통증이며 전기·작열감 등으로 묘사됨, anchor_phrase: radiculopathy describes pain that radiates down the legs, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-31788391, pmid: '31788391', location: Review, source_level: 리뷰(2019), summary_ko: 신경근병증 평가에 선호되는 영상은 조영 없는 요추 MRI, anchor_phrase: The optimal imaging modality for the evaluation of radiculopathy is MRI of the lumbar spine without contrast, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-37141301, pmid: '37141301', location: Introduction, source_level: '체계적 고찰(2023, 마미증후군)', summary_ko: '마미증후군의 흔한 증상: 허리통증, 방광·장 기능 장애, 하지 근력 약화, 안장 부위 감각 저하', anchor_phrase: 'Common symptoms and signs of CES include lower back pain, bladder and bowel dysfunction, motor weakness of the lower limbs, and saddle anaesthesia', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-31788391, type: narrative_review, pmid: '31788391', pmcid: PMC6858271, doi: 10.7759/cureus.5934, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6858271/', year: 2019, citation: 'Berry JA, Elia C, Saini HS, et al. A Review of Lumbar Radiculopathy, Diagnosis, and Treatment. Cureus. 2019;11(10):e5934.', license: CC BY-3.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-37141301, type: systematic_review, pmid: '37141301', pmcid: PMC10159340, doi: 10.1371/journal.pone.0285006, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10159340/', year: 2023, citation: 'Mustafa MA, Richardson GE, Gillespie CS, et al. Definition and surgical timing in cauda equina syndrome-An updated systematic review. PLoS One. 2023;18(5):e0285006.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [하지직거상검사 민감도/특이도는 미확인, 방사 분절(L4/L5/S1) 매핑은 근거 미확보 — 단일 영역으로만 표현]
---

# 요추 추간판탈출증 등 신경근병증(좌골신경통) (Lumbar radiculopathy (disc herniation / sciatica)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 허리(요추부) (`back_lumbar`) | primary | C1 |
| 다리 뒤·바깥쪽으로 뻗치는 통증(좌골신경 경로) (`leg_posterior_radiating`) | primary | C2 |
| (연관·방사) 다리 뒤·바깥쪽으로 뻗치는 통증(좌골신경 경로) (`leg_posterior_radiating`) | referred | C2 |

통증 양상 후보: 전기 오는 듯한(C2), 타는 듯한(C2)

## 2. 증상·소견 (출처 근거)
- 허리통증과 함께 다리로 퍼지는 통증(방사통)이 흔하며 전기가 오는 듯하거나 타는 듯한 양상으로 묘사됨 *[C1, C2]*

**동반 증상 후보**: 다리로 퍼지는 통증 [C2]

**레드플래그(응급 안내 후보)**
- 다리 힘 빠짐이 진행하거나 안장 부위 감각 이상·배뇨/배변 이상이 있으면 응급 규칙 우선 *[C4]* → 규칙 RF-CAUDA-EQUINA

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 신경학적 진찰(근력·감각·반사·하지직거상검사)
- MRI(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 환자는 흔히 방사통과 연관된 허리통증을 호소 | SRC-PMID-31788391 — Introduction | 리뷰(2019) | verified_in_fulltext |
| C2 | 신경근병증은 다리로 퍼지는 통증이며 전기·작열감 등으로 묘사됨 | SRC-PMID-31788391 — Introduction | 리뷰(2019) | verified_in_fulltext |
| C3 | 신경근병증 평가에 선호되는 영상은 조영 없는 요추 MRI | SRC-PMID-31788391 — Review | 리뷰(2019) | verified_in_fulltext |
| C4 | 마미증후군의 흔한 증상: 허리통증, 방광·장 기능 장애, 하지 근력 약화, 안장 부위 감각 저하 | SRC-PMID-37141301 — Introduction | 체계적 고찰(2023, 마미증후군) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 신경외과, 재활의학과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-31788391 · PMID 31788391 · PMC6858271 | narrative_review | 2019 | CC BY-3.0 | excerpt_with_attribution |
| SRC-PMID-37141301 · PMID 37141301 · PMC10159340 | systematic_review | 2023 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 하지직거상검사 민감도/특이도는 미확인
- [ ] 방사 분절(L4/L5/S1) 매핑은 근거 미확보 — 단일 영역으로만 표현
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
