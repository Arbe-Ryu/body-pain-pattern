---
kb_id: KB-REGION-elbow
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
  id: elbow
  scheme: limb
  label_ko: 팔꿈치
  label_en: Elbow
  laterality: either
  quadrants: []
layers:
  skin: [팔꿈치 피부]
  msk: [주관절, 외측상과(신전근 건), 내측상과]
  organ: []
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: lateral_epicondylitis
  name_ko: 외측상과염(테니스엘보)
  role: primary
  evidence: sourced
  claims: [C1, C3]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: medial_epicondylitis
  name_ko: 내측상과염(골퍼엘보)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: D
  red_flag_rules: []
- condition_id: cubital_tunnel_syndrome
  name_ko: 주관 증후군(팔꿈치 척골신경 포착)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 팔꿈치 (`elbow`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 팔꿈치 피부 |
| L1 근골격 | 주관절, 외측상과(신전근 건), 내측상과 |
| L2 장기 | - |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 주관 증후군(팔꿈치 척골신경 포착) (`cubital_tunnel_syndrome`) | primary | sourced C1 | 일반 |
| 외측상과염(테니스엘보) (`lateral_epicondylitis`) | primary | sourced C1,C3 | 일반 |
| 내측상과염(골퍼엘보) (`medial_epicondylitis`) | primary | sourced C1 | 일반 |
