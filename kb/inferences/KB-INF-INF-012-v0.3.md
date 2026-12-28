---
kb_id: KB-INF-INF-012
inference_id: INF-012
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [해부학, 정형외과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: layer_mapping
title_ko: 앞발 하위 영역 분할 — 엄지발가락 관절(통풍) vs 3번째 발가락 사이(모턴 신경종)
hypothesis_ko: 3D 모델의 foot_forefoot_toes 를 '제1중족지관절'과 '2–4 지간(발가락 사이)'으로 나누면 통풍과 모턴 신경종을 위치만으로 상당 부분 가를 수 있다.
targets:
  conditions: [gout_acute_flare, morton_neuroma]
  regions: [foot_forefoot_toes]
  symptoms: []
  layer: msk
premises:
- {id: P1, from_claim: gout_acute_flare.C10, source_id: SRC-PMID-37491293, pmid: '37491293', doi: 10.1186/s13075-023-03098-4, location: Introduction, quote: 'typically affecting the lower extremities, especially the first metatarsophalangeal joint of the foot', summary_ko: '통풍은 간헐적 급성 발작으로 시작하며 주로 하지, 특히 엄지발가락 관절(제1중족지관절)을 침범', grounding: verified_in_fulltext}
- {id: P2, from_claim: morton_neuroma.C1, source_id: SRC-PMID-30809275, pmid: '30809275', doi: 10.1186/s13047-019-0320-7, location: Background, quote: 'most commonly occurring in the third web space, followed by the second and then the fourth', summary_ko: 모턴 신경종은 총족저지신경의 압박 신경병증으로 셋째 발가락 사이에 가장 흔하고 다음이 둘째·넷째, grounding: verified_in_fulltext}
- {id: P3, from_claim: morton_neuroma.C3, source_id: SRC-PMID-38334217, pmid: '38334217', doi: 10.1002/14651858.CD014687.pub2, location: 초록, quote: 'Symptoms include burning or shooting pain in the webspace that extends to the toes, or the sensation of walking on a pebble', summary_ko: '증상: 발가락 사이에서 발가락으로 뻗치는 타는 듯한/찌르는 통증, 조약돌 위를 걷는 느낌', grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 통풍은 특히 제1중족지관절', 'P2: 모턴 신경종은 셋째 지간이 가장 흔함', 'P3: 모턴 통증은 타는 듯·조약돌 느낌(양상도 다름)', → 현재 한 덩어리 영역을 둘로 나누면 감별 정보가 늘어난다고 추론]
confidence: high
confidence_rationale_ko: 위치 전제가 직접적; 하위 영역 신설은 데이터 모델 변경이라 해부학자 확인 필요
would_confirm_ko: [해부학자 검토 + 사용자 테스트에서 정확한 지점 선택 가능 확인]
would_refute_ko: [사용자가 모바일 3D에서 지간을 정확히 못 고른다는 사용성 자료]
open_questions: []
---

# [추론] 앞발 하위 영역 분할 — 엄지발가락 관절(통풍) vs 3번째 발가락 사이(모턴 신경종)

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `layer_mapping` · 신뢰도(AI 자체 평가): **high** — 위치 전제가 직접적; 하위 영역 신설은 데이터 모델 변경이라 해부학자 확인 필요
- 대상 카드: gout_acute_flare, morton_neuroma · 대상 영역(3D): foot_forefoot_toes · 레이어: msk

## 1. 가설(추론 결론)
3D 모델의 foot_forefoot_toes 를 '제1중족지관절'과 '2–4 지간(발가락 사이)'으로 나누면 통풍과 모턴 신경종을 위치만으로 상당 부분 가를 수 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (gout_acute_flare.C10) | SRC-PMID-37491293 · DOI 10.1186/s13075-023-03098-4 | Introduction | "typically affecting the lower extremities, especially the first metatarsophalangeal joint of the foot" | 통풍은 간헐적 급성 발작으로 시작하며 주로 하지, 특히 엄지발가락 관절(제1중족지관절)을 침범 | verified_in_fulltext |
| P2 (morton_neuroma.C1) | SRC-PMID-30809275 · DOI 10.1186/s13047-019-0320-7 | Background | "most commonly occurring in the third web space, followed by the second and then the fourth" | 모턴 신경종은 총족저지신경의 압박 신경병증으로 셋째 발가락 사이에 가장 흔하고 다음이 둘째·넷째 | verified_in_fulltext |
| P3 (morton_neuroma.C3) | SRC-PMID-38334217 · DOI 10.1002/14651858.CD014687.pub2 | 초록 | "Symptoms include burning or shooting pain in the webspace that extends to the toes, or the sensation of walking on a pebble" | 증상: 발가락 사이에서 발가락으로 뻗치는 타는 듯한/찌르는 통증, 조약돌 위를 걷는 느낌 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 통풍은 특히 제1중족지관절
2. P2: 모턴 신경종은 셋째 지간이 가장 흔함
3. P3: 모턴 통증은 타는 듯·조약돌 느낌(양상도 다름)
4. → 현재 한 덩어리 영역을 둘로 나누면 감별 정보가 늘어난다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 해부학자 검토 + 사용자 테스트에서 정확한 지점 선택 가능 확인

**반박 근거가 될 것**
- 사용자가 모바일 3D에서 지간을 정확히 못 고른다는 사용성 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
