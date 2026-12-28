---
kb_id: KB-REGION-wrist_hand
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
  id: wrist_hand
  scheme: limb
  label_ko: 손목·손·손가락
  label_en: Wrist / hand / fingers
  laterality: either
  quadrants: []
layers:
  skin: [손바닥·손등·손가락 피부]
  msk: [수근관, 정중신경, 수근골, 중수지 관절]
  organ: []
anatomical_ids: {fma_id: TODO, bodyparts3d_id: TODO, snomed_ct: TODO}
anatomy_basis: 표준 해부학 수준의 구조 목록(미검수). 복부 4분면·9분면 체계는 StatPearls 'Abdominal Examination' 인용(구조 문서 §2.3). 해부학자 검수 필요.
referred_pain_links: []
referred_pain_note: 출처로 확인된 연관·방사 엣지만 기록(카드 claim 연결). 연관통 맵 전체는 통증의학·해부학 자문 후 확장
conditions_mapped:
- condition_id: carpal_tunnel_syndrome
  name_ko: 손목터널증후군
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: rheumatoid_arthritis
  name_ko: 류마티스 관절염
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: within_days
  evidence_tier_app: C
  red_flag_rules: [RF-JOINT-HOT]
- condition_id: de_quervain_tenosynovitis
  name_ko: 드퀘르뱅 건초염(손목 엄지쪽 통증)
  role: primary
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: trigger_finger
  name_ko: 방아쇠수지(협착성 굴건 건초염)
  role: primary
  evidence: sourced
  claims: [C1, C2]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
- condition_id: cubital_tunnel_syndrome
  name_ko: 주관 증후군(팔꿈치 척골신경 포착)
  role: possible
  evidence: sourced
  claims: [C1]
  urgency: routine
  evidence_tier_app: C
  red_flag_rules: []
---

# 손목·손·손가락 (`wrist_hand`)

> 의사·해부학자 검수 전 초안. 구조 목록은 표준 해부 수준이며 FMA/BodyParts3D ID는 TODO.

| 레이어 | 구조 |
|---|---|
| L0 피부 표면 | 손바닥·손등·손가락 피부 |
| L1 근골격 | 수근관, 정중신경, 수근골, 중수지 관절 |
| L2 장기 | - |

## 이 영역에 매핑된 질환 카드 (자동 생성)
| 질환 | 역할 | 근거 | 긴급도(제안) |
|---|---|---|---|
| 손목터널증후군 (`carpal_tunnel_syndrome`) | primary | sourced C1 | 수일내 |
| 드퀘르뱅 건초염(손목 엄지쪽 통증) (`de_quervain_tenosynovitis`) | primary | sourced C1 | 일반 |
| 방아쇠수지(협착성 굴건 건초염) (`trigger_finger`) | primary | sourced C1,C2 | 일반 |
| 주관 증후군(팔꿈치 척골신경 포착) (`cubital_tunnel_syndrome`) | possible | sourced C1 | 일반 |
| 류마티스 관절염 (`rheumatoid_arthritis`) | possible | sourced C1 | 수일내 |
