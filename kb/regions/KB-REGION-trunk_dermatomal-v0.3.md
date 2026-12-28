---
kb_id: KB-REGION-trunk_dermatomal
kb_version: 0.3.0
doc_type: region_map
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [해부학자(영역·구조 검수), 관련 임상과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
language: ko
region:
  id: trunk_dermatomal
  scheme: dermatome
  label_ko: 몸통 한쪽의 띠 모양 피부 영역(피부분절)
  label_en: Unilateral trunk dermatomal band
  laterality: either
  quadrants: []
layers:
  skin: [흉부·복부 피부분절(T1-L1)]
  msk: [늑간 신경 경로]
  organ: []
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: herpes_zoster
  name_ko: 대상포진
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: same_day
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: intercostal_neuralgia
  name_ko: 늑간신경통
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: D
  red_flag_rules: [RF-CHEST-ACUTE]
- condition_id: postherpetic_neuralgia
  name_ko: 대상포진 후 신경통
  role: primary
  evidence: sourced
  claims: [C2, C3]
  urgency: routine
  evidence_tier_app: B
  red_flag_rules: []
---

# 몸통 한쪽의 띠 모양 피부 영역(피부분절) (`trunk_dermatomal`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 흉부·복부 피부분절(T1-L1) |
| L1 근골격 | 늑간 신경 경로 |
| L2 장기 | - |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 대상포진 (`herpes_zoster`) | primary | sourced C1 | 당일 |
| 늑간신경통 (`intercostal_neuralgia`) | primary | sourced C1 | 일반 |
| 대상포진 후 신경통 (`postherpetic_neuralgia`) | primary | sourced C2,C3 | 일반 |
