---
kb_id: KB-COND-trigeminal_neuralgia
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [신경과, 신경외과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 삼차신경통
  name_en: Trigeminal neuralgia
  icd10_family: [G50]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: face_maxillary
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  - id: face_jaw
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality:
  - id: electric
    claims: [C2]
    evidence: sourced
  - id: sharp
    claims: [C2]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 한쪽 얼굴의 반복되는 발작성 통증; 강렬하고 날카로우며 전기 충격 같은 양상
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 안면 감각 소실·다른 뇌신경 증상·반복 발작 없는 지속 통증 → 의료진 평가(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [진찰·MRI(의료진 판단)]
recommendation:
  specialties: [신경과, 신경외과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-39860534, pmid: '39860534', location: Diagnosis, source_level: 리뷰(2025), summary_ko: 고전적 삼차신경통은 반복되는 한쪽 안면 통증 발작, anchor_phrase: recurrent paroxysms of unilateral facial pain, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-39860534, pmid: '39860534', location: Clinical features, source_level: 리뷰(2025), summary_ko: 통증은 강렬하고 날카로우며 흔히 전기 충격 같은 느낌, anchor_phrase: 'intense, sharp, and often described as an electric shock-like sensation', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-39860534, type: narrative_review, pmid: '39860534', pmcid: PMC11765769, doi: 10.3390/jcm14020528, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11765769/', year: 2025, citation: 'Liu Y, Tanaka E. Pathogenesis, Diagnosis, and Management of Trigeminal Neuralgia: A Narrative Review. J Clin Med. 2025;14(2).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-30860637, type: guideline, pmid: '30860637', pmcid: null, doi: 10.1111/ene.13950, url: 'https://pubmed.ncbi.nlm.nih.gov/30860637/', year: 2019, citation: 'Bendtsen L, Zakrzewska JM, Abbott J, et al. European Academy of Neurology guideline on trigeminal neuralgia. Eur J Neurol. 2019;26(6):831-849.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [삼차신경 분지(V1/V2/V3)별 위치 근거 미확보, EAN 2019 지침(30860637) 초록 — 진단 문장 미확보]
---

# 삼차신경통 (Trigeminal neuralgia) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 볼·광대(상악) 부위 (`face_maxillary`) | possible | C1 |
| 턱·턱관절·귀 앞 (`face_jaw`) | possible | C1 |

통증 양상 후보: 전기 오는 듯한(C2), 콕콕/날카로운(C2)

## 2. 증상·소견 (출처 근거)
- 한쪽 얼굴의 반복되는 발작성 통증; 강렬하고 날카로우며 전기 충격 같은 양상 *[C1, C2]*

**레드플래그(응급 안내 후보)**
- 안면 감각 소실·다른 뇌신경 증상·반복 발작 없는 지속 통증 → 의료진 평가(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰·MRI(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 고전적 삼차신경통은 반복되는 한쪽 안면 통증 발작 | SRC-PMID-39860534 — Diagnosis | 리뷰(2025) | verified_in_fulltext |
| C2 | 통증은 강렬하고 날카로우며 흔히 전기 충격 같은 느낌 | SRC-PMID-39860534 — Clinical features | 리뷰(2025) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 신경과, 신경외과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-39860534 · PMID 39860534 · PMC11765769 | narrative_review | 2025 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-30860637 · PMID 30860637 | guideline | 2019 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 삼차신경 분지(V1/V2/V3)별 위치 근거 미확보
- [ ] EAN 2019 지침(30860637) 초록 — 진단 문장 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
