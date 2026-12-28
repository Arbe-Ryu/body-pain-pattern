---
kb_id: KB-REGION-face_jaw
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
  id: face_jaw
  scheme: face
  label_ko: 턱·턱관절·귀 앞
  label_en: Jaw / TMJ
  laterality: either
  quadrants: []
layers:
  skin: [턱·귀 앞 피부(삼차신경 V3)]
  msk: [하악골, 저작근(교근·측두근)]
  organ: [턱관절]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links:
- from_condition: acute_coronary_syndrome
  claims: [C1, C8]
  evidence: sourced
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: trigeminal_neuralgia
  name_ko: 삼차신경통
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: temporomandibular_disorder
  name_ko: 턱관절 장애
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 턱·턱관절·귀 앞 (`face_jaw`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 턱·귀 앞 피부(삼차신경 V3) |
| L1 근골격 | 하악골, 저작근(교근·측두근) |
| L2 장기 | 턱관절 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 턱관절 장애 (`temporomandibular_disorder`) | primary | sourced C1 | 일반 |
| 삼차신경통 (`trigeminal_neuralgia`) | possible | sourced C1 | 수일내 |
