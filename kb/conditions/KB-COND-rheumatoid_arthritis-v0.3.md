---
kb_id: KB-COND-rheumatoid_arthritis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [류마티스내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 류마티스 관절염
  name_en: Rheumatoid arthritis
  icd10_family: [M05, M06]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: wrist_hand
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 관절 염증, 특히 다발성 관절염이 있을 때 의심; 대칭적인 작은 관절 다발관절염·아침 뻣뻣함·전신 증상이 특징적
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: morning_stiffness
    label_ko: 아침 뻣뻣함
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 한 관절만 갑자기 뜨겁고 붓고 열이 나면 감염성 관절염 배제가 우선 — RF-JOINT-HOT
    claims: [C9]
    rule_ids: [RF-JOINT-HOT]
    evidence: sourced
  tests_to_confirm_by_clinician: ['염증 수치(CRP), 류마티스인자, 항CCP항체(의료진 판단)']
recommendation:
  specialties: [류마티스내과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-39556634, pmid: '39556634', location: 초록, source_level: AFP 리뷰(2024), summary_ko: '관절 염증·특히 다발관절염에서 의심; 대칭적 작은 관절 다발관절염, 아침 뻣뻣함, 전신 증상이 특징', anchor_phrase: 'Additional characteristic features include symmetrical small joint polyarthritis, morning stiffness, and constitutional symptoms', grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-39556634, pmid: '39556634', location: 초록, source_level: AFP 리뷰(2024), summary_ko: '유용한 검사: CRP 등 염증 지표, 류마티스인자, 항CCP 항체', anchor_phrase: 'Useful diagnostic tests include inflammatory markers such as C-reactive protein, rheumatoid factor, and anti-cyclic citrullinated peptide antibody', grounding: verified_in_abstract, verification_url: null}
- {id: C9, source_id: SRC-PMID-31899698, pmid: '31899698', location: Key points, source_level: 리뷰(JBJS Rev 2020), summary_ko: 무릎의 급성 세균성 화농성 관절염은 정형외과적 응급, anchor_phrase: Acute bacterial septic arthritis of the knee is an orthopaedic emergency, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-39556634, type: narrative_review, pmid: '39556634', pmcid: null, doi: null, url: 'https://pubmed.ncbi.nlm.nih.gov/39556634/', year: 2024, citation: 'Peterson E, Gallagher MK, Wilbur J. Rheumatoid Arthritis: Diagnosis and Management for the Family Physician. Am Fam Physician. 2024;110(5):515-526.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-33942576, type: guideline, pmid: '33942576', pmcid: PMC8093604, doi: 10.3346/jkms.2021.36.e109, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8093604/', year: 2021, citation: 'Seo MR, Kim G, Moon KW, et al. Quality Indicators for Evaluating the Health Care of Patients with Rheumatoid Arthritis: a Korean Expert Consensus. J Korean Med Sci. 2021;36(17):e109.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-31899698, type: narrative_review, pmid: '31899698', pmcid: null, doi: 10.2106/JBJS.RVW.19.00059, url: 'https://pubmed.ncbi.nlm.nih.gov/31899698/', year: 2020, citation: 'Elsissy JG, Liu JN, Wilton PJ, et al. Bacterial Septic Arthritis of the Adult Native Knee Joint: A Review. JBJS Rev. 2020;8(1):e0059.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: ['아침 뻣뻣함 지속시간(예: 30분↑) 근거 미확인 → 라벨에서 제외', '''손목·손'' 영역은 작은 관절 위치 문장 미확보로 possible', 2010 ACR/EULAR 분류기준 본문 미확인(초록 없음/비공개), 국내 대한류마티스학회 RA 지침은 검색 결과 없음(axSpA 지침만 확인), 감염 의심 문구는 '화농성 관절염=응급'(C9)만 지지 — 'RA 환자에서 한 관절만 급성 악화' 조합은 출처 문장 없음]
---

# 류마티스 관절염 (Rheumatoid arthritis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 손목·손·손가락 (`wrist_hand`) | possible | C1 |

## 2. 증상·소견 (출처 근거)
- 관절 염증, 특히 다발성 관절염이 있을 때 의심; 대칭적인 작은 관절 다발관절염·아침 뻣뻣함·전신 증상이 특징적 *[C1]*

**동반 증상 후보**: 아침 뻣뻣함 [C1]

**레드플래그(응급 안내 후보)**
- 한 관절만 갑자기 뜨겁고 붓고 열이 나면 감염성 관절염 배제가 우선 — RF-JOINT-HOT *[C9]* → 규칙 RF-JOINT-HOT

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 염증 수치(CRP), 류마티스인자, 항CCP항체(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 관절 염증·특히 다발관절염에서 의심; 대칭적 작은 관절 다발관절염, 아침 뻣뻣함, 전신 증상이 특징 | SRC-PMID-39556634 — 초록 | AFP 리뷰(2024) | verified_in_abstract |
| C2 | 유용한 검사: CRP 등 염증 지표, 류마티스인자, 항CCP 항체 | SRC-PMID-39556634 — 초록 | AFP 리뷰(2024) | verified_in_abstract |
| C9 | 무릎의 급성 세균성 화농성 관절염은 정형외과적 응급 | SRC-PMID-31899698 — Key points | 리뷰(JBJS Rev 2020) | verified_in_abstract |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 류마티스내과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-39556634 · PMID 39556634 | narrative_review | 2024 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-33942576 · PMID 33942576 · PMC8093604 | guideline | 2021 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-31899698 · PMID 31899698 | narrative_review | 2020 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 아침 뻣뻣함 지속시간(예: 30분↑) 근거 미확인 → 라벨에서 제외
- [ ] '손목·손' 영역은 작은 관절 위치 문장 미확보로 possible
- [ ] 2010 ACR/EULAR 분류기준 본문 미확인(초록 없음/비공개)
- [ ] 국내 대한류마티스학회 RA 지침은 검색 결과 없음(axSpA 지침만 확인)
- [ ] 감염 의심 문구는 '화농성 관절염=응급'(C9)만 지지 — 'RA 환자에서 한 관절만 급성 악화' 조합은 출처 문장 없음
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
