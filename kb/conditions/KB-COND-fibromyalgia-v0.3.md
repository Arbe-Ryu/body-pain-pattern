---
kb_id: KB-COND-fibromyalgia
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [류마티스내과, 통증의학과, 재활의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 섬유근통
  name_en: Fibromyalgia
  icd10_family: [M79]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions: []
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 몸 여러 부위의 넓은 통증과 피로·수면 문제·인지 증상이 함께 나타나는 만성 통증 질환; 다른 질환 배제만이 아니라 양성 진단이 필요하다고 설명
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: widespread_pain
    label_ko: 몸 여러 부위의 넓은 통증
    claims: [C2]
    evidence: sourced
  - id: fatigue
    label_ko: 피로
    claims: [C2]
    evidence: sourced
  - id: sleep_disturbance
    label_ko: 수면 문제
    claims: [C2]
    evidence: sourced
  red_flags:
  - text: 갑작스러운 발열·체중 감소·근력 저하·관절 부종 동반 시 다른 질환 평가(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [진찰·병력(광범위통증지수·증상중증도 점수는 의료진 사용)]
recommendation:
  specialties: [류마티스내과, 통증의학과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-33114203, pmid: '33114203', location: Introduction, source_level: 고찰(2020), summary_ko: 섬유근통은 배제 진단이 아니라 양성 진단이 필요한 질환, anchor_phrase: rather than diagnosis of exclusion requires positive diagnosis, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-33114203, pmid: '33114203', location: Introduction, source_level: 고찰(2020), summary_ko: '중추 감작이 핵심이며 여러 압통 부위의 만성 통증, 인지 기능 저하, 수면 장애, 불안, 피로, 우울 등이 동반', anchor_phrase: 'chronic pain at multiple tender points, and systemic symptoms including cognitive dysfunction, sleep disturbances, anxiety, fatigue, and depressive episodes', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-33114203, pmid: '33114203', location: Introduction, source_level: 고찰(2020), summary_ko: 현행 분류는 광범위통증지수(19개 영역 중 통증 영역 수)와 증상중증도 점수로 평가, anchor_phrase: widespread pain index (which divides the body into 19 regions, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-33114203, type: narrative_review, pmid: '33114203', pmcid: PMC7660651, doi: 10.3390/ijms21217877, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7660651/', year: 2020, citation: 'Maffei ME. Fibromyalgia: Recent Advances in Diagnosis, Classification, Pharmacotherapy and Alternative Remedies. Int J Mol Sci. 2020;21(21).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-30453109, type: guideline, pmid: '30453109', pmcid: null, doi: 10.1016/j.jpain.2018.10.008, url: 'https://pubmed.ncbi.nlm.nih.gov/30453109/', year: 2019, citation: 'Arnold LM, Bennett RM, Crofford LJ, et al. AAPT Diagnostic Criteria for Fibromyalgia. J Pain. 2019;20(6):611-628.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 특정 신체 영역에 매핑하지 않음(전신성) — 3D 몸 지도에서 '여러 영역 동시 표시' 규칙을 의사·UX와 설계 필요, AAPT 진단기준(30453109) 초록에 기준 문장 없음 — 본문 접근 불가, 한국 진료 지침 미확인]
---

# 섬유근통 (Fibromyalgia) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|

## 2. 증상·소견 (출처 근거)
- 몸 여러 부위의 넓은 통증과 피로·수면 문제·인지 증상이 함께 나타나는 만성 통증 질환; 다른 질환 배제만이 아니라 양성 진단이 필요하다고 설명 *[C1, C2]*

**동반 증상 후보**: 몸 여러 부위의 넓은 통증 [C2], 피로 [C2], 수면 문제 [C2]

**레드플래그(응급 안내 후보)**
- 갑작스러운 발열·체중 감소·근력 저하·관절 부종 동반 시 다른 질환 평가(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰·병력(광범위통증지수·증상중증도 점수는 의료진 사용)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 섬유근통은 배제 진단이 아니라 양성 진단이 필요한 질환 | SRC-PMID-33114203 — Introduction | 고찰(2020) | verified_in_fulltext |
| C2 | 중추 감작이 핵심이며 여러 압통 부위의 만성 통증, 인지 기능 저하, 수면 장애, 불안, 피로, 우울 등이 동반 | SRC-PMID-33114203 — Introduction | 고찰(2020) | verified_in_fulltext |
| C3 | 현행 분류는 광범위통증지수(19개 영역 중 통증 영역 수)와 증상중증도 점수로 평가 | SRC-PMID-33114203 — Introduction | 고찰(2020) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 류마티스내과, 통증의학과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-33114203 · PMID 33114203 · PMC7660651 | narrative_review | 2020 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-30453109 · PMID 30453109 | guideline | 2019 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 특정 신체 영역에 매핑하지 않음(전신성) — 3D 몸 지도에서 '여러 영역 동시 표시' 규칙을 의사·UX와 설계 필요
- [ ] AAPT 진단기준(30453109) 초록에 기준 문장 없음 — 본문 접근 불가
- [ ] 한국 진료 지침 미확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
