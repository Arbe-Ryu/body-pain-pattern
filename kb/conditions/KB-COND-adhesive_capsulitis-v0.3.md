---
kb_id: KB-COND-adhesive_capsulitis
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
  name_ko: 동결견(유착성 관절낭염)
  name_en: Adhesive capsulitis (frozen shoulder)
  icd10_family: [M75]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: shoulder
    role: primary
    claims: [C2]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 어깨 관절 주위에 과도한 유착·흉터 조직이 생겨 통증·뻣뻣함·기능 저하가 나타남
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: limited_motion
    label_ko: 어깨 뻣뻣함·움직임 제한
    claims: [C2]
    evidence: sourced
  red_flags:
  - text: 외상 후 급성 통증·열감·발열 동반 시 다른 원인 평가 필요(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [진찰(수동·능동 관절 가동범위)]
recommendation:
  specialties: [정형외과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-28405218, pmid: '28405218', location: Introduction, source_level: 리뷰(2017), summary_ko: 유착성 관절낭염은 어깨 관절 주위에 과도한 흉터 조직·유착이 생겨 통증·뻣뻣함·기능 저하를 일으키는 과정, anchor_phrase: 'leading to pain, stiffness and dysfunction', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-37737049, pmid: '37737049', location: Introduction, source_level: 체계적 고찰(2023), summary_ko: 유착성 관절낭염은 '통증이 있는 어깨 뻣뻣함'을 보이는 임상 질환, anchor_phrase: patients have a painful shoulder stiffness, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-37737049, pmid: '37737049', location: Conclusions, source_level: 체계적 고찰(2023), summary_ko: 진단용 신체검사들이 있으나 서로 비교하거나 과학적으로 검증된 진단 검사 세트를 제시하지 못함, anchor_phrase: could not compare them nor advance a set of clinical diagnostic tests that are scientifically validated, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-28405218, type: narrative_review, pmid: '28405218', pmcid: PMC5384535, doi: 10.1177/1758573216676786, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5384535/', year: 2017, citation: 'Le HV, Lee SJ, Nazarian A, et al. Adhesive capsulitis of the shoulder: review of pathophysiology and current clinical treatments. Shoulder Elbow. 2017;9(2):75-84.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-37737049, type: systematic_review, pmid: '37737049', pmcid: PMC10792672, doi: 10.23736/S1973-9087.23.07940-6, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10792672/', year: 2023, citation: 'Schiltz M, Goudman L, Moens M, et al. The diagnostic value of physical examination tests in adhesive capsulitis: a systematic review. Eur J Phys Rehabil Med. 2023;59(6):724-730.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-23636125, type: guideline, pmid: '23636125', pmcid: null, doi: 10.2519/jospt.2013.0302, url: 'https://pubmed.ncbi.nlm.nih.gov/23636125/', year: 2013, citation: 'Kelley MJ, Shaffer MA, Kuhn JE, et al. Shoulder pain and mobility deficits: adhesive capsulitis. J Orthop Sports Phys Ther. 2013;43(5):A1-31.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [단계(동결기·해빙기) 및 야간통·당뇨 연관 문장 미확보, 진단 기준이 확립되지 않음(C3) — 앱은 '가능성' 수준으로만 표시, JOSPT 2013 지침(23636125) 초록 상세 미검토]
---

# 동결견(유착성 관절낭염) (Adhesive capsulitis (frozen shoulder)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 어깨 (`shoulder`) | primary | C2 |

## 2. 증상·소견 (출처 근거)
- 어깨 관절 주위에 과도한 유착·흉터 조직이 생겨 통증·뻣뻣함·기능 저하가 나타남 *[C1, C2]*

**동반 증상 후보**: 어깨 뻣뻣함·움직임 제한 [C2]

**레드플래그(응급 안내 후보)**
- 외상 후 급성 통증·열감·발열 동반 시 다른 원인 평가 필요(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(수동·능동 관절 가동범위)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 유착성 관절낭염은 어깨 관절 주위에 과도한 흉터 조직·유착이 생겨 통증·뻣뻣함·기능 저하를 일으키는 과정 | SRC-PMID-28405218 — Introduction | 리뷰(2017) | verified_in_fulltext |
| C2 | 유착성 관절낭염은 '통증이 있는 어깨 뻣뻣함'을 보이는 임상 질환 | SRC-PMID-37737049 — Introduction | 체계적 고찰(2023) | verified_in_fulltext |
| C3 | 진단용 신체검사들이 있으나 서로 비교하거나 과학적으로 검증된 진단 검사 세트를 제시하지 못함 | SRC-PMID-37737049 — Conclusions | 체계적 고찰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-28405218 · PMID 28405218 · PMC5384535 | narrative_review | 2017 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-37737049 · PMID 37737049 · PMC10792672 | systematic_review | 2023 | CC BY-NC-ND-4.0 | summary_and_link_only |
| SRC-PMID-23636125 · PMID 23636125 | guideline | 2013 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 단계(동결기·해빙기) 및 야간통·당뇨 연관 문장 미확보
- [ ] 진단 기준이 확립되지 않음(C3) — 앱은 '가능성' 수준으로만 표시
- [ ] JOSPT 2013 지침(23636125) 초록 상세 미검토
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
