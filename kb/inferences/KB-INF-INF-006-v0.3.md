---
kb_id: KB-INF-INF-006
inference_id: INF-006
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [류마티스내과, 정형외과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 무릎·발목처럼 큰 관절의 발적 없는 심한 붓기 → 통풍 가능성을 지우지 말고, 열이 있으면 화농성 관절염 우선
hypothesis_ko: 큰 관절(무릎·발목)에서 '빨갛지 않다'는 이유로 통풍 후보를 제외하면 안 되며, 발열이 동반되면 화농성 관절염 규칙(RF-JOINT-HOT)이 통풍 안내보다 앞서야 한다.
targets:
  conditions: [gout_acute_flare, septic_arthritis]
  regions: [knee, ankle]
  symptoms: [joint_swelling, joint_redness_warmth, fever]
  layer: msk
premises:
- {id: P1, from_claim: gout_acute_flare.C13, source_id: SRC-PMID-28748116, pmid: '28748116', doi: 10.1016/j.jare.2017.04.008, location: Clinical features, quote: 'In large joints such as knees and ankles, skin signs are infrequent, but swelling and pain can be intense', summary_ko: 무릎·발목 같은 큰 관절에서는 피부 징후(발적)가 드물지만 붓기와 통증은 심할 수 있음, grounding: verified_in_fulltext}
- {id: P2, from_claim: septic_arthritis.C3, source_id: SRC-PMID-37249986, pmid: '37249986', doi: 10.3389/fcimb.2023.1193645, location: Epidemiology, quote: the knee is the most common site of infection (affecting almost half of all cases), summary_ko: 무릎이 가장 흔한 감염 부위(거의 절반), grounding: verified_in_fulltext}
- {id: P3, from_claim: septic_arthritis.C1, source_id: SRC-PMID-37919201, pmid: '37919201', doi: 10.1016/j.eimce.2023.07.007, location: 초록, quote: is a medical emergency because of the risk of joint destruction and subsequent sequelae, summary_ko: 화농성 관절염은 관절 파괴·후유증 위험 때문에 의학적 응급이며 진단에는 높은 의심이 필요, grounding: verified_in_abstract}
reasoning_chain_ko: ['P1: 큰 관절 통풍은 피부 징후(발적)가 드물지만 붓기·통증은 심할 수 있음', 'P2: 화농성 관절염은 무릎이 가장 흔한 부위', 'P3: 화농성 관절염은 관절 파괴 위험이 있는 응급', '→ 같은 무릎에서 두 질환이 겹치고, 발적 유무로는 구분 불가 → 우선순위는 응급 쪽(감염)으로 둬야 한다고 추론']
confidence: high
confidence_rationale_ko: 세 전제 모두 직접적이며 결론은 '응급 우선'이라는 기존 안전 원칙과 일치
would_confirm_ko: [류마티스·정형외과 검토 합의, 급성 단관절염 감별 지침의 동일 권고]
would_refute_ko: [발적 유무가 통풍·감염 감별에 유의한 정보라는 진단정확도 자료]
open_questions: []
---

# [추론] 무릎·발목처럼 큰 관절의 발적 없는 심한 붓기 → 통풍 가능성을 지우지 말고, 열이 있으면 화농성 관절염 우선

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **high** — 세 전제 모두 직접적이며 결론은 '응급 우선'이라는 기존 안전 원칙과 일치
- 대상 카드: gout_acute_flare, septic_arthritis · 대상 영역(3D): knee, ankle · 레이어: msk

## 1. 가설(추론 결론)
큰 관절(무릎·발목)에서 '빨갛지 않다'는 이유로 통풍 후보를 제외하면 안 되며, 발열이 동반되면 화농성 관절염 규칙(RF-JOINT-HOT)이 통풍 안내보다 앞서야 한다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (gout_acute_flare.C13) | SRC-PMID-28748116 · DOI 10.1016/j.jare.2017.04.008 | Clinical features | "In large joints such as knees and ankles, skin signs are infrequent, but swelling and pain can be intense" | 무릎·발목 같은 큰 관절에서는 피부 징후(발적)가 드물지만 붓기와 통증은 심할 수 있음 | verified_in_fulltext |
| P2 (septic_arthritis.C3) | SRC-PMID-37249986 · DOI 10.3389/fcimb.2023.1193645 | Epidemiology | "the knee is the most common site of infection (affecting almost half of all cases)" | 무릎이 가장 흔한 감염 부위(거의 절반) | verified_in_fulltext |
| P3 (septic_arthritis.C1) | SRC-PMID-37919201 · DOI 10.1016/j.eimce.2023.07.007 | 초록 | "is a medical emergency because of the risk of joint destruction and subsequent sequelae" | 화농성 관절염은 관절 파괴·후유증 위험 때문에 의학적 응급이며 진단에는 높은 의심이 필요 | verified_in_abstract |

## 3. 추론 과정(쉬운 말)
1. P1: 큰 관절 통풍은 피부 징후(발적)가 드물지만 붓기·통증은 심할 수 있음
2. P2: 화농성 관절염은 무릎이 가장 흔한 부위
3. P3: 화농성 관절염은 관절 파괴 위험이 있는 응급
4. → 같은 무릎에서 두 질환이 겹치고, 발적 유무로는 구분 불가 → 우선순위는 응급 쪽(감염)으로 둬야 한다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 류마티스·정형외과 검토 합의
- 급성 단관절염 감별 지침의 동일 권고

**반박 근거가 될 것**
- 발적 유무가 통풍·감염 감별에 유의한 정보라는 진단정확도 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
