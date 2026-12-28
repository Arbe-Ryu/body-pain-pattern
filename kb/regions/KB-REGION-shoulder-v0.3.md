---
kb_id: KB-REGION-shoulder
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
  id: shoulder
  scheme: limb
  label_ko: 어깨
  label_en: Shoulder
  laterality: either
  quadrants: []
layers:
  skin: [어깨 피부]
  msk: [견관절, 회전근개, 견봉, 쇄골, 견갑골]
  organ: []
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links:
- from_condition: gallstone_biliary_colic
  claims: [C7]
  evidence: sourced
- from_condition: endometriosis
  claims: [C4]
  evidence: sourced
- from_condition: acute_coronary_syndrome
  claims: [C8]
  evidence: sourced
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: cervical_radiculopathy
  name_ko: 경추 신경근병증(목디스크 증상)
  role: possible
  evidence: sourced
  claims: [C2]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: rotator_cuff_disease
  name_ko: 회전근개 질환(힘줄병증·파열)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: adhesive_capsulitis
  name_ko: 동결견(유착성 관절낭염)
  role: primary
  evidence: sourced
  claims: [C2]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 어깨 (`shoulder`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 어깨 피부 |
| L1 근골격 | 견관절, 회전근개, 견봉, 쇄골, 견갑골 |
| L2 장기 | - |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 동결견(유착성 관절낭염) (`adhesive_capsulitis`) | primary | sourced C2 | 일반 |
| 회전근개 질환(힘줄병증·파열) (`rotator_cuff_disease`) | primary | sourced C1 | 일반 |
| 경추 신경근병증(목디스크 증상) (`cervical_radiculopathy`) | possible | sourced C2 | 수일내 |
