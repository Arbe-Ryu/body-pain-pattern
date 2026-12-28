---
kb_id: KB-REGION-head_temporal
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
  id: head_temporal
  scheme: head
  label_ko: 관자놀이(측두부)
  label_en: Temporal head
  laterality: either
  quadrants: []
layers:
  skin: [관자놀이 피부]
  msk: [측두근, 측두골]
  organ: [측두동맥(천측두동맥)]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links:
- from_condition: temporomandibular_disorder
  claims: [C3]
  evidence: sourced
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: migraine
  name_ko: 편두통
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: B
  red_flag_rules: [RF-HEADACHE-THUNDERCLAP]
- condition_id: cluster_headache
  name_ko: 군발두통
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: [RF-HEADACHE-THUNDERCLAP]
- condition_id: giant_cell_arteritis
  name_ko: 거대세포동맥염(측두동맥염)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: same_day
  evidence_tier_app: C
  red_flag_rules: []
---

# 관자놀이(측두부) (`head_temporal`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 관자놀이 피부 |
| L1 근골격 | 측두근, 측두골 |
| L2 장기 | 측두동맥(천측두동맥) |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 거대세포동맥염(측두동맥염) (`giant_cell_arteritis`) | primary | sourced C1 | 당일 |
| 군발두통 (`cluster_headache`) | possible | sourced C1 | 수일내 |
| 편두통 (`migraine`) | possible | sourced C1 | 일반 |
