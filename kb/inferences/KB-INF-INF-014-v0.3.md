---
kb_id: KB-INF-INF-014
inference_id: INF-014
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 재활의학과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 엉덩이 바깥쪽 통증 — 대전자 통증 증후군 vs 고관절 골관절염 vs 허리 연관통
hypothesis_ko: hip 영역 선택 시 대전자 통증 증후군을 고관절 골관절염보다 먼저(또는 동등하게) 제시하고, 허리통증 동반 여부를 물어 허리 연관통을 분리해야 한다.
targets:
  conditions: [greater_trochanteric_pain_syndrome, hip_osteoarthritis, nonspecific_low_back_pain]
  regions: [hip]
  symptoms: []
  layer: msk
premises:
- {id: P1, from_claim: greater_trochanteric_pain_syndrome.C1, source_id: SRC-PMID-40223303, pmid: '40223303', doi: 10.1177/02692155251327298, location: Introduction, quote: Gluteal tendinopathy is one of the most common reasons for lateral hip pain that presents in general practice, summary_ko: 둔근 힘줄병증은 1차 진료에서 바깥쪽 엉덩이 통증의 가장 흔한 원인 중 하나, grounding: verified_in_fulltext}
- {id: P2, from_claim: greater_trochanteric_pain_syndrome.C3, source_id: SRC-PMID-40223303, pmid: '40223303', doi: 10.1177/02692155251327298, location: Methods, quote: or referred pain from the lower back, summary_ko: '다른 바깥쪽 엉덩이 통증 원인(골관절염·대퇴비구 충돌·관절순 병변, 허리 연관통)은 제외 대상으로 기술', grounding: verified_in_fulltext}
- {id: P3, from_claim: hip_osteoarthritis.C1, source_id: SRC-PMID-31846019, pmid: '31846019', doi: 10.1001/jama.2019.19413, location: Results, quote: the affected hip showed radiographic evidence of OA in 34% of cases, summary_ko: 고관절/사타구니 통증으로 1차 진료를 받은 환자 중 34%가 방사선상 골관절염, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 둔근 힘줄병증은 바깥쪽 엉덩이 통증의 가장 흔한 원인 중 하나', 'P2: 허리 연관통도 같은 위치 통증을 만듦', 'P3: 고관절 통증 환자 중 방사선 골관절염은 34%', '→ 같은 영역의 3개 원인, 흔한 순서를 반영한 제시 순서를 추론']
confidence: low
confidence_rationale_ko: P3은 '고관절 통증' 전체 대상이라 '바깥쪽' 통증과 대상이 달라 비교가 불완전
would_confirm_ko: [바깥쪽 엉덩이 통증 1차 진료 코호트의 진단 분포]
would_refute_ko: [바깥쪽 통증에서도 골관절염이 가장 흔하다는 자료]
open_questions: [hip 영역을 앞(사타구니)/옆(대전자)으로 나누는 안 검토]
---

# [추론] 엉덩이 바깥쪽 통증 — 대전자 통증 증후군 vs 고관절 골관절염 vs 허리 연관통

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **low** — P3은 '고관절 통증' 전체 대상이라 '바깥쪽' 통증과 대상이 달라 비교가 불완전
- 대상 카드: greater_trochanteric_pain_syndrome, hip_osteoarthritis, nonspecific_low_back_pain · 대상 영역(3D): hip · 레이어: msk

## 1. 가설(추론 결론)
hip 영역 선택 시 대전자 통증 증후군을 고관절 골관절염보다 먼저(또는 동등하게) 제시하고, 허리통증 동반 여부를 물어 허리 연관통을 분리해야 한다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (greater_trochanteric_pain_syndrome.C1) | SRC-PMID-40223303 · DOI 10.1177/02692155251327298 | Introduction | "Gluteal tendinopathy is one of the most common reasons for lateral hip pain that presents in general practice" | 둔근 힘줄병증은 1차 진료에서 바깥쪽 엉덩이 통증의 가장 흔한 원인 중 하나 | verified_in_fulltext |
| P2 (greater_trochanteric_pain_syndrome.C3) | SRC-PMID-40223303 · DOI 10.1177/02692155251327298 | Methods | "or referred pain from the lower back" | 다른 바깥쪽 엉덩이 통증 원인(골관절염·대퇴비구 충돌·관절순 병변, 허리 연관통)은 제외 대상으로 기술 | verified_in_fulltext |
| P3 (hip_osteoarthritis.C1) | SRC-PMID-31846019 · DOI 10.1001/jama.2019.19413 | Results | "the affected hip showed radiographic evidence of OA in 34% of cases" | 고관절/사타구니 통증으로 1차 진료를 받은 환자 중 34%가 방사선상 골관절염 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 둔근 힘줄병증은 바깥쪽 엉덩이 통증의 가장 흔한 원인 중 하나
2. P2: 허리 연관통도 같은 위치 통증을 만듦
3. P3: 고관절 통증 환자 중 방사선 골관절염은 34%
4. → 같은 영역의 3개 원인, 흔한 순서를 반영한 제시 순서를 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 바깥쪽 엉덩이 통증 1차 진료 코호트의 진단 분포

**반박 근거가 될 것**
- 바깥쪽 통증에서도 골관절염이 가장 흔하다는 자료

## 5. 미해결
- [ ] hip 영역을 앞(사타구니)/옆(대전자)으로 나누는 안 검토
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
