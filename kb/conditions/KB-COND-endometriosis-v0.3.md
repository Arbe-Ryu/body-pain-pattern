---
kb_id: KB-COND-endometriosis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [산부인과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 자궁내막증
  name_en: Endometriosis
  icd10_family: [N80]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_hypogastric
    role: possible
    claims: [C3]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions:
  - id: shoulder
    claims: [C4]
    evidence: sourced
features:
  pain_pattern:
  - text: 통증과 불임이 가장 중요한 증상이며 병변·증상의 양상이 매우 다양한 만성 질환
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: infertility
    label_ko: 불임
    claims: [C1]
    evidence: sourced
  - id: dysmenorrhea
    label_ko: 월경통
    claims: [C2]
    evidence: sourced
  - id: dyspareunia
    label_ko: 성교통
    claims: [C3]
    evidence: sourced
  red_flags: []
  tests_to_confirm_by_clinician: [의료진 진찰·영상(ESHRE 2022 권고 참조)]
recommendation:
  specialties: [산부인과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-35350465, pmid: '35350465', location: WHAT IS KNOWN ALREADY, source_level: ESHRE 2022 지침(CC BY-NC), summary_ko: 자궁내막증은 병변 발생과 징후·증상이 매우 다양한 만성 질환이며 가장 중요한 증상은 통증과 불임, anchor_phrase: The most important symptoms include pain and infertility, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-40323608, pmid: '40323608', location: 초록(Observations), source_level: JAMA 리뷰(2025), summary_ko: 자궁내막증 환자의 90%가 월경통·비월경성 골반통·성교통을 포함한 골반통을 보고하고 26%가 불임을 보고, anchor_phrase: '90% of people with endometriosis report pelvic pain, including dysmenorrhea, nonmenstrual pelvic pain, and dyspareunia', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-30254991, pmid: '30254991', location: Diagnosis, source_level: '대한자궁내막증학회 지침(2018), grade D', summary_ko: 월경통·비주기성 골반통·성교통·불임·피로가 있으면 자궁내막증을 의심, anchor_phrase: 'dysmenorrhea, non-cyclic pelvic pain, dyspareunia, infertility and fatigue', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-30254991, pmid: '30254991', location: Diagnosis, source_level: '대한자궁내막증학회 지침(2018), grade D', summary_ko: '주기적인 배변통·배뇨통·혈뇨·직장출혈, 가임기 어깨 통증 같은 비부인과 증상도 의심 단서', anchor_phrase: 'dyschezia, dysuria, hematuria and rectal bleeding, and shoulder pain in reproductive age', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-35350465, type: guideline, pmid: '35350465', pmcid: PMC8951218, doi: 10.1093/hropen/hoac009, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8951218/', year: 2022, citation: 'Becker CM, Bokor A, Heikinheimo O, et al. ESHRE guideline: endometriosis. Hum Reprod Open. 2022;2022(2):hoac009.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-40323608, type: narrative_review, pmid: '40323608', pmcid: PMC13498397, doi: 10.1001/jama.2025.2975, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13498397/', year: 2025, citation: 'As-Sanie S, Mackenzie SC, Morrison L, et al. Endometriosis: A Review. JAMA. 2025;334(1):64-78.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-30254991, type: guideline, pmid: '30254991', pmcid: PMC6137012, doi: 10.5468/ogs.2018.61.5.553, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6137012/', year: 2018, citation: 'Hwang H, Chung YJ, Lee SR, et al. Clinical evaluation and management of endometriosis: guideline for Korean patients from Korean Society of Endometriosis. Obstet Gynecol Sci. 2018;61(5):553-564.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: false, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [월경통·성교통·배변통 등 세부 증상 문장 미확보(본문 확인 필요), 통증 위치 매핑 근거 미확보, 'v3: ''골반통''(C3)을 하복부(abd9_hypogastric) 영역에 연결 — 골반과 하복부 영역 대응은 해부학자 확인 필요', 한국 지침의 증상 권고는 grade D(전문가 의견 수준)]
---

# 자궁내막증 (Endometriosis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 하복부(치골 위) (`abd9_hypogastric`) | possible | C3 |
| (연관·방사) 어깨 (`shoulder`) | referred | C4 |

## 2. 증상·소견 (출처 근거)
- 통증과 불임이 가장 중요한 증상이며 병변·증상의 양상이 매우 다양한 만성 질환 *[C1]*

**동반 증상 후보**: 불임 [C1], 월경통 [C2], 성교통 [C3]

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 의료진 진찰·영상(ESHRE 2022 권고 참조)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 자궁내막증은 병변 발생과 징후·증상이 매우 다양한 만성 질환이며 가장 중요한 증상은 통증과 불임 | SRC-PMID-35350465 — WHAT IS KNOWN ALREADY | ESHRE 2022 지침(CC BY-NC) | verified_in_fulltext |
| C2 | 자궁내막증 환자의 90%가 월경통·비월경성 골반통·성교통을 포함한 골반통을 보고하고 26%가 불임을 보고 | SRC-PMID-40323608 — 초록(Observations) | JAMA 리뷰(2025) | verified_in_fulltext |
| C3 | 월경통·비주기성 골반통·성교통·불임·피로가 있으면 자궁내막증을 의심 | SRC-PMID-30254991 — Diagnosis | 대한자궁내막증학회 지침(2018), grade D | verified_in_fulltext |
| C4 | 주기적인 배변통·배뇨통·혈뇨·직장출혈, 가임기 어깨 통증 같은 비부인과 증상도 의심 단서 | SRC-PMID-30254991 — Diagnosis | 대한자궁내막증학회 지침(2018), grade D | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 산부인과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-35350465 · PMID 35350465 · PMC8951218 | guideline | 2022 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-40323608 · PMID 40323608 · PMC13498397 | narrative_review | 2025 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-30254991 · PMID 30254991 · PMC6137012 | guideline | 2018 | CC BY-NC-3.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 월경통·성교통·배변통 등 세부 증상 문장 미확보(본문 확인 필요)
- [ ] 통증 위치 매핑 근거 미확보
- [ ] v3: '골반통'(C3)을 하복부(abd9_hypogastric) 영역에 연결 — 골반과 하복부 영역 대응은 해부학자 확인 필요
- [ ] 한국 지침의 증상 권고는 grade D(전문가 의견 수준)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
