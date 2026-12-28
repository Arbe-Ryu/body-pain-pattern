---
kb_id: KB-REGION-lower_leg_calf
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
  id: lower_leg_calf
  scheme: limb
  label_ko: 종아리·정강이
  label_en: Lower leg / calf
  laterality: either
  quadrants: []
layers:
  skin: [종아리 피부]
  msk: [경골, 비골, 비복근, 가자미근]
  organ: [종아리 심부정맥(후경골·비골·장딴지 정맥)]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: deep_vein_thrombosis
  name_ko: 심부정맥혈전증(다리)
  role: primary
  evidence: sourced
  claims: [C5]
  urgency: same_day
  evidence_tier_app: D
  red_flag_rules: [RF-CHEST-ACUTE, RF-LEG-DVT]
- condition_id: achilles_tendinopathy
  name_ko: 아킬레스건병증
  role: possible
  evidence: unverified
  claims: []
  urgency: routine
  evidence_tier_app: D
  red_flag_rules: []
- condition_id: achilles_tendon_rupture
  name_ko: 아킬레스건 파열
  role: possible
  evidence: sourced
  claims: [C4]
  urgency: same_day
  evidence_tier_app: D
  red_flag_rules: []
- condition_id: medial_tibial_stress_syndrome
  name_ko: 정강이 통증(내측 경골 스트레스 증후군, 신 스플린트)
  role: primary
  evidence: sourced
  claims: [C1, C2]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: peripheral_artery_disease
  name_ko: 말초동맥질환(간헐적 파행)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 종아리·정강이 (`lower_leg_calf`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 종아리 피부 |
| L1 근골격 | 경골, 비골, 비복근, 가자미근 |
| L2 장기 | 종아리 심부정맥(후경골·비골·장딴지 정맥) |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 심부정맥혈전증(다리) (`deep_vein_thrombosis`) | primary | sourced C5 | 당일 |
| 정강이 통증(내측 경골 스트레스 증후군, 신 스플린트) (`medial_tibial_stress_syndrome`) | primary | sourced C1,C2 | 일반 |
| 말초동맥질환(간헐적 파행) (`peripheral_artery_disease`) | primary | sourced C1 | 일반 |
| 아킬레스건병증 (`achilles_tendinopathy`) | possible | unverified  | 일반 |
| 아킬레스건 파열 (`achilles_tendon_rupture`) | possible | sourced C4 | 당일 |
