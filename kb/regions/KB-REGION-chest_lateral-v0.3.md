---
kb_id: KB-REGION-chest_lateral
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
  id: chest_lateral
  scheme: thorax
  label_ko: 옆가슴(갈비뼈 옆)
  label_en: Lateral chest wall / ribs
  laterality: either
  quadrants: []
layers:
  skin: [옆가슴 피부, 늑간 신경 분포]
  msk: [늑골, 늑간근, 전거근]
  organ: [폐 외측, 흉막]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: pulmonary_embolism
  name_ko: 폐색전증
  role: possible
  evidence: unverified
  claims: []
  urgency: emergency
  evidence_tier_app: C
  red_flag_rules: [RF-CHEST-ACUTE, RF-LEG-DVT]
- condition_id: spontaneous_pneumothorax
  name_ko: 자연기흉
  role: possible
  evidence: unverified
  claims: []
  urgency: same_day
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
- condition_id: intercostal_neuralgia
  name_ko: 늑간신경통
  role: possible
  evidence: unverified
  claims: []
  urgency: routine
  evidence_tier_app: D
  red_flag_rules: [RF-CHEST-ACUTE]
---

# 옆가슴(갈비뼈 옆) (`chest_lateral`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 옆가슴 피부, 늑간 신경 분포 |
| L1 근골격 | 늑골, 늑간근, 전거근 |
| L2 장기 | 폐 외측, 흉막 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 폐렴(지역사회획득) (`community_acquired_pneumonia`) | possible | unverified  | 당일 |
| 늑간신경통 (`intercostal_neuralgia`) | possible | unverified  | 일반 |
| 폐색전증 (`pulmonary_embolism`) | possible | unverified  | 응급 |
| 자연기흉 (`spontaneous_pneumothorax`) | possible | unverified  | 당일 |
