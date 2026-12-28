---
kb_id: KB-INF-INF-003
inference_id: INF-003
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [피부과, 통증의학과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 발진 없는 띠 모양 몸통 통증 = 늑간신경통 vs 발진 전 대상포진
hypothesis_ko: 한쪽 몸통 띠 모양(trunk_dermatomal) 통증이 발진 없이 시작되면, 며칠 안에 같은 자리에 물집이 생기는지 재확인(후속 알림)하도록 하는 것이 대상포진 조기 발견에 도움이 될 수 있다.
targets:
  conditions: [intercostal_neuralgia, herpes_zoster]
  regions: [trunk_dermatomal]
  symptoms: [rash_vesicular]
  layer: skin
premises:
- {id: P1, from_claim: intercostal_neuralgia.C4, source_id: SRC-PMID-23038608, pmid: '23038608', doi: 10.1007/s40266-012-0014-3, location: Diagnosis, quote: 'nerve pain may emerge in the absence of any skin eruption, as in a condition called zoster sine herpete or in the presence of intercostal neuralgia', summary_ko: 급성 대상포진에서는 피부 발진 없이 신경통이 먼저 나타날 수 있고(무발진 대상포진) 늑간신경통 형태로도 나타남, grounding: verified_in_fulltext}
- {id: P2, from_claim: herpes_zoster.C2, source_id: SRC-PMID-39057822, pmid: '39057822', doi: 10.3390/pathogens13070596, location: 3.3.1. Rash, quote: can precede the appearance of the rash by, summary_ko: 통증이 발진 출현보다 2–3일 앞설 수 있어 전구기에는 진단이 어려움, grounding: verified_in_fulltext}
- {id: P3, from_claim: intercostal_neuralgia.C1, source_id: SRC-PMID-26448875, pmid: '26448875', doi: 10.1155/2015/987483, location: Intercostal neuralgia, quote: Intercostal neuralgia may manifest with radicular pain in the distribution of a thoracic root or intercostal nerve, summary_ko: 늑간신경통은 흉추 신경근 또는 늑간신경 분포의 신경근성 통증으로 나타날 수 있음, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 급성 대상포진은 발진 없이 신경통·늑간신경통 형태로 먼저 올 수 있음', 'P2: 대상포진 통증은 발진보다 먼저 나타날 수 있음', 'P3: 늑간신경통 자체도 흉추 신경근/늑간신경 분포의 띠 모양 통증', → 같은 3D 영역·같은 양상이라 첫날에는 구분 불가 → 시간축(발진 출현) 질문이 감별 핵심이라고 추론]
confidence: med
confidence_rationale_ko: 전제는 각각 리뷰 수준으로 직접적이나, '후속 확인 알림'의 효과는 근거 없음
would_confirm_ko: [발진 전 통증 기간(일수) 분포 자료, 후속 알림이 항바이러스제 조기 투여를 늘린다는 자료]
would_refute_ko: [발진 전 통증이 매우 드물거나 특징적이어서 첫날 구분 가능하다는 자료]
open_questions: []
---

# [추론] 발진 없는 띠 모양 몸통 통증 = 늑간신경통 vs 발진 전 대상포진

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **med** — 전제는 각각 리뷰 수준으로 직접적이나, '후속 확인 알림'의 효과는 근거 없음
- 대상 카드: intercostal_neuralgia, herpes_zoster · 대상 영역(3D): trunk_dermatomal · 레이어: skin

## 1. 가설(추론 결론)
한쪽 몸통 띠 모양(trunk_dermatomal) 통증이 발진 없이 시작되면, 며칠 안에 같은 자리에 물집이 생기는지 재확인(후속 알림)하도록 하는 것이 대상포진 조기 발견에 도움이 될 수 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (intercostal_neuralgia.C4) | SRC-PMID-23038608 · DOI 10.1007/s40266-012-0014-3 | Diagnosis | "nerve pain may emerge in the absence of any skin eruption, as in a condition called zoster sine herpete or in the presence of intercostal neuralgia" | 급성 대상포진에서는 피부 발진 없이 신경통이 먼저 나타날 수 있고(무발진 대상포진) 늑간신경통 형태로도 나타남 | verified_in_fulltext |
| P2 (herpes_zoster.C2) | SRC-PMID-39057822 · DOI 10.3390/pathogens13070596 | 3.3.1. Rash | "can precede the appearance of the rash by" | 통증이 발진 출현보다 2–3일 앞설 수 있어 전구기에는 진단이 어려움 | verified_in_fulltext |
| P3 (intercostal_neuralgia.C1) | SRC-PMID-26448875 · DOI 10.1155/2015/987483 | Intercostal neuralgia | "Intercostal neuralgia may manifest with radicular pain in the distribution of a thoracic root or intercostal nerve" | 늑간신경통은 흉추 신경근 또는 늑간신경 분포의 신경근성 통증으로 나타날 수 있음 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 급성 대상포진은 발진 없이 신경통·늑간신경통 형태로 먼저 올 수 있음
2. P2: 대상포진 통증은 발진보다 먼저 나타날 수 있음
3. P3: 늑간신경통 자체도 흉추 신경근/늑간신경 분포의 띠 모양 통증
4. → 같은 3D 영역·같은 양상이라 첫날에는 구분 불가 → 시간축(발진 출현) 질문이 감별 핵심이라고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 발진 전 통증 기간(일수) 분포 자료
- 후속 알림이 항바이러스제 조기 투여를 늘린다는 자료

**반박 근거가 될 것**
- 발진 전 통증이 매우 드물거나 특징적이어서 첫날 구분 가능하다는 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
