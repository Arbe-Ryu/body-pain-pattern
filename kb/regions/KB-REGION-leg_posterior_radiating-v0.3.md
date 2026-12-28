---
kb_id: KB-REGION-leg_posterior_radiating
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
  id: leg_posterior_radiating
  scheme: limb
  label_ko: 다리 뒤·바깥쪽으로 뻗치는 통증(좌골신경 경로)
  label_en: Posterior/lateral leg (sciatic / lumbosacral root distribution)
  laterality: either
  quadrants: []
layers:
  skin: [L4-S1 피부분절 경로(경계는 확률적 힌트)]
  msk: []
  organ: [좌골신경]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links:
- from_condition: lumbar_radiculopathy
  claims: [C2]
  evidence: sourced
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: lumbar_radiculopathy
  name_ko: 요추 추간판탈출증 등 신경근병증(좌골신경통)
  role: primary
  evidence: sourced
  claims: [C2]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: [RF-CAUDA-EQUINA]
- condition_id: cauda_equina_syndrome
  name_ko: 마미증후군
  role: possible
  evidence: sourced
  claims: [C3]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-CAUDA-EQUINA]
- condition_id: lumbar_spinal_stenosis
  name_ko: 요추관 협착증(신경성 파행)
  role: primary
  evidence: sourced
  claims: [C1, C3]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: [RF-CAUDA-EQUINA]
---

# 다리 뒤·바깥쪽으로 뻗치는 통증(좌골신경 경로) (`leg_posterior_radiating`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | L4-S1 피부분절 경로(경계는 확률적 힌트) |
| L1 근골격 | - |
| L2 장기 | 좌골신경 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 요추 추간판탈출증 등 신경근병증(좌골신경통) (`lumbar_radiculopathy`) | primary | sourced C2 | 수일내 |
| 요추관 협착증(신경성 파행) (`lumbar_spinal_stenosis`) | primary | sourced C1,C3 | 일반 |
| 마미증후군 (`cauda_equina_syndrome`) | possible | sourced C3 | 응급 |
