---
kb_id: KB-COND-acute_cholangitis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [소화기내과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 담관염
  name_en: Acute cholangitis
  icd10_family: [K83]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_epigastric
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  - id: abd9_right_hypochondriac
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality:
  - id: colicky
    claims: [C1]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 전형적으로 발열과 함께 쥐어짜는(colicky) 상복부 통증·압통이 나타나며 대개 총담관결석이 원인
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: fever
    label_ko: 발열
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 발열+상복부 통증은 담관염 가능성 — 응급 평가 필요(의사 확정 후 규칙화)
    claims: [C2]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: ['TG18(Tokyo) 진단·중증도 기준: 임상 소견+혈액검사+영상', 담도 배액 필요 여부 평가]
recommendation:
  specialties: [소화기내과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C2, C3]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-34233488, pmid: '34233488', location: Introduction, source_level: '리뷰(2022, CC BY-NC)', summary_ko: 급성 담관염의 전형적 특징은 발열·쥐어짜는 상복부 통증·압통이며 대개 총담관결석에 기인, anchor_phrase: 'fever, colicky upper abdominal pain, and tenderness', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-34023065, pmid: '34023065', location: 초록, source_level: ASGE 지침(GRADE), summary_ko: 담관염은 신속한 인지와 치료가 필요한 소화기 응급질환, anchor_phrase: Cholangitis is a GI emergency requiring prompt recognition and treatment, grounding: verified_in_abstract, verification_url: null}
- {id: C3, source_id: SRC-PMID-34023065, pmid: '34023065', location: 초록, source_level: ASGE 제안(GRADE), summary_ko: 내시경 배액을 우선하고 48시간 이내 담도 감압을 제안, anchor_phrase: biliary decompression within 48 hours, grounding: verified_in_abstract, verification_url: null}
- {id: C4, source_id: SRC-PMID-29032610, pmid: '29032610', location: 초록, source_level: TG18 체계적 고찰, summary_ko: TG13 진단·중증도 기준은 빠르고 비침습적이며 저렴해 TG18에서도 표준으로 채택 권고, anchor_phrase: 'can provide results quickly, are minimally invasive for the patients, and are inexpensive', grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-29032610, type: guideline, pmid: '29032610', pmcid: null, doi: 10.1002/jhbp.512, url: 'https://pubmed.ncbi.nlm.nih.gov/29032610/', year: 2018, citation: 'Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):17-30.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-34023065, type: guideline, pmid: '34023065', pmcid: null, doi: 10.1016/j.gie.2020.12.032, url: 'https://pubmed.ncbi.nlm.nih.gov/34023065/', year: 2021, citation: 'Buxbaum JL, Buitrago C, Lee A, et al. ASGE guideline on the management of cholangitis. Gastrointest Endosc. 2021;94(2):207-221.e14.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-34233488, type: narrative_review, pmid: '34233488', pmcid: PMC9327751, doi: 10.1259/bjr.20210417, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9327751/', year: 2021, citation: 'Pötter-Lang S, Ba-Ssalamah A, Bastati N, et al. Modern imaging of cholangitis. Br J Radiol. 2021;94(1125):20210417.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [Charcot 3징후(발열·황달·우상복부 통증)의 명시적 근거 문장 미확보 — TG18 본문 확인 필요, 국내 지침 미확인]
---

# 급성 담관염 (Acute cholangitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 상복부(명치) (`abd9_epigastric`) | possible | C1 |
| 우측 늑하부(오른쪽 윗배 옆) (`abd9_right_hypochondriac`) | possible | C1 |

통증 양상 후보: 쥐어짜는/경련성(C1)

## 2. 증상·소견 (출처 근거)
- 전형적으로 발열과 함께 쥐어짜는(colicky) 상복부 통증·압통이 나타나며 대개 총담관결석이 원인 *[C1]*

**동반 증상 후보**: 발열 [C1]

**레드플래그(응급 안내 후보)**
- 발열+상복부 통증은 담관염 가능성 — 응급 평가 필요(의사 확정 후 규칙화) *[C2]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- TG18(Tokyo) 진단·중증도 기준: 임상 소견+혈액검사+영상
- 담도 배액 필요 여부 평가

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 급성 담관염의 전형적 특징은 발열·쥐어짜는 상복부 통증·압통이며 대개 총담관결석에 기인 | SRC-PMID-34233488 — Introduction | 리뷰(2022, CC BY-NC) | verified_in_fulltext |
| C2 | 담관염은 신속한 인지와 치료가 필요한 소화기 응급질환 | SRC-PMID-34023065 — 초록 | ASGE 지침(GRADE) | verified_in_abstract |
| C3 | 내시경 배액을 우선하고 48시간 이내 담도 감압을 제안 | SRC-PMID-34023065 — 초록 | ASGE 제안(GRADE) | verified_in_abstract |
| C4 | TG13 진단·중증도 기준은 빠르고 비침습적이며 저렴해 TG18에서도 표준으로 채택 권고 | SRC-PMID-29032610 — 초록 | TG18 체계적 고찰 | verified_in_abstract |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 소화기내과, 응급의학과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-29032610 · PMID 29032610 | guideline | 2018 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-34023065 · PMID 34023065 | guideline | 2021 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-34233488 · PMID 34233488 · PMC9327751 | narrative_review | 2021 | CC BY-NC-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] Charcot 3징후(발열·황달·우상복부 통증)의 명시적 근거 문장 미확보 — TG18 본문 확인 필요
- [ ] 국내 지침 미확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
