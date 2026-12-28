---
kb_id: KB-INF-INF-013
inference_id: INF-013
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [류마티스내과, 정형외과, 재활의학과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 허리통증 3분기 — 젊은 나이·운동 시 호전(축성 척추관절염) / 걷기·서기 악화(협착증) / 그 외(비특이)
hypothesis_ko: 허리·엉덩이 통증에서 (1) 45세 이전 시작·3개월 이상·운동 시 호전·야간통 → 축성 척추관절염 류마티스 의뢰 후보, (2) 서기·걷기 악화 + 숙이면 호전 → 요추관 협착증, (3) 그 외 → 비특이 요통으로 나누는 질문 흐름을 추론.
targets:
  conditions: [axial_spondyloarthritis, lumbar_spinal_stenosis, nonspecific_low_back_pain]
  regions: [back_lumbar, back_sacral_buttock]
  symptoms: [night_pain, morning_stiffness, claudication]
  layer: msk
premises:
- {id: P1, from_claim: axial_spondyloarthritis.C2, source_id: SRC-PMID-33105312, pmid: '33105312', doi: 10.1097/RHU.0000000000001575, location: Clinical manifestations, quote: Patients with axSpA commonly present with back pain that starts before 45 years of age, summary_ko: 45세 이전에 시작하는 허리통증이 흔하며 만성(>3개월)·서서히 시작·운동 시 호전·야간 발생·휴식 시 호전 없음이 특징, grounding: verified_in_fulltext}
- {id: P2, from_claim: lumbar_spinal_stenosis.C2, source_id: SRC-PMID-26727925, pmid: '26727925', doi: 10.1136/bmj.h6234, location: 초록, quote: 'often exacerbated by standing, walking, or lumbar extension and relieved by forward flexion, sitting, or recumbency', summary_ko: 서기·걷기·허리 펴기로 악화되고 앞으로 숙이기·앉기·눕기로 호전, grounding: verified_in_fulltext}
- {id: P3, from_claim: nonspecific_low_back_pain.C4, source_id: SRC-PMID-38407016, pmid: '38407016', doi: 10.23736/S1973-9087.24.08352-7, location: Definition, quote: LBP may be accompanied by pain into one or both buttocks and/or legs, summary_ko: 허리통증은 한쪽 또는 양쪽 엉덩이·다리 통증을 동반할 수 있음, grounding: verified_in_fulltext}
- {id: P4, from_claim: axial_spondyloarthritis.C3, source_id: SRC-PMID-33105312, pmid: '33105312', doi: 10.1097/RHU.0000000000001575, location: Diagnosis, quote: 'Spondyloarthritis features include alternating buttock pain, dactylitis, asymmetrical arthritis', summary_ko: 척추관절염 특징에 번갈아 나타나는 엉덩이 통증·지염·비대칭 관절염 등이 포함, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 축성 척추관절염은 45세 이전·운동 시 호전·야간통', 'P2: 협착증은 서기·걷기 악화, 숙이기·앉기 호전', 'P3: 비특이 요통도 엉덩이·다리로 뻗칠 수 있어 위치만으로 구분 불가', 'P4: 번갈아 나타나는 엉덩이 통증은 척추관절염 특징', → 위치가 같으므로 시간·활동 반응 질문으로 분기해야 한다고 추론]
confidence: med
confidence_rationale_ko: 각 특징은 직접 근거, 세 갈래 분기의 진단 성능은 근거 없음
would_confirm_ko: [질문 흐름의 류마티스 의뢰 적중률 연구]
would_refute_ko: [염증성 요통 기준의 특이도가 낮아 과다 의뢰된다는 자료]
open_questions: []
---

# [추론] 허리통증 3분기 — 젊은 나이·운동 시 호전(축성 척추관절염) / 걷기·서기 악화(협착증) / 그 외(비특이)

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **med** — 각 특징은 직접 근거, 세 갈래 분기의 진단 성능은 근거 없음
- 대상 카드: axial_spondyloarthritis, lumbar_spinal_stenosis, nonspecific_low_back_pain · 대상 영역(3D): back_lumbar, back_sacral_buttock · 레이어: msk

## 1. 가설(추론 결론)
허리·엉덩이 통증에서 (1) 45세 이전 시작·3개월 이상·운동 시 호전·야간통 → 축성 척추관절염 류마티스 의뢰 후보, (2) 서기·걷기 악화 + 숙이면 호전 → 요추관 협착증, (3) 그 외 → 비특이 요통으로 나누는 질문 흐름을 추론.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (axial_spondyloarthritis.C2) | SRC-PMID-33105312 · DOI 10.1097/RHU.0000000000001575 | Clinical manifestations | "Patients with axSpA commonly present with back pain that starts before 45 years of age" | 45세 이전에 시작하는 허리통증이 흔하며 만성(>3개월)·서서히 시작·운동 시 호전·야간 발생·휴식 시 호전 없음이 특징 | verified_in_fulltext |
| P2 (lumbar_spinal_stenosis.C2) | SRC-PMID-26727925 · DOI 10.1136/bmj.h6234 | 초록 | "often exacerbated by standing, walking, or lumbar extension and relieved by forward flexion, sitting, or recumbency" | 서기·걷기·허리 펴기로 악화되고 앞으로 숙이기·앉기·눕기로 호전 | verified_in_fulltext |
| P3 (nonspecific_low_back_pain.C4) | SRC-PMID-38407016 · DOI 10.23736/S1973-9087.24.08352-7 | Definition | "LBP may be accompanied by pain into one or both buttocks and/or legs" | 허리통증은 한쪽 또는 양쪽 엉덩이·다리 통증을 동반할 수 있음 | verified_in_fulltext |
| P4 (axial_spondyloarthritis.C3) | SRC-PMID-33105312 · DOI 10.1097/RHU.0000000000001575 | Diagnosis | "Spondyloarthritis features include alternating buttock pain, dactylitis, asymmetrical arthritis" | 척추관절염 특징에 번갈아 나타나는 엉덩이 통증·지염·비대칭 관절염 등이 포함 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 축성 척추관절염은 45세 이전·운동 시 호전·야간통
2. P2: 협착증은 서기·걷기 악화, 숙이기·앉기 호전
3. P3: 비특이 요통도 엉덩이·다리로 뻗칠 수 있어 위치만으로 구분 불가
4. P4: 번갈아 나타나는 엉덩이 통증은 척추관절염 특징
5. → 위치가 같으므로 시간·활동 반응 질문으로 분기해야 한다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 질문 흐름의 류마티스 의뢰 적중률 연구

**반박 근거가 될 것**
- 염증성 요통 기준의 특이도가 낮아 과다 의뢰된다는 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
