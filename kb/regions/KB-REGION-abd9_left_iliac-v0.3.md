---
kb_id: KB-REGION-abd9_left_iliac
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
  id: abd9_left_iliac
  scheme: abdomen_nine_region
  label_ko: 좌측 장골부(왼쪽 아랫배)
  label_en: Left iliac region
  laterality: left
  quadrants: [LLQ]
layers:
  skin: [왼쪽 아랫배 피부]
  msk: [장골, 장요근, 서혜인대 위쪽 복벽]
  organ: [S상 결장, 하행결장 하부, 좌측 난소·난관(여성), 좌측 요관 하부]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: acute_diverticulitis
  name_ko: 급성 게실염
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: same_day
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: ectopic_pregnancy
  name_ko: 자궁외임신
  role: possible
  evidence: sourced
  claims: [C2]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-PELVIS-PREGNANCY]
- condition_id: adnexal_torsion
  name_ko: 난소(부속기) 염전
  role: possible
  evidence: sourced
  claims: [C5]
  urgency: emergency
  evidence_tier_app: C
  red_flag_rules: [RF-PELVIS-PREGNANCY]
---

# 좌측 장골부(왼쪽 아랫배) (`abd9_left_iliac`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 왼쪽 아랫배 피부 |
| L1 근골격 | 장골, 장요근, 서혜인대 위쪽 복벽 |
| L2 장기 | S상 결장, 하행결장 하부, 좌측 난소·난관(여성), 좌측 요관 하부 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 급성 게실염 (`acute_diverticulitis`) | primary | sourced C1 | 당일 |
| 난소(부속기) 염전 (`adnexal_torsion`) | possible | sourced C5 | 응급 |
| 자궁외임신 (`ectopic_pregnancy`) | possible | sourced C2 | 응급 |
