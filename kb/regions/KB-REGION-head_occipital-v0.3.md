---
kb_id: KB-REGION-head_occipital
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
  id: head_occipital
  scheme: head
  label_ko: 뒤통수(후두부)
  label_en: Occipital head
  laterality: either
  quadrants: []
layers:
  skin: [뒤통수 피부(후두신경 분포)]
  msk: [후두골, 상부 경추 근육]
  organ: []
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: subarachnoid_hemorrhage
  name_ko: 지주막하출혈(벼락두통)
  role: possible
  evidence: unverified
  claims: []
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-HEADACHE-THUNDERCLAP]
---

# 뒤통수(후두부) (`head_occipital`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 뒤통수 피부(후두신경 분포) |
| L1 근골격 | 후두골, 상부 경추 근육 |
| L2 장기 | - |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 지주막하출혈(벼락두통) (`subarachnoid_hemorrhage`) | possible | unverified  | 응급 |
