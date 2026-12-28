---
kb_id: KB-COND-acute_pericarditis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [순환기내과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 심낭염
  name_en: Acute pericarditis
  icd10_family: [I30]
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
  - id: chest_left
    role: possible
    claims: []
    evidence: unverified
    layer: null
  pain_quality:
  - id: sharp
    claims: [C3, C4]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 갑자기 시작하는 날카로운 가슴통증이 전형적(진단 기준 4개 중 1개); 흡기·누울 때 악화되는 날카로운 통증은 허혈성 심질환 가능성이 낮다는 설명
    claims: [C1, C3]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 가슴통증은 심근경색 등 응급 원인 배제가 선행 — 응급 규칙 선통과
    claims: [C2]
    rule_ids: [RF-CHEST-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [심전도·심장 초음파·염증 수치(의료진 판단)]
recommendation:
  specialties: [순환기내과, 응급의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-39077487, pmid: '39077487', location: 3. Diagnosis, source_level: 리뷰(2023), summary_ko: 급성 심낭염 진단은 가슴통증·심낭 마찰음·심전도 변화·새로운/악화되는 심낭삼출 4가지 중 2가지 이상 충족, anchor_phrase: at least two out of the following four criteria, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-39077487, pmid: '39077487', location: 1. Introduction, source_level: 리뷰(2023), summary_ko: 급성 심낭염은 가장 흔한 심낭 질환이며 가슴통증의 점점 더 인식되는 원인, anchor_phrase: Acute pericarditis is the most frequent pericardial disease, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-34709879, pmid: '34709879', location: 'Table 3, Nature', source_level: AHA/ACC 2021 표, summary_ko: 흡기·누울 때 심해지는 날카로운 가슴통증은 허혈성 심질환 가능성이 낮음(급성 심낭염 등), anchor_phrase: Sharp chest pain that increases with inspiration and lying supine is unlikely related to ischemic heart disease, grounding: verified_in_web_text, verification_url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029'}
- {id: C4, source_id: SRC-PMID-39077487, pmid: '39077487', location: 3. Diagnosis, source_level: 리뷰(2023), summary_ko: 빠르게 시작하는 날카로운 가슴통증이 서술된 전형 양상, anchor_phrase: Sharp chest pain with rapid onset, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-39077487, type: narrative_review, pmid: '39077487', pmcid: PMC11264016, doi: 10.31083/j.rcm2403077, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11264016/', year: 2023, citation: 'Bonaventura A, Thomas GK, Golino M, et al. Novel Pathophysiological, Diagnostic and Therapeutic Concepts in Acute and Recurrent Pericarditis. Rev Cardiovasc Med. 2023;24(3):77.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-34709879, type: guideline, pmid: '34709879', pmcid: null, doi: 10.1161/CIR.0000000000001029, url: 'https://pubmed.ncbi.nlm.nih.gov/34709879/', year: 2021, citation: 'Gulati M, Levy PD, Mukherjee D, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2021;144(22):e368-e454.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-40767817, type: guideline, pmid: '40767817', pmcid: null, doi: 10.1016/j.jacc.2025.05.023, url: 'https://pubmed.ncbi.nlm.nih.gov/40767817/', year: 2025, citation: 'Wang TKM, Klein AL, Cremer PC, et al. 2025 Concise Clinical Guidance: An ACC Expert Consensus Statement on the Diagnosis and Management of Pericarditis: A Report of the American College of Cardiology Solution Set Oversight Committee. J Am Coll Cardiol. 2025;86(25):2691-2719.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [ESC 2015 심낭질환 지침(PMID 26320112)·ACC 2025 합의문 본문 미확인, 자세 의존성(앞으로 숙이면 호전) 문장 미확보]
---

# 급성 심낭염 (Acute pericarditis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 가슴 중앙(흉골 뒤) (`chest_retrosternal`) | possible | C1 |
| 좌측 가슴(전면) (`chest_left`) | possible | 근거 미확인 |

통증 양상 후보: 콕콕/날카로운(C3, C4)

## 2. 증상·소견 (출처 근거)
- 갑자기 시작하는 날카로운 가슴통증이 전형적(진단 기준 4개 중 1개); 흡기·누울 때 악화되는 날카로운 통증은 허혈성 심질환 가능성이 낮다는 설명 *[C1, C3]*

**레드플래그(응급 안내 후보)**
- 가슴통증은 심근경색 등 응급 원인 배제가 선행 — 응급 규칙 선통과 *[C2]* → 규칙 RF-CHEST-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 심전도·심장 초음파·염증 수치(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 급성 심낭염 진단은 가슴통증·심낭 마찰음·심전도 변화·새로운/악화되는 심낭삼출 4가지 중 2가지 이상 충족 | SRC-PMID-39077487 — 3. Diagnosis | 리뷰(2023) | verified_in_fulltext |
| C2 | 급성 심낭염은 가장 흔한 심낭 질환이며 가슴통증의 점점 더 인식되는 원인 | SRC-PMID-39077487 — 1. Introduction | 리뷰(2023) | verified_in_fulltext |
| C3 | 흡기·누울 때 심해지는 날카로운 가슴통증은 허혈성 심질환 가능성이 낮음(급성 심낭염 등) | SRC-PMID-34709879 — Table 3, Nature | AHA/ACC 2021 표 | verified_in_web_text |
| C4 | 빠르게 시작하는 날카로운 가슴통증이 서술된 전형 양상 | SRC-PMID-39077487 — 3. Diagnosis | 리뷰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 순환기내과, 응급의학과
- 긴급도(제안): **당일** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-39077487 · PMID 39077487 · PMC11264016 | narrative_review | 2023 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-34709879 · PMID 34709879 | guideline | 2021 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-40767817 · PMID 40767817 | guideline | 2025 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ESC 2015 심낭질환 지침(PMID 26320112)·ACC 2025 합의문 본문 미확인
- [ ] 자세 의존성(앞으로 숙이면 호전) 문장 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
