---
kb_id: KB-REGION-groin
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
  id: groin
  scheme: abdomen_special
  label_ko: 사타구니(서혜부)
  label_en: Groin / inguinal region
  laterality: either
  quadrants: [RLQ, LLQ]
layers:
  skin: [사타구니 피부]
  msk: [서혜인대, 치골 결절, 고관절 전면]
  organ: [서혜관 내용물, 대퇴관, 림프절]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links:
- from_condition: urolithiasis_renal_colic
  claims: [C5]
  evidence: sourced
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: inguinal_hernia
  name_ko: 서혜부(사타구니) 탈장
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: lumbar_spinal_stenosis
  name_ko: 요추관 협착증(신경성 파행)
  role: possible
  evidence: sourced
  claims: [C3]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: [RF-CAUDA-EQUINA]
---

# 사타구니(서혜부) (`groin`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 사타구니 피부 |
| L1 근골격 | 서혜인대, 치골 결절, 고관절 전면 |
| L2 장기 | 서혜관 내용물, 대퇴관, 림프절 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 서혜부(사타구니) 탈장 (`inguinal_hernia`) | primary | sourced C1 | 수일내 |
| 요추관 협착증(신경성 파행) (`lumbar_spinal_stenosis`) | possible | sourced C3 | 일반 |
