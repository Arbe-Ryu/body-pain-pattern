---
kb_id: KB-COND-meniscal_tear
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
  name_ko: 반월상연골 파열(무릎)
  name_en: Meniscal tear
  icd10_family: [S83, M23]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: knee
    role: primary
    claims: [C2]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 퇴행성 무릎질환에서 반월상 파열은 흔하고 우연히 발견되는 경우가 많음 — 영상 소견만으로 증상 원인 단정 불가
    claims: [C1]
    evidence: sourced
  - text: 관절선 압통과 기계적 걸림·잠김이 반월상 기원 무릎 통증을 시사할 수 있으나 영상 소견만으로 증상 원인을 단정할 수 없음
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: locking_giving_way
    label_ko: 잠김·걸림·불안정
    claims: [C2]
    evidence: sourced
  red_flags: []
  tests_to_confirm_by_clinician: [진찰·MRI(의료진 판단)]
recommendation:
  specialties: [정형외과, 재활의학과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-28490431, pmid: '28490431', location: Understanding the recommendations, source_level: BMJ Rapid Recommendation(2017), summary_ko: 반월상 파열은 흔하며 대개 우연한 소견, anchor_phrase: 'Meniscus tears are common, usually incidental findings', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-25405088, pmid: '25405088', location: 초록, source_level: '리뷰(2014, 퇴행성 반월상)', summary_ko: '관절선 압통, 맥머리 검사 양성, 기계적 걸림/잠김은 반월상 기원 무릎 통증을 강하게 시사할 수 있음', anchor_phrase: 'Joint line tenderness, a positive McMurray test, and mechanical catching or locking can be highly suggestive of a meniscal source of knee pain and dysfunction', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-28490431, type: guideline, pmid: '28490431', pmcid: PMC5426368, doi: 10.1136/bmj.j1982, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5426368/', year: 2017, citation: 'Siemieniuk RAC, Harris IA, Agoritsas T, et al. Arthroscopic surgery for degenerative knee arthritis and meniscal tears: a clinical practice guideline. BMJ. 2017;357:j1982.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-25405088, type: narrative_review, pmid: '25405088', pmcid: PMC4133467, doi: 10.5312/wjo.v5.i5.597, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4133467/', year: 2014, citation: 'Howell R, Kumar NS, Patel N, et al. Degenerative meniscus: Pathogenesis, diagnosis, and treatment options. World J Orthop. 2014;5(5):597-602.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: false, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [급성 외상성 파열 근거 미확보, BMJ 권고 본문은 수술 권고 중심, '''꺾임(giving way)''은 이 문장에 없음 — 라벨을 ''걸림·잠김''으로 정정 검토']
---

# 반월상연골 파열(무릎) (Meniscal tear) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 무릎 (`knee`) | primary | C2 |

## 2. 증상·소견 (출처 근거)
- 퇴행성 무릎질환에서 반월상 파열은 흔하고 우연히 발견되는 경우가 많음 — 영상 소견만으로 증상 원인 단정 불가 *[C1]*
- 관절선 압통과 기계적 걸림·잠김이 반월상 기원 무릎 통증을 시사할 수 있으나 영상 소견만으로 증상 원인을 단정할 수 없음 *[C1, C2]*

**동반 증상 후보**: 잠김·걸림·불안정 [C2]

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰·MRI(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 반월상 파열은 흔하며 대개 우연한 소견 | SRC-PMID-28490431 — Understanding the recommendations | BMJ Rapid Recommendation(2017) | verified_in_fulltext |
| C2 | 관절선 압통, 맥머리 검사 양성, 기계적 걸림/잠김은 반월상 기원 무릎 통증을 강하게 시사할 수 있음 | SRC-PMID-25405088 — 초록 | 리뷰(2014, 퇴행성 반월상) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-28490431 · PMID 28490431 · PMC5426368 | guideline | 2017 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-25405088 · PMID 25405088 · PMC4133467 | narrative_review | 2014 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 급성 외상성 파열 근거 미확보
- [ ] BMJ 권고 본문은 수술 권고 중심
- [ ] '꺾임(giving way)'은 이 문장에 없음 — 라벨을 '걸림·잠김'으로 정정 검토
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
