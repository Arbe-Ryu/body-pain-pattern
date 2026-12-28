---
kb_id: KB-REGION-perineum_saddle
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
  id: perineum_saddle
  scheme: pelvis
  label_ko: 회음부(안장 부위)
  label_en: Perineum / saddle area
  laterality: midline
  quadrants: []
layers:
  skin: [회음부·항문 주변 피부(S2-S4 영역)]
  msk: [골반저 근육]
  organ: [항문 관, 외생식기, 요도]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: cauda_equina_syndrome
  name_ko: 마미증후군
  role: primary
  evidence: sourced
  claims: [C2]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-CAUDA-EQUINA]
- condition_id: anal_fissure
  name_ko: 치열(항문열창)
  role: primary
  evidence: sourced
  claims: [C1, C2]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 회음부(안장 부위) (`perineum_saddle`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 회음부·항문 주변 피부(S2-S4 영역) |
| L1 근골격 | 골반저 근육 |
| L2 장기 | 항문 관, 외생식기, 요도 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 치열(항문열창) (`anal_fissure`) | primary | sourced C1,C2 | 일반 |
| 마미증후군 (`cauda_equina_syndrome`) | primary | sourced C2 | 응급 |
