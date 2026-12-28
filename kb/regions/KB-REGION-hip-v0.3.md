---
kb_id: KB-REGION-hip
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
  id: hip
  scheme: limb
  label_ko: 고관절·엉덩이 옆
  label_en: Hip
  laterality: either
  quadrants: []
layers:
  skin: [엉덩이 옆 피부]
  msk: [고관절, 대전자, 장요근, 외전근]
  organ: []
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: hip_osteoarthritis
  name_ko: 고관절 골관절염
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: greater_trochanteric_pain_syndrome
  name_ko: 대전자 통증 증후군(둔근 힘줄병증)
  role: primary
  evidence: sourced
  claims: [C1, C2]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 고관절·엉덩이 옆 (`hip`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 엉덩이 옆 피부 |
| L1 근골격 | 고관절, 대전자, 장요근, 외전근 |
| L2 장기 | - |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 대전자 통증 증후군(둔근 힘줄병증) (`greater_trochanteric_pain_syndrome`) | primary | sourced C1,C2 | 일반 |
| 고관절 골관절염 (`hip_osteoarthritis`) | primary | sourced C1 | 일반 |
