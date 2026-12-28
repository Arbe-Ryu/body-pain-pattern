---
kb_id: KB-COND-cervical_radiculopathy
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [신경외과, 정형외과, 재활의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 경추 신경근병증(목디스크 증상)
  name_en: Cervical radiculopathy
  icd10_family: [M50, M54]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: neck_posterior
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  - id: shoulder
    role: possible
    claims: [C2]
    evidence: sourced
    layer: null
  - id: upper_arm
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions:
  - id: upper_arm
    claims: [C1]
    evidence: sourced
features:
  pain_pattern:
  - text: 목에서 침범 신경근 방향으로 퍼지는 팔 통증(방사통), 저림·감각/근력 저하 동반 가능
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: paresthesia
    label_ko: 저림
    claims: [C2]
    evidence: sourced
  - id: limb_weakness
    label_ko: 팔 근력 저하
    claims: [C2]
    evidence: sourced
  red_flags:
  - text: 진행하는 근력 저하·양측 증상·보행 장애·대소변 이상 → 응급(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: ['진찰(신경학적 검사), 필요 시 MRI(의료진 판단)']
recommendation:
  specialties: [신경외과, 정형외과, 재활의학과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-34189141, pmid: '34189141', location: Introduction, source_level: 체계적 고찰(2021), summary_ko: 경추 신경근병증은 흔히 목에서 침범 신경근 방향으로 퍼지는 통증으로 나타남, anchor_phrase: commonly presenting with pain radiating from the neck towards the root, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-34189141, pmid: '34189141', location: Eligibility criteria, source_level: 체계적 고찰(2021), summary_ko: '임상 기준: 팔·목·견갑 통증과 감각이상, 저림, 감각 변화, 근력 약화, 심부건반사 이상', anchor_phrase: 'arm, neck, scapular or periscapular pain', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-34189141, type: systematic_review, pmid: '34189141', pmcid: PMC8195637, doi: 10.1155/2021/9936981, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8195637/', year: 2021, citation: 'Borrella-Andrés S, Marqués-García I, Lucha-López MO, et al. Manual Therapy as a Management of Cervical Radiculopathy: A Systematic Review. Biomed Res Int. 2021;2021:9936981.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [출처(PMID 34189141)는 수동요법 체계적 고찰 — 정의·진단기준 문장만 사용, 근력저하 척수병증 경고 문장 미확보]
---

# 경추 신경근병증(목디스크 증상) (Cervical radiculopathy) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 목 뒤·어깨 윗쪽(경추) (`neck_posterior`) | primary | C1 |
| 어깨 (`shoulder`) | possible | C2 |
| 위팔 (`upper_arm`) | possible | C1 |
| (연관·방사) 위팔 (`upper_arm`) | referred | C1 |

## 2. 증상·소견 (출처 근거)
- 목에서 침범 신경근 방향으로 퍼지는 팔 통증(방사통), 저림·감각/근력 저하 동반 가능 *[C1, C2]*

**동반 증상 후보**: 저림 [C2], 팔 근력 저하 [C2]

**레드플래그(응급 안내 후보)**
- 진행하는 근력 저하·양측 증상·보행 장애·대소변 이상 → 응급(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(신경학적 검사), 필요 시 MRI(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 경추 신경근병증은 흔히 목에서 침범 신경근 방향으로 퍼지는 통증으로 나타남 | SRC-PMID-34189141 — Introduction | 체계적 고찰(2021) | verified_in_fulltext |
| C2 | 임상 기준: 팔·목·견갑 통증과 감각이상, 저림, 감각 변화, 근력 약화, 심부건반사 이상 | SRC-PMID-34189141 — Eligibility criteria | 체계적 고찰(2021) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 신경외과, 정형외과, 재활의학과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-34189141 · PMID 34189141 · PMC8195637 | systematic_review | 2021 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 출처(PMID 34189141)는 수동요법 체계적 고찰 — 정의·진단기준 문장만 사용
- [ ] 근력저하 척수병증 경고 문장 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
