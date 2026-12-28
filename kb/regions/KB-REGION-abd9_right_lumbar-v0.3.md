---
kb_id: KB-REGION-abd9_right_lumbar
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
  id: abd9_right_lumbar
  scheme: abdomen_nine_region
  label_ko: 우측 옆구리(요부)
  label_en: Right lumbar (flank) region
  laterality: right
  quadrants: [RUQ, RLQ]
layers:
  skin: [오른쪽 옆구리 피부]
  msk: [요추 횡돌기, 복벽 근육]
  organ: [상행결장, 우측 신장·요관]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: urolithiasis_renal_colic
  name_ko: 요로결석(신장·요관 결석, 신산통)
  role: possible
  evidence: sourced
  claims: [C5]
  urgency: same_day
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: acute_pyelonephritis
  name_ko: 급성 신우신염
  role: possible
  evidence: sourced
  claims: [C4, C5]
  urgency: same_day
  evidence_tier_app: D
  red_flag_rules: []
---

# 우측 옆구리(요부) (`abd9_right_lumbar`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 오른쪽 옆구리 피부 |
| L1 근골격 | 요추 횡돌기, 복벽 근육 |
| L2 장기 | 상행결장, 우측 신장·요관 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 급성 신우신염 (`acute_pyelonephritis`) | possible | sourced C4,C5 | 당일 |
| 요로결석(신장·요관 결석, 신산통) (`urolithiasis_renal_colic`) | possible | sourced C5 | 당일 |
