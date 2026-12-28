---
kb_id: KB-REGION-chest_left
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
  id: chest_left
  scheme: thorax
  label_ko: 좌측 가슴(전면)
  label_en: Left anterior chest
  laterality: left
  quadrants: []
layers:
  skin: [왼쪽 가슴 피부]
  msk: [좌측 늑골·늑연골, 흉근]
  organ: [심장 좌심실·심첨부, 좌폐, 심낭, 흉막]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: acute_coronary_syndrome
  name_ko: 급성 관상동맥증후군(심근경색·불안정 협심증)
  role: possible
  evidence: sourced
  claims: [C12]
  urgency: emergency
  evidence_tier_app: A
  red_flag_rules: [RF-CHEST-ACUTE]
- condition_id: spontaneous_pneumothorax
  name_ko: 자연기흉
  role: possible
  evidence: unverified
  claims: []
  urgency: same_day
  evidence_tier_app: C
  red_flag_rules: [RF-CHEST-ACUTE]
- condition_id: acute_pericarditis
  name_ko: 급성 심낭염
  role: possible
  evidence: unverified
  claims: []
  urgency: same_day
  evidence_tier_app: C
  red_flag_rules: [RF-CHEST-ACUTE]
- condition_id: costochondritis
  name_ko: 늑연골염(흉벽 근골격계 가슴통증)
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: [RF-CHEST-ACUTE]
- condition_id: community_acquired_pneumonia
  name_ko: 폐렴(지역사회획득)
  role: possible
  evidence: unverified
  claims: []
  urgency: same_day
  evidence_tier_app: C
  red_flag_rules: []
---

# 좌측 가슴(전면) (`chest_left`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 왼쪽 가슴 피부 |
| L1 근골격 | 좌측 늑골·늑연골, 흉근 |
| L2 장기 | 심장 좌심실·심첨부, 좌폐, 심낭, 흉막 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 급성 관상동맥증후군(심근경색·불안정 협심증) (`acute_coronary_syndrome`) | possible | sourced C12 | 응급 |
| 급성 심낭염 (`acute_pericarditis`) | possible | unverified  | 당일 |
| 폐렴(지역사회획득) (`community_acquired_pneumonia`) | possible | unverified  | 당일 |
| 늑연골염(흉벽 근골격계 가슴통증) (`costochondritis`) | possible | sourced C1 | 수일내 |
| 자연기흉 (`spontaneous_pneumothorax`) | possible | unverified  | 당일 |
