---
kb_id: KB-COND-acute_pyelonephritis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [비뇨의학과, 감염내과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 신우신염
  name_en: Acute pyelonephritis
  icd10_family: [N10]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_right_lumbar
    role: possible
    claims: [C4, C5]
    evidence: sourced
    layer: organ
  - id: abd9_left_lumbar
    role: possible
    claims: [C4, C5]
    evidence: sourced
    layer: organ
  - id: back_lumbar
    role: possible
    claims: [C5]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 상부 요로감염(신우신염)은 하부 요로감염과 부위로 구분되며, 발열을 동반하는 경우가 흔히 언급됨
    claims: [C2, C3]
    evidence: sourced
  associated_symptoms:
  - id: fever
    label_ko: 발열
    claims: [C3, C4]
    evidence: sourced
  - id: dysuria
    label_ko: 배뇨통
    claims: [C4]
    evidence: sourced
  red_flags: []
  tests_to_confirm_by_clinician: [소변검사·배양(의료진 판단)]
recommendation:
  specialties: [비뇨의학과, 감염내과, 응급의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-21292654, pmid: '21292654', location: 초록, source_level: IDSA/ESCMID 2011 지침, summary_ko: 이 지침은 폐경 전·비임신·비뇨기 이상 없는 여성의 급성 단순 방광염·신우신염 치료를 다룸(적용 범위 제한), anchor_phrase: acute uncomplicated cystitis and pyelonephritis, grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-29637759, pmid: '29637759', location: Introduction, source_level: '대한감염학회·대한요로생식기감염학회 등 지침(2018, 지역사회 요로감염)', summary_ko: 요로감염은 감염 부위에 따라 상부(신우신염)와 하부(방광염·전립선염)로 분류, anchor_phrase: 'They are classified as upper UTIs (pyelonephritis) and lower UTIs (cystitis, prostatitis) depending on the site of infection', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-29637759, pmid: '29637759', location: Introduction, source_level: 한국 지침(2018), summary_ko: 발열을 동반한 상부 요로감염에는 정맥 세팔로스포린을 흔히 투여(상부 요로감염에 발열이 동반됨), anchor_phrase: Intravenous cephalosporins are commonly administered for upper UTIs accompanied by fever, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-29637759, pmid: '29637759', location: Introduction, source_level: 대한감염학회 등 한국 지침(2018), summary_ko: 급성 신우신염(상부 요로감염)은 배뇨통·발열·오한·옆구리 통증·오심·구토로 나타남, anchor_phrase: 'manifest as pain during urination, fever, chills, flank pain, nausea, and vomiting', grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-41597508, pmid: '41597508', location: Definition, source_level: 리뷰(2026), summary_ko: '급성 신우신염은 발열(≥38 °C)과 옆구리 통증 또는 늑골척추각 압통, 농뇨·세균뇨로 정의', anchor_phrase: 'flank pain or costovertebral angle tenderness, and laboratory evidence of pyuria and bacteriuria', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-21292654, type: guideline, pmid: '21292654', pmcid: null, doi: 10.1093/cid/ciq257, url: 'https://pubmed.ncbi.nlm.nih.gov/21292654/', year: 2011, citation: 'Gupta K, Hooton TM, Naber KG, et al. International clinical practice guidelines for the treatment of acute uncomplicated cystitis and pyelonephritis in women: A 2010 update by the Infectious Diseases Society of America and the European Society for Microbiology and Infectious Diseases. Clin Infect Dis. 2011;52(5):e103-20.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-29637759, type: guideline, pmid: '29637759', pmcid: PMC5895837, doi: 10.3947/ic.2018.50.1.67, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5895837/', year: 2018, citation: 'Kang CI, Kim J, Park DW, et al. Clinical Practice Guidelines for the Antibiotic Treatment of Community-Acquired Urinary Tract Infections. Infect Chemother. 2018;50(1):67-100.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
- {id: SRC-PMID-41597508, type: systematic_review, pmid: '41597508', pmcid: PMC12844392, doi: 10.3390/medicina62010222, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12844392/', year: 2026, citation: 'Chițu MC, Salmen T, Răducanu PR, et al. Clinical Characteristics, Microbiological Spectrum, Biomarkers, and Imaging Insights in Acute Pyelonephritis and Its Complicated Forms-A Systematic Review. Medicina (Kaunas). 2026;62(1).', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: false, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [증상·위치 근거 문장 미확보(옆구리 통증·발열 등은 미검증 표시) — OA 리뷰/국내 지침 보강 필요, 복잡성 요로감염·남성·임신·소아는 범위 밖, 옆구리 통증·늑골척추각 압통 문장 미확보 — 영역 매핑 unverified, 발열 연결은 치료 문맥의 간접 서술(C3) — 증상 빈도 근거 아님, 'v3: ''옆구리''는 좌우 구분 없는 문장 — 앱은 사용자가 표시한 쪽을 사용. 늑골척추각(C5)은 허리 영역 후방에 대응(해부학자 확인)']
---

# 급성 신우신염 (Acute pyelonephritis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 우측 옆구리(요부) (`abd9_right_lumbar`) | possible | C4, C5 |
| 좌측 옆구리(요부) (`abd9_left_lumbar`) | possible | C4, C5 |
| 허리(요추부) (`back_lumbar`) | possible | C5 |

## 2. 증상·소견 (출처 근거)
- 상부 요로감염(신우신염)은 하부 요로감염과 부위로 구분되며, 발열을 동반하는 경우가 흔히 언급됨 *[C2, C3]*

**동반 증상 후보**: 발열 [C3, C4], 배뇨통 [C4]

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 소변검사·배양(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 이 지침은 폐경 전·비임신·비뇨기 이상 없는 여성의 급성 단순 방광염·신우신염 치료를 다룸(적용 범위 제한) | SRC-PMID-21292654 — 초록 | IDSA/ESCMID 2011 지침 | verified_in_abstract |
| C2 | 요로감염은 감염 부위에 따라 상부(신우신염)와 하부(방광염·전립선염)로 분류 | SRC-PMID-29637759 — Introduction | 대한감염학회·대한요로생식기감염학회 등 지침(2018, 지역사회 요로감염) | verified_in_fulltext |
| C3 | 발열을 동반한 상부 요로감염에는 정맥 세팔로스포린을 흔히 투여(상부 요로감염에 발열이 동반됨) | SRC-PMID-29637759 — Introduction | 한국 지침(2018) | verified_in_fulltext |
| C4 | 급성 신우신염(상부 요로감염)은 배뇨통·발열·오한·옆구리 통증·오심·구토로 나타남 | SRC-PMID-29637759 — Introduction | 대한감염학회 등 한국 지침(2018) | verified_in_fulltext |
| C5 | 급성 신우신염은 발열(≥38 °C)과 옆구리 통증 또는 늑골척추각 압통, 농뇨·세균뇨로 정의 | SRC-PMID-41597508 — Definition | 리뷰(2026) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 비뇨의학과, 감염내과, 응급의학과
- 긴급도(제안): **당일** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-21292654 · PMID 21292654 | guideline | 2011 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-29637759 · PMID 29637759 · PMC5895837 | guideline | 2018 | CC BY-NC-3.0 | summary_and_link_only |
| SRC-PMID-41597508 · PMID 41597508 · PMC12844392 | systematic_review | 2026 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 증상·위치 근거 문장 미확보(옆구리 통증·발열 등은 미검증 표시) — OA 리뷰/국내 지침 보강 필요
- [ ] 복잡성 요로감염·남성·임신·소아는 범위 밖
- [ ] 옆구리 통증·늑골척추각 압통 문장 미확보 — 영역 매핑 unverified
- [ ] 발열 연결은 치료 문맥의 간접 서술(C3) — 증상 빈도 근거 아님
- [ ] v3: '옆구리'는 좌우 구분 없는 문장 — 앱은 사용자가 표시한 쪽을 사용. 늑골척추각(C5)은 허리 영역 후방에 대응(해부학자 확인)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
