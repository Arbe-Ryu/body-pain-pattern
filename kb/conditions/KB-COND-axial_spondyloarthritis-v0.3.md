---
kb_id: KB-COND-axial_spondyloarthritis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [류마티스내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 축성 척추관절염(강직척추염 포함)
  name_en: Axial spondyloarthritis
  icd10_family: [M45]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: back_lumbar
    role: primary
    claims: [C1, C2]
    evidence: sourced
    layer: msk
  - id: back_sacral_buttock
    role: primary
    claims: [C1, C3]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 천장관절·척추 염증으로 염증성 허리통증·뻣뻣함이 생기는 만성 염증성 류마티스 질환(한국 류마티스학회)
    claims: [C1]
    evidence: sourced
  - text: 45세 이전에 시작하는 3개월 이상 허리통증, 서서히 시작, 운동하면 좋아지고 쉬어도 좋아지지 않음, 밤에 아프고 일어나면 나아짐
    claims: [C2]
    evidence: sourced
  - text: 번갈아 나타나는 엉덩이 통증도 척추관절염 특징
    claims: [C3]
    evidence: sourced
  associated_symptoms:
  - id: morning_stiffness
    label_ko: 뻣뻣함
    claims: [C1]
    evidence: sourced
  - id: night_pain
    label_ko: 야간 통증
    claims: [C2]
    evidence: sourced
  - id: eye_redness
    label_ko: 포도막염(눈 충혈·통증) 동반 가능
    claims: [C4]
    evidence: sourced
  red_flags: []
  tests_to_confirm_by_clinician: [혈액검사(CRP·HLA-B27)·천장관절 MRI(의료진 판단)]
recommendation:
  specialties: [류마티스내과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-42815559, pmid: '42815559', location: Introduction, source_level: 대한류마티스학회 축성 척추관절염 치료 권고(2026 개정), summary_ko: 축성 척추관절염은 천장관절·척추 염증으로 염증성 허리통증·뻣뻣함·진행성 구조 손상을 일으키는 만성 염증성 류마티스 질환, anchor_phrase: 'characterized by inflammation of the sacroiliac joints and spine, resulting in inflammatory back pain, stiffness, and progressive structural damage', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-33105312, pmid: '33105312', location: Clinical manifestations, source_level: 리뷰(2021), summary_ko: 45세 이전에 시작하는 허리통증이 흔하며 만성(>3개월)·서서히 시작·운동 시 호전·야간 발생·휴식 시 호전 없음이 특징, anchor_phrase: Patients with axSpA commonly present with back pain that starts before 45 years of age, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-33105312, pmid: '33105312', location: Diagnosis, source_level: 리뷰(2021), summary_ko: 척추관절염 특징에 번갈아 나타나는 엉덩이 통증·지염·비대칭 관절염 등이 포함, anchor_phrase: 'Spondyloarthritis features include alternating buttock pain, dactylitis, asymmetrical arthritis', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-42815559, pmid: '42815559', location: Introduction, source_level: 대한류마티스학회 권고(2026), summary_ko: 포도막염·건선·염증성 장질환 같은 근골격 외 증상도 흔함, anchor_phrase: 'Extra-musculoskeletal manifestations such as uveitis, psoriasis, and inflammatory bowel disease (IBD) are also common', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-42815559, type: guideline, pmid: '42815559', pmcid: PMC13791197, doi: 10.3904/kjim.2026.354, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13791197/', year: 2026, citation: 'Min HK, Seo MR, Lee SH, et al. Korean College of Rheumatology treatment recommendations for patients with axial spondyloarthritis: 2026 update. Korean J Intern Med. 2026;41(6):1040-1064.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-33105312, type: narrative_review, pmid: '33105312', pmcid: PMC8612900, doi: 10.1097/RHU.0000000000001575, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8612900/', year: 2021, citation: 'Walsh JA, Magrey M. Clinical Manifestations and Diagnosis of Axial Spondyloarthritis. J Clin Rheumatol. 2021;27(8):e547-e560.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: false, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [한국 권고(42815559)는 치료 중심 — 증상 특징(C2·C3)은 국외 리뷰, 비특이적 요통·요추관 협착증과 감별 질문(나이·운동 반응·자세) — 추론층 참고]
---

# 축성 척추관절염(강직척추염 포함) (Axial spondyloarthritis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 허리(요추부) (`back_lumbar`) | primary | C1, C2 |
| 엉치·엉덩이(천장관절 부위) (`back_sacral_buttock`) | primary | C1, C3 |

## 2. 증상·소견 (출처 근거)
- 천장관절·척추 염증으로 염증성 허리통증·뻣뻣함이 생기는 만성 염증성 류마티스 질환(한국 류마티스학회) *[C1]*
- 45세 이전에 시작하는 3개월 이상 허리통증, 서서히 시작, 운동하면 좋아지고 쉬어도 좋아지지 않음, 밤에 아프고 일어나면 나아짐 *[C2]*
- 번갈아 나타나는 엉덩이 통증도 척추관절염 특징 *[C3]*

**동반 증상 후보**: 뻣뻣함 [C1], 야간 통증 [C2], 포도막염(눈 충혈·통증) 동반 가능 [C4]

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 혈액검사(CRP·HLA-B27)·천장관절 MRI(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 축성 척추관절염은 천장관절·척추 염증으로 염증성 허리통증·뻣뻣함·진행성 구조 손상을 일으키는 만성 염증성 류마티스 질환 | SRC-PMID-42815559 — Introduction | 대한류마티스학회 축성 척추관절염 치료 권고(2026 개정) | verified_in_fulltext |
| C2 | 45세 이전에 시작하는 허리통증이 흔하며 만성(>3개월)·서서히 시작·운동 시 호전·야간 발생·휴식 시 호전 없음이 특징 | SRC-PMID-33105312 — Clinical manifestations | 리뷰(2021) | verified_in_fulltext |
| C3 | 척추관절염 특징에 번갈아 나타나는 엉덩이 통증·지염·비대칭 관절염 등이 포함 | SRC-PMID-33105312 — Diagnosis | 리뷰(2021) | verified_in_fulltext |
| C4 | 포도막염·건선·염증성 장질환 같은 근골격 외 증상도 흔함 | SRC-PMID-42815559 — Introduction | 대한류마티스학회 권고(2026) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 류마티스내과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-42815559 · PMID 42815559 · PMC13791197 | guideline | 2026 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-33105312 · PMID 33105312 · PMC8612900 | narrative_review | 2021 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 한국 권고(42815559)는 치료 중심 — 증상 특징(C2·C3)은 국외 리뷰
- [ ] 비특이적 요통·요추관 협착증과 감별 질문(나이·운동 반응·자세) — 추론층 참고
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
