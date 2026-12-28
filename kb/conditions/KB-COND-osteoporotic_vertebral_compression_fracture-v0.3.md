---
kb_id: KB-COND-osteoporotic_vertebral_compression_fracture
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 신경외과, 내분비내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 척추 압박골절(골다공증성)
  name_en: Vertebral compression fracture
  icd10_family: [M80, M48]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: back_lumbar
    role: possible
    claims: [C3]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 척추 압박골절의 원인은 외상·골다공증·종양 침윤 등이며 골다공증성이 가장 흔함
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 고령·장기 스테로이드 사용·심한 외상·타박상/찰과상이 있는 요통은 골절 평가가 필요할 수 있음(개별 적색경보의 진단 가치는 제한적)
    claims: [C3, C4, C5]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [영상(X선/MRI 등)은 의료진 판단]
recommendation:
  specialties: [정형외과, 신경외과, 내분비내과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-37236738, pmid: '37236738', location: 초록, source_level: ACR Appropriateness Criteria(2022), summary_ko: 압박골절은 외상·골다공증·종양 등 다양한 원인; 골다공증성이 가장 흔함, anchor_phrase: 'can have a variety of etiologies, including trauma, osteoporosis, or neoplastic infiltration', grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-37236738, pmid: '37236738', location: 초록, source_level: ACR Appropriateness Criteria(2022), summary_ko: 골다공증 관련 골절이 압박골절의 가장 흔한 원인, anchor_phrase: Osteoporosis related fractures are the most common cause of VCFs, grounding: verified_in_abstract, verification_url: null}
- {id: C3, source_id: SRC-PMID-37615643, pmid: '37615643', location: Background, source_level: Cochrane 리뷰(2023), summary_ko: 요통 환자에서 척추골절 선별용 적색경보(고령·외상·스테로이드 사용 등)의 진단 정확도는 여전히 불분명, anchor_phrase: 'the diagnostic accuracy of recommended red flags (e.g. older age, trauma, corticosteroid use) remains unclear', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-24335669, pmid: '24335669', location: Results, source_level: 체계적 고찰(BMJ 2013), summary_ko: '골절 검출 사후확률이 가장 높았던 적색경보: 고령, 장기 스테로이드 사용, 심한 외상, 타박상/찰과상', anchor_phrase: The red flags with the highest post-test probability for detection of fracture were older age, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-37615643, pmid: '37615643', location: Background, source_level: Cochrane 리뷰(2023), summary_ko: 요통 환자에서 척추골절 등 심각한 병리가 의심되면 추가 검사와 특이 치료가 필요, anchor_phrase: Patients identified with an increased likelihood of having a serious pathology will likely require additional investigations and specific treatment, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-37236738, type: guideline, pmid: '37236738', pmcid: null, doi: 10.1016/j.jacr.2023.02.015, url: 'https://pubmed.ncbi.nlm.nih.gov/37236738/', year: 2023, citation: 'Expert Panels on Neurological Imaging, Interventional Radiology, and Musculoskeletal Imaging, Khan MA, Jennings JW, et al. ACR Appropriateness Criteria® Management of Vertebral Compression Fractures: 2022 Update. J Am Coll Radiol. 2023;20(5S):S102-S124.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-39894268, type: guideline, pmid: '39894268', pmcid: null, doi: 10.1016/j.spinee.2025.01.016, url: 'https://pubmed.ncbi.nlm.nih.gov/39894268/', year: 2025, citation: 'Cho CH, Hwang SW, Mazanec DJ, et al. Guideline summary review: an evidence-based clinical guideline for the diagnosis and treatment of adults with osteoporotic vertebral compression fractures. Spine J. 2025;25(8):1670-1687.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-37615643, type: narrative_review, pmid: '37615643', pmcid: PMC10448864, doi: 10.1002/14651858.CD014461.pub2, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10448864/', year: 2023, citation: 'Han CS, Hancock MJ, Downie A, et al. Red flags to screen for vertebral fracture in people presenting with low back pain. Cochrane Database Syst Rev. 2023;8(8):CD014461.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-24335669, type: systematic_review, pmid: '24335669', pmcid: PMC3898572, doi: 10.1136/bmj.f7095, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3898572/', year: 2013, citation: 'Downie A, Williams CM, Henschke N, et al. Red flags to screen for malignancy and fracture in patients with low back pain: systematic review. BMJ. 2013;347:f7095.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [NASS 2025 요약은 초록만 — 본문 확인 필요, 통증 위치는 흉요추 이행부 가능성 — 근거 없음, 급성 심한 등통증·체위 변화 악화 같은 고유 증상 문장은 여전히 미확보, back_lumbar 연결은 '요통 환자' 대상 연구 범위 근거 — 흉요추 이행부 위치 근거 없음]
---

# 척추 압박골절(골다공증성) (Vertebral compression fracture) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 허리(요추부) (`back_lumbar`) | possible | C3 |

## 2. 증상·소견 (출처 근거)
- 척추 압박골절의 원인은 외상·골다공증·종양 침윤 등이며 골다공증성이 가장 흔함 *[C1, C2]*

**레드플래그(응급 안내 후보)**
- 고령·장기 스테로이드 사용·심한 외상·타박상/찰과상이 있는 요통은 골절 평가가 필요할 수 있음(개별 적색경보의 진단 가치는 제한적) *[C3, C4, C5]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 영상(X선/MRI 등)은 의료진 판단

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 압박골절은 외상·골다공증·종양 등 다양한 원인; 골다공증성이 가장 흔함 | SRC-PMID-37236738 — 초록 | ACR Appropriateness Criteria(2022) | verified_in_abstract |
| C2 | 골다공증 관련 골절이 압박골절의 가장 흔한 원인 | SRC-PMID-37236738 — 초록 | ACR Appropriateness Criteria(2022) | verified_in_abstract |
| C3 | 요통 환자에서 척추골절 선별용 적색경보(고령·외상·스테로이드 사용 등)의 진단 정확도는 여전히 불분명 | SRC-PMID-37615643 — Background | Cochrane 리뷰(2023) | verified_in_fulltext |
| C4 | 골절 검출 사후확률이 가장 높았던 적색경보: 고령, 장기 스테로이드 사용, 심한 외상, 타박상/찰과상 | SRC-PMID-24335669 — Results | 체계적 고찰(BMJ 2013) | verified_in_fulltext |
| C5 | 요통 환자에서 척추골절 등 심각한 병리가 의심되면 추가 검사와 특이 치료가 필요 | SRC-PMID-37615643 — Background | Cochrane 리뷰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 신경외과, 내분비내과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-37236738 · PMID 37236738 | guideline | 2023 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-39894268 · PMID 39894268 | guideline | 2025 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-37615643 · PMID 37615643 · PMC10448864 | narrative_review | 2023 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-24335669 · PMID 24335669 · PMC3898572 | systematic_review | 2013 | CC BY-NC-3.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] NASS 2025 요약은 초록만 — 본문 확인 필요
- [ ] 통증 위치는 흉요추 이행부 가능성 — 근거 없음
- [ ] 급성 심한 등통증·체위 변화 악화 같은 고유 증상 문장은 여전히 미확보
- [ ] back_lumbar 연결은 '요통 환자' 대상 연구 범위 근거 — 흉요추 이행부 위치 근거 없음
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
