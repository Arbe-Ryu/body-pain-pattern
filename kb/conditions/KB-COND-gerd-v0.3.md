---
kb_id: KB-COND-gerd
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [소화기내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 위식도역류질환(역류성 식도염 포함)
  name_en: Gastroesophageal reflux disease
  icd10_family: [K21]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: chest_retrosternal
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  - id: abd9_epigastric
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality:
  - id: burning
    claims: [C1]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: '가슴쓰림(heartburn): 명치에서 목 쪽으로 치밀어 오르는 흉골 뒤 작열감이 가장 흔한 증상'
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: heartburn
    label_ko: 가슴쓰림
    claims: [C1]
    evidence: sourced
  - id: regurgitation
    label_ko: 역류(시거나 쓴 맛)
    claims: [C2]
    evidence: sourced
  red_flags:
  - text: 가슴 중앙 통증은 심장·대동맥 응급 가능성을 먼저 배제 — 흉통 레드플래그 규칙 선통과(앱 설계 원칙)
    claims: [C4]
    rule_ids: [RF-CHEST-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [PPI 시험치료 반응(의료진 판단), 내시경·역류 모니터링은 의료진 판단]
recommendation:
  specialties: [소화기내과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-34807007, pmid: '34807007', location: Symptoms, source_level: ACG 2022 지침, summary_ko: '전형 증상은 가슴쓰림·역류이며, 가슴쓰림은 명치에서 목 쪽으로 올라오는 흉골 뒤 작열감', anchor_phrase: substernal burning sensation rising from the epigastrium up toward the neck, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-34807007, pmid: '34807007', location: Symptoms, source_level: ACG 2022 지침, summary_ko: 역류는 위 내용물이 힘들이지 않고 입 쪽으로 되돌아오는 것, anchor_phrase: Regurgitation is the effortless return of gastric contents upward toward the mouth, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-34807007, pmid: '34807007', location: Symptoms, source_level: ACG 2022 지침, summary_ko: GERD에는 표준 진단 기준(gold standard)이 없어 증상·내시경·역류 모니터링·치료 반응을 종합, anchor_phrase: There is no gold standard for the diagnosis of GERD, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-34807007, pmid: '34807007', location: Symptoms, source_level: ACG 2022 지침, summary_ko: 가슴통증이 GERD 증상으로 흔히 거론되며 PPI 시험치료가 쓰여 왔음, anchor_phrase: Chest pain is commonly listed as a symptom of GERD, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-34642267, pmid: '34642267', location: 초록, source_level: '서울 합의(2020, 체계적 고찰·메타분석 기반)', summary_ko: 전형 증상 GERD에서 PPI 시험은 민감하고 실용적인 진단 검사로 권고 가능, anchor_phrase: a proton pump inhibitor test can be recommended, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-34807007, type: guideline, pmid: '34807007', pmcid: PMC8754510, doi: 10.14309/ajg.0000000000001538, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8754510/', year: 2022, citation: 'Katz PO, Dunbar KB, Schnoll-Sussman FH, et al. ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease. Am J Gastroenterol. 2022;117(1):27-56.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-34642267, type: guideline, pmid: '34642267', pmcid: PMC8521465, doi: 10.5056/jnm21077, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8521465/', year: 2021, citation: 'Jung HK, Tae CH, Song KH, et al. 2020 Seoul Consensus on the Diagnosis and Management of Gastroesophageal Reflux Disease. J Neurogastroenterol Motil. 2021;27(4):453-481.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [가슴통증이 GERD인지 심장질환인지 앱이 구분하지 않음 — 레드플래그 우선 설계, 알람 증상(삼킴곤란·체중감소·출혈 등) 근거 문장 추가 수집 필요]
---

# 위식도역류질환(역류성 식도염 포함) (Gastroesophageal reflux disease) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 가슴 중앙(흉골 뒤) (`chest_retrosternal`) | primary | C1 |
| 상복부(명치) (`abd9_epigastric`) | possible | C1 |

통증 양상 후보: 타는 듯한(C1)

## 2. 증상·소견 (출처 근거)
- 가슴쓰림(heartburn): 명치에서 목 쪽으로 치밀어 오르는 흉골 뒤 작열감이 가장 흔한 증상 *[C1]*

**동반 증상 후보**: 가슴쓰림 [C1], 역류(시거나 쓴 맛) [C2]

**레드플래그(응급 안내 후보)**
- 가슴 중앙 통증은 심장·대동맥 응급 가능성을 먼저 배제 — 흉통 레드플래그 규칙 선통과(앱 설계 원칙) *[C4]* → 규칙 RF-CHEST-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- PPI 시험치료 반응(의료진 판단)
- 내시경·역류 모니터링은 의료진 판단

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 전형 증상은 가슴쓰림·역류이며, 가슴쓰림은 명치에서 목 쪽으로 올라오는 흉골 뒤 작열감 | SRC-PMID-34807007 — Symptoms | ACG 2022 지침 | verified_in_fulltext |
| C2 | 역류는 위 내용물이 힘들이지 않고 입 쪽으로 되돌아오는 것 | SRC-PMID-34807007 — Symptoms | ACG 2022 지침 | verified_in_fulltext |
| C3 | GERD에는 표준 진단 기준(gold standard)이 없어 증상·내시경·역류 모니터링·치료 반응을 종합 | SRC-PMID-34807007 — Symptoms | ACG 2022 지침 | verified_in_fulltext |
| C4 | 가슴통증이 GERD 증상으로 흔히 거론되며 PPI 시험치료가 쓰여 왔음 | SRC-PMID-34807007 — Symptoms | ACG 2022 지침 | verified_in_fulltext |
| C5 | 전형 증상 GERD에서 PPI 시험은 민감하고 실용적인 진단 검사로 권고 가능 | SRC-PMID-34642267 — 초록 | 서울 합의(2020, 체계적 고찰·메타분석 기반) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 소화기내과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-34807007 · PMID 34807007 · PMC8754510 | guideline | 2022 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-34642267 · PMID 34642267 · PMC8521465 | guideline | 2021 | CC BY-NC-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 가슴통증이 GERD인지 심장질환인지 앱이 구분하지 않음 — 레드플래그 우선 설계
- [ ] 알람 증상(삼킴곤란·체중감소·출혈 등) 근거 문장 추가 수집 필요
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
