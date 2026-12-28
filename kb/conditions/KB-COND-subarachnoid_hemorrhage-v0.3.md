---
kb_id: KB-COND-subarachnoid_hemorrhage
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [응급의학과, 신경외과, 신경과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 지주막하출혈(벼락두통)
  name_en: Subarachnoid hemorrhage
  icd10_family: [I60]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: head_global
    role: possible
    claims: []
    evidence: unverified
    layer: null
  - id: head_occipital
    role: possible
    claims: []
    evidence: unverified
    layer: null
  pain_quality:
  - id: sudden_severe
    claims: [C1]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 갑자기 시작하는 극심한 두통, '내 생애 최악의 두통'이라고 표현되는 경우가 많음(벼락두통)
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: neck_stiffness
    label_ko: 목경직
    claims: [C4, C7]
    evidence: sourced
  - id: altered_consciousness
    label_ko: 의식 변화
    claims: [C7]
    evidence: sourced
  - id: nausea_vomiting
    label_ko: 오심·구토
    claims: [C3]
    evidence: sourced
  red_flags:
  - text: 갑작스럽게 시작해 몇 분 내 극심해지는 두통 → 즉시 응급
    claims: [C1, C2]
    rule_ids: [RF-HEADACHE-THUNDERCLAP]
    evidence: sourced
  tests_to_confirm_by_clinician: [두부 CT(발병 후 경과 시간이 민감도에 영향 — 의료진 판단)]
recommendation:
  specialties: [응급의학과, 신경외과, 신경과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C1, C5]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-30881537, pmid: '30881537', location: 초록/Clinical, source_level: 리뷰(2019), summary_ko: SAH 두통은 전통적으로 '벼락두통'—갑작스럽고 심하며 흔히 환자 생애 최악의 두통으로 표현됨, anchor_phrase: 'sudden, severe headache often described as the worst of the patient', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-30587518, pmid: '30587518', location: 초록, source_level: SNNOOP10 리뷰(2019), summary_ko: 이차성 두통 경고 징후에 '갑작스럽거나 급격한 발병'과 신경학적 결손 포함, anchor_phrase: sudden or abrupt onset, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-30881537, pmid: '30881537', location: Clinical presentation, source_level: 리뷰(2019), summary_ko: '두통 원인으로 SAH 가능성을 높이는 증상: 운동 중 발병, 실신, 구토, 목 통증, 경련', anchor_phrase: 'Symptoms that increase the likelihood of a subarachnoid bleed as the cause of headache include exertional onset, syncope, vomiting, neck pain, and seizures', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-30881537, pmid: '30881537', location: Clinical presentation, source_level: 리뷰(2019), summary_ko: 국소 신경 결손·수막자극징후·망막출혈이 있을 수 있으나 SAH 환자의 최대 50%는 신경학적 진찰이 정상, anchor_phrase: up to 50% of SAH patients have a normal neurologic exam, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-29526058, pmid: '29526058', location: Diagnosis, source_level: '대한신경외과학회 진료지침(2018), class I LOE B', summary_ko: 갑자기 발생한 심한 두통 환자에서는 지주막하출혈에 대한 높은 의심을 가져야 함, anchor_phrase: A high level of suspicion for aSAH should exist in patients with acute onset of severe headache, grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-29526058, pmid: '29526058', location: Diagnosis, source_level: '대한신경외과학회 진료지침(2018), class I LOE B', summary_ko: '급성기 진단은 조영 없는 두부 CT를 먼저 하고, 진단 불충분 시 요추천자를 시행', anchor_phrase: 'Acute diagnostic workup should include noncontrast head CT, which, if nondiagnostic, should be followed by lumbar puncture', grounding: verified_in_fulltext, verification_url: null}
