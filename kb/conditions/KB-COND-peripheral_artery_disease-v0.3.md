---
kb_id: KB-COND-peripheral_artery_disease
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [혈관외과, 순환기내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 말초동맥질환(간헐적 파행)
  name_en: Peripheral artery disease (intermittent claudication)
  icd10_family: [I70]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: lower_leg_calf
    role: primary
    claims: [C1]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 전형적 간헐적 파행 = 걸을 때 생기는 종아리 통증이 쉬면 10분 안에 사라짐 — 단 이런 전형 증상은 환자의 10–30%뿐
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: claudication
    label_ko: 걸을 때 다리 통증(쉬면 호전)
    claims: [C1, C2]
    evidence: sourced
  red_flags:
  - text: 쉬어도 아프거나 발 피부색 변화·상처가 낫지 않으면 조기~당일 진료(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: ['발목상완지수(ABI, 의료진 시행)']
recommendation:
  specialties: [혈관외과, 순환기내과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-34315230, pmid: '34315230', location: Clinical presentation, source_level: 리뷰(Circulation 2021), summary_ko: '전형적 간헐적 파행(운동 시 종아리 통증, 휴식 10분 내 소실)은 10–30%에서만 나타남', anchor_phrase: 'Only 10% to 30% have typical intermittent claudication (ie, exertional calf pain resolving within 10 minutes of rest)', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-38743805, pmid: '38743805', location: Health disparities, source_level: ACC/AHA 다학회 지침(2024), summary_ko: 운동 시 다리 증상과 보행 능력 저하는 말초동맥질환의 증상·징후, anchor_phrase: 'symptoms and signs of PAD, such as exertional leg symptoms and impairment in walking abilities', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-38743805, pmid: '38743805', location: Physical examination, source_level: ACC/AHA 다학회 지침(2024), summary_ko: '거상 시 창백/하수 시 발적, 비대칭 털 성장, 종아리 근육 위축은 PAD를 시사할 수 있음', anchor_phrase: 'elevation pallor/dependent rubor, asymmetric hair growth, and calf muscle atrophy, may be suggestive of PAD', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-34315230, type: narrative_review, pmid: '34315230', pmcid: PMC9847212, doi: 10.1161/CIR.0000000000001005, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9847212/', year: 2021, citation: 'Criqui MH, Matsushita K, Aboyans V, et al. Lower Extremity Peripheral Artery Disease: Contemporary Epidemiology, Management Gaps, and Future Directions: A Scientific Statement From the American Heart Association. Circulation. 2021;144(9):e171-e191.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-38743805, type: guideline, pmid: '38743805', pmcid: PMC12782132, doi: 10.1161/CIR.0000000000001251, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12782132/', year: 2024, citation: 'Gornik HL, Aronow HD, Goodney PP, et al. 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS Guideline for the Management of Lower Extremity Peripheral Artery Disease: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2024;149(24):e1313-e1410.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [안정 시 통증·궤양(만성 위협 하지 허혈) 문장 미확보, 요추관 협착증의 신경성 파행과 감별 질문 필요(추론층 참고)]
---

# 말초동맥질환(간헐적 파행) (Peripheral artery disease (intermittent claudication)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 종아리·정강이 (`lower_leg_calf`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 전형적 간헐적 파행 = 걸을 때 생기는 종아리 통증이 쉬면 10분 안에 사라짐 — 단 이런 전형 증상은 환자의 10–30%뿐 *[C1]*

**동반 증상 후보**: 걸을 때 다리 통증(쉬면 호전) [C1, C2]

**레드플래그(응급 안내 후보)**
- 쉬어도 아프거나 발 피부색 변화·상처가 낫지 않으면 조기~당일 진료(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 발목상완지수(ABI, 의료진 시행)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 전형적 간헐적 파행(운동 시 종아리 통증, 휴식 10분 내 소실)은 10–30%에서만 나타남 | SRC-PMID-34315230 — Clinical presentation | 리뷰(Circulation 2021) | verified_in_fulltext |
| C2 | 운동 시 다리 증상과 보행 능력 저하는 말초동맥질환의 증상·징후 | SRC-PMID-38743805 — Health disparities | ACC/AHA 다학회 지침(2024) | verified_in_fulltext |
| C3 | 거상 시 창백/하수 시 발적, 비대칭 털 성장, 종아리 근육 위축은 PAD를 시사할 수 있음 | SRC-PMID-38743805 — Physical examination | ACC/AHA 다학회 지침(2024) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 혈관외과, 순환기내과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-34315230 · PMID 34315230 · PMC9847212 | narrative_review | 2021 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-38743805 · PMID 38743805 · PMC12782132 | guideline | 2024 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 안정 시 통증·궤양(만성 위협 하지 허혈) 문장 미확보
- [ ] 요추관 협착증의 신경성 파행과 감별 질문 필요(추론층 참고)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
