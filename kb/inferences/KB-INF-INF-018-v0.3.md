---
kb_id: KB-INF-INF-018
inference_id: INF-018
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [이비인후과, 소아청소년과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: symptom_cluster
title_ko: 인후통(목구멍 통증) 뒤 귀 통증 → 중이염 합병 가능성 질문
hypothesis_ko: 인후통 기록 후 며칠 내 귀 통증·발열이 새로 기록되면 단순 인두염 경과가 아니라 중이염 합병 가능성을 안내할 수 있다.
targets:
  conditions: [acute_pharyngitis, acute_otitis_media]
  regions: [throat, ear]
  symptoms: [sore_throat, ear_pain, fever]
  layer: organ
premises:
- {id: P1, from_claim: acute_pharyngitis.C3, source_id: SRC-PMID-29299900, pmid: '29299900', doi: 10.3947/ic.2017.49.4.326, location: Pharyngotonsillitis, quote: 'may lead to acute suppurative complications, such as otitis media and peritonsillar abscess', summary_ko: A군 연쇄상구균 인두편도염은 중이염·편도주위농양 같은 화농성 합병증으로 이어질 수 있음, grounding: verified_in_fulltext}
- {id: P2, from_claim: acute_otitis_media.C2, source_id: SRC-PMID-22876048, pmid: '22876048', doi: 10.3346/jkms.2012.27.8.835, location: Definition, quote: The diagnosis of AOM is based on an abrupt onset of otalgia and fever with fluid in the middle ear, summary_ko: 급성 중이염 진단은 귀 통증·발열의 갑작스러운 발생과 중이 삼출·고막 발적에 근거, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 인두편도염은 중이염 같은 화농성 합병증으로 이어질 수 있음(한국 지침)', 'P2: 급성 중이염은 갑작스러운 귀 통증·발열로 진단(한국 소아 지침)', → 앱의 시간순 통증 기록에서 throat → ear 이동을 감지하는 규칙 후보를 추론]
confidence: low
confidence_rationale_ko: 합병 빈도 근거 없음; P2는 소아 대상
would_confirm_ko: [인두염 후 중이염 발생률·시점 자료]
would_refute_ko: [성인에서 해당 합병이 매우 드물다는 자료]
open_questions: [귀 통증은 인두에서 오는 연관통일 수도 — 출처 필요]
---

# [추론] 인후통(목구멍 통증) 뒤 귀 통증 → 중이염 합병 가능성 질문

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `symptom_cluster` · 신뢰도(AI 자체 평가): **low** — 합병 빈도 근거 없음; P2는 소아 대상
- 대상 카드: acute_pharyngitis, acute_otitis_media · 대상 영역(3D): throat, ear · 레이어: organ

## 1. 가설(추론 결론)
인후통 기록 후 며칠 내 귀 통증·발열이 새로 기록되면 단순 인두염 경과가 아니라 중이염 합병 가능성을 안내할 수 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (acute_pharyngitis.C3) | SRC-PMID-29299900 · DOI 10.3947/ic.2017.49.4.326 | Pharyngotonsillitis | "may lead to acute suppurative complications, such as otitis media and peritonsillar abscess" | A군 연쇄상구균 인두편도염은 중이염·편도주위농양 같은 화농성 합병증으로 이어질 수 있음 | verified_in_fulltext |
| P2 (acute_otitis_media.C2) | SRC-PMID-22876048 · DOI 10.3346/jkms.2012.27.8.835 | Definition | "The diagnosis of AOM is based on an abrupt onset of otalgia and fever with fluid in the middle ear" | 급성 중이염 진단은 귀 통증·발열의 갑작스러운 발생과 중이 삼출·고막 발적에 근거 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 인두편도염은 중이염 같은 화농성 합병증으로 이어질 수 있음(한국 지침)
2. P2: 급성 중이염은 갑작스러운 귀 통증·발열로 진단(한국 소아 지침)
3. → 앱의 시간순 통증 기록에서 throat → ear 이동을 감지하는 규칙 후보를 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 인두염 후 중이염 발생률·시점 자료

**반박 근거가 될 것**
- 성인에서 해당 합병이 매우 드물다는 자료

## 5. 미해결
- [ ] 귀 통증은 인두에서 오는 연관통일 수도 — 출처 필요
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
