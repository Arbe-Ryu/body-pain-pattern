---
kb_id: KB-REGION-ankle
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
  id: ankle
  scheme: limb
  label_ko: 발목
  label_en: Ankle
  laterality: either
  quadrants: []
layers:
  skin: [발목 피부]
  msk: [거퇴관절, 외측 인대, 아킬레스건, 거골]
  organ: []
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: gout_acute_flare
  name_ko: 통풍(급성 발작)
  role: possible
  evidence: sourced
  claims: [C13]
  urgency: same_day
  evidence_tier_app: D
  red_flag_rules: [RF-JOINT-HOT]
- condition_id: achilles_tendinopathy
  name_ko: 아킬레스건병증
  role: possible
  evidence: sourced
  claims: [C3]
  urgency: routine
  evidence_tier_app: D
  red_flag_rules: []
- condition_id: achilles_tendon_rupture
  name_ko: 아킬레스건 파열
  role: possible
  evidence: sourced
  claims: [C3, C6]
  urgency: same_day
  evidence_tier_app: D
  red_flag_rules: []
- condition_id: lateral_ankle_sprain
  name_ko: 발목 염좌(외측 인대)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: []
---

# 발목 (`ankle`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 발목 피부 |
| L1 근골격 | 거퇴관절, 외측 인대, 아킬레스건, 거골 |
| L2 장기 | - |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 발목 염좌(외측 인대) (`lateral_ankle_sprain`) | primary | sourced C1 | 수일내 |
| 아킬레스건병증 (`achilles_tendinopathy`) | possible | sourced C3 | 일반 |
| 아킬레스건 파열 (`achilles_tendon_rupture`) | possible | sourced C3,C6 | 당일 |
| 통풍(급성 발작) (`gout_acute_flare`) | possible | sourced C13 | 당일 |
