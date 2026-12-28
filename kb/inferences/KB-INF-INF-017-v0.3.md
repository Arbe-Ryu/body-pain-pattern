---
kb_id: KB-INF-INF-017
inference_id: INF-017
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [산부인과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: symptom_cluster
title_ko: 월경 주기와 겹치는 허리·허벅지 통증 → 월경통 연관통 질문
hypothesis_ko: 가임기 여성이 허리·허벅지 통증을 고를 때 '생리 직전·중에만 심해지나'를 물으면 월경통(1차/2차) 연관통을 근골격 원인과 나눌 수 있다.
targets:
  conditions: [primary_dysmenorrhea, endometriosis, nonspecific_low_back_pain]
  regions: [back_lumbar, thigh, abd9_hypogastric]
  symptoms: [dysmenorrhea]
  layer: organ
premises:
- {id: P1, from_claim: primary_dysmenorrhea.C3, source_id: SRC-PMID-32559803, pmid: '32559803', doi: 10.1055/s-0040-1712131, location: Introduction, quote: Primary dysmenorrhea is defined as colic pain in the suprapubic region with irradiation to the lumbar and thighs, summary_ko: 원발성 월경통은 월경 직전·중에 치골 위(하복부)의 쥐어짜는 통증이 허리·허벅지로 뻗치는 것으로 정의, grounding: verified_in_fulltext}
- {id: P2, from_claim: primary_dysmenorrhea.C4, source_id: SRC-PMID-20184717, pmid: '20184717', doi: 10.1186/1746-1340-18-3, location: Dysmenorrhea, quote: Secondary dysmenorrhea is painful menstruation associated with a pelvic pathology like endometriosis, summary_ko: 이차성 월경통은 자궁내막증 같은 골반 질환과 연관된 월경통, grounding: verified_in_fulltext}
- {id: P3, from_claim: endometriosis.C3, source_id: SRC-PMID-30254991, pmid: '30254991', doi: 10.5468/ogs.2018.61.5.553, location: Diagnosis, quote: 'dysmenorrhea, non-cyclic pelvic pain, dyspareunia, infertility and fatigue', summary_ko: 월경통·비주기성 골반통·성교통·불임·피로가 있으면 자궁내막증을 의심, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 1차 월경통은 치골 위 산통이 허리·허벅지로 뻗침', 'P2: 2차 월경통은 자궁내막증 등 골반 질환 연관', 'P3: 자궁내막증은 월경통·비주기 골반통', → 허리 영역 카드에 '월경 주기 연관' 질문을 붙이는 것이 타당하다고 추론]
confidence: med
confidence_rationale_ko: 방사 부위 문장이 직접적; 질문의 감별력은 근거 없음
would_confirm_ko: [월경 연관 요통 비율 자료]
would_refute_ko: [월경 주기 연관 질문이 허리통증 원인 감별에 유의한 차이를 만들지 못한다는 자료]
open_questions: []
---

# [추론] 월경 주기와 겹치는 허리·허벅지 통증 → 월경통 연관통 질문

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `symptom_cluster` · 신뢰도(AI 자체 평가): **med** — 방사 부위 문장이 직접적; 질문의 감별력은 근거 없음
- 대상 카드: primary_dysmenorrhea, endometriosis, nonspecific_low_back_pain · 대상 영역(3D): back_lumbar, thigh, abd9_hypogastric · 레이어: organ

## 1. 가설(추론 결론)
가임기 여성이 허리·허벅지 통증을 고를 때 '생리 직전·중에만 심해지나'를 물으면 월경통(1차/2차) 연관통을 근골격 원인과 나눌 수 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (primary_dysmenorrhea.C3) | SRC-PMID-32559803 · DOI 10.1055/s-0040-1712131 | Introduction | "Primary dysmenorrhea is defined as colic pain in the suprapubic region with irradiation to the lumbar and thighs" | 원발성 월경통은 월경 직전·중에 치골 위(하복부)의 쥐어짜는 통증이 허리·허벅지로 뻗치는 것으로 정의 | verified_in_fulltext |
| P2 (primary_dysmenorrhea.C4) | SRC-PMID-20184717 · DOI 10.1186/1746-1340-18-3 | Dysmenorrhea | "Secondary dysmenorrhea is painful menstruation associated with a pelvic pathology like endometriosis" | 이차성 월경통은 자궁내막증 같은 골반 질환과 연관된 월경통 | verified_in_fulltext |
| P3 (endometriosis.C3) | SRC-PMID-30254991 · DOI 10.5468/ogs.2018.61.5.553 | Diagnosis | "dysmenorrhea, non-cyclic pelvic pain, dyspareunia, infertility and fatigue" | 월경통·비주기성 골반통·성교통·불임·피로가 있으면 자궁내막증을 의심 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 1차 월경통은 치골 위 산통이 허리·허벅지로 뻗침
2. P2: 2차 월경통은 자궁내막증 등 골반 질환 연관
3. P3: 자궁내막증은 월경통·비주기 골반통
4. → 허리 영역 카드에 '월경 주기 연관' 질문을 붙이는 것이 타당하다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 월경 연관 요통 비율 자료

**반박 근거가 될 것**
- 월경 주기 연관 질문이 허리통증 원인 감별에 유의한 차이를 만들지 못한다는 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
