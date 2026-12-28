---
kb_id: KB-INF-INF-016
inference_id: INF-016
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [혈관외과, 정형외과, 응급의학과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: region_condition
title_ko: 종아리 통증 4갈래 — DVT·정강이 통증·아킬레스 파열·말초동맥질환, 그리고 '대부분은 혈전이 아님'
hypothesis_ko: 종아리 통증·부종에서 DVT 규칙은 유지하되, 대부분이 비혈전 원인이라는 점을 반영해 정강이 통증(운동)·아킬레스 파열(외상)·파행(보행) 질문을 병렬 제시하면 불필요한 불안을 줄일 수 있다.
targets:
  conditions: [deep_vein_thrombosis, medial_tibial_stress_syndrome, achilles_tendon_rupture, peripheral_artery_disease]
  regions: [lower_leg_calf]
  symptoms: [limb_swelling, calf_tenderness, claudication]
  layer: msk
premises:
- {id: P1, from_claim: null, source_id: SRC-PMID-27699156, pmid: '27699156', doi: 10.5758/vsi.2016.32.3.77, location: Diagnosis, quote: At least three-quarters of patients having lower extremity symptoms consistent with DVT have a non-thrombotic cause of their symptoms, summary_ko: DVT와 부합하는 하지 증상 환자의 최소 3/4은 비혈전성 원인, grounding: verified_in_fulltext}
- {id: P2, from_claim: medial_tibial_stress_syndrome.C1, source_id: SRC-PMID-35949792, pmid: '35949792', doi: 10.7759/cureus.26641, location: 초록, quote: 'Leg pain caused by recurrent stressors is known as shin pain, also known as the medial tibial stress syndrome (MTSS)', summary_ko: 반복 스트레스로 생기는 다리(정강이) 통증을 내측 경골 스트레스 증후군이라 함, grounding: verified_in_fulltext}
- {id: P3, from_claim: peripheral_artery_disease.C1, source_id: SRC-PMID-34315230, pmid: '34315230', doi: 10.1161/CIR.0000000000001005, location: Clinical presentation, quote: 'Only 10% to 30% have typical intermittent claudication (ie, exertional calf pain resolving within 10 minutes of rest)', summary_ko: '전형적 간헐적 파행(운동 시 종아리 통증, 휴식 10분 내 소실)은 10–30%에서만 나타남', grounding: verified_in_fulltext}
- {id: P4, from_claim: achilles_tendon_rupture.C4, source_id: SRC-PMID-33467310, pmid: '33467310', doi: 10.3390/jfmk5040095, location: Clinical presentation, quote: they had been kicked in the posterior aspect of the lower leg or complain of a popping or giving way sensation in their heel after pushing off, summary_ko: '다칠 때 종아리(하퇴) 뒤를 차인 느낌, 또는 발뒤꿈치에서 ''툭''·힘 빠짐을 호소', grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 증상만으로는 DVT 의심 환자 대부분이 혈전이 아님(한국 지침)', 'P2–P4: 같은 종아리 영역의 다른 원인들', '→ 안전 규칙(RF-LEG-DVT)은 그대로 두고, 감별 질문을 병렬로 추가한다고 추론']
confidence: med
confidence_rationale_ko: P1이 직접적이지만 '불안 감소' 효과는 근거 없음
would_confirm_ko: [사용성 연구]
would_refute_ko: [병렬 제시가 DVT 경고를 약화시킨다는 자료]
open_questions: [DVT 레드플래그를 약화시키지 않는다는 원칙은 의사 확정 필요]
---

# [추론] 종아리 통증 4갈래 — DVT·정강이 통증·아킬레스 파열·말초동맥질환, 그리고 '대부분은 혈전이 아님'

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `region_condition` · 신뢰도(AI 자체 평가): **med** — P1이 직접적이지만 '불안 감소' 효과는 근거 없음
- 대상 카드: deep_vein_thrombosis, medial_tibial_stress_syndrome, achilles_tendon_rupture, peripheral_artery_disease · 대상 영역(3D): lower_leg_calf · 레이어: msk

## 1. 가설(추론 결론)
종아리 통증·부종에서 DVT 규칙은 유지하되, 대부분이 비혈전 원인이라는 점을 반영해 정강이 통증(운동)·아킬레스 파열(외상)·파행(보행) 질문을 병렬 제시하면 불필요한 불안을 줄일 수 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 | SRC-PMID-27699156 · DOI 10.5758/vsi.2016.32.3.77 | Diagnosis | "At least three-quarters of patients having lower extremity symptoms consistent with DVT have a non-thrombotic cause of their symptoms" | DVT와 부합하는 하지 증상 환자의 최소 3/4은 비혈전성 원인 | verified_in_fulltext |
| P2 (medial_tibial_stress_syndrome.C1) | SRC-PMID-35949792 · DOI 10.7759/cureus.26641 | 초록 | "Leg pain caused by recurrent stressors is known as shin pain, also known as the medial tibial stress syndrome (MTSS)" | 반복 스트레스로 생기는 다리(정강이) 통증을 내측 경골 스트레스 증후군이라 함 | verified_in_fulltext |
| P3 (peripheral_artery_disease.C1) | SRC-PMID-34315230 · DOI 10.1161/CIR.0000000000001005 | Clinical presentation | "Only 10% to 30% have typical intermittent claudication (ie, exertional calf pain resolving within 10 minutes of rest)" | 전형적 간헐적 파행(운동 시 종아리 통증, 휴식 10분 내 소실)은 10–30%에서만 나타남 | verified_in_fulltext |
| P4 (achilles_tendon_rupture.C4) | SRC-PMID-33467310 · DOI 10.3390/jfmk5040095 | Clinical presentation | "they had been kicked in the posterior aspect of the lower leg or complain of a popping or giving way sensation in their heel after pushing off" | 다칠 때 종아리(하퇴) 뒤를 차인 느낌, 또는 발뒤꿈치에서 '툭'·힘 빠짐을 호소 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 증상만으로는 DVT 의심 환자 대부분이 혈전이 아님(한국 지침)
2. P2–P4: 같은 종아리 영역의 다른 원인들
3. → 안전 규칙(RF-LEG-DVT)은 그대로 두고, 감별 질문을 병렬로 추가한다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 사용성 연구

**반박 근거가 될 것**
- 병렬 제시가 DVT 경고를 약화시킨다는 자료

## 5. 미해결
- [ ] DVT 레드플래그를 약화시키지 않는다는 원칙은 의사 확정 필요
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
