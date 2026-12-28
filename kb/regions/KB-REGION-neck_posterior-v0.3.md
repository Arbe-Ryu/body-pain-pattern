---
kb_id: KB-REGION-neck_posterior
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
  id: neck_posterior
  scheme: neck
  label_ko: 목 뒤·어깨 윗쪽(경추)
  label_en: Posterior neck (cervical spine)
  laterality: either
  quadrants: []
layers:
  skin: [목 뒤 피부]
  msk: [경추, 경추 주위 근육, 승모근 상부]
  organ: [척수(경수), 척추동맥]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: bacterial_meningitis
  name_ko: 세균성 뇌수막염
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: emergency
  evidence_tier_app: C
  red_flag_rules: [RF-HEADACHE-THUNDERCLAP]
- condition_id: cervical_radiculopathy
  name_ko: 경추 신경근병증(목디스크 증상)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: []
---

# 목 뒤·어깨 윗쪽(경추) (`neck_posterior`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 목 뒤 피부 |
| L1 근골격 | 경추, 경추 주위 근육, 승모근 상부 |
| L2 장기 | 척수(경수), 척추동맥 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 경추 신경근병증(목디스크 증상) (`cervical_radiculopathy`) | primary | sourced C1 | 수일내 |
| 세균성 뇌수막염 (`bacterial_meningitis`) | possible | sourced C1 | 응급 |
