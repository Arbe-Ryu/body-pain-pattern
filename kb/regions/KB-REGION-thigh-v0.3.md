---
kb_id: KB-REGION-thigh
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
  id: thigh
  scheme: limb
  label_ko: 허벅지
  label_en: Thigh
  laterality: either
  quadrants: []
layers:
  skin: [허벅지 피부]
  msk: [대퇴골, 대퇴사두근, 햄스트링]
  organ: [대퇴 혈관]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links:
- from_condition: primary_dysmenorrhea
  claims: [C3]
  evidence: sourced
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: deep_vein_thrombosis
  name_ko: 심부정맥혈전증(다리)
  role: possible
  evidence: sourced
  claims: [C7]
  urgency: same_day
  evidence_tier_app: D
  red_flag_rules: [RF-CHEST-ACUTE, RF-LEG-DVT]
- condition_id: lumbar_spinal_stenosis
  name_ko: 요추관 협착증(신경성 파행)
  role: possible
  evidence: sourced
  claims: [C3]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: [RF-CAUDA-EQUINA]
---

# 허벅지 (`thigh`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 허벅지 피부 |
| L1 근골격 | 대퇴골, 대퇴사두근, 햄스트링 |
| L2 장기 | 대퇴 혈관 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 심부정맥혈전증(다리) (`deep_vein_thrombosis`) | possible | sourced C7 | 당일 |
| 요추관 협착증(신경성 파행) (`lumbar_spinal_stenosis`) | possible | sourced C3 | 일반 |
