---
kb_id: KB-INF-INF-001
inference_id: INF-001
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [응급의학과, 호흡기내과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 흉막성(숨 쉴 때 아픈) 가슴통증 → 폐·근골격·심낭 3갈래 감별 묶음
hypothesis_ko: 옆가슴/앞가슴에 '숨 쉴 때 찌르는 통증'이 선택되면 폐렴·폐색전·근골격(늑간신경통 포함)·심낭염을 한 묶음으로 동시에 제시해야 하며, 어느 하나만 띄우면 놓침 위험이 있다.
targets:
  conditions: [community_acquired_pneumonia, pulmonary_embolism, intercostal_neuralgia]
  regions: [chest_lateral, chest_left, chest_right]
  symptoms: [pleuritic_pain]
  layer: organ
premises:
- {id: P1, from_claim: null, source_id: SRC-PMID-20660809, pmid: '20660809', doi: 10.1161/CIR.0b013e3181ec61df, location: Clinical history, quote: 'Pleuritic chest pain is consistent with a pulmonary condition, musculoskeletal disease, or pericarditis', summary_ko: 흉막성 가슴통증은 폐 질환·근골격 질환·심낭염과 부합, grounding: verified_in_fulltext}
- {id: P2, from_claim: community_acquired_pneumonia.C1, source_id: SRC-PMID-30115336, pmid: '30115336', doi: 10.1016/j.pop.2018.04.001, location: Diagnosis, quote: 'Additional symptoms frequently seen include fatigue, anorexia, and pleuritic chest pain', summary_ko: 급성 발열/오한과 기침이 있을 때 폐렴을 고려; 피로·식욕부진·흉막성 가슴통증이 흔히 동반, grounding: verified_in_fulltext}
- {id: P3, from_claim: pulmonary_embolism.C1, source_id: SRC-PMID-37207830, pmid: '37207830', doi: 10.1016/j.ihj.2023.05.007, location: 초록, quote: can present with non-specific signs and symptoms, summary_ko: 급성 폐색전증은 비특이적인 징후·증상으로 나타날 수 있어 진단이 간단하지 않음, grounding: verified_in_fulltext}
reasoning_chain_ko: [P1은 흉막성 통증 하나가 서로 다른 3개 장기계와 모두 부합한다고 말함, P2(폐렴)·P3(폐색전 비특이 증상)은 같은 증상이 폐 원인 카드들에 걸친다는 점을 보강, 따라서 3D 몸의 흉부 영역에서 pleuritic_pain 은 단일 카드 매칭이 아니라 '감별 묶음' 트리거로 다루는 것이 안전하다고 추론]
confidence: med
confidence_rationale_ko: P1이 직접 3갈래를 명시하지만 앱의 묶음 표시 방식(UX)은 출처에 없음
would_confirm_ko: [흉막성 통증 환자 코호트에서 최종 진단 분포(폐·근골격·심낭) 보고, 응급의학과 검토에서 묶음 제시가 놓침을 줄인다는 합의]
would_refute_ko: [묶음 제시가 과다 경고·불안만 늘리고 놓침 감소가 없다는 사용성 연구]
open_questions: [심낭염 카드가 KB에 없음 — 추가 필요]
---

# [추론] 흉막성(숨 쉴 때 아픈) 가슴통증 → 폐·근골격·심낭 3갈래 감별 묶음

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **med** — P1이 직접 3갈래를 명시하지만 앱의 묶음 표시 방식(UX)은 출처에 없음
- 대상 카드: community_acquired_pneumonia, pulmonary_embolism, intercostal_neuralgia · 대상 영역(3D): chest_lateral, chest_left, chest_right · 레이어: organ

## 1. 가설(추론 결론)
옆가슴/앞가슴에 '숨 쉴 때 찌르는 통증'이 선택되면 폐렴·폐색전·근골격(늑간신경통 포함)·심낭염을 한 묶음으로 동시에 제시해야 하며, 어느 하나만 띄우면 놓침 위험이 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 | SRC-PMID-20660809 · DOI 10.1161/CIR.0b013e3181ec61df | Clinical history | "Pleuritic chest pain is consistent with a pulmonary condition, musculoskeletal disease, or pericarditis" | 흉막성 가슴통증은 폐 질환·근골격 질환·심낭염과 부합 | verified_in_fulltext |
| P2 (community_acquired_pneumonia.C1) | SRC-PMID-30115336 · DOI 10.1016/j.pop.2018.04.001 | Diagnosis | "Additional symptoms frequently seen include fatigue, anorexia, and pleuritic chest pain" | 급성 발열/오한과 기침이 있을 때 폐렴을 고려; 피로·식욕부진·흉막성 가슴통증이 흔히 동반 | verified_in_fulltext |
| P3 (pulmonary_embolism.C1) | SRC-PMID-37207830 · DOI 10.1016/j.ihj.2023.05.007 | 초록 | "can present with non-specific signs and symptoms" | 급성 폐색전증은 비특이적인 징후·증상으로 나타날 수 있어 진단이 간단하지 않음 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1은 흉막성 통증 하나가 서로 다른 3개 장기계와 모두 부합한다고 말함
2. P2(폐렴)·P3(폐색전 비특이 증상)은 같은 증상이 폐 원인 카드들에 걸친다는 점을 보강
3. 따라서 3D 몸의 흉부 영역에서 pleuritic_pain 은 단일 카드 매칭이 아니라 '감별 묶음' 트리거로 다루는 것이 안전하다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 흉막성 통증 환자 코호트에서 최종 진단 분포(폐·근골격·심낭) 보고
- 응급의학과 검토에서 묶음 제시가 놓침을 줄인다는 합의

**반박 근거가 될 것**
- 묶음 제시가 과다 경고·불안만 늘리고 놓침 감소가 없다는 사용성 연구

## 5. 미해결
- [ ] 심낭염 카드가 KB에 없음 — 추가 필요
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
