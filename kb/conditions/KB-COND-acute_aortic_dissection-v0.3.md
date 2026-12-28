---
kb_id: KB-COND-acute_aortic_dissection
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [응급의학과, 심장혈관흉부외과, 순환기내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 대동맥박리
  name_en: Acute aortic dissection
  icd10_family: [I71]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: chest_retrosternal
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  - id: chest_upper_back
    role: possible
    claims: [C1, C3]
    evidence: sourced
    layer: null
  pain_quality:
  - id: tearing
    claims: [C1, C2]
    evidence: sourced
  - id: sudden_severe
    claims: [C2]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 갑작스럽게 시작하는 찢어지는(ripping) 가슴통증이 등으로 퍼지는 것이 고전적이며, 이동하는 통증도 의심 단서
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 갑작스러운 찢어지는 듯한 가슴·등 통증 → 즉시 응급
    claims: [C2, C3]
    rule_ids: [RF-CHEST-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [영상검사(CT 혈관조영 등)는 응급실에서 의료진 판단]
recommendation:
  specialties: [응급의학과, 심장혈관흉부외과, 순환기내과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C3]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-38983974, pmid: '38983974', location: BACKGROUND, source_level: 리뷰(2024), summary_ko: '''갑작스럽고 찢어지며 등으로 방사하는 가슴통증''의 고전적 삼징후는 실제로 나타나지만 구분이 필요', anchor_phrase: 'chest pain that is sudden, tearing, and radiating to the back', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-38983974, pmid: '38983974', location: Clinical symptoms specific for AD, source_level: 리뷰(2024) — 양성 우도비 보고, summary_ko: '통증은 환자의 90%에서 나타나나 특이도 낮음; 갑작스러운 발병(+LR 2.6), 찢어지는/째지는 통증(+LR 10.8), 이동성 통증(+LR 7.6)이 의심을 높이는 기술자', anchor_phrase: tearing or ripping pain (+LR 10.8), grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-34709879, pmid: '34709879', location: 'Table 3, Onset and duration', source_level: AHA/ACC 2021 표, summary_ko: 등 위·아래로 퍼지는 갑작스러운 찢어지는 가슴통증은 협심증일 가능성이 낮고 급성 대동맥 증후군을 의심, anchor_phrase: Sudden onset of ripping chest pain (with radiation to the upper or lower back) is unlikely to be anginal and is suspicious of an acute aortic syndrome, grounding: verified_in_web_text, verification_url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029'}
- {id: C4, source_id: SRC-WEB-kjm_chest_pain_2023, pmid: null, location: 우선순위에 따른 급성 흉통의 감별 진단, source_level: 대한내과학회지 리뷰(2023), summary_ko: '마판증후군 등 결합조직질환 병력, 갑작스러운 심한 통증, 사지 맥박 차이, 종격동 확장, 실신, 대동맥판 역류가 있으면 대동맥박리를 우선 고려', anchor_phrase: 대동맥 박리를 우선 고려해 볼 수 있다, grounding: verified_in_web_text, verification_url: 'https://ekjm.org/journal/view.php?number=25842&viewtype=pubreader'}
sources:
- {id: SRC-PMID-38983974, type: narrative_review, pmid: '38983974', pmcid: PMC11231041, doi: 10.1002/emp2.13225, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11231041/', year: 2024, citation: 'Briggs B, Cline D. Diagnosing aortic dissection: A review of this elusive, lethal diagnosis. J Am Coll Emerg Physicians Open. 2024;5(4):e13225.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-34709879, type: guideline, pmid: '34709879', pmcid: null, doi: 10.1161/CIR.0000000000001029, url: 'https://pubmed.ncbi.nlm.nih.gov/34709879/', year: 2021, citation: 'Gulati M, Levy PD, Mukherjee D, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2021;144(22):e368-e454.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-38905181, type: meta_analysis, pmid: '38905181', pmcid: PMC11192411, doi: 10.1371/journal.pone.0304401, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11192411/', year: 2024, citation: 'Ren S, Essat M, Pandor A, et al. Diagnostic accuracy of the aortic dissection detection risk score alone or with D-dimer for acute aortic syndromes: Systematic review and meta-analysis. PLoS One. 2024;19(6):e0304401.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-WEB-kjm_chest_pain_2023, type: narrative_review, pmid: null, pmcid: null, doi: null, url: 'https://ekjm.org/journal/view.php?number=25842&viewtype=pubreader', year: 2023, citation: '이승헌, 김민철, 심두선, 홍영준, 김주한, 안영근, 정명호. 급성 흉통의 평가 및 감별 진단. Korean J Med. 2023;98(3):125-131.', license: 저널 라이선스 미확인 — 요약+링크만, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [ADD-RS(대동맥박리 위험 점수) 수치는 미확인 — 38905181 초록 확인 필요, 고혈압·마판·이엽성 대동맥판 등 위험 요인 문장 미확보, 2022 ACC/AHA 대동맥질환 지침 PMID 미확인(검색 실패)]
---

# 급성 대동맥박리 (Acute aortic dissection) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 가슴 중앙(흉골 뒤) (`chest_retrosternal`) | possible | C1 |
| 등 윗부분(견갑 사이·흉추) (`chest_upper_back`) | possible | C1, C3 |

통증 양상 후보: 찢어지는 듯한(C1, C2), 갑작스러운 극심한(벼락)(C2)

## 2. 증상·소견 (출처 근거)
- 갑작스럽게 시작하는 찢어지는(ripping) 가슴통증이 등으로 퍼지는 것이 고전적이며, 이동하는 통증도 의심 단서 *[C1, C2]*

**레드플래그(응급 안내 후보)**
- 갑작스러운 찢어지는 듯한 가슴·등 통증 → 즉시 응급 *[C2, C3]* → 규칙 RF-CHEST-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 영상검사(CT 혈관조영 등)는 응급실에서 의료진 판단

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | '갑작스럽고 찢어지며 등으로 방사하는 가슴통증'의 고전적 삼징후는 실제로 나타나지만 구분이 필요 | SRC-PMID-38983974 — BACKGROUND | 리뷰(2024) | verified_in_fulltext |
| C2 | 통증은 환자의 90%에서 나타나나 특이도 낮음; 갑작스러운 발병(+LR 2.6), 찢어지는/째지는 통증(+LR 10.8), 이동성 통증(+LR 7.6)이 의심을 높이는 기술자 | SRC-PMID-38983974 — Clinical symptoms specific for AD | 리뷰(2024) — 양성 우도비 보고 | verified_in_fulltext |
| C3 | 등 위·아래로 퍼지는 갑작스러운 찢어지는 가슴통증은 협심증일 가능성이 낮고 급성 대동맥 증후군을 의심 | SRC-PMID-34709879 — Table 3, Onset and duration | AHA/ACC 2021 표 | verified_in_web_text |
| C4 | 마판증후군 등 결합조직질환 병력, 갑작스러운 심한 통증, 사지 맥박 차이, 종격동 확장, 실신, 대동맥판 역류가 있으면 대동맥박리를 우선 고려 | SRC-WEB-kjm_chest_pain_2023 — 우선순위에 따른 급성 흉통의 감별 진단 | 대한내과학회지 리뷰(2023) | verified_in_web_text |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 응급의학과, 심장혈관흉부외과, 순환기내과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-38983974 · PMID 38983974 · PMC11231041 | narrative_review | 2024 | CC BY-NC-ND-4.0 | summary_and_link_only |
| SRC-PMID-34709879 · PMID 34709879 | guideline | 2021 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-38905181 · PMID 38905181 · PMC11192411 | meta_analysis | 2024 | CC BY-4.0 | excerpt_with_attribution |
| SRC-WEB-kjm_chest_pain_2023 · PMID None | narrative_review | 2023 | 저널 라이선스 미확인 — 요약+링크만 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ADD-RS(대동맥박리 위험 점수) 수치는 미확인 — 38905181 초록 확인 필요
- [ ] 고혈압·마판·이엽성 대동맥판 등 위험 요인 문장 미확보
- [ ] 2022 ACC/AHA 대동맥질환 지침 PMID 미확인(검색 실패)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
