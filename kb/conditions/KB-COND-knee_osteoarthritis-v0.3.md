---
kb_id: KB-COND-knee_osteoarthritis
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
  name_ko: 무릎 골관절염
  name_en: Knee osteoarthritis
  icd10_family: [M17]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: knee
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 무릎·고관절·손에 가장 흔한 관절염; 전체 관절의 병리를 포함
    claims: [C1]
    evidence: sourced
  - text: 통증·뻣뻣함·기능 제한을 일으키며, 진찰에서 무릎 뼈 비후가 진단에 도움이 된다고 보고
    claims: [C2, C3]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 갑작스러운 열감·발적·발열 동반 부종은 감염/통풍 감별 필요(근거 확인 필요)
    claims: [C9]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [진찰·X선(의료진 판단)]
recommendation:
  specialties: [정형외과, 류마티스내과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-31908149, pmid: '31908149', location: INTRODUCTION, source_level: ACR/Arthritis Foundation 지침(2019), summary_ko: 골관절염은 가장 흔한 관절염이며 무릎·고관절·손이 흔히 침범됨, anchor_phrase: 'The knees, hips, and hands are the most commonly affected appendicular joints', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-33560326, pmid: '33560326', location: 초록, source_level: JAMA 리뷰(2021), summary_ko: 골관절염은 관절 기능장애·통증·뻣뻣함·기능 제한을 일으킴, anchor_phrase: 'leading to joint dysfunction, pain, stiffness, functional limitation', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-33560326, pmid: '33560326', location: 초록, source_level: JAMA 리뷰(2021), summary_ko: 무릎 골관절염에서는 뼈 비후(bony enlargement) 같은 진찰 소견이 진단에 유용, anchor_phrase: bony enlargement in knee OA, grounding: verified_in_fulltext, verification_url: null}
- {id: C9, source_id: SRC-PMID-31899698, pmid: '31899698', location: Key points, source_level: 리뷰(JBJS Rev 2020), summary_ko: 무릎의 급성 세균성 화농성 관절염은 정형외과적 응급, anchor_phrase: Acute bacterial septic arthritis of the knee is an orthopaedic emergency, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-31908149, type: guideline, pmid: '31908149', pmcid: PMC11488261, doi: 10.1002/acr.24131, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11488261/', year: 2020, citation: 'Kolasinski SL, Neogi T, Hochberg MC, et al. 2019 American College of Rheumatology/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee. Arthritis Care Res (Hoboken). 2020;72(2):149-162.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-38212040, type: guideline, pmid: '38212040', pmcid: PMC11103326, doi: 10.1136/ard-2023-225041, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11103326/', year: 2024, citation: 'Moseng T, Vliet Vlieland TPM, Battista S, et al. EULAR recommendations for the non-pharmacological core management of hip and knee osteoarthritis: 2023 update. Ann Rheum Dis. 2024;83(6):730-740.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-33560326, type: narrative_review, pmid: '33560326', pmcid: PMC8225295, doi: 10.1001/jama.2020.22171, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8225295/', year: 2021, citation: 'Katz JN, Arant KR, Loeser RF. Diagnosis and Treatment of Hip and Knee Osteoarthritis: A Review. JAMA. 2021;325(6):568-578.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-31899698, type: narrative_review, pmid: '31899698', pmcid: null, doi: 10.2106/JBJS.RVW.19.00059, url: 'https://pubmed.ncbi.nlm.nih.gov/31899698/', year: 2020, citation: 'Elsissy JG, Liu JN, Wilton PJ, et al. Bacterial Septic Arthritis of the Adult Native Knee Joint: A Review. JBJS Rev. 2020;8(1):e0059.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 통증 양상·조조강직 기준 등 증상 문장 미확보, EULAR 2023(38212040)·OARSI 2014는 치료 중심, 연령 등 위험 요인 미반영, 아침 강직 지속시간·활동 시 통증 양상 문장 미확보]
---

# 무릎 골관절염 (Knee osteoarthritis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 무릎 (`knee`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 무릎·고관절·손에 가장 흔한 관절염; 전체 관절의 병리를 포함 *[C1]*
- 통증·뻣뻣함·기능 제한을 일으키며, 진찰에서 무릎 뼈 비후가 진단에 도움이 된다고 보고 *[C2, C3]*

**레드플래그(응급 안내 후보)**
- 갑작스러운 열감·발적·발열 동반 부종은 감염/통풍 감별 필요(근거 확인 필요) *[C9]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰·X선(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 골관절염은 가장 흔한 관절염이며 무릎·고관절·손이 흔히 침범됨 | SRC-PMID-31908149 — INTRODUCTION | ACR/Arthritis Foundation 지침(2019) | verified_in_fulltext |
| C2 | 골관절염은 관절 기능장애·통증·뻣뻣함·기능 제한을 일으킴 | SRC-PMID-33560326 — 초록 | JAMA 리뷰(2021) | verified_in_fulltext |
| C3 | 무릎 골관절염에서는 뼈 비후(bony enlargement) 같은 진찰 소견이 진단에 유용 | SRC-PMID-33560326 — 초록 | JAMA 리뷰(2021) | verified_in_fulltext |
| C9 | 무릎의 급성 세균성 화농성 관절염은 정형외과적 응급 | SRC-PMID-31899698 — Key points | 리뷰(JBJS Rev 2020) | verified_in_abstract |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 류마티스내과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-31908149 · PMID 31908149 · PMC11488261 | guideline | 2020 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-38212040 · PMID 38212040 · PMC11103326 | guideline | 2024 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-33560326 · PMID 33560326 · PMC8225295 | narrative_review | 2021 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-31899698 · PMID 31899698 | narrative_review | 2020 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 통증 양상·조조강직 기준 등 증상 문장 미확보
- [ ] EULAR 2023(38212040)·OARSI 2014는 치료 중심
- [ ] 연령 등 위험 요인 미반영
- [ ] 아침 강직 지속시간·활동 시 통증 양상 문장 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
