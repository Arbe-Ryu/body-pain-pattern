---
kb_id: KB-COND-acute_angle_closure_glaucoma
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [안과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 폐쇄각 녹내장
  name_en: Acute angle-closure glaucoma
  icd10_family: [H40]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: face_periorbital
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 갑작스러운 눈 통증·두통·시야 흐림·오심/구토; 방치하면 실명 가능
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: visual_disturbance
    label_ko: 시야 흐림
    claims: [C1]
    evidence: sourced
  - id: headache
    label_ko: 두통
    claims: [C1]
    evidence: sourced
  - id: nausea_vomiting
    label_ko: 오심·구토
    claims: [C1]
    evidence: sourced
  - id: eye_redness
    label_ko: 충혈
    claims: [C2]
    evidence: sourced
  red_flags:
  - text: 갑작스러운 눈 통증+시야 흐림·구토 → 즉시 응급
    claims: [C1]
    rule_ids: [RF-EYE-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [안압·전안부 검사(안과)]
recommendation:
  specialties: [안과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C1]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-26535174, pmid: '26535174', location: 초록, source_level: 리뷰(2015), summary_ko: 급성 폐쇄각 녹내장은 안과 응급; 늦은 인지·치료는 실명을 초래할 수 있고 전형 증상은 갑작스러운 눈 통증·두통·시야 흐림·오심·구토, anchor_phrase: 'Typical presenting symptoms are acute onset of ocular pain, headache, blurred vision, nausea and vomiting', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-26535174, pmid: '26535174', location: Clinical findings, source_level: 리뷰(2015), summary_ko: '진찰 소견: 안압 21 mmHg 초과, 각막 부종, 충혈, 중등도 확장·고정 동공, 얕은 전방', anchor_phrase: 'a significantly elevated intraocular pressure (IOP) above 21 mm Hg, corneal oedema, redness', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-26535174, type: narrative_review, pmid: '26535174', pmcid: PMC4614311, doi: 10.5339/qmj.2015.6, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4614311/', year: 2015, citation: 'Ah-Kee EY, Egong E, Shafi A, et al. A review of drug-induced acute angle closure glaucoma for non-ophthalmologists. Qatar Med J. 2015;2015(1):6.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [RF-EYE-ACUTE 규칙은 redflags에서 정의]
---

# 급성 폐쇄각 녹내장 (Acute angle-closure glaucoma) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 눈 주위·눈 뒤 (`face_periorbital`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 갑작스러운 눈 통증·두통·시야 흐림·오심/구토; 방치하면 실명 가능 *[C1]*

**동반 증상 후보**: 시야 흐림 [C1], 두통 [C1], 오심·구토 [C1], 충혈 [C2]

**레드플래그(응급 안내 후보)**
- 갑작스러운 눈 통증+시야 흐림·구토 → 즉시 응급 *[C1]* → 규칙 RF-EYE-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 안압·전안부 검사(안과)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 급성 폐쇄각 녹내장은 안과 응급; 늦은 인지·치료는 실명을 초래할 수 있고 전형 증상은 갑작스러운 눈 통증·두통·시야 흐림·오심·구토 | SRC-PMID-26535174 — 초록 | 리뷰(2015) | verified_in_fulltext |
| C2 | 진찰 소견: 안압 21 mmHg 초과, 각막 부종, 충혈, 중등도 확장·고정 동공, 얕은 전방 | SRC-PMID-26535174 — Clinical findings | 리뷰(2015) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 안과, 응급의학과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-26535174 · PMID 26535174 · PMC4614311 | narrative_review | 2015 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] RF-EYE-ACUTE 규칙은 redflags에서 정의
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
