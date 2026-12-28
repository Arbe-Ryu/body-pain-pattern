---
kb_id: KB-COND-acute_otitis_media
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [이비인후과, 소아청소년과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 중이염
  name_en: Acute otitis media
  icd10_family: [H66]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: ear
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 심한 귀 통증(이통)이나 39.0°C 이상 발열이 있으면 즉시 항생제 대상 기준에 포함
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: ear_pain
    label_ko: 귀 통증
    claims: [C1, C2]
    evidence: sourced
  - id: fever
    label_ko: 발열
    claims: [C1, C2]
    evidence: sourced
  red_flags:
  - text: 귓바퀴 뒤 부종·안면마비·심한 어지럼/두통 → 응급(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [이경 검사(고막 소견)]
recommendation:
  specialties: [이비인후과, 소아청소년과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-24661591, pmid: '24661591', location: 초록/Treatment, source_level: 리뷰(2014), summary_ko: '일부 환자만 즉시 항생제가 필요: 심한 이통 및/또는 39.0°C 이상 발열이 있는 소아, 6개월 미만 영아 등', anchor_phrase: children with severe otalgia and/or fever, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-22876048, pmid: '22876048', location: Definition, source_level: 대한이비인후과학회 등 한국 소아 중이염 진료지침(2012), summary_ko: 급성 중이염 진단은 귀 통증·발열의 갑작스러운 발생과 중이 삼출·고막 발적에 근거, anchor_phrase: The diagnosis of AOM is based on an abrupt onset of otalgia and fever with fluid in the middle ear, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-24661591, type: narrative_review, pmid: '24661591', pmcid: PMC3965963, doi: 10.3238/arztebl.2014.0151, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3965963/', year: 2014, citation: 'Thomas JP, Berner R, Zahnert T, et al. Acute otitis media--a structured approach. Dtsch Arztebl Int. 2014;111(9):151-9; quiz 160.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-23439909, type: guideline, pmid: '23439909', pmcid: null, doi: 10.1542/peds.2012-3488, url: 'https://pubmed.ncbi.nlm.nih.gov/23439909/', year: 2013, citation: 'Lieberthal AS, Carroll AE, Chonmaitree T, et al. The diagnosis and management of acute otitis media. Pediatrics. 2013;131(3):e964-99.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-22876048, type: guideline, pmid: '22876048', pmcid: PMC3410229, doi: 10.3346/jkms.2012.27.8.835, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3410229/', year: 2012, citation: 'Lee HJ, Park SK, Choi KY, et al. Korean clinical practice guidelines: otitis media in children. J Korean Med Sci. 2012;27(8):835-48.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [성인 급성 중이염 근거 미확보(소아 중심 출처), AAP 2013(23439909) 초록 미확인, 'v3: 한국 지침 대상은 15세 미만 소아 — 성인 적용은 의사 판단', 레드플래그(유양돌기염·안면마비) 문장은 여전히 미확보]
---

# 급성 중이염 (Acute otitis media) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 귀 (`ear`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 심한 귀 통증(이통)이나 39.0°C 이상 발열이 있으면 즉시 항생제 대상 기준에 포함 *[C1]*

**동반 증상 후보**: 귀 통증 [C1, C2], 발열 [C1, C2]

**레드플래그(응급 안내 후보)**
- 귓바퀴 뒤 부종·안면마비·심한 어지럼/두통 → 응급(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 이경 검사(고막 소견)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 일부 환자만 즉시 항생제가 필요: 심한 이통 및/또는 39.0°C 이상 발열이 있는 소아, 6개월 미만 영아 등 | SRC-PMID-24661591 — 초록/Treatment | 리뷰(2014) | verified_in_fulltext |
| C2 | 급성 중이염 진단은 귀 통증·발열의 갑작스러운 발생과 중이 삼출·고막 발적에 근거 | SRC-PMID-22876048 — Definition | 대한이비인후과학회 등 한국 소아 중이염 진료지침(2012) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 이비인후과, 소아청소년과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-24661591 · PMID 24661591 · PMC3965963 | narrative_review | 2014 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-23439909 · PMID 23439909 | guideline | 2013 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-22876048 · PMID 22876048 · PMC3410229 | guideline | 2012 | CC BY-NC-3.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 성인 급성 중이염 근거 미확보(소아 중심 출처)
- [ ] AAP 2013(23439909) 초록 미확인
- [ ] v3: 한국 지침 대상은 15세 미만 소아 — 성인 적용은 의사 판단
- [ ] 레드플래그(유양돌기염·안면마비) 문장은 여전히 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
