---
kb_id: KB-REGION-back_lumbar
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
  id: back_lumbar
  scheme: back
  label_ko: 허리(요추부)
  label_en: Lumbar back
  laterality: either
  quadrants: []
layers:
  skin: [허리 피부]
  msk: [요추, 추간판, 후관절, 요방형근, 척추기립근]
  organ: [신장(후방), 요추 신경근, 마미]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links:
- from_condition: primary_dysmenorrhea
  claims: [C3]
  evidence: sourced
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: urolithiasis_renal_colic
  name_ko: 요로결석(신장·요관 결석, 신산통)
  role: possible
  evidence: unverified
  claims: []
  urgency: same_day
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: acute_pyelonephritis
  name_ko: 급성 신우신염
  role: possible
  evidence: sourced
  claims: [C5]
  urgency: same_day
  evidence_tier_app: D
  red_flag_rules: []
- condition_id: abdominal_aortic_aneurysm
  name_ko: 복부 대동맥류(파열 위험 포함)
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: emergency
  evidence_tier_app: C
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: lumbar_radiculopathy
  name_ko: 요추 추간판탈출증 등 신경근병증(좌골신경통)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: [RF-CAUDA-EQUINA]
- condition_id: cauda_equina_syndrome
  name_ko: 마미증후군
  role: possible
  evidence: sourced
  claims: [C5]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-CAUDA-EQUINA]
- condition_id: nonspecific_low_back_pain
  name_ko: 비특이적 요통(근골격계 요통)
  role: primary
  evidence: sourced
  claims: [C3]
  urgency: routine
  evidence_tier_app: D
  red_flag_rules: [RF-CAUDA-EQUINA]
- condition_id: osteoporotic_vertebral_compression_fracture
  name_ko: 척추 압박골절(골다공증성)
  role: possible
  evidence: sourced
  claims: [C3]
  urgency: within_days
  evidence_tier_app: D
  red_flag_rules: []
- condition_id: lumbar_spinal_stenosis
  name_ko: 요추관 협착증(신경성 파행)
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: [RF-CAUDA-EQUINA]
- condition_id: axial_spondyloarthritis
  name_ko: 축성 척추관절염(강직척추염 포함)
  role: primary
  evidence: sourced
  claims: [C1, C2]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 허리(요추부) (`back_lumbar`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 허리 피부 |
| L1 근골격 | 요추, 추간판, 후관절, 요방형근, 척추기립근 |
| L2 장기 | 신장(후방), 요추 신경근, 마미 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 축성 척추관절염(강직척추염 포함) (`axial_spondyloarthritis`) | primary | sourced C1,C2 | 일반 |
| 요추 추간판탈출증 등 신경근병증(좌골신경통) (`lumbar_radiculopathy`) | primary | sourced C1 | 수일내 |
| 비특이적 요통(근골격계 요통) (`nonspecific_low_back_pain`) | primary | sourced C3 | 일반 |
| 복부 대동맥류(파열 위험 포함) (`abdominal_aortic_aneurysm`) | possible | sourced C1 | 응급 |
| 급성 신우신염 (`acute_pyelonephritis`) | possible | sourced C5 | 당일 |
| 마미증후군 (`cauda_equina_syndrome`) | possible | sourced C5 | 응급 |
| 요추관 협착증(신경성 파행) (`lumbar_spinal_stenosis`) | possible | sourced C1 | 일반 |
| 척추 압박골절(골다공증성) (`osteoporotic_vertebral_compression_fracture`) | possible | sourced C3 | 수일내 |
| 요로결석(신장·요관 결석, 신산통) (`urolithiasis_renal_colic`) | possible | unverified  | 당일 |
