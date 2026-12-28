---
kb_id: KB-COND-nonspecific_low_back_pain
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 재활의학과, 가정의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 비특이적 요통(근골격계 요통)
  name_en: Non-specific low back pain
  icd10_family: [M54]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: back_lumbar
    role: primary
    claims: [C3]
    evidence: sourced
    layer: msk
  - id: back_sacral_buttock
    role: possible
    claims: [C4]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 위험 신호(적색경보)가 없는 요통은 평가 후 위험도에 따라 계층화하여 관리
    claims: [C1]
    evidence: sourced
  - text: 적색경보 각각의 진단 가치는 제한적이므로 단일 경고 항목만으로 판단하지 않음
    claims: [C2]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 적색경보·경고 증상(발열, 암 병력, 진행하는 신경학적 증상 등)을 먼저 확인
    claims: [C1]
    rule_ids: [RF-CAUDA-EQUINA]
    evidence: sourced
  tests_to_confirm_by_clinician: [문진으로 경고 증상 확인]
recommendation:
  specialties: [정형외과, 재활의학과, 가정의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-38407016, pmid: '38407016', location: RESULTS, source_level: 네덜란드 물리치료 지침(2024), summary_ko: '포괄적 평가에는 경고 증상·적색경보 확인이 포함되고, 환자를 위험도별 치료 프로필로 분류', anchor_phrase: including the identification of alarm symptoms and red flags, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-24335669, pmid: '24335669', location: Results, source_level: 체계적 고찰(BMJ 2013), summary_ko: 현재 지침의 적색경보 중 다수는 골절·악성종양 가능성을 거의 바꾸지 못하거나 정확도가 검증되지 않음, anchor_phrase: Many red flags in current guidelines provide virtually no change in probability of fracture or malignancy or have untested diagnostic accuracy, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-28192789, pmid: '28192789', location: DESCRIPTION, source_level: ACP 임상진료지침(2017), summary_ko: 지침 대상은 요통(low back pain)의 비침습 치료, anchor_phrase: clinical recommendations on noninvasive treatment of low back pain, grounding: verified_in_abstract, verification_url: null}
- {id: C4, source_id: SRC-PMID-38407016, pmid: '38407016', location: Definition, source_level: 진료지침(2024), summary_ko: 허리통증은 한쪽 또는 양쪽 엉덩이·다리 통증을 동반할 수 있음, anchor_phrase: LBP may be accompanied by pain into one or both buttocks and/or legs, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-38407016, type: guideline, pmid: '38407016', pmcid: PMC11112513, doi: 10.23736/S1973-9087.24.08352-7, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11112513/', year: 2024, citation: 'Apeldoorn AT, Swart NM, Conijn D, et al. Management of low back pain and lumbosacral radicular syndrome: the Guideline of the Royal Dutch Society for Physical Therapy (KNGF). Eur J Phys Rehabil Med. 2024;60(2):292-318.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-28192789, type: guideline, pmid: '28192789', pmcid: null, doi: 10.7326/M16-2367, url: 'https://pubmed.ncbi.nlm.nih.gov/28192789/', year: 2017, citation: 'Qaseem A, Wilt TJ, McLean RM, et al. Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians. Ann Intern Med. 2017;166(7):514-530.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-24335669, type: systematic_review, pmid: '24335669', pmcid: PMC3898572, doi: 10.1136/bmj.f7095, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3898572/', year: 2013, citation: 'Downie A, Williams CM, Henschke N, et al. Red flags to screen for malignancy and fracture in patients with low back pain: systematic review. BMJ. 2013;347:f7095.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 증상 기술(통증 양상·위치) 근거 없음 — 매핑 unverified, ACP 2017(28192789)은 비약물/약물 치료 권고 — 증상 문장 없음, 구체적 적색경보 목록·민감도는 미확인(NICE/Cochrane 등 추가 필요), back_lumbar 연결은 출처가 '요통'을 대상으로 한다는 범위 근거일 뿐 — 통증 위치 서술 문장은 아님]
---

# 비특이적 요통(근골격계 요통) (Non-specific low back pain) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 허리(요추부) (`back_lumbar`) | primary | C3 |
| 엉치·엉덩이(천장관절 부위) (`back_sacral_buttock`) | possible | C4 |

## 2. 증상·소견 (출처 근거)
- 위험 신호(적색경보)가 없는 요통은 평가 후 위험도에 따라 계층화하여 관리 *[C1]*
- 적색경보 각각의 진단 가치는 제한적이므로 단일 경고 항목만으로 판단하지 않음 *[C2]*

**레드플래그(응급 안내 후보)**
- 적색경보·경고 증상(발열, 암 병력, 진행하는 신경학적 증상 등)을 먼저 확인 *[C1]* → 규칙 RF-CAUDA-EQUINA

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 문진으로 경고 증상 확인

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 포괄적 평가에는 경고 증상·적색경보 확인이 포함되고, 환자를 위험도별 치료 프로필로 분류 | SRC-PMID-38407016 — RESULTS | 네덜란드 물리치료 지침(2024) | verified_in_fulltext |
| C2 | 현재 지침의 적색경보 중 다수는 골절·악성종양 가능성을 거의 바꾸지 못하거나 정확도가 검증되지 않음 | SRC-PMID-24335669 — Results | 체계적 고찰(BMJ 2013) | verified_in_fulltext |
| C3 | 지침 대상은 요통(low back pain)의 비침습 치료 | SRC-PMID-28192789 — DESCRIPTION | ACP 임상진료지침(2017) | verified_in_abstract |
| C4 | 허리통증은 한쪽 또는 양쪽 엉덩이·다리 통증을 동반할 수 있음 | SRC-PMID-38407016 — Definition | 진료지침(2024) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과, 가정의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-38407016 · PMID 38407016 · PMC11112513 | guideline | 2024 | CC BY-NC-ND-4.0 | summary_and_link_only |
| SRC-PMID-28192789 · PMID 28192789 | guideline | 2017 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-24335669 · PMID 24335669 · PMC3898572 | systematic_review | 2013 | CC BY-NC-3.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 증상 기술(통증 양상·위치) 근거 없음 — 매핑 unverified
- [ ] ACP 2017(28192789)은 비약물/약물 치료 권고 — 증상 문장 없음
- [ ] 구체적 적색경보 목록·민감도는 미확인(NICE/Cochrane 등 추가 필요)
- [ ] back_lumbar 연결은 출처가 '요통'을 대상으로 한다는 범위 근거일 뿐 — 통증 위치 서술 문장은 아님
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
