---
kb_id: KB-REGION-abd9_hypogastric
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
  id: abd9_hypogastric
  scheme: abdomen_nine_region
  label_ko: 하복부(치골 위)
  label_en: Hypogastric (suprapubic) region
  laterality: midline
  quadrants: [RLQ, LLQ]
layers:
  skin: [치골 위 피부]
  msk: [치골결합, 복직근 하부]
  organ: [방광, 자궁(여성), S상 결장 일부, 직장 상부, 전립선(남성, 하부 인접)]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: acute_cystitis
  name_ko: 급성 방광염(단순 요로감염)
  role: possible
  evidence: sourced
  claims: [C5]
  urgency: within_days
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: ectopic_pregnancy
  name_ko: 자궁외임신
  role: primary
  evidence: sourced
  claims: [C2]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-PELVIS-PREGNANCY]
- condition_id: adnexal_torsion
  name_ko: 난소(부속기) 염전
  role: possible
  evidence: sourced
  claims: [C4]
  urgency: emergency
  evidence_tier_app: C
  red_flag_rules: [RF-PELVIS-PREGNANCY]
- condition_id: pelvic_inflammatory_disease
  name_ko: 골반염
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: same_day
  evidence_tier_app: C
  red_flag_rules: [RF-PELVIS-PREGNANCY]
- condition_id: endometriosis
  name_ko: 자궁내막증
  role: possible
  evidence: sourced
  claims: [C3]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: primary_dysmenorrhea
  name_ko: 원발성 월경통
  role: possible
  evidence: sourced
  claims: [C3]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 하복부(치골 위) (`abd9_hypogastric`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 치골 위 피부 |
| L1 근골격 | 치골결합, 복직근 하부 |
| L2 장기 | 방광, 자궁(여성), S상 결장 일부, 직장 상부, 전립선(남성, 하부 인접) |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 자궁외임신 (`ectopic_pregnancy`) | primary | sourced C2 | 응급 |
| 골반염 (`pelvic_inflammatory_disease`) | primary | sourced C1 | 당일 |
| 급성 방광염(단순 요로감염) (`acute_cystitis`) | possible | sourced C5 | 수일내 |
| 난소(부속기) 염전 (`adnexal_torsion`) | possible | sourced C4 | 응급 |
| 자궁내막증 (`endometriosis`) | possible | sourced C3 | 수일내 |
| 원발성 월경통 (`primary_dysmenorrhea`) | possible | sourced C3 | 일반 |
