---
kb_id: KB-COND-temporomandibular_disorder
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [구강내과·구강악안면외과, 치과, 정형외과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 턱관절 장애
  name_en: Temporomandibular disorder
  icd10_family: [K07]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: face_jaw
    role: primary
    claims: [C1]
    evidence: sourced
    layer: msk
  - id: ear
    role: possible
    claims: [C3]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions:
  - id: head_temporal
    claims: [C3]
    evidence: sourced
features:
  pain_pattern:
  - text: 턱 움직임 시 통증·소리, 제한된 개구 등 증상이 관련 기준으로 제시됨
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: limited_motion
    label_ko: 개구 제한
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 외상 후 급성 턱 변형·교합 이상 → 당일 진료(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [DC/TMD 진찰(구강내과 판단)]
recommendation:
  specialties: [구강내과·구강악안면외과, 치과, 정형외과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-36760766, pmid: '36760766', location: Diagnosis, source_level: 리뷰(2023), summary_ko: '저작근 기능장애: 하악 움직임 중 통증·소리, 가동성 제한, 개구 곤란, 교합/비교합 이상습관 중 3개 이상', anchor_phrase: pain and acoustic symptoms during mandibular movements, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-24482784, pmid: '24482784', location: 초록, source_level: DC/TMD 타당도 연구(2014), summary_ko: '통증 관련 TMD 선별 도구의 민감도 ≥0.86, 특이도 ≥0.98 보고', anchor_phrase: 'sensitivity ≥ 0.86, specificity ≥ 0.98', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-36760766, pmid: '36760766', location: Diagnosis, source_level: 문헌 고찰(2023), summary_ko: 병력에서 턱·관자놀이·귀 또는 귀 앞 통증을 호소할 수 있음, anchor_phrase: 'The patient''s history may include pain in the jaw, temple, ear, or in front of the ear', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-36760766, type: narrative_review, pmid: '36760766', pmcid: PMC9904928, doi: 10.1155/2023/1002235, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9904928/', year: 2023, citation: 'Garstka AA, Kozowska L, Kijak K, et al. Accurate Diagnosis and Treatment of Painful Temporomandibular Disorders: A Literature Review Supplemented by Own Clinical Experience. Pain Res Manag. 2023;2023:1002235.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-24482784, type: guideline, pmid: '24482784', pmcid: PMC4478082, doi: 10.11607/jop.1151, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4478082/', year: 2014, citation: 'Schiffman E, Ohrbach R, Truelove E, et al. Diagnostic Criteria for Temporomandibular Disorders (DC/TMD) for Clinical and Research Applications: recommendations of the International RDC/TMD Consortium Network* and Orofacial Pain Special Interest Group†. J Oral Facial Pain Headache. 2014;28(1):6-27.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [귀 통증 연관 근거 미확보, DC/TMD 선별 문항 자체는 앱에 넣지 않음(라이선스 확인 필요)]
---

# 턱관절 장애 (Temporomandibular disorder) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 턱·턱관절·귀 앞 (`face_jaw`) | primary | C1 |
| 귀 (`ear`) | possible | C3 |
| (연관·방사) 관자놀이(측두부) (`head_temporal`) | referred | C3 |

## 2. 증상·소견 (출처 근거)
- 턱 움직임 시 통증·소리, 제한된 개구 등 증상이 관련 기준으로 제시됨 *[C1]*

**동반 증상 후보**: 개구 제한 [C1]

**레드플래그(응급 안내 후보)**
- 외상 후 급성 턱 변형·교합 이상 → 당일 진료(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- DC/TMD 진찰(구강내과 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 저작근 기능장애: 하악 움직임 중 통증·소리, 가동성 제한, 개구 곤란, 교합/비교합 이상습관 중 3개 이상 | SRC-PMID-36760766 — Diagnosis | 리뷰(2023) | verified_in_fulltext |
| C2 | 통증 관련 TMD 선별 도구의 민감도 ≥0.86, 특이도 ≥0.98 보고 | SRC-PMID-24482784 — 초록 | DC/TMD 타당도 연구(2014) | verified_in_fulltext |
| C3 | 병력에서 턱·관자놀이·귀 또는 귀 앞 통증을 호소할 수 있음 | SRC-PMID-36760766 — Diagnosis | 문헌 고찰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 구강내과·구강악안면외과, 치과, 정형외과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-36760766 · PMID 36760766 · PMC9904928 | narrative_review | 2023 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-24482784 · PMID 24482784 · PMC4478082 | guideline | 2014 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 귀 통증 연관 근거 미확보
- [ ] DC/TMD 선별 문항 자체는 앱에 넣지 않음(라이선스 확인 필요)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
