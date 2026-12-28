---
kb_id: KB-COND-achilles_tendon_rupture
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 아킬레스건 파열
  name_en: Achilles tendon rupture
  icd10_family: [S86]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: ankle
    role: possible
    claims: [C3, C6]
    evidence: sourced
    layer: msk
  - id: lower_leg_calf
    role: possible
    claims: [C4]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 완전 파열 진단에는 톰슨 검사, 힘줄 긴장 감소, 만져지는 힘줄 결손 같은 진찰이 쓰이며 민감도 73–96%로 보고
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: popping_sensation
    label_ko: 파열 순간 툭 하는 느낌
    claims: [C3, C4]
    evidence: sourced
  red_flags:
  - text: 파열이 의심되면 치료 지연이 재파열·기능 저하와 관련될 수 있어 조기 진료(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [톰슨 검사 등 진찰·초음파(의료진 판단)]
recommendation:
  specialties: [정형외과, 응급의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-36143872, pmid: '36143872', location: 3.2. Diagnosis, source_level: 고찰(2022), summary_ko: 완전 파열 진단용 진찰(톰슨 검사·휴지기 긴장 감소·만져지는 결손)의 민감도는 73–96%, anchor_phrase: showed a sensitivity between 73% and 96%, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-36143872, pmid: '36143872', location: Introduction/Results, source_level: 고찰(2022), summary_ko: '비수술 치료는 재파열 위험이, 수술은 합병증 위험이 더 높다는 강한 합의', anchor_phrase: A strong consensus exists about the higher risk of re-rupture associated with non-operative treatment, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-32117532, pmid: '32117532', location: Diagnosis, source_level: 리뷰(2020), summary_ko: 급성 파열 시 다리 뒤에서 '툭' 소리를 듣거나 발목 뒤를 차인 느낌을 흔히 묘사, anchor_phrase: heard a popping sound in the back of the leg in dorsiflexion of the ankle or had the feeling of being kicked in the back of the ankle, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-33467310, pmid: '33467310', location: Clinical presentation, source_level: 리뷰(2020), summary_ko: '다칠 때 종아리(하퇴) 뒤를 차인 느낌, 또는 발뒤꿈치에서 ''툭''·힘 빠짐을 호소', anchor_phrase: they had been kicked in the posterior aspect of the lower leg or complain of a popping or giving way sensation in their heel after pushing off, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-33467310, pmid: '33467310', location: Clinical presentation, source_level: 리뷰(2020), summary_ko: 첫 진료에서 최대 25%가 진단을 놓칠 수 있음, anchor_phrase: The correct diagnosis of ATR may be missed in up to 25% of patients at initial presentation, grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-33467310, pmid: '33467310', location: Clinical presentation, source_level: 리뷰(2020), summary_ko: 만져지는 힘줄 틈은 대개 부착부에서 2–6 cm 위, anchor_phrase: 'a palpable gap may be felt along the course of the tendon, most frequently 2 to 6 cm proximal to the insertion of the tendon', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-36143872, type: narrative_review, pmid: '36143872', pmcid: PMC9500605, doi: 10.3390/medicina58091195, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9500605/', year: 2022, citation: 'Amendola F, Barbasse L, Carbonaro R, et al. The Acute Achilles Tendon Rupture: An Evidence-Based Approach from the Diagnosis to the Treatment. Medicina (Kaunas). 2022;58(9).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-40629410, type: meta_analysis, pmid: '40629410', pmcid: PMC12235936, doi: 10.1186/s13018-025-05990-y, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12235936/', year: 2025, citation: 'Yang Z, Ge Z, Zheng J, et al. Surgical treatment versus conservative management for acute Achilles tendon rupture: a systematic review and meta-analysis. J Orthop Surg Res. 2025;20(1):626.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-32117532, type: narrative_review, pmid: '32117532', pmcid: PMC7031433, doi: 10.4055/cios.2020.12.1.1, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7031433/', year: 2020, citation: 'Park SH, Lee HS, Young KW, et al. Treatment of Acute Achilles Tendon Rupture. Clin Orthop Surg. 2020;12(1):1-8.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-33467310, type: narrative_review, pmid: '33467310', pmcid: PMC7804867, doi: 10.3390/jfmk5040095, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7804867/', year: 2020, citation: 'Tarantino D, Palermi S, Sirico F, et al. Achilles Tendon Rupture: Mechanisms of Injury, Principles of Rehabilitation and Return to Play. J Funct Morphol Kinesiol. 2020;5(4).', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 발생 양상(툭 소리·갑작스러운 발병)·위치 문장 미확보 — 증상/영역 unverified, 긴급도(당일)는 근거 없는 제안 — 정형외과 확정, C2는 치료 합의 — 증상 근거 아님(참고), 'v3: 영역·''툭'' 증상 근거 연결. 레드플래그 ''치료 지연→재파열'' 문구는 여전히 직접 근거 없음 — 대신 ''첫 진료에서 25% 놓침''(C5)만 확인']
---

# 아킬레스건 파열 (Achilles tendon rupture) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 발목 (`ankle`) | possible | C3, C6 |
| 종아리·정강이 (`lower_leg_calf`) | possible | C4 |

## 2. 증상·소견 (출처 근거)
- 완전 파열 진단에는 톰슨 검사, 힘줄 긴장 감소, 만져지는 힘줄 결손 같은 진찰이 쓰이며 민감도 73–96%로 보고 *[C1]*

**동반 증상 후보**: 파열 순간 툭 하는 느낌 [C3, C4]

**레드플래그(응급 안내 후보)**
- 파열이 의심되면 치료 지연이 재파열·기능 저하와 관련될 수 있어 조기 진료(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 톰슨 검사 등 진찰·초음파(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 완전 파열 진단용 진찰(톰슨 검사·휴지기 긴장 감소·만져지는 결손)의 민감도는 73–96% | SRC-PMID-36143872 — 3.2. Diagnosis | 고찰(2022) | verified_in_fulltext |
| C2 | 비수술 치료는 재파열 위험이, 수술은 합병증 위험이 더 높다는 강한 합의 | SRC-PMID-36143872 — Introduction/Results | 고찰(2022) | verified_in_fulltext |
| C3 | 급성 파열 시 다리 뒤에서 '툭' 소리를 듣거나 발목 뒤를 차인 느낌을 흔히 묘사 | SRC-PMID-32117532 — Diagnosis | 리뷰(2020) | verified_in_fulltext |
| C4 | 다칠 때 종아리(하퇴) 뒤를 차인 느낌, 또는 발뒤꿈치에서 '툭'·힘 빠짐을 호소 | SRC-PMID-33467310 — Clinical presentation | 리뷰(2020) | verified_in_fulltext |
| C5 | 첫 진료에서 최대 25%가 진단을 놓칠 수 있음 | SRC-PMID-33467310 — Clinical presentation | 리뷰(2020) | verified_in_fulltext |
| C6 | 만져지는 힘줄 틈은 대개 부착부에서 2–6 cm 위 | SRC-PMID-33467310 — Clinical presentation | 리뷰(2020) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 응급의학과
- 긴급도(제안): **당일** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-36143872 · PMID 36143872 · PMC9500605 | narrative_review | 2022 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-40629410 · PMID 40629410 · PMC12235936 | meta_analysis | 2025 | CC BY-NC-ND-4.0 | summary_and_link_only |
| SRC-PMID-32117532 · PMID 32117532 · PMC7031433 | narrative_review | 2020 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-33467310 · PMID 33467310 · PMC7804867 | narrative_review | 2020 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] ★ 발생 양상(툭 소리·갑작스러운 발병)·위치 문장 미확보 — 증상/영역 unverified
- [ ] 긴급도(당일)는 근거 없는 제안 — 정형외과 확정
- [ ] C2는 치료 합의 — 증상 근거 아님(참고)
- [ ] v3: 영역·'툭' 증상 근거 연결. 레드플래그 '치료 지연→재파열' 문구는 여전히 직접 근거 없음 — 대신 '첫 진료에서 25% 놓침'(C5)만 확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
