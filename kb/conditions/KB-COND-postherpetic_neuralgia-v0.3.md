---
kb_id: KB-COND-postherpetic_neuralgia
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [통증의학과, 피부과, 신경과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 대상포진 후 신경통
  name_en: Postherpetic neuralgia
  icd10_family: [B02]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: trunk_dermatomal
    role: primary
    claims: [C2, C3]
    evidence: sourced
    layer: skin
  pain_quality:
  - id: burning
    claims: [C4]
    evidence: sourced
  - id: sharp
    claims: [C4]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 대상포진 발진이 나은 뒤에도 지속되는 통증; 발진 후 90일 넘게 지속되면 대상포진 후 신경통으로 정의(대한통증학회)
    claims: [C1, C2]
    evidence: sourced
  - text: 지속적인 찌르는·타는 듯한 통증과 여러 감각 이상
    claims: [C4]
    evidence: sourced
  - text: 대개 한쪽의 피부분절(띠 모양)에 국한
    claims: [C3]
    evidence: sourced
  associated_symptoms:
  - id: allodynia
    label_ko: 스치기만 해도 아픔(이질통)
    claims: [C5]
    evidence: sourced
  - id: sleep_disturbance
    label_ko: 수면 방해
    claims: [C3]
    evidence: sourced
  red_flags: []
  tests_to_confirm_by_clinician: [병력(이전 대상포진 발진 부위·시기) 확인(의료진)]
recommendation:
  specialties: [통증의학과, 피부과, 신경과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-41887754, pmid: '41887754', location: 초록, source_level: 대한통증학회 난치성 PHN 진료지침(2026), summary_ko: 대상포진 후 신경통은 대상포진 피부 병변이 사라진 뒤에도 지속되는 통증, anchor_phrase: Postherpetic neuralgia (PHN) is persistent pain that occurs after the resolution of skin lesions caused by the reactivation of the herpes zoster virus, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-41887754, pmid: '41887754', location: Introduction, source_level: 대한통증학회 지침(2026), summary_ko: '발진 후 30일까지 급성, 30–90일 아급성, 90일 넘게 지속되면 PHN으로 정의', anchor_phrase: pain persisting beyond 90 days is defined as PHN, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-23038608, pmid: '23038608', location: Diagnosis, source_level: 리뷰(2012), summary_ko: PHN 통증은 보통 한쪽 피부분절에 국한되고 간헐적·만성이며 수면을 방해할 만큼 심함, anchor_phrase: 'In PHN, the pain is typically discretely localized and unilateral (i.e. dermatomal), intermittent, chronic and sufficiently intense to interfere with sleep', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-39101621, pmid: '39101621', location: Introduction, source_level: 리뷰(2024), summary_ko: '지속적인 날카롭고 타는 듯한, 찌르는 통증과 여러 비정상 감각 증상을 보이는 신경병성 통증', anchor_phrase: 'PHN is a classic neuropathic pain syndrome characterized by persistent sharp, burning, or stabbing pain with multiple abnormal sensory symptoms', grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-23038608, pmid: '23038608', location: Diagnosis, source_level: 리뷰(2012), summary_ko: 'PHN 위험인자: 고령, 심한 전구 통증, 심한 발진, 삼차신경·상완신경총 부위 대상포진, 이질통', anchor_phrase: 'advanced age, severe prodromal pain, severe rash, AHZ localized in the trigeminal dermatomes and brachial plexus, and symptoms of allodynia', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-41887754, type: guideline, pmid: '41887754', pmcid: PMC13061597, doi: 10.3344/kjp.25161, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13061597/', year: 2026, citation: 'Kang HY, Lee CH, Kim DH, et al. Clinical practice guidelines for the management of refractory postherpetic neuralgia by the Korean Pain Society. Korean J Pain. 2026;39(2):171-190.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-23038608, type: narrative_review, pmid: '23038608', pmcid: PMC3693437, doi: 10.1007/s40266-012-0014-3, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3693437/', year: 2012, citation: 'Nalamachu S, Morley-Forster P. Diagnosing and managing postherpetic neuralgia. Drugs Aging. 2012;29(11):863-9.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-39101621, type: narrative_review, pmid: '39101621', pmcid: PMC11299165, doi: 10.1111/srt.13867, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11299165/', year: 2024, citation: 'Liu Q, Han J, Zhang X. Peripheral and central pathogenesis of postherpetic neuralgia. Skin Res Technol. 2024;30(8):e13867.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: false, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [얼굴(삼차신경) PHN은 face 영역 매핑 추가 필요 — 이번엔 몸통 피부분절만, 앱 통증 기록(같은 부위 과거 대상포진)과 연결하는 규칙은 추론층(INF) — 검증 전 사용 금지]
---

# 대상포진 후 신경통 (Postherpetic neuralgia) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 몸통 한쪽의 띠 모양 피부 영역(피부분절) (`trunk_dermatomal`) | primary | C2, C3 |

통증 양상 후보: 타는 듯한(C4), 콕콕/날카로운(C4)

## 2. 증상·소견 (출처 근거)
- 대상포진 발진이 나은 뒤에도 지속되는 통증; 발진 후 90일 넘게 지속되면 대상포진 후 신경통으로 정의(대한통증학회) *[C1, C2]*
- 지속적인 찌르는·타는 듯한 통증과 여러 감각 이상 *[C4]*
- 대개 한쪽의 피부분절(띠 모양)에 국한 *[C3]*

**동반 증상 후보**: 스치기만 해도 아픔(이질통) [C5], 수면 방해 [C3]

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 병력(이전 대상포진 발진 부위·시기) 확인(의료진)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 대상포진 후 신경통은 대상포진 피부 병변이 사라진 뒤에도 지속되는 통증 | SRC-PMID-41887754 — 초록 | 대한통증학회 난치성 PHN 진료지침(2026) | verified_in_fulltext |
| C2 | 발진 후 30일까지 급성, 30–90일 아급성, 90일 넘게 지속되면 PHN으로 정의 | SRC-PMID-41887754 — Introduction | 대한통증학회 지침(2026) | verified_in_fulltext |
| C3 | PHN 통증은 보통 한쪽 피부분절에 국한되고 간헐적·만성이며 수면을 방해할 만큼 심함 | SRC-PMID-23038608 — Diagnosis | 리뷰(2012) | verified_in_fulltext |
| C4 | 지속적인 날카롭고 타는 듯한, 찌르는 통증과 여러 비정상 감각 증상을 보이는 신경병성 통증 | SRC-PMID-39101621 — Introduction | 리뷰(2024) | verified_in_fulltext |
| C5 | PHN 위험인자: 고령, 심한 전구 통증, 심한 발진, 삼차신경·상완신경총 부위 대상포진, 이질통 | SRC-PMID-23038608 — Diagnosis | 리뷰(2012) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 통증의학과, 피부과, 신경과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-41887754 · PMID 41887754 · PMC13061597 | guideline | 2026 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-23038608 · PMID 23038608 · PMC3693437 | narrative_review | 2012 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-39101621 · PMID 39101621 · PMC11299165 | narrative_review | 2024 | CC BY-NC-ND-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 얼굴(삼차신경) PHN은 face 영역 매핑 추가 필요 — 이번엔 몸통 피부분절만
- [ ] 앱 통증 기록(같은 부위 과거 대상포진)과 연결하는 규칙은 추론층(INF) — 검증 전 사용 금지
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
