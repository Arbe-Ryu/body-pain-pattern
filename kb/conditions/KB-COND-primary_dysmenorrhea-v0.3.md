---
kb_id: KB-COND-primary_dysmenorrhea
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
  name_ko: 원발성 월경통
  name_en: Primary dysmenorrhea
  icd10_family: [N94]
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
  pain_quality:
  - id: colicky
    claims: [C3]
    evidence: sourced
  referred_regions:
  - id: back_lumbar
    claims: [C3]
    evidence: sourced
  - id: thigh
    claims: [C3]
    evidence: sourced
features:
  pain_pattern:
  - text: 확인된 기저 원인이 없는 월경 통증으로 정의; 치료되지 않으면 만성 통증 증후군으로 이어질 수 있음
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: dysmenorrhea
    label_ko: 월경통
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 새로 생기거나 갑자기 악화된 월경통·불규칙 출혈 등은 이차성 원인(자궁내막증 등) 가능성 — 진료 권고(근거 보강 필요)
    claims: [C4, C5]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [골반 진찰 없이도 치료 시작 가능하다고 지침이 언급(의료진 판단)]
recommendation:
  specialties: [산부인과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-40216328, pmid: '40216328', location: 초록(Target population), source_level: SOGC 2025 지침, summary_ko: 원발성 월경통은 기저 원인이 확인되지 않은 월경 통증을 겪는 사람이 대상, anchor_phrase: no underlying cause has been identified, grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-40216328, pmid: '40216328', location: 초록, source_level: SOGC 2025 지침, summary_ko: 치료하지 않으면 지속적 월경 통증이 만성 통증 증후군으로 발전할 수 있음, anchor_phrase: persistent menstrual pain may develop into a chronic pain syndrome, grounding: verified_in_abstract, verification_url: null}
- {id: C3, source_id: SRC-PMID-32559803, pmid: '32559803', location: Introduction, source_level: 리뷰(2020), summary_ko: 원발성 월경통은 월경 직전·중에 치골 위(하복부)의 쥐어짜는 통증이 허리·허벅지로 뻗치는 것으로 정의, anchor_phrase: Primary dysmenorrhea is defined as colic pain in the suprapubic region with irradiation to the lumbar and thighs, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-20184717, pmid: '20184717', location: Dysmenorrhea, source_level: 리뷰(2010), summary_ko: 이차성 월경통은 자궁내막증 같은 골반 질환과 연관된 월경통, anchor_phrase: Secondary dysmenorrhea is painful menstruation associated with a pelvic pathology like endometriosis, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-20184717, pmid: '20184717', location: Dysmenorrhea, source_level: 리뷰(2010), summary_ko: 이차성 월경통 진단에는 골반 진찰·초음파·복강경 등 추가 검사가 필요, anchor_phrase: Diagnosis of secondary dysmenorrhea requires further investigation including a pelvic exam, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-40216328, type: guideline, pmid: '40216328', pmcid: null, doi: 10.1016/j.jogc.2025.102840, url: 'https://pubmed.ncbi.nlm.nih.gov/40216328/', year: 2025, citation: 'Burnett M. Guideline No. 345: Primary Dysmenorrhea. J Obstet Gynaecol Can. 2025;47(5):102840.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-28625286, type: guideline, pmid: '28625286', pmcid: null, doi: 10.1016/j.jogc.2016.12.023, url: 'https://pubmed.ncbi.nlm.nih.gov/28625286/', year: 2017, citation: 'Burnett M, Lemyre M. No. 345-Primary Dysmenorrhea Consensus Guideline. J Obstet Gynaecol Can. 2017;39(7):585-595.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-32559803, type: narrative_review, pmid: '32559803', pmcid: PMC10309238, doi: 10.1055/s-0040-1712131, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10309238/', year: 2020, citation: 'Guimarães I, Póvoa AM. Primary Dysmenorrhea: Assessment and Treatment. Rev Bras Ginecol Obstet. 2020;42(8):501-507.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-20184717, type: primary_study, pmid: '20184717', pmcid: PMC2841070, doi: 10.1186/1746-1340-18-3, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2841070/', year: 2010, citation: 'Bronfort G, Haas M, Evans R, et al. Effectiveness of manual therapies: the UK evidence report. Chiropr Osteopat. 2010;18:3.', license: CC BY-2.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [이차성 월경통 감별 기준 문장 미확보, 'v3: 레드플래그 문구의 ''새로 생기거나 갑자기 악화'' 조건 자체는 출처 문장 없음 — 이차성 정의·추가검사 필요성(C4·C5)만 확인']
---

# 원발성 월경통 (Primary dysmenorrhea) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 하복부(치골 위) (`abd9_hypogastric`) | possible | C3 |
| (연관·방사) 허리(요추부) (`back_lumbar`) | referred | C3 |
| (연관·방사) 허벅지 (`thigh`) | referred | C3 |

통증 양상 후보: 쥐어짜는/경련성(C3)

## 2. 증상·소견 (출처 근거)
- 확인된 기저 원인이 없는 월경 통증으로 정의; 치료되지 않으면 만성 통증 증후군으로 이어질 수 있음 *[C1, C2]*

**동반 증상 후보**: 월경통 [C1]

**레드플래그(응급 안내 후보)**
- 새로 생기거나 갑자기 악화된 월경통·불규칙 출혈 등은 이차성 원인(자궁내막증 등) 가능성 — 진료 권고(근거 보강 필요) *[C4, C5]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 골반 진찰 없이도 치료 시작 가능하다고 지침이 언급(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 원발성 월경통은 기저 원인이 확인되지 않은 월경 통증을 겪는 사람이 대상 | SRC-PMID-40216328 — 초록(Target population) | SOGC 2025 지침 | verified_in_abstract |
| C2 | 치료하지 않으면 지속적 월경 통증이 만성 통증 증후군으로 발전할 수 있음 | SRC-PMID-40216328 — 초록 | SOGC 2025 지침 | verified_in_abstract |
| C3 | 원발성 월경통은 월경 직전·중에 치골 위(하복부)의 쥐어짜는 통증이 허리·허벅지로 뻗치는 것으로 정의 | SRC-PMID-32559803 — Introduction | 리뷰(2020) | verified_in_fulltext |
| C4 | 이차성 월경통은 자궁내막증 같은 골반 질환과 연관된 월경통 | SRC-PMID-20184717 — Dysmenorrhea | 리뷰(2010) | verified_in_fulltext |
| C5 | 이차성 월경통 진단에는 골반 진찰·초음파·복강경 등 추가 검사가 필요 | SRC-PMID-20184717 — Dysmenorrhea | 리뷰(2010) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 산부인과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-40216328 · PMID 40216328 | guideline | 2025 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-28625286 · PMID 28625286 | guideline | 2017 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-32559803 · PMID 32559803 · PMC10309238 | narrative_review | 2020 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-20184717 · PMID 20184717 · PMC2841070 | primary_study | 2010 | CC BY-2.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 이차성 월경통 감별 기준 문장 미확보
- [ ] v3: 레드플래그 문구의 '새로 생기거나 갑자기 악화' 조건 자체는 출처 문장 없음 — 이차성 정의·추가검사 필요성(C4·C5)만 확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
