---
kb_id: KB-COND-rotator_cuff_disease
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 재활의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 회전근개 질환(힘줄병증·파열)
  name_en: Rotator cuff tendinopathy / tear
  icd10_family: [M75]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: shoulder
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 어깨 통증 환자의 약 2/3가 회전근개 손상(파열·충돌증후군 포함)이라고 보고됨
    claims: [C1]
    evidence: sourced
  - text: 어깨를 들 때 60°~120° 구간에서 통증이 재현되는 것(통증호 검사)은 회전근개 병변을 시사할 수 있으나 그것만으로 판단할 수는 없음
    claims: [C2, C5]
    evidence: sourced
  associated_symptoms:
  - id: limb_weakness
    label_ko: 저항 시 팔 힘 약화
    claims: [C6]
    evidence: sourced
  red_flags:
  - text: 외상 직후 팔을 들 수 없거나 심한 변형·감각 이상이 있으면 당일 평가(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [진찰(통증호·낙하팔·회선 지연 징후 등은 의료진이 시행), 초음파/MRI(의료진 판단)]
recommendation:
  specialties: [정형외과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-39702033, pmid: '39702033', location: Introduction, source_level: 체계적 고찰(2024), summary_ko: 1차 진료 어깨 통증 환자의 약 2/3가 회전근개 손상, anchor_phrase: Approximately two thirds of these patients have rotator cuff injuries, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-29443643, pmid: '29443643', location: Physical examination, source_level: '리뷰(2018, 운동선수 어깨)', summary_ko: 통증호 검사에서 60°~120° 통증은 회전근개 병변을 시사하는 경우가 많음, anchor_phrase: pain from 60° to 120° often indicative of rotator cuff pathology, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-39702033, pmid: '39702033', location: Abstract/Results, source_level: 체계적 고찰(2024), summary_ko: 회전근개 파열 진단에서 90도 외회전 지연 징후의 진단 교차비 12.70(95% CI 3.68–43.86)이 가장 컸음, anchor_phrase: 'External Rotation Lag Sign at 90 Degrees having the highest magnitude of significance (DOR, 12.70', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-29443643, pmid: '29443643', location: Physical examination, source_level: 리뷰(2018), summary_ko: 낙하팔 검사는 전층 파열에서 민감도 35%·특이도 88%로 보고(부분 파열은 14.3%·78%), anchor_phrase: The drop arm test has been reported to be 35% sensitive and 88% specific for full-thickness tears, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-39702033, pmid: '39702033', location: Introduction, source_level: 체계적 고찰(2024), summary_ko: 어깨 질환에서 특이적(pathognomonic) 진단 접근은 아직 없음, anchor_phrase: previous studies have not led to a pathognomonic diagnostic approach for shoulder conditions, grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-29443643, pmid: '29443643', location: Rotator cuff maneuvers, source_level: 리뷰(2018), summary_ko: 가시아래근 병변은 저항 외회전 시 통증·방어·근력 약화로 확인될 수 있음, anchor_phrase: 'pain, guarding, or weakness identified during resisted ER', grounding: verified_in_fulltext, verification_url: null}
- {id: C7, source_id: SRC-PMID-40165544, pmid: '40165544', location: 초록, source_level: JOSPT 임상진료지침(2025), summary_ko: '지침 대상: 회전근개 힘줄병증이 의심되는 성인의 어깨 통증(석회 동반·부분파열 포함)', anchor_phrase: shoulder pain with suspected rotator cuff (RC) tendinopathy, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-39702033, type: meta_analysis, pmid: '39702033', pmcid: PMC11660602, doi: 10.1186/s12891-024-08144-z, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11660602/', year: 2024, citation: 'Zhao Q, Palani P, Kassab NS, et al. Evidence-based approach to the shoulder examination for subacromial bursitis and rotator cuff tears: a systematic review and meta-analysis. BMC Musculoskelet Disord. 2024;25(1):1028.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-29443643, type: narrative_review, pmid: '29443643', pmcid: PMC6044121, doi: 10.1177/1941738118757197, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6044121/', year: 2018, citation: 'Cotter EJ, Hannon CP, Christian D, et al. Comprehensive Examination of the Athlete''s Shoulder. Sports Health. 2018;10(4):366-375.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-40165544, type: guideline, pmid: '40165544', pmcid: null, doi: 10.2519/jospt.2025.13182, url: 'https://pubmed.ncbi.nlm.nih.gov/40165544/', year: 2025, citation: 'Desmeules F, Roy JS, Lafrance S, et al. Rotator Cuff Tendinopathy Diagnosis, Nonsurgical Medical Care, and Rehabilitation: A Clinical Practice Guideline. J Orthop Sports Phys Ther. 2025;55(4):235-274.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 진단 수치(교차비·민감도)는 앱에 노출하지 않음(검사는 의료진 시행), 야간통·팔 올리기 어려움 같은 환자 보고 증상 문장 미확보, JOSPT 2025 본문 미확인(초록만)]
---

# 회전근개 질환(힘줄병증·파열) (Rotator cuff tendinopathy / tear) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 어깨 (`shoulder`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 어깨 통증 환자의 약 2/3가 회전근개 손상(파열·충돌증후군 포함)이라고 보고됨 *[C1]*
- 어깨를 들 때 60°~120° 구간에서 통증이 재현되는 것(통증호 검사)은 회전근개 병변을 시사할 수 있으나 그것만으로 판단할 수는 없음 *[C2, C5]*

**동반 증상 후보**: 저항 시 팔 힘 약화 [C6]

**레드플래그(응급 안내 후보)**
- 외상 직후 팔을 들 수 없거나 심한 변형·감각 이상이 있으면 당일 평가(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(통증호·낙하팔·회선 지연 징후 등은 의료진이 시행)
- 초음파/MRI(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 1차 진료 어깨 통증 환자의 약 2/3가 회전근개 손상 | SRC-PMID-39702033 — Introduction | 체계적 고찰(2024) | verified_in_fulltext |
| C2 | 통증호 검사에서 60°~120° 통증은 회전근개 병변을 시사하는 경우가 많음 | SRC-PMID-29443643 — Physical examination | 리뷰(2018, 운동선수 어깨) | verified_in_fulltext |
| C3 | 회전근개 파열 진단에서 90도 외회전 지연 징후의 진단 교차비 12.70(95% CI 3.68–43.86)이 가장 컸음 | SRC-PMID-39702033 — Abstract/Results | 체계적 고찰(2024) | verified_in_fulltext |
| C4 | 낙하팔 검사는 전층 파열에서 민감도 35%·특이도 88%로 보고(부분 파열은 14.3%·78%) | SRC-PMID-29443643 — Physical examination | 리뷰(2018) | verified_in_fulltext |
| C5 | 어깨 질환에서 특이적(pathognomonic) 진단 접근은 아직 없음 | SRC-PMID-39702033 — Introduction | 체계적 고찰(2024) | verified_in_fulltext |
| C6 | 가시아래근 병변은 저항 외회전 시 통증·방어·근력 약화로 확인될 수 있음 | SRC-PMID-29443643 — Rotator cuff maneuvers | 리뷰(2018) | verified_in_fulltext |
| C7 | 지침 대상: 회전근개 힘줄병증이 의심되는 성인의 어깨 통증(석회 동반·부분파열 포함) | SRC-PMID-40165544 — 초록 | JOSPT 임상진료지침(2025) | verified_in_abstract |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-39702033 · PMID 39702033 · PMC11660602 | meta_analysis | 2024 | CC BY-NC-ND-4.0 | summary_and_link_only |
| SRC-PMID-29443643 · PMID 29443643 · PMC6044121 | narrative_review | 2018 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-40165544 · PMID 40165544 | guideline | 2025 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 진단 수치(교차비·민감도)는 앱에 노출하지 않음(검사는 의료진 시행)
- [ ] 야간통·팔 올리기 어려움 같은 환자 보고 증상 문장 미확보
- [ ] JOSPT 2025 본문 미확인(초록만)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
