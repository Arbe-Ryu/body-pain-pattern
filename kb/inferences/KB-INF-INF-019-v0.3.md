---
kb_id: KB-INF-INF-019
inference_id: INF-019
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [통증의학과, 피부과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: symptom_cluster
title_ko: 같은 띠 부위의 과거 대상포진 + 90일 넘는 통증 → 대상포진 후 신경통 분류
hypothesis_ko: 앱 통증 기록에 같은 피부분절의 대상포진(발진) 이력이 있고 그 뒤 90일 넘게 통증이 계속되면 대상포진 후 신경통 카드를 우선 제시하고 통증의학과를 안내할 수 있다.
targets:
  conditions: [postherpetic_neuralgia, herpes_zoster]
  regions: [trunk_dermatomal]
  symptoms: [allodynia, rash_vesicular]
  layer: skin
premises:
- {id: P1, from_claim: postherpetic_neuralgia.C2, source_id: SRC-PMID-41887754, pmid: '41887754', doi: 10.3344/kjp.25161, location: Introduction, quote: pain persisting beyond 90 days is defined as PHN, summary_ko: '발진 후 30일까지 급성, 30–90일 아급성, 90일 넘게 지속되면 PHN으로 정의', grounding: verified_in_fulltext}
- {id: P2, from_claim: herpes_zoster.C1, source_id: SRC-PMID-39057822, pmid: '39057822', doi: 10.3390/pathogens13070596, location: 1. Introduction, quote: unilateral painful vesicular eruption over a restricted dermatome, summary_ko: 피부 소견은 제한된 피부분절에 생기는 한쪽의 아픈 수포성 발진, grounding: verified_in_fulltext}
- {id: P3, from_claim: postherpetic_neuralgia.C5, source_id: SRC-PMID-23038608, pmid: '23038608', doi: 10.1007/s40266-012-0014-3, location: Diagnosis, quote: 'advanced age, severe prodromal pain, severe rash, AHZ localized in the trigeminal dermatomes and brachial plexus, and symptoms of allodynia', summary_ko: 'PHN 위험인자: 고령, 심한 전구 통증, 심한 발진, 삼차신경·상완신경총 부위 대상포진, 이질통', grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 발진 후 90일 넘는 통증 = PHN(대한통증학회)', 'P2: 대상포진은 한쪽 피부분절의 물집 발진', 'P3: 고령·심한 전구통·심한 발진은 PHN 위험인자', → 정의 자체가 시간 기준이므로 통증 기록 앱의 시간축 데이터로 분류 가능하다고 추론]
confidence: high
confidence_rationale_ko: 정의 문장이 직접적; 단, 자가 기록의 정확도는 미검증
would_confirm_ko: [통증의학과 검토]
would_refute_ko: [자가 기록 발진 이력의 정확도가 낮다는 자료]
open_questions: []
---

# [추론] 같은 띠 부위의 과거 대상포진 + 90일 넘는 통증 → 대상포진 후 신경통 분류

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `symptom_cluster` · 신뢰도(AI 자체 평가): **high** — 정의 문장이 직접적; 단, 자가 기록의 정확도는 미검증
- 대상 카드: postherpetic_neuralgia, herpes_zoster · 대상 영역(3D): trunk_dermatomal · 레이어: skin

## 1. 가설(추론 결론)
앱 통증 기록에 같은 피부분절의 대상포진(발진) 이력이 있고 그 뒤 90일 넘게 통증이 계속되면 대상포진 후 신경통 카드를 우선 제시하고 통증의학과를 안내할 수 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (postherpetic_neuralgia.C2) | SRC-PMID-41887754 · DOI 10.3344/kjp.25161 | Introduction | "pain persisting beyond 90 days is defined as PHN" | 발진 후 30일까지 급성, 30–90일 아급성, 90일 넘게 지속되면 PHN으로 정의 | verified_in_fulltext |
| P2 (herpes_zoster.C1) | SRC-PMID-39057822 · DOI 10.3390/pathogens13070596 | 1. Introduction | "unilateral painful vesicular eruption over a restricted dermatome" | 피부 소견은 제한된 피부분절에 생기는 한쪽의 아픈 수포성 발진 | verified_in_fulltext |
| P3 (postherpetic_neuralgia.C5) | SRC-PMID-23038608 · DOI 10.1007/s40266-012-0014-3 | Diagnosis | "advanced age, severe prodromal pain, severe rash, AHZ localized in the trigeminal dermatomes and brachial plexus, and symptoms of allodynia" | PHN 위험인자: 고령, 심한 전구 통증, 심한 발진, 삼차신경·상완신경총 부위 대상포진, 이질통 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 발진 후 90일 넘는 통증 = PHN(대한통증학회)
2. P2: 대상포진은 한쪽 피부분절의 물집 발진
3. P3: 고령·심한 전구통·심한 발진은 PHN 위험인자
4. → 정의 자체가 시간 기준이므로 통증 기록 앱의 시간축 데이터로 분류 가능하다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 통증의학과 검토

**반박 근거가 될 것**
- 자가 기록 발진 이력의 정확도가 낮다는 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
