---
kb_id: KB-COND-giant_cell_arteritis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [류마티스내과, 신경과, 안과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 거대세포동맥염(측두동맥염)
  name_en: Giant cell arteritis
  icd10_family: [M31]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: head_temporal
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 측두부 두통·두피 압통은 단독으로 진단 가치가 낮음; 턱 파행·사지 파행이 비교적 의미 있는 단서로 보고
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: jaw_claudication
    label_ko: 턱 파행(씹을 때 턱 통증)
    claims: [C2]
    evidence: sourced
  red_flags:
  - text: 50세 이상에서 새 두통+시야 이상·한쪽 시력저하 → 응급(근거 확인 필요)
    claims: [C3]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: ['ESR/CRP, 측두동맥 초음파·생검(의료진 판단)']
recommendation:
  specialties: [류마티스내과, 신경과, 안과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-32804186, pmid: '32804186', location: Results/Conclusions, source_level: 체계적 고찰(JAMA IM 2020), summary_ko: 단일 소견만으로 GCA를 확진/배제할 수 없고 두통은 양성/음성 우도비가 유의 기준에 미달, anchor_phrase: headache did not meet our prespecified threshold for statistical significance, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-32804186, pmid: '32804186', location: Results, source_level: 체계적 고찰(JAMA IM 2020), summary_ko: '턱 파행의 양성 우도비 4.90, 사지 파행 6.01로 보고', anchor_phrase: 'jaw claudication (positive LR, 4.90', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-32804186, pmid: '32804186', location: Introduction, source_level: 체계적 고찰(JAMA 2020), summary_ko: 신속한 진단이 시력 소실을 막을 수 있음, anchor_phrase: Prompt diagnosis can avert visual loss, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-32804186, type: meta_analysis, pmid: '32804186', pmcid: PMC7432275, doi: 10.1001/jamainternmed.2020.3050, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7432275/', year: 2020, citation: 'van der Geest KSM, Sandovici M, Brouwer E, et al. Diagnostic Accuracy of Symptoms, Physical Signs, and Laboratory Tests for Giant Cell Arteritis: A Systematic Review and Meta-analysis. JAMA Intern Med. 2020;180(10):1295-1304.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-34235884, type: guideline, pmid: '34235884', pmcid: PMC12344528, doi: 10.1002/art.41774, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12344528/', year: 2021, citation: 'Maz M, Chung SA, Abril A, et al. 2021 American College of Rheumatology/Vasculitis Foundation Guideline for the Management of Giant Cell Arteritis and Takayasu Arteritis. Arthritis Rheumatol. 2021;73(8):1349-1365.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ C1 anchor가 부정확할 수 있음 — gen 검증 결과 참조(not_found면 수정), ACR 2021 지침은 치료 중심 — 증상 문장 없음, 시력 소실 위험은 원문 문장 미확보]
---

# 거대세포동맥염(측두동맥염) (Giant cell arteritis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 관자놀이(측두부) (`head_temporal`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 측두부 두통·두피 압통은 단독으로 진단 가치가 낮음; 턱 파행·사지 파행이 비교적 의미 있는 단서로 보고 *[C1, C2]*

**동반 증상 후보**: 턱 파행(씹을 때 턱 통증) [C2]

**레드플래그(응급 안내 후보)**
- 50세 이상에서 새 두통+시야 이상·한쪽 시력저하 → 응급(근거 확인 필요) *[C3]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- ESR/CRP, 측두동맥 초음파·생검(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 단일 소견만으로 GCA를 확진/배제할 수 없고 두통은 양성/음성 우도비가 유의 기준에 미달 | SRC-PMID-32804186 — Results/Conclusions | 체계적 고찰(JAMA IM 2020) | verified_in_fulltext |
| C2 | 턱 파행의 양성 우도비 4.90, 사지 파행 6.01로 보고 | SRC-PMID-32804186 — Results | 체계적 고찰(JAMA IM 2020) | verified_in_fulltext |
| C3 | 신속한 진단이 시력 소실을 막을 수 있음 | SRC-PMID-32804186 — Introduction | 체계적 고찰(JAMA 2020) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 류마티스내과, 신경과, 안과
- 긴급도(제안): **당일** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-32804186 · PMID 32804186 · PMC7432275 | meta_analysis | 2020 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-34235884 · PMID 34235884 · PMC12344528 | guideline | 2021 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ C1 anchor가 부정확할 수 있음 — gen 검증 결과 참조(not_found면 수정)
- [ ] ACR 2021 지침은 치료 중심 — 증상 문장 없음
- [ ] 시력 소실 위험은 원문 문장 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
