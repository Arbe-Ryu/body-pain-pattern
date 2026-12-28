---
kb_id: KB-REGION-abd9_right_hypochondriac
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
  id: abd9_right_hypochondriac
  scheme: abdomen_nine_region
  label_ko: 우측 늑하부(오른쪽 윗배 옆)
  label_en: Right hypochondriac region
  laterality: right
  quadrants: [RUQ]
layers:
  skin: [오른쪽 늑골궁 아래 피부]
  msk: [하부 늑골(7-12), 횡격막 우측]
  organ: [간 오른엽, 담낭, 우측 결장 굴곡(간만곡), 우측 신장 상부]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: acute_cholecystitis
  name_ko: 급성 담낭염
  role: primary
  evidence: sourced
  claims: [C1, C2]
  urgency: same_day
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: gallstone_biliary_colic
  name_ko: 담석 증상(담석통)
  role: possible
  evidence: sourced
  claims: [C5, C6]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: acute_cholangitis
  name_ko: 급성 담관염
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
---

# 우측 늑하부(오른쪽 윗배 옆) (`abd9_right_hypochondriac`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 오른쪽 늑골궁 아래 피부 |
| L1 근골격 | 하부 늑골(7-12), 횡격막 우측 |
| L2 장기 | 간 오른엽, 담낭, 우측 결장 굴곡(간만곡), 우측 신장 상부 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 급성 담낭염 (`acute_cholecystitis`) | primary | sourced C1,C2 | 당일 |
| 급성 담관염 (`acute_cholangitis`) | possible | sourced C1 | 응급 |
| 담석 증상(담석통) (`gallstone_biliary_colic`) | possible | sourced C5,C6 | 수일내 |
