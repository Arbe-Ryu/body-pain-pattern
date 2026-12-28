---
kb_id: KB-INF-INF-015
inference_id: INF-015
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [신경과, 재활의학과, 수부외과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 넷째·다섯째 손가락 저림 — 팔꿈치(주관 증후군) vs 목(경추 신경근병증)
hypothesis_ko: 넷째·다섯째 손가락 저림은 팔꿈치를 오래 굽히면 심해지는지, 목 움직임·목 통증과 연관되는지를 물어 두 원인을 나눠야 한다.
targets:
  conditions: [cubital_tunnel_syndrome, cervical_radiculopathy]
  regions: [wrist_hand, elbow, neck_posterior]
  symptoms: [paresthesia]
  layer: skin
premises:
- {id: P1, from_claim: cubital_tunnel_syndrome.C1, source_id: SRC-PMID-40298125, pmid: '40298125', doi: 10.1002/14651858.CD006839.pub5, location: Plain language summary, quote: 'Symptoms of UNE are tingling of the fourth and fifth fingers at night, pain in the elbow, and a change in sense of touch if the elbow is bent for a long time', summary_ko: '팔꿈치 척골신경병증 증상: 밤에 넷째·다섯째 손가락 저림, 팔꿈치 통증, 팔꿈치를 오래 굽히면 감각 변화', grounding: verified_in_fulltext}
- {id: P2, from_claim: cervical_radiculopathy.C1, source_id: SRC-PMID-34189141, pmid: '34189141', doi: 10.1155/2021/9936981, location: Introduction, quote: commonly presenting with pain radiating from the neck towards the root, summary_ko: 경추 신경근병증은 흔히 목에서 침범 신경근 방향으로 퍼지는 통증으로 나타남, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 팔꿈치 척골신경병증은 밤 4·5지 저림, 팔꿈치 굽힘 시 감각 변화', 'P2: 경추 신경근병증은 목에서 해당 신경근 영역으로 뻗치는 통증', → 손 증상 부위가 겹칠 수 있어(C8 신경근 가정) 유발 자세가 감별 질문이 된다고 추론]
confidence: low
confidence_rationale_ko: C8 신경근 분포가 4·5지와 겹친다는 문장은 KB 출처에 없음(해부 지식 기반)
would_confirm_ko: [C8 피부분절 분포 출처 확보, 두 질환 감별 진단 연구]
would_refute_ko: ['4·5지 저림의 원인이 대부분 한쪽(예: 팔꿈치)으로 쏠려 감별 질문의 정보량이 낮다는 자료', C8 피부분절이 4·5지와 겹치지 않는다는 해부 자료]
open_questions: []
---

# [추론] 넷째·다섯째 손가락 저림 — 팔꿈치(주관 증후군) vs 목(경추 신경근병증)

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **low** — C8 신경근 분포가 4·5지와 겹친다는 문장은 KB 출처에 없음(해부 지식 기반)
- 대상 카드: cubital_tunnel_syndrome, cervical_radiculopathy · 대상 영역(3D): wrist_hand, elbow, neck_posterior · 레이어: skin

## 1. 가설(추론 결론)
넷째·다섯째 손가락 저림은 팔꿈치를 오래 굽히면 심해지는지, 목 움직임·목 통증과 연관되는지를 물어 두 원인을 나눠야 한다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (cubital_tunnel_syndrome.C1) | SRC-PMID-40298125 · DOI 10.1002/14651858.CD006839.pub5 | Plain language summary | "Symptoms of UNE are tingling of the fourth and fifth fingers at night, pain in the elbow, and a change in sense of touch if the elbow is bent for a long time" | 팔꿈치 척골신경병증 증상: 밤에 넷째·다섯째 손가락 저림, 팔꿈치 통증, 팔꿈치를 오래 굽히면 감각 변화 | verified_in_fulltext |
| P2 (cervical_radiculopathy.C1) | SRC-PMID-34189141 · DOI 10.1155/2021/9936981 | Introduction | "commonly presenting with pain radiating from the neck towards the root" | 경추 신경근병증은 흔히 목에서 침범 신경근 방향으로 퍼지는 통증으로 나타남 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 팔꿈치 척골신경병증은 밤 4·5지 저림, 팔꿈치 굽힘 시 감각 변화
2. P2: 경추 신경근병증은 목에서 해당 신경근 영역으로 뻗치는 통증
3. → 손 증상 부위가 겹칠 수 있어(C8 신경근 가정) 유발 자세가 감별 질문이 된다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- C8 피부분절 분포 출처 확보
- 두 질환 감별 진단 연구

**반박 근거가 될 것**
- 4·5지 저림의 원인이 대부분 한쪽(예: 팔꿈치)으로 쏠려 감별 질문의 정보량이 낮다는 자료
- C8 피부분절이 4·5지와 겹치지 않는다는 해부 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
