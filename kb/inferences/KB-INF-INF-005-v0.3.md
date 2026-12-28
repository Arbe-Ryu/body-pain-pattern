---
kb_id: KB-INF-INF-005
inference_id: INF-005
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [혈관외과, 정형외과, 신경외과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 다리 파행 — 자세 의존(요추관 협착) vs 휴식 의존(말초동맥질환)
hypothesis_ko: '''걸으면 다리가 아프다''는 사용자에게 ''멈춰 서기만 해도 나아지나, 앉거나 숙여야 나아지나''를 묻는 한 문항이 요추관 협착증과 말초동맥질환을 가르는 핵심 질문이 될 수 있다.'
targets:
  conditions: [lumbar_spinal_stenosis, peripheral_artery_disease]
  regions: [lower_leg_calf, leg_posterior_radiating, back_sacral_buttock]
  symptoms: [claudication]
  layer: msk
premises:
- {id: P1, from_claim: lumbar_spinal_stenosis.C2, source_id: SRC-PMID-26727925, pmid: '26727925', doi: 10.1136/bmj.h6234, location: 초록, quote: 'often exacerbated by standing, walking, or lumbar extension and relieved by forward flexion, sitting, or recumbency', summary_ko: 서기·걷기·허리 펴기로 악화되고 앞으로 숙이기·앉기·눕기로 호전, grounding: verified_in_fulltext}
- {id: P2, from_claim: lumbar_spinal_stenosis.C4, source_id: SRC-PMID-20227646, pmid: '20227646', doi: 10.1016/j.berh.2009.11.001, location: Clinical presentation, quote: A key feature of neurogenic claudication is its relationship to the patient's posture where lumbar extension increases and flexion decreases pain, summary_ko: '핵심 특징은 자세와의 관계: 허리를 펴면 통증 증가, 굽히면 감소', grounding: verified_in_fulltext}
- {id: P3, from_claim: peripheral_artery_disease.C1, source_id: SRC-PMID-34315230, pmid: '34315230', doi: 10.1161/CIR.0000000000001005, location: Clinical presentation, quote: 'Only 10% to 30% have typical intermittent claudication (ie, exertional calf pain resolving within 10 minutes of rest)', summary_ko: '전형적 간헐적 파행(운동 시 종아리 통증, 휴식 10분 내 소실)은 10–30%에서만 나타남', grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1·P2: 신경성 파행은 서기·허리 펴기로 악화, 숙이기·앉기로 호전(자세 의존)', 'P3: 혈관성 파행은 운동 시 종아리 통증이 휴식 10분 내 소실(자세 언급 없음)', '→ ''서 있기만 해도 나아짐'' = 혈관성, ''앉거나 숙여야 나아짐'' = 신경성이라는 감별 질문을 추론']
confidence: med
confidence_rationale_ko: 교과서적 구분과 일치하지만 이 KB 출처들은 두 질환을 직접 비교하지 않음. PAD의 전형 파행은 10–30%뿐(P3)
would_confirm_ko: [두 질환 비교 진단정확도 연구(자세 질문의 민감도·특이도)]
would_refute_ko: [두 질환 동반이 흔해 단일 질문의 감별력이 낮다는 자료]
open_questions: []
---

# [추론] 다리 파행 — 자세 의존(요추관 협착) vs 휴식 의존(말초동맥질환)

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **med** — 교과서적 구분과 일치하지만 이 KB 출처들은 두 질환을 직접 비교하지 않음. PAD의 전형 파행은 10–30%뿐(P3)
- 대상 카드: lumbar_spinal_stenosis, peripheral_artery_disease · 대상 영역(3D): lower_leg_calf, leg_posterior_radiating, back_sacral_buttock · 레이어: msk

## 1. 가설(추론 결론)
'걸으면 다리가 아프다'는 사용자에게 '멈춰 서기만 해도 나아지나, 앉거나 숙여야 나아지나'를 묻는 한 문항이 요추관 협착증과 말초동맥질환을 가르는 핵심 질문이 될 수 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (lumbar_spinal_stenosis.C2) | SRC-PMID-26727925 · DOI 10.1136/bmj.h6234 | 초록 | "often exacerbated by standing, walking, or lumbar extension and relieved by forward flexion, sitting, or recumbency" | 서기·걷기·허리 펴기로 악화되고 앞으로 숙이기·앉기·눕기로 호전 | verified_in_fulltext |
| P2 (lumbar_spinal_stenosis.C4) | SRC-PMID-20227646 · DOI 10.1016/j.berh.2009.11.001 | Clinical presentation | "A key feature of neurogenic claudication is its relationship to the patient's posture where lumbar extension increases and flexion decreases pain" | 핵심 특징은 자세와의 관계: 허리를 펴면 통증 증가, 굽히면 감소 | verified_in_fulltext |
| P3 (peripheral_artery_disease.C1) | SRC-PMID-34315230 · DOI 10.1161/CIR.0000000000001005 | Clinical presentation | "Only 10% to 30% have typical intermittent claudication (ie, exertional calf pain resolving within 10 minutes of rest)" | 전형적 간헐적 파행(운동 시 종아리 통증, 휴식 10분 내 소실)은 10–30%에서만 나타남 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1·P2: 신경성 파행은 서기·허리 펴기로 악화, 숙이기·앉기로 호전(자세 의존)
2. P3: 혈관성 파행은 운동 시 종아리 통증이 휴식 10분 내 소실(자세 언급 없음)
3. → '서 있기만 해도 나아짐' = 혈관성, '앉거나 숙여야 나아짐' = 신경성이라는 감별 질문을 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 두 질환 비교 진단정확도 연구(자세 질문의 민감도·특이도)

**반박 근거가 될 것**
- 두 질환 동반이 흔해 단일 질문의 감별력이 낮다는 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
