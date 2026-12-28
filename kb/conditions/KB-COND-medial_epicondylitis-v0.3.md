---
kb_id: KB-COND-medial_epicondylitis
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
  name_ko: 내측상과염(골퍼엘보)
  name_en: Medial epicondylitis (golfer's elbow)
  icd10_family: [M77]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: elbow
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 팔꿈치 안쪽의 지속적인 통증이 일상 활동으로 악화
    claims: [C1]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 손가락 저림·약화(척골신경 증상) 동반 시 신경 평가 필요(근거 확인 필요)
    claims: [C3]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [진찰(내측상과 압통 등은 의료진 시행)]
recommendation:
  specialties: [정형외과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-26001427, pmid: '26001427', location: 초록, source_level: AAOS 리뷰(2015), summary_ko: 환자는 일상 활동으로 악화되는 지속적인 팔꿈치 안쪽 통증을 호소, anchor_phrase: Patients typically report persistent medial-sided elbow pain that is exacerbated by daily activities, grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-26001427, pmid: '26001427', location: 초록, source_level: AAOS 리뷰(2015), summary_ko: 반복적인 강한 손목 폄·전완 회외와 굴곡·회내 동작으로 굴곡-회내근 힘줄 퇴행이 발생, anchor_phrase: Flexor-pronator tendon degeneration occurs with repetitive forced wrist extension and forearm supination, grounding: verified_in_abstract, verification_url: null}
- {id: C3, source_id: SRC-PMID-40298125, pmid: '40298125', location: Plain language summary, source_level: '코크란 체계적 고찰(2025, 팔꿈치 척골신경병증)', summary_ko: '팔꿈치 척골신경병증 증상은 밤에 넷째·다섯째 손가락 저림, 팔꿈치 통증, 팔꿈치를 오래 굽히면 감각 변화', anchor_phrase: 'Symptoms of UNE are tingling of the fourth and fifth fingers at night, pain in the elbow', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-26001427, type: narrative_review, pmid: '26001427', pmcid: null, doi: 10.5435/JAAOS-D-14-00145, url: 'https://pubmed.ncbi.nlm.nih.gov/26001427/', year: 2015, citation: 'Amin NH, Kumar NS, Schickendantz MS. Medial epicondylitis: evaluation and management. J Am Acad Orthop Surg. 2015;23(6):348-55.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-40298125, type: meta_analysis, pmid: '40298125', pmcid: PMC12038884, doi: 10.1002/14651858.CD006839.pub5, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12038884/', year: 2025, citation: 'Caliandro P, La Torre G, Padua R, et al. Treatment for ulnar neuropathy at the elbow. Cochrane Database Syst Rev. 2025;4(4):CD006839.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: ['★ 출처가 초록만 확인된 1건 — 증상 근거 빈약, 앱 등급 D', 압통 부위·신경 증상 문장 미확보]
---

# 내측상과염(골퍼엘보) (Medial epicondylitis (golfer's elbow)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 팔꿈치 (`elbow`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 팔꿈치 안쪽의 지속적인 통증이 일상 활동으로 악화 *[C1]*

**레드플래그(응급 안내 후보)**
- 손가락 저림·약화(척골신경 증상) 동반 시 신경 평가 필요(근거 확인 필요) *[C3]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(내측상과 압통 등은 의료진 시행)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 환자는 일상 활동으로 악화되는 지속적인 팔꿈치 안쪽 통증을 호소 | SRC-PMID-26001427 — 초록 | AAOS 리뷰(2015) | verified_in_abstract |
| C2 | 반복적인 강한 손목 폄·전완 회외와 굴곡·회내 동작으로 굴곡-회내근 힘줄 퇴행이 발생 | SRC-PMID-26001427 — 초록 | AAOS 리뷰(2015) | verified_in_abstract |
| C3 | 팔꿈치 척골신경병증 증상은 밤에 넷째·다섯째 손가락 저림, 팔꿈치 통증, 팔꿈치를 오래 굽히면 감각 변화 | SRC-PMID-40298125 — Plain language summary | 코크란 체계적 고찰(2025, 팔꿈치 척골신경병증) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-26001427 · PMID 26001427 | narrative_review | 2015 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-40298125 · PMID 40298125 · PMC12038884 | meta_analysis | 2025 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 출처가 초록만 확인된 1건 — 증상 근거 빈약, 앱 등급 D
- [ ] 압통 부위·신경 증상 문장 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
