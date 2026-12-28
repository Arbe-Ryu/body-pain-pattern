---
kb_id: KB-COND-acute_pancreatitis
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
  name_ko: 급성 췌장염
  name_en: Acute pancreatitis
  icd10_family: [K85]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_epigastric
    role: primary
    claims: [C1, C5]
    evidence: sourced
    layer: organ
  - id: abd_diffuse
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 상복부 또는 복부 전반의 통증이 흔한 증상(80–95%로 보고)
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: nausea_vomiting
    label_ko: 오심·구토(40–80%로 보고)
    claims: [C1]
    evidence: sourced
  - id: fever
    label_ko: 발열
    claims: [C1]
    evidence: sourced
  - id: abdominal_distension
    label_ko: 복부 팽만
    claims: [C1]
    evidence: sourced
  - id: radiation_back
    label_ko: 등으로 뻗치는 통증(40–70%)
    claims: [C4]
    evidence: sourced
  red_flags:
  - text: 빈호흡·저산소·저혈압·핍뇨·의식 변화 등 전신 증상 동반 시 응급 — 의사 확정 후 규칙화
    claims: [C1, C2]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [혈중 췌장 효소(리파아제 등), 영상검사, 담석 원인 평가(복부 초음파)]
recommendation:
  specialties: [소화기내과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C2]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-36074322, pmid: '36074322', location: Diagnostic Criteria, source_level: '리뷰(2022, CC BY-NC)', summary_ko: '증상: 상복부 또는 복부 전반 통증(80–95%), 오심·구토(40–80%), 복부 팽만, 발열, 호흡곤란, 의식 저하 및 빈맥·저혈압·복부 강직·장마비·핍뇨 등', anchor_phrase: epigastric or diffuse abdominal pain, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-38857482, pmid: '38857482', location: 초록, source_level: ACG 2024 지침, summary_ko: 환자의 약 1/5이 췌장 괴사·장기부전 등 합병증을 겪으며 중환자·시술이 필요할 수 있어 조기 관리가 중요, anchor_phrase: including pancreatic necrosis and/or organ failure, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-38857482, pmid: '38857482', location: 초록, source_level: ACG 2024 지침, summary_ko: 담석성 췌장염은 재발 방지를 위해 대개 수술이 필요하고 담관염 동반 시 조기 ERCP가 필요할 수 있음, anchor_phrase: Patients with biliary pancreatitis typically will require surgery to prevent recurrent disease, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-35975642, pmid: '35975642', location: Diagnosis, source_level: 대한췌장담도학회 급성 췌장염 진료지침(2023 개정), summary_ko: 등으로 뻗치는 통증이 환자의 40–70%에서 나타남, anchor_phrase: Radiating back pain is experienced in 40% to 70% of patients, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-35975642, pmid: '35975642', location: Diagnosis, source_level: 대한췌장담도학회 지침(2023), summary_ko: '진단 기준 중 하나: 상복부 또는 명치의 급성 복통', anchor_phrase: Acute abdominal pain in the upper abdomen or the epigastrium, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-38857482, type: guideline, pmid: '38857482', pmcid: PMC13221274, doi: 10.14309/ajg.0000000000002645, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13221274/', year: 2024, citation: 'Tenner S, Vege SS, Sheth SG, et al. American College of Gastroenterology Guidelines: Management of Acute Pancreatitis. Am J Gastroenterol. 2024;119(3):419-437.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-36074322, type: narrative_review, pmid: '36074322', pmcid: PMC9454414, doi: 10.1007/s40265-022-01766-4, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9454414/', year: 2022, citation: 'Szatmary P, Grammatikopoulos T, Cai W, et al. Acute Pancreatitis: Diagnosis and Treatment. Drugs. 2022;82(12):1251-1276.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-24054878, type: guideline, pmid: '24054878', pmcid: null, doi: 10.1016/j.pan.2013.07.063, url: 'https://pubmed.ncbi.nlm.nih.gov/24054878/', year: 2013, citation: 'Working Group IAP/APA Acute Pancreatitis Guidelines. IAP/APA evidence-based guidelines for the management of acute pancreatitis. Pancreatology. 2013;13(4 Suppl 2):e1-15.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-35975642, type: guideline, pmid: '35975642', pmcid: PMC9840919, doi: 10.5009/gnl220108, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9840919/', year: 2023, citation: 'Lee SH, Choe JW, Cheon YK, et al. Revised Clinical Practice Guidelines of the Korean Pancreatobiliary Association for Acute Pancreatitis. Gut Liver. 2023;17(1):34-48.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [등으로의 방사통 등 전형 양상 문장 미확보, IAP/APA 2013·국내 지침 본문 미검토(초록만)]
---

# 급성 췌장염 (Acute pancreatitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 상복부(명치) (`abd9_epigastric`) | primary | C1, C5 |
| 복부 전체/위치 불분명 (`abd_diffuse`) | possible | C1 |

## 2. 증상·소견 (출처 근거)
- 상복부 또는 복부 전반의 통증이 흔한 증상(80–95%로 보고) *[C1]*

**동반 증상 후보**: 오심·구토(40–80%로 보고) [C1], 발열 [C1], 복부 팽만 [C1], 등으로 뻗치는 통증(40–70%) [C4]

**레드플래그(응급 안내 후보)**
- 빈호흡·저산소·저혈압·핍뇨·의식 변화 등 전신 증상 동반 시 응급 — 의사 확정 후 규칙화 *[C1, C2]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 혈중 췌장 효소(리파아제 등)
- 영상검사
- 담석 원인 평가(복부 초음파)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 증상: 상복부 또는 복부 전반 통증(80–95%), 오심·구토(40–80%), 복부 팽만, 발열, 호흡곤란, 의식 저하 및 빈맥·저혈압·복부 강직·장마비·핍뇨 등 | SRC-PMID-36074322 — Diagnostic Criteria | 리뷰(2022, CC BY-NC) | verified_in_fulltext |
| C2 | 환자의 약 1/5이 췌장 괴사·장기부전 등 합병증을 겪으며 중환자·시술이 필요할 수 있어 조기 관리가 중요 | SRC-PMID-38857482 — 초록 | ACG 2024 지침 | verified_in_fulltext |
| C3 | 담석성 췌장염은 재발 방지를 위해 대개 수술이 필요하고 담관염 동반 시 조기 ERCP가 필요할 수 있음 | SRC-PMID-38857482 — 초록 | ACG 2024 지침 | verified_in_fulltext |
| C4 | 등으로 뻗치는 통증이 환자의 40–70%에서 나타남 | SRC-PMID-35975642 — Diagnosis | 대한췌장담도학회 급성 췌장염 진료지침(2023 개정) | verified_in_fulltext |
| C5 | 진단 기준 중 하나: 상복부 또는 명치의 급성 복통 | SRC-PMID-35975642 — Diagnosis | 대한췌장담도학회 지침(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 소화기내과, 응급의학과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-38857482 · PMID 38857482 · PMC13221274 | guideline | 2024 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-36074322 · PMID 36074322 · PMC9454414 | narrative_review | 2022 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-24054878 · PMID 24054878 | guideline | 2013 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-35975642 · PMID 35975642 · PMC9840919 | guideline | 2023 | CC BY-NC-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 등으로의 방사통 등 전형 양상 문장 미확보
- [ ] IAP/APA 2013·국내 지침 본문 미검토(초록만)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
