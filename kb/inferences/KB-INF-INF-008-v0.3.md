---
kb_id: KB-INF-INF-008
inference_id: INF-008
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [소화기내과, 산부인과, 정형외과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: referred_pain
title_ko: 오른쪽 어깨 통증의 복부·골반 기원 가능성
hypothesis_ko: 외상·운동 제한 없는 오른쪽 어깨 통증에서 식후 윗배 통증(담석) 또는 월경 연관 골반통(자궁내막증)이 함께 있으면 어깨 근골격 카드보다 연관통 원인을 먼저 묻는 것이 타당할 수 있다.
targets:
  conditions: [gallstone_biliary_colic, endometriosis, rotator_cuff_disease]
  regions: [shoulder, abd9_right_hypochondriac, abd9_hypogastric]
  symptoms: [radiation_shoulder]
  layer: organ
premises:
- {id: P1, from_claim: gallstone_biliary_colic.C7, source_id: SRC-PMID-42983363, pmid: '42983363', doi: 10.1186/s12893-026-04087-5, location: Introduction, quote: with pain that may radiate to the back or right shoulder, summary_ko: 통증은 등 또는 오른쪽 어깨로 뻗칠 수 있음, grounding: verified_in_fulltext}
- {id: P2, from_claim: endometriosis.C4, source_id: SRC-PMID-30254991, pmid: '30254991', doi: 10.5468/ogs.2018.61.5.553, location: Diagnosis, quote: 'dyschezia, dysuria, hematuria and rectal bleeding, and shoulder pain in reproductive age', summary_ko: '주기적인 배변통·배뇨통·혈뇨·직장출혈, 가임기 어깨 통증 같은 비부인과 증상도 의심 단서', grounding: verified_in_fulltext}
- {id: P3, from_claim: rotator_cuff_disease.C1, source_id: SRC-PMID-39702033, pmid: '39702033', doi: 10.1186/s12891-024-08144-z, location: Introduction, quote: Approximately two thirds of these patients have rotator cuff injuries, summary_ko: 1차 진료 어깨 통증 환자의 약 2/3가 회전근개 손상, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 담석 산통은 오른쪽 어깨로 뻗칠 수 있음', 'P2: 자궁내막증은 가임기에 어깨 통증을 보일 수 있음', 'P3: 그러나 어깨 통증의 다수(약 2/3)는 회전근개 원인', → 사전확률은 근골격이 높으므로 '동반 복부/골반 증상이 있을 때만' 연관통 질문을 띄우는 조건부 규칙을 추론]
confidence: low
confidence_rationale_ko: 연관통 문장은 있으나 빈도·동반 조건의 판별력 근거 없음
would_confirm_ko: [어깨 통증 1차 진료 환자 중 복부 기원 비율 자료]
would_refute_ko: [연관 어깨통 단독 호소가 극히 드물다는 자료]
open_questions: [자궁내막증 어깨통의 좌우(오른쪽 우세 여부) 출처 없음]
---

# [추론] 오른쪽 어깨 통증의 복부·골반 기원 가능성

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `referred_pain` · 신뢰도(AI 자체 평가): **low** — 연관통 문장은 있으나 빈도·동반 조건의 판별력 근거 없음
- 대상 카드: gallstone_biliary_colic, endometriosis, rotator_cuff_disease · 대상 영역(3D): shoulder, abd9_right_hypochondriac, abd9_hypogastric · 레이어: organ

## 1. 가설(추론 결론)
외상·운동 제한 없는 오른쪽 어깨 통증에서 식후 윗배 통증(담석) 또는 월경 연관 골반통(자궁내막증)이 함께 있으면 어깨 근골격 카드보다 연관통 원인을 먼저 묻는 것이 타당할 수 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (gallstone_biliary_colic.C7) | SRC-PMID-42983363 · DOI 10.1186/s12893-026-04087-5 | Introduction | "with pain that may radiate to the back or right shoulder" | 통증은 등 또는 오른쪽 어깨로 뻗칠 수 있음 | verified_in_fulltext |
| P2 (endometriosis.C4) | SRC-PMID-30254991 · DOI 10.5468/ogs.2018.61.5.553 | Diagnosis | "dyschezia, dysuria, hematuria and rectal bleeding, and shoulder pain in reproductive age" | 주기적인 배변통·배뇨통·혈뇨·직장출혈, 가임기 어깨 통증 같은 비부인과 증상도 의심 단서 | verified_in_fulltext |
| P3 (rotator_cuff_disease.C1) | SRC-PMID-39702033 · DOI 10.1186/s12891-024-08144-z | Introduction | "Approximately two thirds of these patients have rotator cuff injuries" | 1차 진료 어깨 통증 환자의 약 2/3가 회전근개 손상 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 담석 산통은 오른쪽 어깨로 뻗칠 수 있음
2. P2: 자궁내막증은 가임기에 어깨 통증을 보일 수 있음
3. P3: 그러나 어깨 통증의 다수(약 2/3)는 회전근개 원인
4. → 사전확률은 근골격이 높으므로 '동반 복부/골반 증상이 있을 때만' 연관통 질문을 띄우는 조건부 규칙을 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 어깨 통증 1차 진료 환자 중 복부 기원 비율 자료

**반박 근거가 될 것**
- 연관 어깨통 단독 호소가 극히 드물다는 자료

## 5. 미해결
- [ ] 자궁내막증 어깨통의 좌우(오른쪽 우세 여부) 출처 없음
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
