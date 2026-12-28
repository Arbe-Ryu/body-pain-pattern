---
kb_id: KB-COND-cluster_headache
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [신경과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 군발두통
  name_en: Cluster headache
  icd10_family: [G44]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: face_periorbital
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  - id: head_temporal
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality:
  - id: sudden_severe
    claims: [C1]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 엄격하게 한쪽의 심한 통증 발작; 안와·안와상·측두 부위
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: autonomic_eye_nose
    label_ko: 같은 쪽 눈물·코막힘 등 자율신경 증상
    claims: [C2]
    evidence: sourced
  red_flags:
  - text: 벼락 두통·신경학적 결손 동반 시 응급 규칙 우선
    claims: [C3]
    rule_ids: [RF-HEADACHE-THUNDERCLAP]
    evidence: sourced
  tests_to_confirm_by_clinician: [진찰·병력, 초발·비전형이면 영상검사 필요 여부는 의료진 판단]
recommendation:
  specialties: [신경과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-38524268, pmid: '38524268', location: Introduction, source_level: 리뷰(2024), summary_ko: 군발두통은 안와·안와상·측두 부위의 엄격한 한쪽 심한 통증 발작, anchor_phrase: 'strictly unilateral, of orbital, supraorbital, temporal', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-38524268, pmid: '38524268', location: Introduction, source_level: 리뷰(2024), summary_ko: 삼차자율신경두통은 같은 쪽 뇌신경 자율신경 증상을 동반, anchor_phrase: ipsilateral cranial autonomic, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-38524268, pmid: '38524268', location: Differential diagnosis, source_level: 리뷰(2024), summary_ko: '신경학적 진찰 이상, 다른 두통 발작 혼재, 비전형 지속시간 등은 군발두통과 맞지 않는 비전형 특징으로 주의를 요함', anchor_phrase: Atypical features of CH that should alert the clinician are, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-38524268, type: narrative_review, pmid: '38524268', pmcid: PMC10957682, doi: 10.3389/fpain.2024.1373528, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10957682/', year: 2024, citation: 'San-Juan D, Velez-Jimenez K, Hoffmann J, et al. Cluster headache: an update on clinical features, epidemiology, pathophysiology, diagnosis, and treatment. Front Pain Res (Lausanne). 2024;5:1373528.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-37515405, type: guideline, pmid: '37515405', pmcid: null, doi: 10.1111/ene.15956, url: 'https://pubmed.ncbi.nlm.nih.gov/37515405/', year: 2023, citation: 'May A, Evers S, Goadsby PJ, et al. European Academy of Neurology guidelines on the treatment of cluster headache. Eur J Neurol. 2023;30(10):2955-2979.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [발작 지속시간·빈도 수치는 원문 미확인, 산소·트립탄 치료 문장은 앱 범위 밖, EAN 2023(37515405) 초록 상세 미확인]
---

# 군발두통 (Cluster headache) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 눈 주위·눈 뒤 (`face_periorbital`) | primary | C1 |
| 관자놀이(측두부) (`head_temporal`) | possible | C1 |

통증 양상 후보: 갑작스러운 극심한(벼락)(C1)

## 2. 증상·소견 (출처 근거)
- 엄격하게 한쪽의 심한 통증 발작; 안와·안와상·측두 부위 *[C1]*

**동반 증상 후보**: 같은 쪽 눈물·코막힘 등 자율신경 증상 [C2]

**레드플래그(응급 안내 후보)**
- 벼락 두통·신경학적 결손 동반 시 응급 규칙 우선 *[C3]* → 규칙 RF-HEADACHE-THUNDERCLAP

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰·병력
- 초발·비전형이면 영상검사 필요 여부는 의료진 판단

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 군발두통은 안와·안와상·측두 부위의 엄격한 한쪽 심한 통증 발작 | SRC-PMID-38524268 — Introduction | 리뷰(2024) | verified_in_fulltext |
| C2 | 삼차자율신경두통은 같은 쪽 뇌신경 자율신경 증상을 동반 | SRC-PMID-38524268 — Introduction | 리뷰(2024) | verified_in_fulltext |
| C3 | 신경학적 진찰 이상, 다른 두통 발작 혼재, 비전형 지속시간 등은 군발두통과 맞지 않는 비전형 특징으로 주의를 요함 | SRC-PMID-38524268 — Differential diagnosis | 리뷰(2024) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 신경과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-38524268 · PMID 38524268 · PMC10957682 | narrative_review | 2024 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-37515405 · PMID 37515405 | guideline | 2023 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 발작 지속시간·빈도 수치는 원문 미확인
- [ ] 산소·트립탄 치료 문장은 앱 범위 밖
- [ ] EAN 2023(37515405) 초록 상세 미확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
