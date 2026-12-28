---
kb_id: KB-COND-acute_cystitis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [비뇨의학과, 가정의학과, 산부인과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 방광염(단순 요로감염)
  name_en: Acute uncomplicated cystitis
  icd10_family: [N30]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_hypogastric
    role: possible
    claims: [C5]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 배뇨통·빈뇨·(혈뇨) 중심의 증상으로 증상 기반 진단의 양성예측도가 높다고 보고
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: dysuria
    label_ko: 배뇨통
    claims: [C1]
    evidence: sourced
  - id: urinary_frequency
    label_ko: 빈뇨
    claims: [C1]
    evidence: sourced
  - id: hematuria
    label_ko: 혈뇨
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 발열·옆구리 통증 동반 시 신우신염 가능성으로 상향 — 근거 보강 필요
    claims: [C6]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [소변검사(의료진 판단)]
recommendation:
  specialties: [비뇨의학과, 가정의학과, 산부인과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-36466948, pmid: '36466948', location: Uncomplicated UTI, source_level: 리뷰(2023), summary_ko: 가임기 여성에서 배뇨통·빈뇨·혈뇨가 있고 질분비물·질자극이 없으면 단순 방광염 확률이 높음(증상 기반 진단의 높은 양성예측도), anchor_phrase: a symptom-based diagnosis has a high positive predictive value for uncomplicated acute cystitis, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-39698942, pmid: '39698942', location: 초록(Background), source_level: Cochrane 체계적 고찰(2024), summary_ko: '여성의 약 절반은 평생 한 번 이상 증상성 요로감염을 겪고, 대개 저절로 호전되나 드물게 심한 감염으로 진행', anchor_phrase: Almost half of all women will have at least one symptomatic urinary tract infection, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-39698942, pmid: '39698942', location: 초록(Authors' conclusions), source_level: Cochrane 체계적 고찰(2024), summary_ko: 항생제 대신 NSAID만 쓰면 단기 증상 해결이 줄고 구조 항생제 사용이 늘 가능성이 큼, anchor_phrase: greater use of rescue antibiotics, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-29637759, pmid: '29637759', location: Introduction, source_level: 한국 지침(2018), summary_ko: 하부 요로감염(방광염·전립선염)과 상부(신우신염)를 감염 부위로 구분하며 합병/비합병으로 분류, anchor_phrase: 'lower UTIs (cystitis, prostatitis)', grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-32071440, pmid: '32071440', location: Introduction, source_level: 리뷰(2020), summary_ko: 방광에 국한된 감염(방광염)은 빈뇨·절박뇨·배뇨통·치골 위 압통 같은 전형적 요로감염 증상을 일으킴, anchor_phrase: 'result in the classic urinary tract infection (UTI) symptoms, such as urinary frequency, urinary urgency, dysuria, and suprapubic tenderness', grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-29637759, pmid: '29637759', location: Introduction, source_level: 한국 지침(2018), summary_ko: 상부 요로감염(신우신염)은 발열·오한·옆구리 통증 등으로 나타남 → 방광염 증상에 이것이 더해지면 상부 감염 가능성, anchor_phrase: 'Acute pyelonephritis or upper UTIs are kidney infections that manifest as pain during urination, fever, chills, flank pain', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-36466948, type: narrative_review, pmid: '36466948', pmcid: PMC9684745, doi: 10.1007/s11884-022-00677-0, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9684745/', year: 2023, citation: 'Hernández-Hernández D, Ortega-González Y, Padilla-Fernández B, et al. Management of Acute Cystitis in the Era of COVID-19. Curr Bladder Dysfunct Rep. 2023;18(1):10-15.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-39698942, type: meta_analysis, pmid: '39698942', pmcid: PMC11656515, doi: 10.1002/14651858.CD014762.pub2, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11656515/', year: 2024, citation: 'Sachdeva A, Rai BP, Veeratterapillay R, et al. Non-steroidal anti-inflammatory drugs for treating symptomatic uncomplicated urinary tract infections in non-pregnant adult women. Cochrane Database Syst Rev. 2024;12(12):CD014762.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-29637759, type: guideline, pmid: '29637759', pmcid: PMC5895837, doi: 10.3947/ic.2018.50.1.67, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5895837/', year: 2018, citation: 'Kang CI, Kim J, Park DW, et al. Clinical Practice Guidelines for the Antibiotic Treatment of Community-Acquired Urinary Tract Infections. Infect Chemother. 2018;50(1):67-100.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
- {id: SRC-PMID-32071440, type: narrative_review, pmid: '32071440', pmcid: PMC7942789, doi: 10.1038/s41579-020-0324-0, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7942789/', year: 2020, citation: 'Klein RD, Hultgren SJ. Urinary tract infections: microbial pathogenesis, host-pathogen interactions and new treatment strategies. Nat Rev Microbiol. 2020;18(4):211-226.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [하복부 통증 위치 매핑 근거 미확보, 약물·치료 지시는 앱에서 생성하지 않음]
---

# 급성 방광염(단순 요로감염) (Acute uncomplicated cystitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 하복부(치골 위) (`abd9_hypogastric`) | possible | C5 |

## 2. 증상·소견 (출처 근거)
- 배뇨통·빈뇨·(혈뇨) 중심의 증상으로 증상 기반 진단의 양성예측도가 높다고 보고 *[C1]*

**동반 증상 후보**: 배뇨통 [C1], 빈뇨 [C1], 혈뇨 [C1]

**레드플래그(응급 안내 후보)**
- 발열·옆구리 통증 동반 시 신우신염 가능성으로 상향 — 근거 보강 필요 *[C6]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 소변검사(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 가임기 여성에서 배뇨통·빈뇨·혈뇨가 있고 질분비물·질자극이 없으면 단순 방광염 확률이 높음(증상 기반 진단의 높은 양성예측도) | SRC-PMID-36466948 — Uncomplicated UTI | 리뷰(2023) | verified_in_fulltext |
| C2 | 여성의 약 절반은 평생 한 번 이상 증상성 요로감염을 겪고, 대개 저절로 호전되나 드물게 심한 감염으로 진행 | SRC-PMID-39698942 — 초록(Background) | Cochrane 체계적 고찰(2024) | verified_in_fulltext |
| C3 | 항생제 대신 NSAID만 쓰면 단기 증상 해결이 줄고 구조 항생제 사용이 늘 가능성이 큼 | SRC-PMID-39698942 — 초록(Authors' conclusions) | Cochrane 체계적 고찰(2024) | verified_in_fulltext |
| C4 | 하부 요로감염(방광염·전립선염)과 상부(신우신염)를 감염 부위로 구분하며 합병/비합병으로 분류 | SRC-PMID-29637759 — Introduction | 한국 지침(2018) | verified_in_fulltext |
| C5 | 방광에 국한된 감염(방광염)은 빈뇨·절박뇨·배뇨통·치골 위 압통 같은 전형적 요로감염 증상을 일으킴 | SRC-PMID-32071440 — Introduction | 리뷰(2020) | verified_in_fulltext |
| C6 | 상부 요로감염(신우신염)은 발열·오한·옆구리 통증 등으로 나타남 → 방광염 증상에 이것이 더해지면 상부 감염 가능성 | SRC-PMID-29637759 — Introduction | 한국 지침(2018) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 비뇨의학과, 가정의학과, 산부인과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-36466948 · PMID 36466948 · PMC9684745 | narrative_review | 2023 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-39698942 · PMID 39698942 · PMC11656515 | meta_analysis | 2024 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-29637759 · PMID 29637759 · PMC5895837 | guideline | 2018 | CC BY-NC-3.0 | summary_and_link_only |
| SRC-PMID-32071440 · PMID 32071440 · PMC7942789 | narrative_review | 2020 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 하복부 통증 위치 매핑 근거 미확보
- [ ] 약물·치료 지시는 앱에서 생성하지 않음
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
