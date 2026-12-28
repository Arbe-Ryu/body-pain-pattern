---
kb_id: KB-COND-herpes_zoster
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [피부과, 감염내과, 가정의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 대상포진
  name_en: Herpes zoster (shingles)
  icd10_family: [B02]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: trunk_dermatomal
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 한쪽에 한정된 피부분절을 따라 아픈 수포성 발진이 특징이며, 통증이 발진보다 2–3일 먼저 나타날 수 있음
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: rash_vesicular
    label_ko: 수포성 발진(한쪽 띠 모양)
    claims: [C1, C2]
    evidence: sourced
  red_flags:
  - text: 얼굴(특히 눈 주위) 침범·면역저하·심한 두통/의식 변화 동반 시 응급 — 근거 확인 필요
    claims: [C3]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [진찰(발진 분포), 필요 시 검사는 의료진 판단]
recommendation:
  specialties: [피부과, 감염내과, 가정의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: [C2]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-39057822, pmid: '39057822', location: 1. Introduction, source_level: 리뷰(2024), summary_ko: 피부 소견은 제한된 피부분절에 생기는 한쪽의 아픈 수포성 발진, anchor_phrase: unilateral painful vesicular eruption over a restricted dermatome, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-39057822, pmid: '39057822', location: 3.3.1. Rash, source_level: 리뷰(2024), summary_ko: 통증이 발진 출현보다 2–3일 앞설 수 있어 전구기에는 진단이 어려움, anchor_phrase: can precede the appearance of the rash by, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-39057822, pmid: '39057822', location: Treatment/Complications, source_level: 리뷰(2024), summary_ko: 눈(안대상포진/시신경)·면역저하·파종·신경학적 합병증이 있는 경우를 '복잡성 대상포진'으로 정의, anchor_phrase: 'A complicated zoster is defined as a zoster occurring in immunocompromised hosts, a disseminated zoster (regardless of immune status), or a zoster occurring at special sites', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-39057822, type: narrative_review, pmid: '39057822', pmcid: PMC11280284, doi: 10.3390/pathogens13070596, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11280284/', year: 2024, citation: 'Lim DZJ, Tey HL, Salada BMA, et al. Herpes Zoster and Post-Herpetic Neuralgia-Diagnosis, Treatment, and Vaccination Strategies. Pathogens. 2024;13(7).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-27579792, type: guideline, pmid: '27579792', pmcid: null, doi: 10.1111/jdv.13957, url: 'https://pubmed.ncbi.nlm.nih.gov/27579792/', year: 2017, citation: 'Werner RN, Nikkels AF, Marinović B, et al. European consensus-based (S2k) Guideline on the Management of Herpes Zoster - guided by the European Dermatology Forum (EDF) in cooperation with the European Academy of Dermatology and Venereology (EADV), Part 2: Treatment. J Eur Acad Dermatol Venereol. 2017;31(1):20-29.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-31951098, type: guideline, pmid: '31951098', pmcid: null, doi: 10.1111/ddg.14013, url: 'https://pubmed.ncbi.nlm.nih.gov/31951098/', year: 2020, citation: 'Gross GE, Eisert L, Doerr HW, et al. S2k guidelines for the diagnosis and treatment of herpes zoster and postherpetic neuralgia. J Dtsch Dermatol Ges. 2020;18(1):55-78.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [피부분절 경계는 확률적 힌트(Lee 2008) — 영역은 band 형태로 표현, 항바이러스제 투여 시점 근거(72시간 등) 미확보, EU S2k(27579792)·독일 S2k(31951098) 본문 미확인]
---

# 대상포진 (Herpes zoster (shingles)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 몸통 한쪽의 띠 모양 피부 영역(피부분절) (`trunk_dermatomal`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 한쪽에 한정된 피부분절을 따라 아픈 수포성 발진이 특징이며, 통증이 발진보다 2–3일 먼저 나타날 수 있음 *[C1, C2]*

**동반 증상 후보**: 수포성 발진(한쪽 띠 모양) [C1, C2]

**레드플래그(응급 안내 후보)**
- 얼굴(특히 눈 주위) 침범·면역저하·심한 두통/의식 변화 동반 시 응급 — 근거 확인 필요 *[C3]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(발진 분포)
- 필요 시 검사는 의료진 판단

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 피부 소견은 제한된 피부분절에 생기는 한쪽의 아픈 수포성 발진 | SRC-PMID-39057822 — 1. Introduction | 리뷰(2024) | verified_in_fulltext |
| C2 | 통증이 발진 출현보다 2–3일 앞설 수 있어 전구기에는 진단이 어려움 | SRC-PMID-39057822 — 3.3.1. Rash | 리뷰(2024) | verified_in_fulltext |
| C3 | 눈(안대상포진/시신경)·면역저하·파종·신경학적 합병증이 있는 경우를 '복잡성 대상포진'으로 정의 | SRC-PMID-39057822 — Treatment/Complications | 리뷰(2024) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 피부과, 감염내과, 가정의학과
- 긴급도(제안): **당일** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-39057822 · PMID 39057822 · PMC11280284 | narrative_review | 2024 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-27579792 · PMID 27579792 | guideline | 2017 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-31951098 · PMID 31951098 | guideline | 2020 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 피부분절 경계는 확률적 힌트(Lee 2008) — 영역은 band 형태로 표현
- [ ] 항바이러스제 투여 시점 근거(72시간 등) 미확보
- [ ] EU S2k(27579792)·독일 S2k(31951098) 본문 미확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
