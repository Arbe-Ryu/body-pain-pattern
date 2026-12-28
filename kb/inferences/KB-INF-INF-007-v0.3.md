---
kb_id: KB-INF-INF-007
inference_id: INF-007
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [산부인과, 소화기내과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 만성 골반통 + 장 증상 → 자궁내막증과 과민성장증후군 겹침
hypothesis_ko: 가임기 여성이 하복부 통증 + 배변 시 통증/배변 습관 변화를 고르면 과민성장증후군만이 아니라 자궁내막증도 함께 제시해야 한다(서로 오인 가능).
targets:
  conditions: [endometriosis, irritable_bowel_syndrome]
  regions: [abd9_hypogastric, abd_diffuse]
  symptoms: [pain_on_defecation, bowel_habit_change, dysmenorrhea]
  layer: organ
premises:
- {id: P1, from_claim: endometriosis.C4, source_id: SRC-PMID-30254991, pmid: '30254991', doi: 10.5468/ogs.2018.61.5.553, location: Diagnosis, quote: 'dyschezia, dysuria, hematuria and rectal bleeding, and shoulder pain in reproductive age', summary_ko: '주기적인 배변통·배뇨통·혈뇨·직장출혈, 가임기 어깨 통증 같은 비부인과 증상도 의심 단서', grounding: verified_in_fulltext}
- {id: P2, from_claim: irritable_bowel_syndrome.C3, source_id: SRC-PMID-29605976, pmid: '29605976', doi: 10.5056/jnm17145, location: Introduction, quote: The hallmark of IBS is recurrent abdominal pain accompanying a change in bowel habits, summary_ko: IBS의 특징은 배변 습관 변화를 동반한 반복성 복통(복통 부위는 특정되지 않음), grounding: verified_in_fulltext}
- {id: P3, from_claim: endometriosis.C3, source_id: SRC-PMID-30254991, pmid: '30254991', doi: 10.5468/ogs.2018.61.5.553, location: Diagnosis, quote: 'dysmenorrhea, non-cyclic pelvic pain, dyspareunia, infertility and fatigue', summary_ko: 월경통·비주기성 골반통·성교통·불임·피로가 있으면 자궁내막증을 의심, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 자궁내막증은 배변통(dyschezia)·직장 출혈 등 장 증상을 보일 수 있음', 'P2: IBS의 핵심은 배변 습관 변화를 동반한 반복 복통', 'P3: 자궁내막증의 비주기성 골반통', → 증상 집합이 겹치므로 둘 중 하나만 제시하면 진단 지연 가능성이 있다고 추론]
confidence: med
confidence_rationale_ko: 증상 겹침은 직접 근거, '진단 지연' 부분은 이 KB 출처에 없음
would_confirm_ko: [자궁내막증 진단 전 IBS 오진 비율 연구]
would_refute_ko: [증상 패턴(월경 주기 연관)으로 쉽게 구분된다는 자료]
open_questions: []
---

# [추론] 만성 골반통 + 장 증상 → 자궁내막증과 과민성장증후군 겹침

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **med** — 증상 겹침은 직접 근거, '진단 지연' 부분은 이 KB 출처에 없음
- 대상 카드: endometriosis, irritable_bowel_syndrome · 대상 영역(3D): abd9_hypogastric, abd_diffuse · 레이어: organ

## 1. 가설(추론 결론)
가임기 여성이 하복부 통증 + 배변 시 통증/배변 습관 변화를 고르면 과민성장증후군만이 아니라 자궁내막증도 함께 제시해야 한다(서로 오인 가능).

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (endometriosis.C4) | SRC-PMID-30254991 · DOI 10.5468/ogs.2018.61.5.553 | Diagnosis | "dyschezia, dysuria, hematuria and rectal bleeding, and shoulder pain in reproductive age" | 주기적인 배변통·배뇨통·혈뇨·직장출혈, 가임기 어깨 통증 같은 비부인과 증상도 의심 단서 | verified_in_fulltext |
| P2 (irritable_bowel_syndrome.C3) | SRC-PMID-29605976 · DOI 10.5056/jnm17145 | Introduction | "The hallmark of IBS is recurrent abdominal pain accompanying a change in bowel habits" | IBS의 특징은 배변 습관 변화를 동반한 반복성 복통(복통 부위는 특정되지 않음) | verified_in_fulltext |
| P3 (endometriosis.C3) | SRC-PMID-30254991 · DOI 10.5468/ogs.2018.61.5.553 | Diagnosis | "dysmenorrhea, non-cyclic pelvic pain, dyspareunia, infertility and fatigue" | 월경통·비주기성 골반통·성교통·불임·피로가 있으면 자궁내막증을 의심 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 자궁내막증은 배변통(dyschezia)·직장 출혈 등 장 증상을 보일 수 있음
2. P2: IBS의 핵심은 배변 습관 변화를 동반한 반복 복통
3. P3: 자궁내막증의 비주기성 골반통
4. → 증상 집합이 겹치므로 둘 중 하나만 제시하면 진단 지연 가능성이 있다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 자궁내막증 진단 전 IBS 오진 비율 연구

**반박 근거가 될 것**
- 증상 패턴(월경 주기 연관)으로 쉽게 구분된다는 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
