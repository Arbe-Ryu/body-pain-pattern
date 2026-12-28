---
kb_id: KB-COND-urolithiasis_renal_colic
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [비뇨의학과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 요로결석(신장·요관 결석, 신산통)
  name_en: Urolithiasis / renal colic
  icd10_family: [N20, N23]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_right_lumbar
    role: possible
    claims: [C5]
    evidence: sourced
    layer: organ
  - id: abd9_left_lumbar
    role: possible
    claims: [C5]
    evidence: sourced
    layer: organ
  - id: back_lumbar
    role: possible
    claims: []
    evidence: unverified
    layer: null
  pain_quality:
  - id: colicky
    claims: [C1]
    evidence: sourced
  referred_regions:
  - id: groin
    claims: [C5]
    evidence: sourced
features:
  pain_pattern:
  - text: 통증은 대개 갑자기 시작하고 발작적으로 심해졌다 약해지는 양상이며, 돌의 위치에 따라 통증 위치가 달라지고 돌이 이동하면 바뀔 수 있음
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: hematuria
    label_ko: 혈뇨
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 발열·오한 동반 또는 소변이 안 나옴 → 감염 동반 폐색 가능성(응급) — 근거 확인 및 의사 확정 필요
    claims: [C6]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [소변검사, 저선량/비조영 CT(영상검사는 의료진 판단)]
recommendation:
  specialties: [비뇨의학과, 응급의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-37565942, pmid: '37565942', location: Clinical Presentation and Evaluation, source_level: AJKD Core Curriculum 2023, summary_ko: 혈뇨를 동반한 다양한 강도의 통증이 가장 흔한 양상이며 급성으로 시작해 발작적이고 강약이 반복됨, anchor_phrase: 'classically abrupt in onset, paroxysmal, and waxing and waning in character', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-37565942, pmid: '37565942', location: Clinical Presentation and Evaluation, source_level: AJKD Core Curriculum 2023, summary_ko: 폐색 부위가 통증 부위와 상관되며 돌이 이동하면 통증 위치가 바뀔 수 있음, anchor_phrase: The site of obstruction correlates with the site of pain, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-37565942, pmid: '37565942', location: Clinical Presentation and Evaluation, source_level: AJKD Core Curriculum 2023, summary_ko: 비조영 나선 CT가 결석 진단의 영상 검사 선택지(민감도·특이도 높음; 비용·방사선 단점), anchor_phrase: Noncontrast helical CT is the imaging modality of choice for diagnosing kidney stones, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-26318710, pmid: '26318710', location: 초록(Context), source_level: EAU 2016 지침, summary_ko: 저선량 CT가 요관 결석 발견의 1차 선택, anchor_phrase: Low-dose computed tomography (CT) has become the first choice for detection of ureteral calculi, grounding: verified_in_abstract, verification_url: null}
- {id: C5, source_id: SRC-PMID-22857835, pmid: '22857835', location: Clinical presentation, source_level: '리뷰(2012, 소아 요로결석)', summary_ko: 성인의 전형적 양상은 갑작스럽고 심한 옆구리 통증이 사타구니로 뻗치는 것, anchor_phrase: 'The classic adult presentation of acute, severe flank pain, which radiates to the groin', grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-37565942, pmid: '37565942', location: Complications, source_level: 리뷰(2023), summary_ko: 신장결석의 합병증에는 감염과 폐색성 신병증에 의한 급성 신손상이 있음, anchor_phrase: The complications of nephrolithiasis include infection and acute kidney injury from obstructive nephropathy, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-37565942, type: narrative_review, pmid: '37565942', pmcid: PMC11370273, doi: 10.1053/j.ajkd.2023.03.017, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11370273/', year: 2023, citation: 'Shastri S, Patel J, Sambandam KK, et al. Kidney Stone Pathophysiology, Evaluation and Management: Core Curriculum 2023. Am J Kidney Dis. 2023;82(5):617-634.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-26318710, type: guideline, pmid: '26318710', pmcid: null, doi: 10.1016/j.eururo.2015.07.040, url: 'https://pubmed.ncbi.nlm.nih.gov/26318710/', year: 2016, citation: 'Türk C, Petřík A, Sarica K, et al. EAU Guidelines on Diagnosis and Conservative Management of Urolithiasis. Eur Urol. 2016;69(3):468-74.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-40268592, type: guideline, pmid: '40268592', pmcid: null, doi: 10.1016/j.eururo.2025.03.011, url: 'https://pubmed.ncbi.nlm.nih.gov/40268592/', year: 2025, citation: 'Skolarikos A, Geraghty R, Somani B, et al. European Association of Urology Guidelines on the Diagnosis and Treatment of Urolithiasis. Eur Urol. 2025;88(1):64-75.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-22857835, type: narrative_review, pmid: '22857835', pmcid: PMC3426770, doi: 10.1016/j.pcl.2012.05.009, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3426770/', year: 2012, citation: 'Copelovitch L. Urolithiasis in children: medical approach. Pediatr Clin North Am. 2012;59(4):881-96.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: ['''옆구리'' 통증 영역 매핑 문장 미확보(영역은 미검증 표시)', 감염 동반 폐색의 응급 기준 근거 미확보 — EAU 본문 확인, 'v3: 레드플래그(발열·무뇨) 연결은 ''합병증=감염·폐색성 신손상''(C6) 수준 — ''응급'' 등급 자체는 의사 확정', back_lumbar 매핑은 여전히 출처 문장 없음]
---

# 요로결석(신장·요관 결석, 신산통) (Urolithiasis / renal colic) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 우측 옆구리(요부) (`abd9_right_lumbar`) | possible | C5 |
| 좌측 옆구리(요부) (`abd9_left_lumbar`) | possible | C5 |
| 허리(요추부) (`back_lumbar`) | possible | 근거 미확인 |
| (연관·방사) 사타구니(서혜부) (`groin`) | referred | C5 |

통증 양상 후보: 쥐어짜는/경련성(C1)

## 2. 증상·소견 (출처 근거)
- 통증은 대개 갑자기 시작하고 발작적으로 심해졌다 약해지는 양상이며, 돌의 위치에 따라 통증 위치가 달라지고 돌이 이동하면 바뀔 수 있음 *[C1, C2]*

**동반 증상 후보**: 혈뇨 [C1]

**레드플래그(응급 안내 후보)**
- 발열·오한 동반 또는 소변이 안 나옴 → 감염 동반 폐색 가능성(응급) — 근거 확인 및 의사 확정 필요 *[C6]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 소변검사
- 저선량/비조영 CT(영상검사는 의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 혈뇨를 동반한 다양한 강도의 통증이 가장 흔한 양상이며 급성으로 시작해 발작적이고 강약이 반복됨 | SRC-PMID-37565942 — Clinical Presentation and Evaluation | AJKD Core Curriculum 2023 | verified_in_fulltext |
| C2 | 폐색 부위가 통증 부위와 상관되며 돌이 이동하면 통증 위치가 바뀔 수 있음 | SRC-PMID-37565942 — Clinical Presentation and Evaluation | AJKD Core Curriculum 2023 | verified_in_fulltext |
| C3 | 비조영 나선 CT가 결석 진단의 영상 검사 선택지(민감도·특이도 높음; 비용·방사선 단점) | SRC-PMID-37565942 — Clinical Presentation and Evaluation | AJKD Core Curriculum 2023 | verified_in_fulltext |
| C4 | 저선량 CT가 요관 결석 발견의 1차 선택 | SRC-PMID-26318710 — 초록(Context) | EAU 2016 지침 | verified_in_abstract |
| C5 | 성인의 전형적 양상은 갑작스럽고 심한 옆구리 통증이 사타구니로 뻗치는 것 | SRC-PMID-22857835 — Clinical presentation | 리뷰(2012, 소아 요로결석) | verified_in_fulltext |
| C6 | 신장결석의 합병증에는 감염과 폐색성 신병증에 의한 급성 신손상이 있음 | SRC-PMID-37565942 — Complications | 리뷰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 비뇨의학과, 응급의학과
- 긴급도(제안): **당일** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-37565942 · PMID 37565942 · PMC11370273 | narrative_review | 2023 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-26318710 · PMID 26318710 | guideline | 2016 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-40268592 · PMID 40268592 | guideline | 2025 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-22857835 · PMID 22857835 · PMC3426770 | narrative_review | 2012 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] '옆구리' 통증 영역 매핑 문장 미확보(영역은 미검증 표시)
- [ ] 감염 동반 폐색의 응급 기준 근거 미확보 — EAU 본문 확인
- [ ] v3: 레드플래그(발열·무뇨) 연결은 '합병증=감염·폐색성 신손상'(C6) 수준 — '응급' 등급 자체는 의사 확정
- [ ] back_lumbar 매핑은 여전히 출처 문장 없음
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
