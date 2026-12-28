---
kb_id: KB-COND-anal_fissure
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [외과(대장항문), 가정의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 치열(항문열창)
  name_en: Anal fissure
  icd10_family: [K60]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: perineum_saddle
    role: primary
    claims: [C1, C2]
    evidence: sourced
    layer: skin
  pain_quality:
  - id: sharp
    claims: []
    evidence: unverified
  referred_regions: []
features:
  pain_pattern:
  - text: 배변할 때의 통증과 항문 출혈이 주 증상
    claims: [C1]
    evidence: sourced
  - text: 약 90%가 항문 뒤쪽 정중앙에 생김
    claims: [C2]
    evidence: sourced
  associated_symptoms:
  - id: pain_on_defecation
    label_ko: 배변 시 통증
    claims: [C1]
    evidence: sourced
  - id: gi_bleeding
    label_ko: 항문 출혈(선홍색)
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 혈변이 많거나 체중 감소·빈혈·배변 습관 변화가 동반되면 다른 원인(대장 질환) 평가 — 진료 권고
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [항문 진찰(의료진 시행)]
recommendation:
  specialties: [외과(대장항문), 가정의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-38017243, pmid: '38017243', location: Introduction, source_level: 체계적 고찰·메타분석(2023), summary_ko: 만성 치열의 주 증상은 배변 시 통증과 직장 출혈, anchor_phrase: 'The presenting complaint of chronic anal fissure is pain during defection, rectal bleeding', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-38017243, pmid: '38017243', location: Introduction, source_level: 체계적 고찰·메타분석(2023), summary_ko: '치열의 약 90%는 항문 뒤쪽 정중앙, 8–25%는 앞쪽 정중앙', anchor_phrase: Approximately 90% of anal fissures are found in the posterior midline, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-38017243, type: meta_analysis, pmid: '38017243', pmcid: PMC10684486, doi: 10.1038/s41598-023-48286-z, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10684486/', year: 2023, citation: 'Asefa Z, Awedew AF. Comparing closed versus open lateral internal sphincterotomy for management of chronic anal fissure: systematic review and meta-analysis of randomised control trials. Sci Rep. 2023;13(1):20957.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [출처 문장의 'defection'은 원문 오탈자(defecation) — 그대로 인용, 회음부 영역(perineum_saddle)에 마미증후군과 함께 매핑 — 의미가 전혀 다름(감각 저하 vs 배변통). UI에서 질문으로 분리 필요, 급성 치열 문장 미확보(만성 기준)]
---

# 치열(항문열창) (Anal fissure) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 회음부(안장 부위) (`perineum_saddle`) | primary | C1, C2 |

통증 양상 후보: 콕콕/날카로운(근거 미확인)

## 2. 증상·소견 (출처 근거)
- 배변할 때의 통증과 항문 출혈이 주 증상 *[C1]*
- 약 90%가 항문 뒤쪽 정중앙에 생김 *[C2]*

**동반 증상 후보**: 배변 시 통증 [C1], 항문 출혈(선홍색) [C1]

**레드플래그(응급 안내 후보)**
- 혈변이 많거나 체중 감소·빈혈·배변 습관 변화가 동반되면 다른 원인(대장 질환) 평가 — 진료 권고 *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 항문 진찰(의료진 시행)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 만성 치열의 주 증상은 배변 시 통증과 직장 출혈 | SRC-PMID-38017243 — Introduction | 체계적 고찰·메타분석(2023) | verified_in_fulltext |
| C2 | 치열의 약 90%는 항문 뒤쪽 정중앙, 8–25%는 앞쪽 정중앙 | SRC-PMID-38017243 — Introduction | 체계적 고찰·메타분석(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 외과(대장항문), 가정의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-38017243 · PMID 38017243 · PMC10684486 | meta_analysis | 2023 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 출처 문장의 'defection'은 원문 오탈자(defecation) — 그대로 인용
- [ ] 회음부 영역(perineum_saddle)에 마미증후군과 함께 매핑 — 의미가 전혀 다름(감각 저하 vs 배변통). UI에서 질문으로 분리 필요
- [ ] 급성 치열 문장 미확보(만성 기준)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
