---
kb_id: KB-COND-cubital_tunnel_syndrome
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 수부외과, 신경과, 재활의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 주관 증후군(팔꿈치 척골신경 포착)
  name_en: Cubital tunnel syndrome (ulnar neuropathy at the elbow)
  icd10_family: [G56]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: elbow
    role: primary
    claims: [C1]
    evidence: sourced
    layer: msk
  - id: wrist_hand
    role: possible
    claims: [C1]
    evidence: sourced
    layer: skin
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 밤에 넷째·다섯째 손가락 저림, 팔꿈치 통증, 팔꿈치를 오래 굽히면 감각 변화
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: paresthesia
    label_ko: 넷째·다섯째 손가락 저림
    claims: [C1]
    evidence: sourced
  - id: limb_weakness
    label_ko: 척골신경 운동 기능 저하
    claims: [C2]
    evidence: sourced
  red_flags:
  - text: 손 근육 위축·근력 저하가 진행하면 조기 진료(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [신경전도검사(의료진 판단)]
recommendation:
  specialties: [정형외과, 수부외과, 신경과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-40298125, pmid: '40298125', location: Plain language summary, source_level: 코크란 체계적 고찰(2025), summary_ko: '팔꿈치 척골신경병증 증상: 밤에 넷째·다섯째 손가락 저림, 팔꿈치 통증, 팔꿈치를 오래 굽히면 감각 변화', anchor_phrase: 'Symptoms of UNE are tingling of the fourth and fifth fingers at night, pain in the elbow, and a change in sense of touch if the elbow is bent for a long time', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-34667645, pmid: '34667645', location: 초록, source_level: 리뷰(2021), summary_ko: 상지에서 두 번째로 흔한 압박 신경병증으로 척골신경의 감각·운동 기능 장애로 나타남, anchor_phrase: 'Cubital tunnel syndrome (CuTS) is the second most common compression neuropathy of the upper limb, presenting with disturbance of ulnar nerve sensory and motor function', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-40298125, type: meta_analysis, pmid: '40298125', pmcid: PMC12038884, doi: 10.1002/14651858.CD006839.pub5, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12038884/', year: 2025, citation: 'Caliandro P, La Torre G, Padua R, et al. Treatment for ulnar neuropathy at the elbow. Cochrane Database Syst Rev. 2025;4(4):CD006839.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-34667645, type: narrative_review, pmid: '34667645', pmcid: PMC8489474, doi: 10.1302/2058-5241.6.200129, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8489474/', year: 2021, citation: 'Burahee AS, Sanders AD, Shirley C, et al. Cubital tunnel syndrome. EFORT Open Rev. 2021;6(9):743-750.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [경추 신경근병증(C8)과의 감별 문장 미확보(추론층 참고)]
---

# 주관 증후군(팔꿈치 척골신경 포착) (Cubital tunnel syndrome (ulnar neuropathy at the elbow)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 팔꿈치 (`elbow`) | primary | C1 |
| 손목·손·손가락 (`wrist_hand`) | possible | C1 |

## 2. 증상·소견 (출처 근거)
- 밤에 넷째·다섯째 손가락 저림, 팔꿈치 통증, 팔꿈치를 오래 굽히면 감각 변화 *[C1]*

**동반 증상 후보**: 넷째·다섯째 손가락 저림 [C1], 척골신경 운동 기능 저하 [C2]

**레드플래그(응급 안내 후보)**
- 손 근육 위축·근력 저하가 진행하면 조기 진료(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 신경전도검사(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 팔꿈치 척골신경병증 증상: 밤에 넷째·다섯째 손가락 저림, 팔꿈치 통증, 팔꿈치를 오래 굽히면 감각 변화 | SRC-PMID-40298125 — Plain language summary | 코크란 체계적 고찰(2025) | verified_in_fulltext |
| C2 | 상지에서 두 번째로 흔한 압박 신경병증으로 척골신경의 감각·운동 기능 장애로 나타남 | SRC-PMID-34667645 — 초록 | 리뷰(2021) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 수부외과, 신경과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-40298125 · PMID 40298125 · PMC12038884 | meta_analysis | 2025 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-34667645 · PMID 34667645 · PMC8489474 | narrative_review | 2021 | CC BY-NC-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 경추 신경근병증(C8)과의 감별 문장 미확보(추론층 참고)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
