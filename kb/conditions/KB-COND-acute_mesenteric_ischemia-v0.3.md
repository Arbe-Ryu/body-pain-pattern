---
kb_id: KB-COND-acute_mesenteric_ischemia
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [일반외과, 혈관외과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 장간막 허혈
  name_en: Acute mesenteric ischemia
  icd10_family: [K55]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd_diffuse
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality:
  - id: sudden_severe
    claims: [C4]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 진찰 소견에 비해 훨씬 심한 복통(pain out of proportion)이면 반증되기 전까지 장간막 허혈로 간주할 것을 권고
    claims: [C1]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 진찰 소견에 비해 극심한 복통 → 즉시 응급 평가
    claims: [C1, C3]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [CT 혈관조영(신속)]
recommendation:
  specialties: [일반외과, 혈관외과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C1, C3]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-28794797, pmid: '28794797', location: Statement 1 (Recommendation 1B), source_level: 'WSES 2017, 권고 1B', summary_ko: 진찰 소견에 비해 심한 복통은 반증될 때까지 급성 장간막 허혈로 간주, anchor_phrase: Severe abdominal pain out of proportion to physical examination findings should be assumed to be AMI until disproven, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-28794797, pmid: '28794797', location: 초록, source_level: WSES 2017, summary_ko: 진단 확립을 위해 CT 혈관조영의 신속한 사용이 핵심, anchor_phrase: prompt use of CT angiography to establish the diagnosis, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-28794797, pmid: '28794797', location: 초록, source_level: WSES 2017, summary_ko: 치료하지 않으면 생명을 위협하는 장 괴사로 진행, anchor_phrase: 'If untreated, this process will eventuate in life threatening', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-28794797, pmid: '28794797', location: Diagnosis, source_level: WSES 지침(2017), summary_ko: 갑작스러운 복통 발생 병력·산증·장기부전의 조합에 대한 높은 의심이 가장 중요, anchor_phrase: 'history of abrupt onset of abdominal pain, acidosis, and organ failure', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-28794797, type: guideline, pmid: '28794797', pmcid: PMC5545843, doi: 10.1186/s13017-017-0150-5, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5545843/', year: 2017, citation: 'Bala M, Kashuk J, Moore EE, et al. Acute mesenteric ischemia: guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2017;12:38.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [위험 요인(심방세동 등)·연령별 양상 문장 미확보, WSES 2022 개정판 및 국내 지침 미확인]
---

# 급성 장간막 허혈 (Acute mesenteric ischemia) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 복부 전체/위치 불분명 (`abd_diffuse`) | primary | C1 |

통증 양상 후보: 갑작스러운 극심한(벼락)(C4)

## 2. 증상·소견 (출처 근거)
- 진찰 소견에 비해 훨씬 심한 복통(pain out of proportion)이면 반증되기 전까지 장간막 허혈로 간주할 것을 권고 *[C1]*

**레드플래그(응급 안내 후보)**
- 진찰 소견에 비해 극심한 복통 → 즉시 응급 평가 *[C1, C3]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- CT 혈관조영(신속)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 진찰 소견에 비해 심한 복통은 반증될 때까지 급성 장간막 허혈로 간주 | SRC-PMID-28794797 — Statement 1 (Recommendation 1B) | WSES 2017, 권고 1B | verified_in_fulltext |
| C2 | 진단 확립을 위해 CT 혈관조영의 신속한 사용이 핵심 | SRC-PMID-28794797 — 초록 | WSES 2017 | verified_in_fulltext |
| C3 | 치료하지 않으면 생명을 위협하는 장 괴사로 진행 | SRC-PMID-28794797 — 초록 | WSES 2017 | verified_in_fulltext |
| C4 | 갑작스러운 복통 발생 병력·산증·장기부전의 조합에 대한 높은 의심이 가장 중요 | SRC-PMID-28794797 — Diagnosis | WSES 지침(2017) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 일반외과, 혈관외과, 응급의학과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-28794797 · PMID 28794797 · PMC5545843 | guideline | 2017 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 위험 요인(심방세동 등)·연령별 양상 문장 미확보
- [ ] WSES 2022 개정판 및 국내 지침 미확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
