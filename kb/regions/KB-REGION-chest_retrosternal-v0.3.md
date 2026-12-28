---
kb_id: KB-REGION-chest_retrosternal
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
  id: chest_retrosternal
  scheme: thorax
  label_ko: 가슴 중앙(흉골 뒤)
  label_en: Retrosternal / central chest
  laterality: midline
  quadrants: []
layers:
  skin: [흉골 위 피부]
  msk: [흉골, 늑연골 접합부]
  organ: [심장, 흉부 대동맥, 식도, 기관·기관지 분지부, 종격동]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: gerd
  name_ko: 위식도역류질환(역류성 식도염 포함)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: B
  red_flag_rules: [RF-CHEST-ACUTE]
- condition_id: acute_coronary_syndrome
  name_ko: 급성 관상동맥증후군(심근경색·불안정 협심증)
  role: primary
  evidence: sourced
  claims: [C5]
  urgency: emergency
  evidence_tier_app: A
  red_flag_rules: [RF-CHEST-ACUTE]
- condition_id: acute_aortic_dissection
  name_ko: 급성 대동맥박리
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-CHEST-ACUTE]
- condition_id: acute_pericarditis
  name_ko: 급성 심낭염
  role: possible
  evidence: sourced
  claims: [C1]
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
- condition_id: acute_myocarditis
  name_ko: 급성 심근염
  role: possible
  evidence: unverified
  claims: []
  urgency: emergency
  evidence_tier_app: D
  red_flag_rules: [RF-CHEST-ACUTE]
---

# 가슴 중앙(흉골 뒤) (`chest_retrosternal`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 흉골 위 피부 |
| L1 근골격 | 흉골, 늑연골 접합부 |
| L2 장기 | 심장, 흉부 대동맥, 식도, 기관·기관지 분지부, 종격동 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 급성 관상동맥증후군(심근경색·불안정 협심증) (`acute_coronary_syndrome`) | primary | sourced C5 | 응급 |
| 위식도역류질환(역류성 식도염 포함) (`gerd`) | primary | sourced C1 | 일반 |
| 급성 대동맥박리 (`acute_aortic_dissection`) | possible | sourced C1 | 응급 |
| 급성 심근염 (`acute_myocarditis`) | possible | unverified  | 응급 |
| 급성 심낭염 (`acute_pericarditis`) | possible | sourced C1 | 당일 |
| 늑연골염(흉벽 근골격계 가슴통증) (`costochondritis`) | possible | sourced C1 | 수일내 |