- {id: C7, source_id: SRC-PMID-29526058, pmid: '29526058', location: Diagnosis, source_level: '한국 진료지침(2018), LOE III, GOR B', summary_ko: '목 통증·경직, 의식 소실, 활동 중 갑자기 생긴 벼락두통이 있으면 뇌 CT 권고', anchor_phrase: 'complains of neck pain and stiffness, loss of consciousness, and an abrupt and thunderclap-like headache developing during activity', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-30881537, type: narrative_review, pmid: '30881537', pmcid: PMC6404699, doi: 10.5811/westjem.2019.1.37352, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6404699/', year: 2019, citation: 'Marcolini E, Hine J. Approach to the Diagnosis and Management of Subarachnoid Hemorrhage. West J Emerg Med. 2019;20(2):203-211.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-37212182, type: guideline, pmid: '37212182', pmcid: null, doi: 10.1161/STR.0000000000000436, url: 'https://pubmed.ncbi.nlm.nih.gov/37212182/', year: 2023, citation: 'Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2023;54(7):e314-e370.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-30587518, type: narrative_review, pmid: '30587518', pmcid: PMC6340385, doi: 10.1212/WNL.0000000000006697, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6340385/', year: 2019, citation: 'Do TP, Remmers A, Schytz HW, et al. Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list. Neurology. 2019;92(3):134-144.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-29526058, type: guideline, pmid: '29526058', pmcid: PMC5853198, doi: 10.3340/jkns.2017.0404.005, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5853198/', year: 2018, citation: 'Cho WS, Kim JE, Park SQ, et al. Korean Clinical Practice Guidelines for Aneurysmal Subarachnoid Hemorrhage. J Korean Neurosurg Soc. 2018;61(2):127-166.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [AHA/ASA 2023(37212182) 초록은 일반 정보 — 진단 권고 본문 미확인, CT 6시간 이내 민감도 수치는 원문 확인 필요(미기재), 후두부 위치 근거 없음(unverified), neck_stiffness는 '수막자극징후 가능' 문장(C4)으로 연결 — '목 통증'과 '목경직' 동일시 여부 검수, 의식 변화(altered_consciousness)와 후두부 위치는 여전히 미확보, 한국 지침(대한신경외과학회 2018)은 본문 확인; 대한뇌졸중학회·두통학회 지침은 미확인]
---

# 지주막하출혈(벼락두통) (Subarachnoid hemorrhage) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 머리 전체/띠 두르듯 (`head_global`) | possible | 근거 미확인 |
| 뒤통수(후두부) (`head_occipital`) | possible | 근거 미확인 |

통증 양상 후보: 갑작스러운 극심한(벼락)(C1)

## 2. 증상·소견 (출처 근거)
- 갑자기 시작하는 극심한 두통, '내 생애 최악의 두통'이라고 표현되는 경우가 많음(벼락두통) *[C1]*

**동반 증상 후보**: 목경직 [C4, C7], 의식 변화 [C7], 오심·구토 [C3]

**레드플래그(응급 안내 후보)**
- 갑작스럽게 시작해 몇 분 내 극심해지는 두통 → 즉시 응급 *[C1, C2]* → 규칙 RF-HEADACHE-THUNDERCLAP

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 두부 CT(발병 후 경과 시간이 민감도에 영향 — 의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | SAH 두통은 전통적으로 '벼락두통'—갑작스럽고 심하며 흔히 환자 생애 최악의 두통으로 표현됨 | SRC-PMID-30881537 — 초록/Clinical | 리뷰(2019) | verified_in_fulltext |
| C2 | 이차성 두통 경고 징후에 '갑작스럽거나 급격한 발병'과 신경학적 결손 포함 | SRC-PMID-30587518 — 초록 | SNNOOP10 리뷰(2019) | verified_in_fulltext |
| C3 | 두통 원인으로 SAH 가능성을 높이는 증상: 운동 중 발병, 실신, 구토, 목 통증, 경련 | SRC-PMID-30881537 — Clinical presentation | 리뷰(2019) | verified_in_fulltext |
| C4 | 국소 신경 결손·수막자극징후·망막출혈이 있을 수 있으나 SAH 환자의 최대 50%는 신경학적 진찰이 정상 | SRC-PMID-30881537 — Clinical presentation | 리뷰(2019) | verified_in_fulltext |
| C5 | 갑자기 발생한 심한 두통 환자에서는 지주막하출혈에 대한 높은 의심을 가져야 함 | SRC-PMID-29526058 — Diagnosis | 대한신경외과학회 진료지침(2018), class I LOE B | verified_in_fulltext |
| C6 | 급성기 진단은 조영 없는 두부 CT를 먼저 하고, 진단 불충분 시 요추천자를 시행 | SRC-PMID-29526058 — Diagnosis | 대한신경외과학회 진료지침(2018), class I LOE B | verified_in_fulltext |
| C7 | 목 통증·경직, 의식 소실, 활동 중 갑자기 생긴 벼락두통이 있으면 뇌 CT 권고 | SRC-PMID-29526058 — Diagnosis | 한국 진료지침(2018), LOE III, GOR B | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 응급의학과, 신경외과, 신경과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-30881537 · PMID 30881537 · PMC6404699 | narrative_review | 2019 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-37212182 · PMID 37212182 | guideline | 2023 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-30587518 · PMID 30587518 · PMC6340385 | narrative_review | 2019 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-29526058 · PMID 29526058 · PMC5853198 | guideline | 2018 | CC BY-NC-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] AHA/ASA 2023(37212182) 초록은 일반 정보 — 진단 권고 본문 미확인
- [ ] CT 6시간 이내 민감도 수치는 원문 확인 필요(미기재)
- [ ] 후두부 위치 근거 없음(unverified)
- [ ] neck_stiffness는 '수막자극징후 가능' 문장(C4)으로 연결 — '목 통증'과 '목경직' 동일시 여부 검수
- [ ] 의식 변화(altered_consciousness)와 후두부 위치는 여전히 미확보
- [ ] 한국 지침(대한신경외과학회 2018)은 본문 확인; 대한뇌졸중학회·두통학회 지침은 미확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
