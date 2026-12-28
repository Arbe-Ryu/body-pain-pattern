---
kb_id: KB-COND-hip_osteoarthritis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 류마티스내과, 재활의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 고관절 골관절염
  name_en: Hip osteoarthritis
  icd10_family: [M16]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: hip
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 고관절·사타구니 통증 환자의 약 34%에서 방사선상 골관절염이 확인됨; 쭈그려 앉을 때 뒤쪽 통증, 수동 벌림/모음 시 사타구니 통증이 단서로 보고
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: limited_motion
    label_ko: 고관절 움직임 제한(수동 내전 감소)
    claims: [C3]
    evidence: sourced
  red_flags:
  - text: 열·야간 심한 통증·체중 감소 동반 시 다른 원인 평가(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [진찰·X선(의료진 판단)]
recommendation:
  specialties: [정형외과, 류마티스내과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-31846019, pmid: '31846019', location: Results, source_level: 체계적 고찰(JAMA 2019), summary_ko: 고관절/사타구니 통증으로 1차 진료를 받은 환자 중 34%가 방사선상 골관절염, anchor_phrase: the affected hip showed radiographic evidence of OA in 34% of cases, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-31846019, pmid: '31846019', location: Conclusions, source_level: 체계적 고찰(JAMA 2019), summary_ko: '가장 유용한 소견: 쭈그릴 때 뒤쪽 통증(LR 6.1), 수동 벌림/모음 시 사타구니 통증(LR 5.7), 외전근 약화(LR 4.5), 수동 내전 감소', anchor_phrase: 'squat causing posterior pain (sensitivity, 24%; specificity, 96%; LR, 6.1', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-33560326, pmid: '33560326', location: 초록, source_level: JAMA 리뷰(2021), summary_ko: 고관절 OA에서 내회전 시 통증이 진단에 유용한 진찰 소견, anchor_phrase: pain elicited with internal hip rotation in hip OA, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-31846019, type: systematic_review, pmid: '31846019', pmcid: PMC7583647, doi: 10.1001/jama.2019.19413, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7583647/', year: 2019, citation: 'Metcalfe D, Perry DC, Claireaux HA, et al. Does This Patient Have Hip Osteoarthritis?: The Rational Clinical Examination Systematic Review. JAMA. 2019;322(23):2323-2333.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-33560326, type: narrative_review, pmid: '33560326', pmcid: PMC8225295, doi: 10.1001/jama.2020.22171, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8225295/', year: 2021, citation: 'Katz JN, Arant KR, Loeser RF. Diagnosis and Treatment of Hip and Knee Osteoarthritis: A Review. JAMA. 2021;325(6):568-578.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [연령·체중부하 시 통증 등 환자 보고 증상 문장 미확보, LR 수치는 의료진용 — 앱 비노출, C3 문장은 내회전 통증 — '움직임 제한' 라벨과 정확히 일치하지 않음 → 라벨 재검토]
---

# 고관절 골관절염 (Hip osteoarthritis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 고관절·엉덩이 옆 (`hip`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 고관절·사타구니 통증 환자의 약 34%에서 방사선상 골관절염이 확인됨; 쭈그려 앉을 때 뒤쪽 통증, 수동 벌림/모음 시 사타구니 통증이 단서로 보고 *[C1, C2]*

**동반 증상 후보**: 고관절 움직임 제한(수동 내전 감소) [C3]

**레드플래그(응급 안내 후보)**
- 열·야간 심한 통증·체중 감소 동반 시 다른 원인 평가(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰·X선(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 고관절/사타구니 통증으로 1차 진료를 받은 환자 중 34%가 방사선상 골관절염 | SRC-PMID-31846019 — Results | 체계적 고찰(JAMA 2019) | verified_in_fulltext |
| C2 | 가장 유용한 소견: 쭈그릴 때 뒤쪽 통증(LR 6.1), 수동 벌림/모음 시 사타구니 통증(LR 5.7), 외전근 약화(LR 4.5), 수동 내전 감소 | SRC-PMID-31846019 — Conclusions | 체계적 고찰(JAMA 2019) | verified_in_fulltext |
| C3 | 고관절 OA에서 내회전 시 통증이 진단에 유용한 진찰 소견 | SRC-PMID-33560326 — 초록 | JAMA 리뷰(2021) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 류마티스내과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-31846019 · PMID 31846019 · PMC7583647 | systematic_review | 2019 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-33560326 · PMID 33560326 · PMC8225295 | narrative_review | 2021 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 연령·체중부하 시 통증 등 환자 보고 증상 문장 미확보
- [ ] LR 수치는 의료진용 — 앱 비노출
- [ ] C3 문장은 내회전 통증 — '움직임 제한' 라벨과 정확히 일치하지 않음 → 라벨 재검토
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
