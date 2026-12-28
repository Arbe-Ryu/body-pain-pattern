---
kb_id: KB-REGION-abd9_epigastric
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
  id: abd9_epigastric
  scheme: abdomen_nine_region
  label_ko: 상복부(명치)
  label_en: Epigastric region
  laterality: midline
  quadrants: [RUQ, LUQ]
layers:
  skin: [명치 부위 피부]
  msk: [검상돌기, 늑골궁]
  organ: [위, 십이지장, 췌장 두부·체부, 간 왼엽, 복부 대동맥, 식도 하부(인접)]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links:
- from_condition: acute_coronary_syndrome
  claims: [C8]
  evidence: sourced
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: acute_cholecystitis
  name_ko: 급성 담낭염
  role: possible
  evidence: sourced
  claims: [C6]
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
- condition_id: acute_pancreatitis
  name_ko: 급성 췌장염
  role: primary
  evidence: sourced
  claims: [C1, C5]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: gerd
  name_ko: 위식도역류질환(역류성 식도염 포함)
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: B
  red_flag_rules: [RF-CHEST-ACUTE]
- condition_id: peptic_ulcer
  name_ko: 소화성 궤양(천공·출혈 합병 포함)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: same_day
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: functional_dyspepsia
  name_ko: 기능성 소화불량
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: [RF-ABD-ACUTE]
---

# 상복부(명치) (`abd9_epigastric`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 명치 부위 피부 |
| L1 근골격 | 검상돌기, 늑골궁 |
| L2 장기 | 위, 십이지장, 췌장 두부·체부, 간 왼엽, 복부 대동맥, 식도 하부(인접) |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 급성 췌장염 (`acute_pancreatitis`) | primary | sourced C1,C5 | 응급 |
| 기능성 소화불량 (`functional_dyspepsia`) | primary | sourced C1 | 일반 |
| 소화성 궤양(천공·출혈 합병 포함) (`peptic_ulcer`) | primary | sourced C1 | 당일 |
| 급성 담관염 (`acute_cholangitis`) | possible | sourced C1 | 응급 |
| 급성 담낭염 (`acute_cholecystitis`) | possible | sourced C6 | 당일 |
| 담석 증상(담석통) (`gallstone_biliary_colic`) | possible | sourced C5,C6 | 수일내 |
| 위식도역류질환(역류성 식도염 포함) (`gerd`) | possible | sourced C1 | 일반 |
