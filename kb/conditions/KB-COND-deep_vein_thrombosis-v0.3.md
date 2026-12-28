---
kb_id: KB-COND-deep_vein_thrombosis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [혈관외과, 순환기내과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 심부정맥혈전증(다리)
  name_en: Deep vein thrombosis
  icd10_family: [I80, I82]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: lower_leg_calf
    role: primary
    claims: [C5]
    evidence: sourced
    layer: organ
  - id: thigh
    role: possible
    claims: [C7]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 증상·징후가 비특이적이라 한쪽 다리의 국소 통증·부종만으로 판단할 수 없고 임상확률 평가와 검사가 필요(부종보다 국소 통증이 주일 수 있음)
    claims: [C2, C3]
    evidence: sourced
  associated_symptoms:
  - id: limb_swelling
    label_ko: 다리 부종
    claims: [C6, C8, C9]
    evidence: sourced
  - id: calf_tenderness
    label_ko: 종아리 압통
    claims: [C8]
    evidence: sourced
  red_flags:
  - text: 다리 부종·통증에 갑작스러운 호흡곤란·가슴통증 → 응급(폐색전증 가능)
    claims: [C1]
    rule_ids: [RF-LEG-DVT, RF-CHEST-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [하지 정맥 초음파·D-dimer(의료진 판단)]
recommendation:
  specialties: [혈관외과, 순환기내과, 응급의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: [C1]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-40956909, pmid: '40956909', location: Conclusion, source_level: 서술적 리뷰(2025), summary_ko: 원위부 DVT는 양성·자연소실 질환이 아니며 잠재적으로 심각한 위험으로 봐야 함; 임상 확률 평가로 Wells 점수 ≥2이면 하지 정맥 초음파 권장, anchor_phrase: is not a benign and self-limiting condition, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-39938684, pmid: '39938684', location: 초록, source_level: 리뷰(2025), summary_ko: VTE의 증상·징후는 비특이적이며 임상확률 점수와 D-dimer를 결합한 진단 전략을 사용, anchor_phrase: The symptoms and signs of VTE are nonspecific, grounding: verified_in_abstract, verification_url: null}
- {id: C3, source_id: SRC-PMID-40956909, pmid: '40956909', location: Diagnostic methods, source_level: 서술적 리뷰(2025), summary_ko: 원위부 DVT는 부종보다 국소 통증으로 주로 나타난다고 서술, anchor_phrase: primarily presenting with localized pain rather than edema, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-34501350, pmid: '34501350', location: Introduction, source_level: 리뷰(2021), summary_ko: Wells 점수 ≥2는 DVT 검사 전 확률이 높음을 의미, anchor_phrase: a score ≥2 indicated a high pre-test probability of DVT, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-40956909, pmid: '40956909', location: Introduction, source_level: 서술적 리뷰(2025), summary_ko: 원위부 DVT는 하지의 원위부 정맥(종아리 등)에 생김, anchor_phrase: typically occurs in the distal veins of the lower extremities, grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-27699156, pmid: '27699156', location: Diagnosis, source_level: 한국 진료지침(대한혈관외과학회 2016), summary_ko: 급성 DVT의 부종·통증·홍반은 비특이적이며 무증상인 경우도 많음, anchor_phrase: 'symptoms of acute DVT, including edema, pain, and erythema, are non-specific', grounding: verified_in_fulltext, verification_url: null}
- {id: C7, source_id: SRC-PMID-27699156, pmid: '27699156', location: Diagnosis, source_level: 한국 진료지침(대한혈관외과학회 2016), summary_ko: 혈전은 종아리(원위)·대퇴슬와·장골대퇴 세 형태가 있고 근위부로 갈수록 증상이 심해지는 경향, anchor_phrase: 'isolated calf vein (distal), femoropopliteal, and iliofemoral thrombosis, and symptoms tend to be more severe as thrombosis extends more proximally', grounding: verified_in_fulltext, verification_url: null}
- {id: C8, source_id: SRC-PMID-22287864, pmid: '22287864', location: Clinical presentation, source_level: 리뷰(2011), summary_ko: 증상이 있는 근위부 DVT는 다리 통증·종아리 압통·다리 부종으로 나타날 수 있음, anchor_phrase: 'Symptomatic patients with proximal DVT may present with lower extremity pain, calf tenderness, and lower extremity swelling', grounding: verified_in_fulltext, verification_url: null}
- {id: C9, source_id: SRC-PMID-37680629, pmid: '37680629', location: 초록, source_level: 리뷰(2023), summary_ko: DVT는 임상적으로 하지의 부종과 통증으로 나타남, anchor_phrase: clinically manifests as swelling and pain in the lower limbs, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-40956909, type: narrative_review, pmid: '40956909', pmcid: PMC12441256, doi: 10.1177/00368504251364934, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12441256/', year: 2025, citation: 'Tang Y, Luo Z, Ye X. Isolated distal deep vein thrombosis: Diagnosis and management. Sci Prog. 2025;108(3):368504251364934.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-33007077, type: guideline, pmid: '33007077', pmcid: PMC7556153, doi: 10.1182/bloodadvances.2020001830, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7556153/', year: 2020, citation: 'Ortel TL, Neumann I, Ageno W, et al. American Society of Hematology 2020 guidelines for management of venous thromboembolism: treatment of deep vein thrombosis and pulmonary embolism. Blood Adv. 2020;4(19):4693-4738.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-39938684, type: narrative_review, pmid: '39938684', pmcid: null, doi: 10.1016/j.jtha.2025.01.009, url: 'https://pubmed.ncbi.nlm.nih.gov/39938684/', year: 2025, citation: 'Cox C, Roberts LN. Basics of diagnosis and treatment of venous thromboembolism. J Thromb Haemost. 2025;23(4):1185-1202.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-34501350, type: narrative_review, pmid: '34501350', pmcid: PMC8432124, doi: 10.3390/jcm10173903, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8432124/', year: 2021, citation: 'Varrias D, Palaiodimos L, Balasubramanian P, et al. The Use of Point-of-Care Ultrasound (POCUS) in the Diagnosis of Deep Vein Thrombosis. J Clin Med. 2021;10(17).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-38688268, type: guideline, pmid: '38688268', pmcid: null, doi: 10.1055/a-2178-6574, url: 'https://pubmed.ncbi.nlm.nih.gov/38688268/', year: 2024, citation: 'Linnemann B, Beyer-Westendorf J, Espinola-Klein C, et al. Management of Deep Vein Thrombosis: An Update Based on the Revised AWMF S2k Guideline. Hamostaseologie. 2024;44(2):97-110.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-27699156, type: guideline, pmid: '27699156', pmcid: PMC5045251, doi: 10.5758/vsi.2016.32.3.77, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5045251/', year: 2016, citation: 'Min SK, Kim YH, Joh JH, et al. Diagnosis and Treatment of Lower Extremity Deep Vein Thrombosis: Korean Practice Guidelines. Vasc Specialist Int. 2016;32(3):77-104.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-22287864, type: primary_study, pmid: '22287864', pmcid: PMC3262341, doi: 10.2147/JBM.S19009, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3262341/', year: 2011, citation: 'Kesieme E, Kesieme C, Jebbin N, et al. Deep vein thrombosis: a clinical review. J Blood Med. 2011;2:59-69.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-37680629, type: narrative_review, pmid: '37680629', pmcid: PMC10482110, doi: 10.3389/fimmu.2023.1198952, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10482110/', year: 2023, citation: 'Yao M, Ma J, Wu D, et al. Neutrophil extracellular traps mediate deep vein thrombosis: from mechanism to therapy. Front Immunol. 2023;14:1198952.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 증상·징후(부종·통증·압통) 문장 미확보 — 증상 매핑 unverified, Wells 점수 항목·수치는 원문 확인 필요(앱에서 계산 안 함), ASH 2020(33007077)은 치료 지침 — 증상 근거 없음, 출처가 원위부 DVT 한정 서술적 리뷰, 'Wells 점수 ≥2 의미만 확인(C4), 항목별 점수는 미확인', 'v3: 부종·종아리 압통 근거 연결(C6, C8, C9). 단 한국 지침은 증상이 비특이적(C6)이라고 명시 — 증상만으로 DVT 판단 금지']
---

# 심부정맥혈전증(다리) (Deep vein thrombosis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 종아리·정강이 (`lower_leg_calf`) | primary | C5 |
| 허벅지 (`thigh`) | possible | C7 |

## 2. 증상·소견 (출처 근거)
- 증상·징후가 비특이적이라 한쪽 다리의 국소 통증·부종만으로 판단할 수 없고 임상확률 평가와 검사가 필요(부종보다 국소 통증이 주일 수 있음) *[C2, C3]*

**동반 증상 후보**: 다리 부종 [C6, C8, C9], 종아리 압통 [C8]

**레드플래그(응급 안내 후보)**
- 다리 부종·통증에 갑작스러운 호흡곤란·가슴통증 → 응급(폐색전증 가능) *[C1]* → 규칙 RF-LEG-DVT, RF-CHEST-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 하지 정맥 초음파·D-dimer(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 원위부 DVT는 양성·자연소실 질환이 아니며 잠재적으로 심각한 위험으로 봐야 함; 임상 확률 평가로 Wells 점수 ≥2이면 하지 정맥 초음파 권장 | SRC-PMID-40956909 — Conclusion | 서술적 리뷰(2025) | verified_in_fulltext |
| C2 | VTE의 증상·징후는 비특이적이며 임상확률 점수와 D-dimer를 결합한 진단 전략을 사용 | SRC-PMID-39938684 — 초록 | 리뷰(2025) | verified_in_abstract |
| C3 | 원위부 DVT는 부종보다 국소 통증으로 주로 나타난다고 서술 | SRC-PMID-40956909 — Diagnostic methods | 서술적 리뷰(2025) | verified_in_fulltext |
| C4 | Wells 점수 ≥2는 DVT 검사 전 확률이 높음을 의미 | SRC-PMID-34501350 — Introduction | 리뷰(2021) | verified_in_fulltext |
| C5 | 원위부 DVT는 하지의 원위부 정맥(종아리 등)에 생김 | SRC-PMID-40956909 — Introduction | 서술적 리뷰(2025) | verified_in_fulltext |
| C6 | 급성 DVT의 부종·통증·홍반은 비특이적이며 무증상인 경우도 많음 | SRC-PMID-27699156 — Diagnosis | 한국 진료지침(대한혈관외과학회 2016) | verified_in_fulltext |
| C7 | 혈전은 종아리(원위)·대퇴슬와·장골대퇴 세 형태가 있고 근위부로 갈수록 증상이 심해지는 경향 | SRC-PMID-27699156 — Diagnosis | 한국 진료지침(대한혈관외과학회 2016) | verified_in_fulltext |
| C8 | 증상이 있는 근위부 DVT는 다리 통증·종아리 압통·다리 부종으로 나타날 수 있음 | SRC-PMID-22287864 — Clinical presentation | 리뷰(2011) | verified_in_fulltext |
| C9 | DVT는 임상적으로 하지의 부종과 통증으로 나타남 | SRC-PMID-37680629 — 초록 | 리뷰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 혈관외과, 순환기내과, 응급의학과
- 긴급도(제안): **당일** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-40956909 · PMID 40956909 · PMC12441256 | narrative_review | 2025 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-33007077 · PMID 33007077 · PMC7556153 | guideline | 2020 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-39938684 · PMID 39938684 | narrative_review | 2025 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-34501350 · PMID 34501350 · PMC8432124 | narrative_review | 2021 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-38688268 · PMID 38688268 | guideline | 2024 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-27699156 · PMID 27699156 · PMC5045251 | guideline | 2016 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-22287864 · PMID 22287864 · PMC3262341 | primary_study | 2011 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-37680629 · PMID 37680629 · PMC10482110 | narrative_review | 2023 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] ★ 증상·징후(부종·통증·압통) 문장 미확보 — 증상 매핑 unverified
- [ ] Wells 점수 항목·수치는 원문 확인 필요(앱에서 계산 안 함)
- [ ] ASH 2020(33007077)은 치료 지침 — 증상 근거 없음
- [ ] 출처가 원위부 DVT 한정 서술적 리뷰
- [ ] Wells 점수 ≥2 의미만 확인(C4), 항목별 점수는 미확인
- [ ] v3: 부종·종아리 압통 근거 연결(C6, C8, C9). 단 한국 지침은 증상이 비특이적(C6)이라고 명시 — 증상만으로 DVT 판단 금지
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
