---
kb_id: KB-REGION-scrotum_testis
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
  id: scrotum_testis
  scheme: pelvis
  label_ko: 음낭·고환
  label_en: Scrotum / testis
  laterality: either
  quadrants: []
layers:
  skin: [음낭 피부]
  msk: []
  organ: [고환, 부고환, 정삭]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: testicular_torsion
  name_ko: 고환 염전
  role: primary
  evidence: sourced
  claims: [C4]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-SCROTUM-ACUTE]
---

# 음낭·고환 (`scrotum_testis`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 음낭 피부 |
| L1 근골격 | - |
| L2 장기 | 고환, 부고환, 정삭 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 고환 염전 (`testicular_torsion`) | primary | sourced C4 | 응급 |
