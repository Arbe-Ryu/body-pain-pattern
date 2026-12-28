---
kb_id: KB-INF-INF-011
inference_id: INF-011
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 아킬레스건 2–6cm 구간 — 힘줄병증과 파열의 같은 위치, '딱 소리' 질문이 분기점
hypothesis_ko: 발뒤꿈치 위 2–6cm 통증에서 '다칠 때 딱/툭 소리·걷어차인 느낌'이 있으면 힘줄병증 안내를 멈추고 파열(당일 평가) 경로로 보내야 한다.
targets:
  conditions: [achilles_tendinopathy, achilles_tendon_rupture]
  regions: [ankle, lower_leg_calf]
  symptoms: [popping_sensation]
  layer: msk
premises:
- {id: P1, from_claim: achilles_tendinopathy.C3, source_id: SRC-PMID-37681821, pmid: '37681821', doi: 10.3390/ijerph20176681, location: Clinical presentation, quote: 'Clinically, pain is, generally, reported at 2 to 6 cm above the tendon insertion into the calcaneus', summary_ko: 통증은 대개 힘줄이 발뒤꿈치뼈에 붙는 곳보다 2–6 cm 위에서 보고됨, grounding: verified_in_fulltext}
- {id: P2, from_claim: achilles_tendon_rupture.C6, source_id: SRC-PMID-33467310, pmid: '33467310', doi: 10.3390/jfmk5040095, location: Clinical presentation, quote: 'a palpable gap may be felt along the course of the tendon, most frequently 2 to 6 cm proximal to the insertion of the tendon', summary_ko: 만져지는 힘줄 틈은 대개 부착부에서 2–6 cm 위, grounding: verified_in_fulltext}
- {id: P3, from_claim: achilles_tendon_rupture.C4, source_id: SRC-PMID-33467310, pmid: '33467310', doi: 10.3390/jfmk5040095, location: Clinical presentation, quote: they had been kicked in the posterior aspect of the lower leg or complain of a popping or giving way sensation in their heel after pushing off, summary_ko: '다칠 때 종아리(하퇴) 뒤를 차인 느낌, 또는 발뒤꿈치에서 ''툭''·힘 빠짐을 호소', grounding: verified_in_fulltext}
- {id: P4, from_claim: achilles_tendon_rupture.C5, source_id: SRC-PMID-33467310, pmid: '33467310', doi: 10.3390/jfmk5040095, location: Clinical presentation, quote: The correct diagnosis of ATR may be missed in up to 25% of patients at initial presentation, summary_ko: 첫 진료에서 최대 25%가 진단을 놓칠 수 있음, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1·P2: 힘줄병증 통증과 파열의 만져지는 틈이 모두 부착부 위 2–6cm', 'P3: 파열 환자는 걷어차인 느낌·툭 하는 느낌을 호소', 'P4: 파열은 첫 진료에서 최대 25% 놓침', '→ 위치로는 구분 불가, 손상 순간의 감각 질문이 분기점이라고 추론']
confidence: high
confidence_rationale_ko: 네 전제 모두 직접적이고 결론은 위치 겹침에서 바로 따라옴
would_confirm_ko: [정형외과 검토, '''popping'' 질문의 파열 진단 민감도 자료']
would_refute_ko: [만성 힘줄병증 환자도 툭 소리를 흔히 보고한다는 자료]
open_questions: []
---

# [추론] 아킬레스건 2–6cm 구간 — 힘줄병증과 파열의 같은 위치, '딱 소리' 질문이 분기점

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **high** — 네 전제 모두 직접적이고 결론은 위치 겹침에서 바로 따라옴
- 대상 카드: achilles_tendinopathy, achilles_tendon_rupture · 대상 영역(3D): ankle, lower_leg_calf · 레이어: msk

## 1. 가설(추론 결론)
발뒤꿈치 위 2–6cm 통증에서 '다칠 때 딱/툭 소리·걷어차인 느낌'이 있으면 힘줄병증 안내를 멈추고 파열(당일 평가) 경로로 보내야 한다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (achilles_tendinopathy.C3) | SRC-PMID-37681821 · DOI 10.3390/ijerph20176681 | Clinical presentation | "Clinically, pain is, generally, reported at 2 to 6 cm above the tendon insertion into the calcaneus" | 통증은 대개 힘줄이 발뒤꿈치뼈에 붙는 곳보다 2–6 cm 위에서 보고됨 | verified_in_fulltext |
| P2 (achilles_tendon_rupture.C6) | SRC-PMID-33467310 · DOI 10.3390/jfmk5040095 | Clinical presentation | "a palpable gap may be felt along the course of the tendon, most frequently 2 to 6 cm proximal to the insertion of the tendon" | 만져지는 힘줄 틈은 대개 부착부에서 2–6 cm 위 | verified_in_fulltext |
| P3 (achilles_tendon_rupture.C4) | SRC-PMID-33467310 · DOI 10.3390/jfmk5040095 | Clinical presentation | "they had been kicked in the posterior aspect of the lower leg or complain of a popping or giving way sensation in their heel after pushing off" | 다칠 때 종아리(하퇴) 뒤를 차인 느낌, 또는 발뒤꿈치에서 '툭'·힘 빠짐을 호소 | verified_in_fulltext |
| P4 (achilles_tendon_rupture.C5) | SRC-PMID-33467310 · DOI 10.3390/jfmk5040095 | Clinical presentation | "The correct diagnosis of ATR may be missed in up to 25% of patients at initial presentation" | 첫 진료에서 최대 25%가 진단을 놓칠 수 있음 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1·P2: 힘줄병증 통증과 파열의 만져지는 틈이 모두 부착부 위 2–6cm
2. P3: 파열 환자는 걷어차인 느낌·툭 하는 느낌을 호소
3. P4: 파열은 첫 진료에서 최대 25% 놓침
4. → 위치로는 구분 불가, 손상 순간의 감각 질문이 분기점이라고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 정형외과 검토
- 'popping' 질문의 파열 진단 민감도 자료

**반박 근거가 될 것**
- 만성 힘줄병증 환자도 툭 소리를 흔히 보고한다는 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
