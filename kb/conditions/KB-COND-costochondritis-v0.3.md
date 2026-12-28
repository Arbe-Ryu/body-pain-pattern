---
kb_id: KB-COND-costochondritis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [가정의학과, 정형외과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 늑연골염(흉벽 근골격계 가슴통증)
  name_en: Costochondritis / musculoskeletal chest wall pain
  icd10_family: [M94]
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
    claims: [C1]
    evidence: sourced
    layer: null
  - id: chest_right
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 앞가슴 벽의 늑연골·흉골 연골 관절 부위를 누르면 압통이 유발되는 흔한 상태
    claims: [C1, C2]
    evidence: sourced
  - text: 통증이 재현되거나 진통제로 완화될 때 근골격계 가슴통증 가능성이 올라간다고 보고
    claims: [C4]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 35세 초과·관상동맥질환 위험·심폐 증상이 있으면 심전도 등 심장 원인 배제 권고 — 흉통 규칙 우선
    claims: [C3]
    rule_ids: [RF-CHEST-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [흉벽 압통 확인(진찰), 고령·위험인자 있으면 심전도·흉부 X선(의료진 판단)]
recommendation:
  specialties: [가정의학과, 정형외과, 응급의학과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: [C3]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-19817327, pmid: '19817327', location: 초록, source_level: AFP 리뷰(2009), summary_ko: 늑연골염은 앞가슴 벽 늑연골 접합부 또는 흉골연골 관절의 염증으로 진료실·응급실에서 흔함, anchor_phrase: inflammation of costochondral junctions of ribs or chondrosternal joints of the anterior chest wall, grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-19817327, pmid: '19817327', location: 초록, source_level: AFP 리뷰(2009), summary_ko: 침범된 흉골연골 관절을 누르면 압통이 유발됨, anchor_phrase: Palpation of the affected chondrosternal joints of the chest wall elicits, grounding: verified_in_abstract, verification_url: null}
- {id: C3, source_id: SRC-PMID-19817327, pmid: '19817327', location: 초록, source_level: AFP 리뷰(2009), summary_ko: '35세 초과, 관상동맥질환 병력·위험, 심폐 증상이 있으면 심전도(+필요 시 흉부 X선)를 권고하고 필요하면 심장 원인 배제를 위한 추가 검사 고려', anchor_phrase: should have an electrocardiograph and possibly a chest radiograph, grounding: verified_in_abstract, verification_url: null}
- {id: C4, source_id: SRC-PMID-24207111, pmid: '24207111', location: Main findings, source_level: 체계적 고찰(2013), summary_ko: 근골격계 가슴통증 가능성은 통증이 재현되거나 진통제로 완화될 때 높아짐(기준 검사 부재가 한계), anchor_phrase: The likelihood for musculoskeletal chest pain increased when the pain was reproducible or relieved by pain medication, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-19817327, type: primary_study, pmid: '19817327', pmcid: null, doi: null, url: 'https://pubmed.ncbi.nlm.nih.gov/19817327/', year: 2009, citation: 'Proulx AM, Zryd TW. Costochondritis: diagnosis and treatment. Am Fam Physician. 2009;80(6):617-20.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-24207111, type: meta_analysis, pmid: '24207111', pmcid: PMC4226211, doi: 10.1186/1741-7015-11-239, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4226211/', year: 2013, citation: 'Wertli MM, Ruchti KB, Steurer J, et al. Diagnostic indicators of non-cardiovascular chest pain: a systematic review and meta-analysis. BMC Med. 2013;11:239.', license: CC BY-2.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-34264599, type: narrative_review, pmid: '34264599', pmcid: null, doi: null, url: 'https://pubmed.ncbi.nlm.nih.gov/34264599/', year: 2021, citation: 'Mott T, Jones G, Roman K. Costochondritis: Rapid Evidence Review. Am Fam Physician. 2021;104(1):73-78.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [늑연골염은 '배제 진단' — 앱이 단정하지 않음, Tietze 증후군 구분 미반영, AFP 2021 Rapid Evidence Review(PMID 34264599) 초록 없음 — 본문 확인 필요]
---

# 늑연골염(흉벽 근골격계 가슴통증) (Costochondritis / musculoskeletal chest wall pain) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 가슴 중앙(흉골 뒤) (`chest_retrosternal`) | possible | C1 |
| 좌측 가슴(전면) (`chest_left`) | possible | C1 |
| 우측 가슴(전면) (`chest_right`) | possible | C1 |

## 2. 증상·소견 (출처 근거)
- 앞가슴 벽의 늑연골·흉골 연골 관절 부위를 누르면 압통이 유발되는 흔한 상태 *[C1, C2]*
- 통증이 재현되거나 진통제로 완화될 때 근골격계 가슴통증 가능성이 올라간다고 보고 *[C4]*

**레드플래그(응급 안내 후보)**
- 35세 초과·관상동맥질환 위험·심폐 증상이 있으면 심전도 등 심장 원인 배제 권고 — 흉통 규칙 우선 *[C3]* → 규칙 RF-CHEST-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 흉벽 압통 확인(진찰)
- 고령·위험인자 있으면 심전도·흉부 X선(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 늑연골염은 앞가슴 벽 늑연골 접합부 또는 흉골연골 관절의 염증으로 진료실·응급실에서 흔함 | SRC-PMID-19817327 — 초록 | AFP 리뷰(2009) | verified_in_abstract |
| C2 | 침범된 흉골연골 관절을 누르면 압통이 유발됨 | SRC-PMID-19817327 — 초록 | AFP 리뷰(2009) | verified_in_abstract |
| C3 | 35세 초과, 관상동맥질환 병력·위험, 심폐 증상이 있으면 심전도(+필요 시 흉부 X선)를 권고하고 필요하면 심장 원인 배제를 위한 추가 검사 고려 | SRC-PMID-19817327 — 초록 | AFP 리뷰(2009) | verified_in_abstract |
| C4 | 근골격계 가슴통증 가능성은 통증이 재현되거나 진통제로 완화될 때 높아짐(기준 검사 부재가 한계) | SRC-PMID-24207111 — Main findings | 체계적 고찰(2013) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 가정의학과, 정형외과, 응급의학과
- 긴급도(제안): **수일내** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-19817327 · PMID 19817327 | primary_study | 2009 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-24207111 · PMID 24207111 · PMC4226211 | meta_analysis | 2013 | CC BY-2.0 | excerpt_with_attribution |
| SRC-PMID-34264599 · PMID 34264599 | narrative_review | 2021 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 늑연골염은 '배제 진단' — 앱이 단정하지 않음
- [ ] Tietze 증후군 구분 미반영
- [ ] AFP 2021 Rapid Evidence Review(PMID 34264599) 초록 없음 — 본문 확인 필요
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
