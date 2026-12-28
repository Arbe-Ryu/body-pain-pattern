---
kb_id: KB-COND-lumbar_spinal_stenosis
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
  name_ko: 요추관 협착증(신경성 파행)
  name_en: Lumbar spinal stenosis (neurogenic claudication)
  icd10_family: [M48]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: back_sacral_buttock
    role: primary
    claims: [C1]
    evidence: sourced
    layer: msk
  - id: leg_posterior_radiating
    role: primary
    claims: [C1, C3]
    evidence: sourced
    layer: msk
  - id: back_lumbar
    role: possible
    claims: [C1]
    evidence: sourced
    layer: msk
  - id: thigh
    role: possible
    claims: [C3]
    evidence: sourced
    layer: msk
  - id: groin
    role: possible
    claims: [C3]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 엉덩이나 다리 통증(허리통증은 있을 수도 없을 수도) — 서기·걷기·허리 펴기로 악화, 앞으로 숙이기·앉기·눕기로 호전
    claims: [C1, C2]
    evidence: sourced
  - text: 신경성 파행은 엉덩이·사타구니·허벅지 앞쪽과 다리 뒤쪽을 따라 발까지 뻗치는 증상
    claims: [C3]
    evidence: sourced
  associated_symptoms:
  - id: claudication
    label_ko: 걸으면 다리가 아프고 앉거나 숙이면 호전
    claims: [C2, C4]
    evidence: sourced
  - id: radiation_leg
    label_ko: 다리로 뻗치는 통증
    claims: [C3]
    evidence: sourced
  red_flags:
  - text: 안장 부위 감각 이상·배뇨/배변 이상·진행하는 근력 저하 → 응급 규칙 우선
    claims: []
    rule_ids: [RF-CAUDA-EQUINA]
    evidence: unverified
  tests_to_confirm_by_clinician: [MRI(의료진 판단)]
recommendation:
  specialties: [정형외과, 신경외과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-26727925, pmid: '26727925', location: 초록, source_level: 리뷰(2016), summary_ko: 요추관 협착증은 허리통증 유무와 관계없이 엉덩이나 하지의 통증 증후군, anchor_phrase: 'Lumbar spinal stenosis is a clinical syndrome of pain in the buttocks or lower extremities, with or without back pain', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-26727925, pmid: '26727925', location: 초록, source_level: 리뷰(2016), summary_ko: 서기·걷기·허리 펴기로 악화되고 앞으로 숙이기·앉기·눕기로 호전, anchor_phrase: 'often exacerbated by standing, walking, or lumbar extension and relieved by forward flexion, sitting, or recumbency', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-20227646, pmid: '20227646', location: Clinical presentation, source_level: 리뷰(2010), summary_ko: '신경성 파행은 엉덩이·사타구니·허벅지 앞쪽, 다리 뒤쪽을 따라 발까지 뻗치는 다리 증상', anchor_phrase: 'Neurogenic claudication refers to leg symptoms encompassing the buttock, groin, and anterior thigh, as well as radiation down the posterior part of the leg to the feet', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-20227646, pmid: '20227646', location: Clinical presentation, source_level: 리뷰(2010), summary_ko: '핵심 특징은 자세와의 관계: 허리를 펴면 통증 증가, 굽히면 감소', anchor_phrase: A key feature of neurogenic claudication is its relationship to the patient's posture where lumbar extension increases and flexion decreases pain, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-26727925, type: systematic_review, pmid: '26727925', pmcid: PMC6887476, doi: 10.1136/bmj.h6234, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6887476/', year: 2016, citation: 'Lurie J, Tomkins-Lane C. Management of lumbar spinal stenosis. BMJ. 2016;352:h6234.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-20227646, type: narrative_review, pmid: '20227646', pmcid: PMC2841052, doi: 10.1016/j.berh.2009.11.001, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2841052/', year: 2010, citation: 'Genevay S, Atlas SJ. Lumbar spinal stenosis. Best Pract Res Clin Rheumatol. 2010;24(2):253-65.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [레드플래그 문구는 마미증후군 규칙 연결만(이 카드 자체 claim 없음), 말초동맥질환과 파행 감별(추론층 참고)]
---

# 요추관 협착증(신경성 파행) (Lumbar spinal stenosis (neurogenic claudication)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 엉치·엉덩이(천장관절 부위) (`back_sacral_buttock`) | primary | C1 |
| 다리 뒤·바깥쪽으로 뻗치는 통증(좌골신경 경로) (`leg_posterior_radiating`) | primary | C1, C3 |
| 허리(요추부) (`back_lumbar`) | possible | C1 |
| 허벅지 (`thigh`) | possible | C3 |
| 사타구니(서혜부) (`groin`) | possible | C3 |

## 2. 증상·소견 (출처 근거)
- 엉덩이나 다리 통증(허리통증은 있을 수도 없을 수도) — 서기·걷기·허리 펴기로 악화, 앞으로 숙이기·앉기·눕기로 호전 *[C1, C2]*
- 신경성 파행은 엉덩이·사타구니·허벅지 앞쪽과 다리 뒤쪽을 따라 발까지 뻗치는 증상 *[C3]*

**동반 증상 후보**: 걸으면 다리가 아프고 앉거나 숙이면 호전 [C2, C4], 다리로 뻗치는 통증 [C3]

**레드플래그(응급 안내 후보)**
- 안장 부위 감각 이상·배뇨/배변 이상·진행하는 근력 저하 → 응급 규칙 우선 *[근거 미확인]* → 규칙 RF-CAUDA-EQUINA

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- MRI(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 요추관 협착증은 허리통증 유무와 관계없이 엉덩이나 하지의 통증 증후군 | SRC-PMID-26727925 — 초록 | 리뷰(2016) | verified_in_fulltext |
| C2 | 서기·걷기·허리 펴기로 악화되고 앞으로 숙이기·앉기·눕기로 호전 | SRC-PMID-26727925 — 초록 | 리뷰(2016) | verified_in_fulltext |
| C3 | 신경성 파행은 엉덩이·사타구니·허벅지 앞쪽, 다리 뒤쪽을 따라 발까지 뻗치는 다리 증상 | SRC-PMID-20227646 — Clinical presentation | 리뷰(2010) | verified_in_fulltext |
| C4 | 핵심 특징은 자세와의 관계: 허리를 펴면 통증 증가, 굽히면 감소 | SRC-PMID-20227646 — Clinical presentation | 리뷰(2010) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 신경외과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-26727925 · PMID 26727925 · PMC6887476 | systematic_review | 2016 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-20227646 · PMID 20227646 · PMC2841052 | narrative_review | 2010 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 레드플래그 문구는 마미증후군 규칙 연결만(이 카드 자체 claim 없음)
- [ ] 말초동맥질환과 파행 감별(추론층 참고)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
