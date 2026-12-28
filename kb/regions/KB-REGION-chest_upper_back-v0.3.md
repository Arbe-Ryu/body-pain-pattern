---
kb_id: KB-REGION-chest_upper_back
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
  id: chest_upper_back
  scheme: thorax
  label_ko: 등 윗부분(견갑 사이·흉추)
  label_en: Upper/mid back (interscapular
  laterality: midline
  quadrants: []
layers:
  skin: [등 윗부분 피부]
  msk: [흉추, 견갑골, 능형근, 늑척추관절]
  organ: [흉부 대동맥(하행), 식도(후방), 폐 후부]
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links:
- from_condition: gallstone_biliary_colic
  claims: [C8]
  evidence: sourced
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: acute_aortic_dissection
  name_ko: 급성 대동맥박리
  role: possible
  evidence: sourced
  claims: [C1, C3]
  urgency: emergency
  evidence_tier_app: B
  red_flag_rules: [RF-CHEST-ACUTE]
---

# 등 윗부분(견갑 사이·흉추) (`chest_upper_back`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 등 윗부분 피부 |
| L1 근골격 | 흉추, 견갑골, 능형근, 늑척추관절 |
| L2 장기 | 흉부 대동맥(하행), 식도(후방), 폐 후부 |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 급성 대동맥박리 (`acute_aortic_dissection`) | possible | sourced C1,C3 | 응급 |
