---
kb_id: KB-REGION-back_sacral_buttock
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
  id: back_sacral_buttock
  scheme: back
  label_ko: 엉치·엉덩이(천장관절 부위)
  label_en: Sacral / buttock / SI region
  laterality: either
  quadrants: []
layers:
  skin: [엉덩이 피부]
  msk: [천골, 천장관절, 둔근, 이상근]
  organ: []
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: nonspecific_low_back_pain
  name_ko: 비특이적 요통(근골격계 요통)
  role: possible
  evidence: sourced
  claims: [C4]
  urgency: routine
  evidence_tier_app: D
  red_flag_rules: [RF-CAUDA-EQUINA]
- condition_id: lumbar_spinal_stenosis
  name_ko: 요추관 협착증(신경성 파행)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: [RF-CAUDA-EQUINA]
- condition_id: axial_spondyloarthritis
  name_ko: 축성 척추관절염(강직척추염 포함)
  role: primary
  evidence: sourced
  claims: [C1, C3]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 엉치·엉덩이(천장관절 부위) (`back_sacral_buttock`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 엉덩이 피부 |
| L1 근골격 | 천골, 천장관절, 둔근, 이상근 |
| L2 장기 | - |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 축성 척추관절염(강직척추염 포함) (`axial_spondyloarthritis`) | primary | sourced C1,C3 | 일반 |
| 요추관 협착증(신경성 파행) (`lumbar_spinal_stenosis`) | primary | sourced C1 | 일반 |
| 비특이적 요통(근골격계 요통) (`nonspecific_low_back_pain`) | possible | sourced C4 | 일반 |
