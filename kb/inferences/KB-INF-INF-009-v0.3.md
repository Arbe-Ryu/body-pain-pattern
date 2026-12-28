---
kb_id: KB-INF-INF-009
inference_id: INF-009
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [비뇨의학과, 응급의학과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: red_flag_candidate
title_ko: 요로결석 통증 + 발열 → 감염된 폐쇄 의심(응급 상향 후보)
hypothesis_ko: 옆구리→사타구니로 뻗치는 산통에 발열·오한이 함께 있으면 단순 결석(routine/within_days)이 아니라 감염 동반 폐쇄로 보고 당일~응급으로 상향하는 규칙이 필요할 수 있다.
targets:
  conditions: [urolithiasis_renal_colic, acute_pyelonephritis]
  regions: [abd9_right_lumbar, abd9_left_lumbar, groin]
  symptoms: [fever, chills_rigors, flank_pain]
  layer: organ
premises:
- {id: P1, from_claim: urolithiasis_renal_colic.C5, source_id: SRC-PMID-22857835, pmid: '22857835', doi: 10.1016/j.pcl.2012.05.009, location: Clinical presentation, quote: 'The classic adult presentation of acute, severe flank pain, which radiates to the groin', summary_ko: 성인의 전형적 양상은 갑작스럽고 심한 옆구리 통증이 사타구니로 뻗치는 것, grounding: verified_in_fulltext}
- {id: P2, from_claim: urolithiasis_renal_colic.C6, source_id: SRC-PMID-37565942, pmid: '37565942', doi: 10.1053/j.ajkd.2023.03.017, location: Complications, quote: The complications of nephrolithiasis include infection and acute kidney injury from obstructive nephropathy, summary_ko: 신장결석의 합병증에는 감염과 폐색성 신병증에 의한 급성 신손상이 있음, grounding: verified_in_fulltext}
- {id: P3, from_claim: acute_pyelonephritis.C4, source_id: SRC-PMID-29637759, pmid: '29637759', doi: 10.3947/ic.2018.50.1.67, location: Introduction, quote: 'manifest as pain during urination, fever, chills, flank pain, nausea, and vomiting', summary_ko: 급성 신우신염(상부 요로감염)은 배뇨통·발열·오한·옆구리 통증·오심·구토로 나타남, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 결석의 전형은 사타구니로 뻗치는 급성 옆구리 통증', 'P2: 결석 합병증에 감염·폐쇄성 급성 신손상', 'P3: 신우신염은 발열·오한·옆구리 통증으로 나타남(한국 요로감염 지침)', → 같은 옆구리 영역에서 두 카드 증상이 합쳐지면 '감염+폐쇄'라는 더 위험한 상태를 시사한다고 추론]
confidence: med
confidence_rationale_ko: 임상적으로 널리 알려진 개념이나 이 KB 출처에는 '응급 상향'을 직접 말하는 문장이 없음
would_confirm_ko: [비뇨의학 지침의 '발열 동반 폐쇄 결석 = 응급 감압' 문장 확보]
would_refute_ko: [(해당 시) 발열 동반 결석이 대부분 외래 처치로 충분하다는 자료]
open_questions: [확인되면 RF 규칙으로 승격 — 그때는 새 검증 claim 필요]
---

# [추론] 요로결석 통증 + 발열 → 감염된 폐쇄 의심(응급 상향 후보)

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `red_flag_candidate` · 신뢰도(AI 자체 평가): **med** — 임상적으로 널리 알려진 개념이나 이 KB 출처에는 '응급 상향'을 직접 말하는 문장이 없음
- 대상 카드: urolithiasis_renal_colic, acute_pyelonephritis · 대상 영역(3D): abd9_right_lumbar, abd9_left_lumbar, groin · 레이어: organ

## 1. 가설(추론 결론)
옆구리→사타구니로 뻗치는 산통에 발열·오한이 함께 있으면 단순 결석(routine/within_days)이 아니라 감염 동반 폐쇄로 보고 당일~응급으로 상향하는 규칙이 필요할 수 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (urolithiasis_renal_colic.C5) | SRC-PMID-22857835 · DOI 10.1016/j.pcl.2012.05.009 | Clinical presentation | "The classic adult presentation of acute, severe flank pain, which radiates to the groin" | 성인의 전형적 양상은 갑작스럽고 심한 옆구리 통증이 사타구니로 뻗치는 것 | verified_in_fulltext |
| P2 (urolithiasis_renal_colic.C6) | SRC-PMID-37565942 · DOI 10.1053/j.ajkd.2023.03.017 | Complications | "The complications of nephrolithiasis include infection and acute kidney injury from obstructive nephropathy" | 신장결석의 합병증에는 감염과 폐색성 신병증에 의한 급성 신손상이 있음 | verified_in_fulltext |
| P3 (acute_pyelonephritis.C4) | SRC-PMID-29637759 · DOI 10.3947/ic.2018.50.1.67 | Introduction | "manifest as pain during urination, fever, chills, flank pain, nausea, and vomiting" | 급성 신우신염(상부 요로감염)은 배뇨통·발열·오한·옆구리 통증·오심·구토로 나타남 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 결석의 전형은 사타구니로 뻗치는 급성 옆구리 통증
2. P2: 결석 합병증에 감염·폐쇄성 급성 신손상
3. P3: 신우신염은 발열·오한·옆구리 통증으로 나타남(한국 요로감염 지침)
4. → 같은 옆구리 영역에서 두 카드 증상이 합쳐지면 '감염+폐쇄'라는 더 위험한 상태를 시사한다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 비뇨의학 지침의 '발열 동반 폐쇄 결석 = 응급 감압' 문장 확보

**반박 근거가 될 것**
- (해당 시) 발열 동반 결석이 대부분 외래 처치로 충분하다는 자료

## 5. 미해결
- [ ] 확인되면 RF 규칙으로 승격 — 그때는 새 검증 claim 필요
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
