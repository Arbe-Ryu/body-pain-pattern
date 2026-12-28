---
kb_id: KB-INF-INF-004
inference_id: INF-004
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [통증의학과, 해부학]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: layer_mapping
title_ko: 늑간신경 경로 = 옆가슴(chest_lateral) msk/skin 레이어
hypothesis_ko: 늑간신경통은 trunk_dermatomal 외에 chest_lateral 의 msk(늑골·늑간근) 레이어에도 표시하는 것이 해부학적으로 타당하다.
targets:
  conditions: [intercostal_neuralgia]
  regions: [chest_lateral, trunk_dermatomal]
  symptoms: []
  layer: msk
premises:
- {id: P1, from_claim: null, source_id: SRC-PMID-26897642, pmid: '26897642', doi: 10.1002/14651858.CD009121.pub2, location: Plain language summary, quote: intercostal nerve (nerves that run along the ribs), summary_ko: 늑간신경 = 늑골을 따라 주행하는 신경, grounding: verified_in_fulltext}
- {id: P2, from_claim: intercostal_neuralgia.C1, source_id: SRC-PMID-26448875, pmid: '26448875', doi: 10.1155/2015/987483, location: Intercostal neuralgia, quote: Intercostal neuralgia may manifest with radicular pain in the distribution of a thoracic root or intercostal nerve, summary_ko: 늑간신경통은 흉추 신경근 또는 늑간신경 분포의 신경근성 통증으로 나타날 수 있음, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 늑간신경은 늑골을 따라 주행', 'P2: 늑간신경통은 늑간신경 분포의 통증', → 통증 위치가 늑골 주행선 = 옆가슴 영역과 겹친다고 추론(증상 위치 문장은 없음)]
confidence: med
confidence_rationale_ko: 해부 사실은 확실하나 '환자가 옆가슴을 가리킨다'는 직접 문장 없음
would_confirm_ko: [늑간신경통 환자의 통증 도식(pain drawing) 연구]
would_refute_ko: [통증이 주로 등쪽(척추 옆)이나 앞가슴에 국한된다는 자료]
open_questions: [현재 카드의 chest_lateral 매핑은 unverified — 이 추론이 근거가 아님(검증 전)]
---

# [추론] 늑간신경 경로 = 옆가슴(chest_lateral) msk/skin 레이어

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `layer_mapping` · 신뢰도(AI 자체 평가): **med** — 해부 사실은 확실하나 '환자가 옆가슴을 가리킨다'는 직접 문장 없음
- 대상 카드: intercostal_neuralgia · 대상 영역(3D): chest_lateral, trunk_dermatomal · 레이어: msk

## 1. 가설(추론 결론)
늑간신경통은 trunk_dermatomal 외에 chest_lateral 의 msk(늑골·늑간근) 레이어에도 표시하는 것이 해부학적으로 타당하다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 | SRC-PMID-26897642 · DOI 10.1002/14651858.CD009121.pub2 | Plain language summary | "intercostal nerve (nerves that run along the ribs)" | 늑간신경 = 늑골을 따라 주행하는 신경 | verified_in_fulltext |
| P2 (intercostal_neuralgia.C1) | SRC-PMID-26448875 · DOI 10.1155/2015/987483 | Intercostal neuralgia | "Intercostal neuralgia may manifest with radicular pain in the distribution of a thoracic root or intercostal nerve" | 늑간신경통은 흉추 신경근 또는 늑간신경 분포의 신경근성 통증으로 나타날 수 있음 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 늑간신경은 늑골을 따라 주행
2. P2: 늑간신경통은 늑간신경 분포의 통증
3. → 통증 위치가 늑골 주행선 = 옆가슴 영역과 겹친다고 추론(증상 위치 문장은 없음)

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 늑간신경통 환자의 통증 도식(pain drawing) 연구

**반박 근거가 될 것**
- 통증이 주로 등쪽(척추 옆)이나 앞가슴에 국한된다는 자료

## 5. 미해결
- [ ] 현재 카드의 chest_lateral 매핑은 unverified — 이 추론이 근거가 아님(검증 전)
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
