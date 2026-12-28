---
kb_id: KB-COND-subacute_thyroiditis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [내분비내과, 이비인후과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 아급성 갑상선염(앞목 통증)
  name_en: Subacute thyroiditis
  icd10_family: [E06]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: neck_anterior
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 앞목 통증과 일시적인 갑상선중독 증상으로 나타나며, 바이러스 감염 뒤 발생하는 자연 소실성 질환
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: neck_swelling
    label_ko: 앞목 통증(압통)·부종
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 열과 함께 아프고 붓는 목, 삼킴·호흡 곤란은 급성 화농성 갑상선염 등 → 당일/응급 평가
    claims: [C3]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [갑상선 기능검사·초음파(의료진 판단)]
recommendation:
  specialties: [내분비내과, 이비인후과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: [C3]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-40364264, pmid: '40364264', location: Results, source_level: 리뷰(2025), summary_ko: 아급성 갑상선염은 앞목 통증과 일시적 갑상선중독증으로 나타나며 NSAID 또는 중증 시 스테로이드로 치료, anchor_phrase: It presents with anterior neck pain and transient thyrotoxicosis, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-40364264, pmid: '40364264', location: Abstract, source_level: 리뷰(2025), summary_ko: 아급성 갑상선염은 바이러스 감염 후 오는 자연 소실성 질환으로 성인 여성에서 가장 흔함, anchor_phrase: 'SAT is a self-limiting, post-viral condition', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-40364264, pmid: '40364264', location: Results, source_level: 리뷰(2025), summary_ko: 급성 화농성 갑상선염은 발열·통증성 목 부종과 농양·기도 폐쇄 합병증으로 나타남, anchor_phrase: 'It presents with fever, painful neck swelling, and complications such as abscess formation and airway obstruction', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-40364264, type: narrative_review, pmid: '40364264', pmcid: PMC12072761, doi: 10.3390/jcm14093233, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12072761/', year: 2025, citation: 'Toschetti T, Parenti C, Ricci I, et al. Acute Suppurative and Subacute Thyroiditis: From Diagnosis to Management. J Clin Med. 2025;14(9).', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: ['''앞목 통증'' 라벨과 neck_swelling 증상명이 불일치 — 어휘에 ''anterior_neck_pain'' 추가 검토', 갑상선중독 증상(두근거림·체중 감소) 문장 미확보, 화농성 갑상선염은 별도 카드 필요(드묾)]
---

# 아급성 갑상선염(앞목 통증) (Subacute thyroiditis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 목 앞쪽 (`neck_anterior`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 앞목 통증과 일시적인 갑상선중독 증상으로 나타나며, 바이러스 감염 뒤 발생하는 자연 소실성 질환 *[C1, C2]*

**동반 증상 후보**: 앞목 통증(압통)·부종 [C1]

**레드플래그(응급 안내 후보)**
- 열과 함께 아프고 붓는 목, 삼킴·호흡 곤란은 급성 화농성 갑상선염 등 → 당일/응급 평가 *[C3]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 갑상선 기능검사·초음파(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 아급성 갑상선염은 앞목 통증과 일시적 갑상선중독증으로 나타나며 NSAID 또는 중증 시 스테로이드로 치료 | SRC-PMID-40364264 — Results | 리뷰(2025) | verified_in_fulltext |
| C2 | 아급성 갑상선염은 바이러스 감염 후 오는 자연 소실성 질환으로 성인 여성에서 가장 흔함 | SRC-PMID-40364264 — Abstract | 리뷰(2025) | verified_in_fulltext |
| C3 | 급성 화농성 갑상선염은 발열·통증성 목 부종과 농양·기도 폐쇄 합병증으로 나타남 | SRC-PMID-40364264 — Results | 리뷰(2025) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 내분비내과, 이비인후과
- 긴급도(제안): **수일내** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-40364264 · PMID 40364264 · PMC12072761 | narrative_review | 2025 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] '앞목 통증' 라벨과 neck_swelling 증상명이 불일치 — 어휘에 'anterior_neck_pain' 추가 검토
- [ ] 갑상선중독 증상(두근거림·체중 감소) 문장 미확보
- [ ] 화농성 갑상선염은 별도 카드 필요(드묾)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
