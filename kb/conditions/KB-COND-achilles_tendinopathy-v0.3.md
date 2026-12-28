---
kb_id: KB-COND-achilles_tendinopathy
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
  name_ko: 아킬레스건병증
  name_en: Achilles tendinopathy
  icd10_family: [M76]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: ankle
    role: possible
    claims: [C3]
    evidence: sourced
    layer: msk
  - id: lower_leg_calf
    role: possible
    claims: []
    evidence: unverified
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 통증·부종·기능 저하로 나타나며, 오래 쉰 뒤 뻣뻣함과 활동으로 악화되는 통증이 흔함
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: stiffness_after_rest
    label_ko: 쉰 뒤 뻣뻣함
    claims: [C2]
    evidence: sourced
  - id: pain_with_use
    label_ko: 활동 시 악화되는 통증
    claims: [C2]
    evidence: sourced
  - id: joint_swelling
    label_ko: 부종
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 갑자기 '툭' 소리와 함께 걷기 어려움이 생기면 파열 가능성 → 아킬레스건 파열 카드·당일 진료
    claims: [C4]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [진찰(압통 위치·가동범위)]
recommendation:
  specialties: [정형외과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-38463138, pmid: '38463138', location: Introduction, source_level: 개념 리뷰(2024), summary_ko: 아킬레스건병증은 통증·부종·기능 저하로 나타남, anchor_phrase: 'It manifests as a clinical condition that includes pain, edema, and decreased functionality', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-38463138, pmid: '38463138', location: Clinical features, source_level: 개념 리뷰(2024), summary_ko: 환자는 오래 쉰 뒤 심해지는 뻣뻣함과 신체활동으로 악화되는 통증을 흔히 경험, anchor_phrase: 'stiffness worsened by prolonged rest, and pain exacerbated by physical activity', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-37681821, pmid: '37681821', location: Clinical presentation, source_level: 리뷰(2023), summary_ko: 통증은 대개 힘줄이 발뒤꿈치뼈에 붙는 곳보다 2–6 cm 위에서 보고됨, anchor_phrase: 'Clinically, pain is, generally, reported at 2 to 6 cm above the tendon insertion into the calcaneus', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-32117532, pmid: '32117532', location: Diagnosis, source_level: '리뷰(2020, 아킬레스건 파열)', summary_ko: 급성 파열 환자는 '툭' 소리를 듣거나 발목 뒤를 차인 느낌을 흔히 묘사, anchor_phrase: heard a popping sound in the back of the leg in dorsiflexion of the ankle, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-38463138, type: primary_study, pmid: '38463138', pmcid: PMC10918259, doi: 10.1016/j.jcot.2024.102374, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10918259/', year: 2024, citation: 'Moonot P, Dakhode S. Current concept review of Achilles tendinopathy. J Clin Orthop Trauma. 2024;50:102374.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-34187784, type: guideline, pmid: '34187784', pmcid: PMC8479731, doi: 10.1136/bjsports-2020-103867, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8479731/', year: 2021, citation: 'de Vos RJ, van der Vlist AC, Zwerver J, et al. Dutch multidisciplinary guideline on Achilles tendinopathy. Br J Sports Med. 2021;55(20):1125-1134.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-37681821, type: narrative_review, pmid: '37681821', pmcid: PMC10487940, doi: 10.3390/ijerph20176681, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10487940/', year: 2023, citation: 'Tarantino D, Mottola R, Resta G, et al. Achilles Tendinopathy Pathogenesis and Management: A Narrative Review. Int J Environ Res Public Health. 2023;20(17).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-32117532, type: narrative_review, pmid: '32117532', pmcid: PMC7031433, doi: 10.4055/cios.2020.12.1.1, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7031433/', year: 2020, citation: 'Park SH, Lee HS, Young KW, et al. Treatment of Acute Achilles Tendon Rupture. Clin Orthop Surg. 2020;12(1):1-8.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 통증 위치(힘줄 중간/부착부) 문장 미확보 → 영역 매핑 unverified, 네덜란드 다학제 지침(34187784)은 초록에 증상 문장 없음, '''부종''은 힘줄 부종 — 관절 붓기와 구분 필요(라벨 검수)', 'v3: 발목(힘줄 부착부 위 2–6 cm) 근거 연결(C3). 종아리(lower_leg_calf) 매핑은 여전히 출처 문장 없음']
---

# 아킬레스건병증 (Achilles tendinopathy) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 발목 (`ankle`) | possible | C3 |
| 종아리·정강이 (`lower_leg_calf`) | possible | 근거 미확인 |

## 2. 증상·소견 (출처 근거)
- 통증·부종·기능 저하로 나타나며, 오래 쉰 뒤 뻣뻣함과 활동으로 악화되는 통증이 흔함 *[C1, C2]*

**동반 증상 후보**: 쉰 뒤 뻣뻣함 [C2], 활동 시 악화되는 통증 [C2], 부종 [C1]

**레드플래그(응급 안내 후보)**
- 갑자기 '툭' 소리와 함께 걷기 어려움이 생기면 파열 가능성 → 아킬레스건 파열 카드·당일 진료 *[C4]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(압통 위치·가동범위)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 아킬레스건병증은 통증·부종·기능 저하로 나타남 | SRC-PMID-38463138 — Introduction | 개념 리뷰(2024) | verified_in_fulltext |
| C2 | 환자는 오래 쉰 뒤 심해지는 뻣뻣함과 신체활동으로 악화되는 통증을 흔히 경험 | SRC-PMID-38463138 — Clinical features | 개념 리뷰(2024) | verified_in_fulltext |
| C3 | 통증은 대개 힘줄이 발뒤꿈치뼈에 붙는 곳보다 2–6 cm 위에서 보고됨 | SRC-PMID-37681821 — Clinical presentation | 리뷰(2023) | verified_in_fulltext |
| C4 | 급성 파열 환자는 '툭' 소리를 듣거나 발목 뒤를 차인 느낌을 흔히 묘사 | SRC-PMID-32117532 — Diagnosis | 리뷰(2020, 아킬레스건 파열) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-38463138 · PMID 38463138 · PMC10918259 | primary_study | 2024 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-34187784 · PMID 34187784 · PMC8479731 | guideline | 2021 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-37681821 · PMID 37681821 · PMC10487940 | narrative_review | 2023 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-32117532 · PMID 32117532 · PMC7031433 | narrative_review | 2020 | CC BY-NC-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 통증 위치(힘줄 중간/부착부) 문장 미확보 → 영역 매핑 unverified
- [ ] 네덜란드 다학제 지침(34187784)은 초록에 증상 문장 없음
- [ ] '부종'은 힘줄 부종 — 관절 붓기와 구분 필요(라벨 검수)
- [ ] v3: 발목(힘줄 부착부 위 2–6 cm) 근거 연결(C3). 종아리(lower_leg_calf) 매핑은 여전히 출처 문장 없음
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
