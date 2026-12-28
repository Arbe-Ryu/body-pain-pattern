---
kb_id: KB-REGION-knee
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
  id: knee
  scheme: limb
  label_ko: 무릎
  label_en: Knee
  laterality: either
  quadrants: []
layers:
  skin: [무릎 피부]
  msk: [슬관절, 반월상연골, 전·후십자인대, 측부인대, 슬개골]
  organ: []
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: knee_osteoarthritis
  name_ko: 무릎 골관절염
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: D
  red_flag_rules: []
- condition_id: meniscal_tear
  name_ko: 반월상연골 파열(무릎)
  role: primary
  evidence: sourced
  claims: [C2]
  urgency: within_days
  evidence_tier_app: D
  red_flag_rules: []
- condition_id: gout_acute_flare
  name_ko: 통풍(급성 발작)
  role: possible
  evidence: sourced
  claims: [C11, C13]
  urgency: same_day
  evidence_tier_app: D
  red_flag_rules: [RF-JOINT-HOT]
- condition_id: anterior_cruciate_ligament_injury
  name_ko: 전방십자인대(ACL) 손상
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: septic_arthritis
  name_ko: 화농성(감염성) 관절염
  role: possible
  evidence: sourced
  claims: [C3]
  urgency: emergency
  evidence_tier_app: C
  red_flag_rules: [RF-JOINT-HOT]
- condition_id: patellofemoral_pain
  name_ko: 슬개대퇴 통증 증후군
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 무릎 (`knee`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 무릎 피부 |
| L1 근골격 | 슬관절, 반월상연골, 전·후십자인대, 측부인대, 슬개골 |
| L2 장기 | - |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 전방십자인대(ACL) 손상 (`anterior_cruciate_ligament_injury`) | primary | sourced C1 | 수일내 |
| 무릎 골관절염 (`knee_osteoarthritis`) | primary | sourced C1 | 일반 |
| 반월상연골 파열(무릎) (`meniscal_tear`) | primary | sourced C2 | 수일내 |
| 슬개대퇴 통증 증후군 (`patellofemoral_pain`) | primary | sourced C1 | 일반 |
| 통풍(급성 발작) (`gout_acute_flare`) | possible | sourced C11,C13 | 당일 |
| 화농성(감염성) 관절염 (`septic_arthritis`) | possible | sourced C3 | 응급 |
