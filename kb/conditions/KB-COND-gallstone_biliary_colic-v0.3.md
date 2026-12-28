---
kb_id: KB-COND-gallstone_biliary_colic
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [소화기내과, 일반외과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 담석 증상(담석통)
  name_en: Symptomatic gallstones (biliary colic)
  icd10_family: [K80]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_right_hypochondriac
    role: possible
    claims: [C5, C6]
    evidence: sourced
    layer: organ
  - id: abd9_epigastric
    role: possible
    claims: [C5, C6]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions:
  - id: shoulder
    claims: [C7]
    evidence: sourced
  - id: chest_upper_back
    claims: [C8]
    evidence: sourced
features:
  pain_pattern:
  - text: 담석에 의한 급성 통증 발작(담석통)은 매우 아프고, 간헐적·만성 복부 불편감도 흔함
    claims: [C2, C3]
    evidence: sourced
  associated_symptoms:
  - id: radiation_shoulder
    label_ko: 오른쪽 어깨로 뻗치는 통증
    claims: [C7]
    evidence: sourced
  red_flags:
  - text: 지속되는 통증+발열·황달이면 담낭염·담관염 가능성 — 해당 카드 및 급성 복통 레드플래그로 이행
    claims: [C1]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [복부 초음파(의료진 판단), '혈액검사(간·췌장 효소, 염증 수치)']
recommendation:
  specialties: [소화기내과, 일반외과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-36510302, pmid: '36510302', location: Introduction, source_level: 체계적 문헌고찰(2022), summary_ko: 증상이 있는 담석 환자 일부는 급성 담낭염·총담관결석·담석성 췌장염 등으로 진행할 수 있음, anchor_phrase: 'which can progress to advanced disease such as acute cholecystitis, choledocholithiasis, or gallstone pancreatitis', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-35334564, pmid: '35334564', location: 1. Introduction, source_level: 리뷰(2022), summary_ko: 담석증은 증상으로 담석통(biliary colic)을 나타냄, anchor_phrase: presenting symptomatically as biliary colic, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-35334564, pmid: '35334564', location: 3. Burden, source_level: 리뷰(2022), summary_ko: '담석통·담낭염의 급성 발작은 매우 아프며, 간헐적 또는 만성 복부 불편감이 흔함', anchor_phrase: Acute attacks of biliary colic and cholecystitis are intensely painful, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-35334564, pmid: '35334564', location: 2. Pathophysiology, source_level: 리뷰(2022), summary_ko: 급성 담낭염은 증상이 있는 담석 질환의 가장 흔한 합병증, anchor_phrase: Acute cholecystitis is the most frequent complication of symptomatic gallstone disease, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-24497751, pmid: '24497751', location: Clinical presentation, source_level: 리뷰(2013), summary_ko: 증상 있는 담석은 우측 상복부 또는 명치 통증의 반복 발작으로 가장 흔히 나타남, anchor_phrase: recurrent episodes of right-upper-quadrant or epigastric pain, grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-42983363, pmid: '42983363', location: Introduction, source_level: 체계적 고찰(2026), summary_ko: 담도 산통은 전형적으로 우상복부 또는 명치의 삽화성 통증이며 오심·구토 동반, anchor_phrase: Biliary colic typically manifests as episodic right upper quadrant or epigastric pain, grounding: verified_in_fulltext, verification_url: null}
- {id: C7, source_id: SRC-PMID-42983363, pmid: '42983363', location: Introduction, source_level: 체계적 고찰(2026), summary_ko: 통증은 등 또는 오른쪽 어깨로 뻗칠 수 있음, anchor_phrase: with pain that may radiate to the back or right shoulder, grounding: verified_in_fulltext, verification_url: null}
- {id: C8, source_id: SRC-PMID-34366622, pmid: '34366622', location: Clinical presentation, source_level: 리뷰(2021), summary_ko: 담도 통증은 같은 쪽 견갑골로 전형적으로 뻗침, anchor_phrase: This pain has a typical irradiation to the ipsilateral scapula, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-36510302, type: systematic_review, pmid: '36510302', pmcid: PMC9743645, doi: 10.1186/s13643-022-02135-8, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9743645/', year: 2022, citation: 'Shenoy R, Kirkland P, Hadaya JE, et al. Management of symptomatic cholelithiasis: a systematic review. Syst Rev. 2022;11(1):267.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-35334564, type: narrative_review, pmid: '35334564', pmcid: PMC8949253, doi: 10.3390/medicina58030388, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8949253/', year: 2022, citation: 'Doherty G, Manktelow M, Skelly B, et al. The Need for Standardizing Diagnosis, Treatment and Clinical Care of Cholecystitis and Biliary Colic in Gallbladder Disease. Medicina (Kaunas). 2022;58(3).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-24497751, type: narrative_review, pmid: '24497751', pmcid: PMC3899548, doi: 10.4103/1117-6806.119236, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3899548/', year: 2013, citation: 'Njeze GE. Gallstones. Niger J Surg. 2013;19(2):49-55.', license: CC BY-NC-SA-3.0, reuse: summary_and_link_only}
- {id: SRC-PMID-42983363, type: meta_analysis, pmid: '42983363', pmcid: PMC13737769, doi: 10.1186/s12893-026-04087-5, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13737769/', year: 2026, citation: 'Kyrtsonis GK, Bobotis S, Geropoulos G, et al. Acute cholecystitis during pregnancy: a systematic review and meta-analysis. BMC Surg. 2026;26(1).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-34366622, type: narrative_review, pmid: '34366622', pmcid: PMC8326257, doi: 10.3748/wjg.v27.i28.4536, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8326257/', year: 2021, citation: 'Cianci P, Restini E. Management of cholelithiasis with choledocholithiasis: Endoscopic and surgical approaches. World J Gastroenterol. 2021;27(28):4536-4554.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: ['통증 위치·양상·식후 연관성: 원문 근거 미확보 — NICE 지침(BMJ 2014 요약) 원문 확인 필요', 영역 매핑(우상복부·상복부)은 출처 미확인]
---

# 담석 증상(담석통) (Symptomatic gallstones (biliary colic)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 우측 늑하부(오른쪽 윗배 옆) (`abd9_right_hypochondriac`) | possible | C5, C6 |
| 상복부(명치) (`abd9_epigastric`) | possible | C5, C6 |
| (연관·방사) 어깨 (`shoulder`) | referred | C7 |
| (연관·방사) 등 윗부분(견갑 사이·흉추) (`chest_upper_back`) | referred | C8 |

## 2. 증상·소견 (출처 근거)
- 담석에 의한 급성 통증 발작(담석통)은 매우 아프고, 간헐적·만성 복부 불편감도 흔함 *[C2, C3]*

**동반 증상 후보**: 오른쪽 어깨로 뻗치는 통증 [C7]

**레드플래그(응급 안내 후보)**
- 지속되는 통증+발열·황달이면 담낭염·담관염 가능성 — 해당 카드 및 급성 복통 레드플래그로 이행 *[C1]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 복부 초음파(의료진 판단)
- 혈액검사(간·췌장 효소, 염증 수치)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 증상이 있는 담석 환자 일부는 급성 담낭염·총담관결석·담석성 췌장염 등으로 진행할 수 있음 | SRC-PMID-36510302 — Introduction | 체계적 문헌고찰(2022) | verified_in_fulltext |
| C2 | 담석증은 증상으로 담석통(biliary colic)을 나타냄 | SRC-PMID-35334564 — 1. Introduction | 리뷰(2022) | verified_in_fulltext |
| C3 | 담석통·담낭염의 급성 발작은 매우 아프며, 간헐적 또는 만성 복부 불편감이 흔함 | SRC-PMID-35334564 — 3. Burden | 리뷰(2022) | verified_in_fulltext |
| C4 | 급성 담낭염은 증상이 있는 담석 질환의 가장 흔한 합병증 | SRC-PMID-35334564 — 2. Pathophysiology | 리뷰(2022) | verified_in_fulltext |
| C5 | 증상 있는 담석은 우측 상복부 또는 명치 통증의 반복 발작으로 가장 흔히 나타남 | SRC-PMID-24497751 — Clinical presentation | 리뷰(2013) | verified_in_fulltext |
| C6 | 담도 산통은 전형적으로 우상복부 또는 명치의 삽화성 통증이며 오심·구토 동반 | SRC-PMID-42983363 — Introduction | 체계적 고찰(2026) | verified_in_fulltext |
| C7 | 통증은 등 또는 오른쪽 어깨로 뻗칠 수 있음 | SRC-PMID-42983363 — Introduction | 체계적 고찰(2026) | verified_in_fulltext |
| C8 | 담도 통증은 같은 쪽 견갑골로 전형적으로 뻗침 | SRC-PMID-34366622 — Clinical presentation | 리뷰(2021) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 소화기내과, 일반외과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-36510302 · PMID 36510302 · PMC9743645 | systematic_review | 2022 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-35334564 · PMID 35334564 · PMC8949253 | narrative_review | 2022 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-24497751 · PMID 24497751 · PMC3899548 | narrative_review | 2013 | CC BY-NC-SA-3.0 | summary_and_link_only |
| SRC-PMID-42983363 · PMID 42983363 · PMC13737769 | meta_analysis | 2026 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-34366622 · PMID 34366622 · PMC8326257 | narrative_review | 2021 | CC BY-NC-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 통증 위치·양상·식후 연관성: 원문 근거 미확보 — NICE 지침(BMJ 2014 요약) 원문 확인 필요
- [ ] 영역 매핑(우상복부·상복부)은 출처 미확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
