---
kb_id: KB-COND-plantar_fasciitis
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
  name_ko: 족저근막염
  name_en: Plantar fasciitis
  icd10_family: [M72]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: foot_heel_plantar
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 발뒤꿈치 안쪽 아래 통증이 아침 첫 걸음에서 가장 심하고 활동하면 줄었다가 하루 끝에 다시 악화될 수 있음
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: heel_pain_first_steps
    label_ko: 아침 첫걸음 뒤꿈치 통증
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 발열·발적·체중부하 불가·외상 후 심한 통증은 다른 원인 평가 필요(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [진찰(내측 종골 결절 압통)]
recommendation:
  specialties: [정형외과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-38264606, pmid: '38264606', location: History and physical examination, source_level: 리뷰(2023), summary_ko: 전형적 병력은 발뒤꿈치 내측 아래 통증이 아침에 침대에서 내려올 때 첫 몇 걸음에서 가장 심함, anchor_phrase: is worst with the first few steps out of bed in the morning, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-38264606, type: narrative_review, pmid: '38264606', pmcid: PMC10802877, doi: 10.4103/jmu.jmu_2_23, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10802877/', year: 2023, citation: 'Tseng WC, Chen YC, Lee TM, et al. Plantar Fasciitis: An Updated Review. J Med Ultrasound. 2023;31(4):268-274.', license: CC BY-NC-SA-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-38920234, type: guideline, pmid: '38920234', pmcid: null, doi: 10.47102/annals-acadmedsg.2023211, url: 'https://pubmed.ncbi.nlm.nih.gov/38920234/', year: 2024, citation: 'Tan VAK, Tan CC, Yeo NEM, et al. Consensus statements and guideline for the diagnosis and management of plantar fasciitis in Singapore. Ann Acad Med Singap. 2024;53(2):101-112.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [싱가포르 합의문(38920234) 본문 미확인, 치료 정보는 범위 밖]
---

# 족저근막염 (Plantar fasciitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 발뒤꿈치·발바닥 (`foot_heel_plantar`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 발뒤꿈치 안쪽 아래 통증이 아침 첫 걸음에서 가장 심하고 활동하면 줄었다가 하루 끝에 다시 악화될 수 있음 *[C1]*

**동반 증상 후보**: 아침 첫걸음 뒤꿈치 통증 [C1]

**레드플래그(응급 안내 후보)**
- 발열·발적·체중부하 불가·외상 후 심한 통증은 다른 원인 평가 필요(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(내측 종골 결절 압통)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 전형적 병력은 발뒤꿈치 내측 아래 통증이 아침에 침대에서 내려올 때 첫 몇 걸음에서 가장 심함 | SRC-PMID-38264606 — History and physical examination | 리뷰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-38264606 · PMID 38264606 · PMC10802877 | narrative_review | 2023 | CC BY-NC-SA-4.0 | summary_and_link_only |
| SRC-PMID-38920234 · PMID 38920234 | guideline | 2024 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 싱가포르 합의문(38920234) 본문 미확인
- [ ] 치료 정보는 범위 밖
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
