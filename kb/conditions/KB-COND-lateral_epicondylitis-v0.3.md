---
kb_id: KB-COND-lateral_epicondylitis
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
  name_ko: 외측상과염(테니스엘보)
  name_en: Lateral epicondylitis (tennis elbow)
  icd10_family: [M77]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: elbow
    role: primary
    claims: [C1, C3]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 팔꿈치 통증·기능저하의 가장 흔한 원인으로, 반복적인 쥐기·손목 폄 동작과 연관
    claims: [C1, C4]
    evidence: sourced
  - text: 외측 상과(긴요측수근신근 부착부)에 뚜렷한 압통이 흔함
    claims: [C3]
    evidence: sourced
  associated_symptoms:
  - id: limb_weakness
    label_ko: 쥘 때 힘 약화·물건 들기 어려움
    claims: [C2]
    evidence: sourced
  red_flags:
  - text: 팔꿈치 관절 붓기·열감·발열, 또는 목·손가락 저림 동반 시 다른 원인 평가(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [진찰(외측상과 압통·저항 손목 폄 검사 등은 의료진 시행)]
recommendation:
  specialties: [정형외과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-32454922, pmid: '32454922', location: Abstract, source_level: 서술적 고찰(2020), summary_ko: 외측상과염(테니스엘보)은 팔꿈치 통증·기능 장애의 가장 흔한 원인, anchor_phrase: is the most common cause of elbow pain and dysfunction, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-32454922, pmid: '32454922', location: Clinical presentation, source_level: 서술적 고찰(2020), summary_ko: 환자는 쥘 때 힘이 빠지고 물건 들기 어렵다고 호소하는 경우가 많음, anchor_phrase: patients often complain of weakness on gripping and difficulty in lifting, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-32454922, pmid: '32454922', location: Diagnosis, source_level: 서술적 고찰(2020), summary_ko: 신체 진찰에서 외측상과의 ECRB 기시부에 뚜렷한 압통이 흔히 확인됨, anchor_phrase: marked tenderness is usually inspected at the origin of the ECRB in the lateral epicondyle, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-32454922, pmid: '32454922', location: Introduction, source_level: 서술적 고찰(2020), summary_ko: 반복적인 미세외상(과도한 쥐기·손목 폄·요측 편위·회외)과 흔히 연관, anchor_phrase: commonly associated with repetitive microtrauma from excessive gripping or wrist extension, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-32454922, type: narrative_review, pmid: '32454922', pmcid: PMC7222600, doi: 10.1155/2020/6965381, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7222600/', year: 2020, citation: 'Ma KL, Wang HQ. Management of Lateral Epicondylitis: A Narrative Literature Review. Pain Res Manag. 2020;2020:6965381.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-34922804, type: guideline, pmid: '34922804', pmcid: null, doi: 10.1016/j.jos.2021.09.003, url: 'https://pubmed.ncbi.nlm.nih.gov/34922804/', year: 2022, citation: 'Amako M, Arai T, Iba K, et al. Japanese Orthopaedic Association (JOA) clinical practice guidelines on the management of lateral epicondylitis of the humerus - Secondary publication. J Orthop Sci. 2022;27(3):514-532.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [JOA 2021 지침(34922804)은 초록에 증상 문장 없음 — 치료 중심, 유병률(1~3%)은 본문에 있으나 앱 내용에 불필요]
---

# 외측상과염(테니스엘보) (Lateral epicondylitis (tennis elbow)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 팔꿈치 (`elbow`) | primary | C1, C3 |

## 2. 증상·소견 (출처 근거)
- 팔꿈치 통증·기능저하의 가장 흔한 원인으로, 반복적인 쥐기·손목 폄 동작과 연관 *[C1, C4]*
- 외측 상과(긴요측수근신근 부착부)에 뚜렷한 압통이 흔함 *[C3]*

**동반 증상 후보**: 쥘 때 힘 약화·물건 들기 어려움 [C2]

**레드플래그(응급 안내 후보)**
- 팔꿈치 관절 붓기·열감·발열, 또는 목·손가락 저림 동반 시 다른 원인 평가(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(외측상과 압통·저항 손목 폄 검사 등은 의료진 시행)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 외측상과염(테니스엘보)은 팔꿈치 통증·기능 장애의 가장 흔한 원인 | SRC-PMID-32454922 — Abstract | 서술적 고찰(2020) | verified_in_fulltext |
| C2 | 환자는 쥘 때 힘이 빠지고 물건 들기 어렵다고 호소하는 경우가 많음 | SRC-PMID-32454922 — Clinical presentation | 서술적 고찰(2020) | verified_in_fulltext |
| C3 | 신체 진찰에서 외측상과의 ECRB 기시부에 뚜렷한 압통이 흔히 확인됨 | SRC-PMID-32454922 — Diagnosis | 서술적 고찰(2020) | verified_in_fulltext |
| C4 | 반복적인 미세외상(과도한 쥐기·손목 폄·요측 편위·회외)과 흔히 연관 | SRC-PMID-32454922 — Introduction | 서술적 고찰(2020) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-32454922 · PMID 32454922 · PMC7222600 | narrative_review | 2020 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-34922804 · PMID 34922804 | guideline | 2022 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] JOA 2021 지침(34922804)은 초록에 증상 문장 없음 — 치료 중심
- [ ] 유병률(1~3%)은 본문에 있으나 앱 내용에 불필요
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
