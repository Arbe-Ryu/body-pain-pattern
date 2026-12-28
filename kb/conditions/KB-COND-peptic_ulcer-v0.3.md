---
kb_id: KB-COND-peptic_ulcer
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [소화기내과, 일반외과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 소화성 궤양(천공·출혈 합병 포함)
  name_en: Peptic ulcer disease
  icd10_family: [K25, K26, K27]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_epigastric
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  - id: abd_diffuse
    role: possible
    claims: [C2, C3]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 만성 증상으로 소화불량·상복부 불편감·오심·조기 포만감, 급성 복통 발작이 흔하다고 보고
    claims: [C1]
    evidence: sourced
  - text: 궤양 천공은 갑작스러운 복통으로 시작하는 것이 일반적
    claims: [C2]
    evidence: sourced
  associated_symptoms:
  - id: nausea_vomiting
    label_ko: 오심
    claims: [C1]
    evidence: sourced
  - id: early_satiety
    label_ko: 조기 포만감
    claims: [C1]
    evidence: sourced
  - id: peritonitis_signs
    label_ko: 복막염 소견(천공 시 환자의 2/3에서만 나타날 수 있음)
    claims: [C3]
    evidence: sourced
  red_flags:
  - text: 갑작스러운 심한 복통+복막염 소견은 천공 가능성 — 응급
    claims: [C2, C3, C4]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [상부 내시경(의료진 판단), H. pylori 검사·치료는 국내 지침 참조(미수집), 천공 의심 시 영상검사]
recommendation:
  specialties: [소화기내과, 일반외과, 응급의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: [C4]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-28677101, pmid: '28677101', location: Introduction, source_level: 영상의학 리뷰(2017), summary_ko: 소화성 궤양 환자는 소화불량·상복부 불편감·오심·조기 포만감 같은 만성 증상과 급성 복통 발작을 겪을 수 있음, anchor_phrase: 'dyspepsia, epigastric discomfort, nausea and early satiety', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-31921329, pmid: '31921329', location: Diagnosis, source_level: WSES 2020 지침, summary_ko: 위·십이지장 천공의 임상 양상은 대개 갑작스러운 복통, anchor_phrase: The clinical presentation of gastroduodenal perforation is usually sudden onset of abdominal pain, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-31921329, pmid: '31921329', location: Diagnosis, source_level: WSES 2020 지침, summary_ko: 국소·전반성 복막염이 전형적이나 환자의 약 2/3에서만 나타날 수 있어 진찰 소견이 모호할 수 있음, anchor_phrase: but may be present in only two-thirds of the patients, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-31921329, pmid: '31921329', location: Resuscitation, source_level: WSES 2020 지침, summary_ko: 복막염·패혈증을 동반한 천공성 궤양은 내과·외과적 응급, anchor_phrase: is a medical/surgical emergency, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-28677101, type: narrative_review, pmid: '28677101', pmcid: PMC5621988, doi: 10.1007/s13244-017-0562-5, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5621988/', year: 2017, citation: 'Tonolini M, Ierardi AM, Bracchi E, et al. Non-perforated peptic ulcer disease: multidetector CT findings, complications, and differential diagnosis. Insights Imaging. 2017;8(5):455-469.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-31921329, type: guideline, pmid: '31921329', pmcid: PMC6947898, doi: 10.1186/s13017-019-0283-9, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898/', year: 2020, citation: 'Tarasconi A, Coccolini F, Biffl WL, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg. 2020;15:3.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-33620586, type: guideline, pmid: '33620586', pmcid: PMC8005399, doi: 10.1007/s00535-021-01769-0, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8005399/', year: 2021, citation: 'Kamada T, Satoh K, Itoh T, et al. Evidence-based clinical practice guidelines for peptic ulcer disease 2020. J Gastroenterol. 2021;56(4):303-322.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [비합병 궤양의 통증 양상(식후/공복 악화 등) 근거 미확보, '국내 지침(대한소화기학회 2020 약인성 궤양, H. pylori 2020) 초록 확인 필요 — 본문 반영 전']
---

# 소화성 궤양(천공·출혈 합병 포함) (Peptic ulcer disease) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 상복부(명치) (`abd9_epigastric`) | primary | C1 |
| 복부 전체/위치 불분명 (`abd_diffuse`) | possible | C2, C3 |

## 2. 증상·소견 (출처 근거)
- 만성 증상으로 소화불량·상복부 불편감·오심·조기 포만감, 급성 복통 발작이 흔하다고 보고 *[C1]*
- 궤양 천공은 갑작스러운 복통으로 시작하는 것이 일반적 *[C2]*

**동반 증상 후보**: 오심 [C1], 조기 포만감 [C1], 복막염 소견(천공 시 환자의 2/3에서만 나타날 수 있음) [C3]

**레드플래그(응급 안내 후보)**
- 갑작스러운 심한 복통+복막염 소견은 천공 가능성 — 응급 *[C2, C3, C4]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 상부 내시경(의료진 판단)
- H. pylori 검사·치료는 국내 지침 참조(미수집)
- 천공 의심 시 영상검사

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 소화성 궤양 환자는 소화불량·상복부 불편감·오심·조기 포만감 같은 만성 증상과 급성 복통 발작을 겪을 수 있음 | SRC-PMID-28677101 — Introduction | 영상의학 리뷰(2017) | verified_in_fulltext |
| C2 | 위·십이지장 천공의 임상 양상은 대개 갑작스러운 복통 | SRC-PMID-31921329 — Diagnosis | WSES 2020 지침 | verified_in_fulltext |
| C3 | 국소·전반성 복막염이 전형적이나 환자의 약 2/3에서만 나타날 수 있어 진찰 소견이 모호할 수 있음 | SRC-PMID-31921329 — Diagnosis | WSES 2020 지침 | verified_in_fulltext |
| C4 | 복막염·패혈증을 동반한 천공성 궤양은 내과·외과적 응급 | SRC-PMID-31921329 — Resuscitation | WSES 2020 지침 | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 소화기내과, 일반외과, 응급의학과
- 긴급도(제안): **당일** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-28677101 · PMID 28677101 · PMC5621988 | narrative_review | 2017 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-31921329 · PMID 31921329 · PMC6947898 | guideline | 2020 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-33620586 · PMID 33620586 · PMC8005399 | guideline | 2021 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 비합병 궤양의 통증 양상(식후/공복 악화 등) 근거 미확보
- [ ] 국내 지침(대한소화기학회 2020 약인성 궤양, H. pylori 2020) 초록 확인 필요 — 본문 반영 전
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
