---
kb_id: KB-REGION-abd_diffuse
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
  id: abd_diffuse
  scheme: abdomen_special
  label_ko: 복부 전체/위치 불분명
  label_en: Diffuse abdomen
  laterality: bilateral
  quadrants: [RUQ, LUQ, RLQ, LLQ]
layers:
  skin: [복부 전체]
  msk: [복벽]
  organ: [복강 전체(복막)]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: acute_pancreatitis
  name_ko: 급성 췌장염
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: peptic_ulcer
  name_ko: 소화성 궤양(천공·출혈 합병 포함)
  role: possible
  evidence: sourced
  claims: [C2, C3]
  urgency: same_day
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: small_bowel_obstruction
  name_ko: 장폐색(소장 폐색)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: irritable_bowel_syndrome
  name_ko: 과민성 대장 증후군
  role: possible
  evidence: sourced
  claims: [C3]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: abdominal_aortic_aneurysm
  name_ko: 복부 대동맥류(파열 위험 포함)
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: emergency
  evidence_tier_app: C
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: acute_mesenteric_ischemia
  name_ko: 급성 장간막 허혈
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-ABD-ACUTE]
- condition_id: acute_gastroenteritis
  name_ko: 급성 위장관염
  role: primary
  evidence: sourced
  claims: [C2]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 복부 전체/위치 불분명 (`abd_diffuse`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 복부 전체 |
| L1 근골격 | 복벽 |
| L2 장기 | 복강 전체(복막) |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 급성 위장관염 (`acute_gastroenteritis`) | primary | sourced C2 | 일반 |
| 급성 장간막 허혈 (`acute_mesenteric_ischemia`) | primary | sourced C1 | 응급 |
| 장폐색(소장 폐색) (`small_bowel_obstruction`) | primary | sourced C1 | 응급 |
| 복부 대동맥류(파열 위험 포함) (`abdominal_aortic_aneurysm`) | possible | sourced C1 | 응급 |
| 급성 췌장염 (`acute_pancreatitis`) | possible | sourced C1 | 응급 |
| 과민성 대장 증후군 (`irritable_bowel_syndrome`) | possible | sourced C3 | 일반 |
| 소화성 궤양(천공·출혈 합병 포함) (`peptic_ulcer`) | possible | sourced C2,C3 | 당일 |
