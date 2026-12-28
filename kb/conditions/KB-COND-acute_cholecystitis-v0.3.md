---
kb_id: KB-COND-acute_cholecystitis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [일반외과, 응급의학과, 소화기내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 담낭염
  name_en: Acute cholecystitis
  icd10_family: [K81]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_right_hypochondriac
    role: primary
    claims: [C1, C2]
    evidence: sourced
    layer: organ
  - id: abd9_epigastric
    role: possible
    claims: [C6]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 우상복부 통증 또는 압통이 진단에 유용한 특징으로 제시됨
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: fever
    label_ko: 발열
    claims: [C1, C2]
    evidence: sourced
  - id: nausea_vomiting
    label_ko: 오심·구토(음식 불내성)
    claims: [C1, C2]
    evidence: sourced
  red_flags:
  - text: 고열·오한·황달·저혈압 등 패혈증/담관염 징후 — 근거 확인 필요, 의사 확정 후 규칙화
    claims: [C7]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [Murphy 징후(진찰), CRP·백혈구(혈액검사), 복부 초음파 등 영상검사]
recommendation:
  specialties: [일반외과, 응급의학과, 소화기내과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: [C5]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-33153472, pmid: '33153472', location: Section 1. Diagnosis of ACC, source_level: WSES 2020 진술(GRADE), summary_ko: '진단에 유용한 특징: 발열, 우상복부 통증 또는 압통, 구토·음식 불내성, Murphy 징후, CRP·백혈구 상승, 염증을 시사하는 영상 소견', anchor_phrase: right upper quadrant pain or tenderness, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-38731224, pmid: '38731224', location: 4.1 Clinical Presentation, source_level: 서술적 리뷰(2024), summary_ko: 우상복부 통증이 있고 때로 발열·오심·구토가 동반되면 의심; Murphy 징후는 양성일 때 특이도가 높다고 보고(87–97%), anchor_phrase: 'sometimes accompanied by fever, nausea, and vomiting', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-33153472, pmid: '33153472', location: Section 1, source_level: WSES 2020 본문, summary_ko: 'Tokyo 기준은 원 연구에서 민감도 91.2%·특이도 96.9%로 보고, 이후 타당화 연구가 따랐음', anchor_phrase: 91.2% sensitivity and 96.9% specificity, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-33153472, pmid: '33153472', location: 임신 항목, source_level: WSES 2020 본문, summary_ko: 임신 중에는 백혈구 증가가 오해를 부를 수 있고 Murphy 징후 평가가 어려울 수 있음, anchor_phrase: leucocytosis during pregnancy could be misleading, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-33153472, pmid: '33153472', location: 초록(Results), source_level: WSES 2020 권고, summary_ko: 가능한 한 조기 복강경 담낭절제술이 표준 치료이며 고령·취약 환자에서도 해당 — 의료진 평가가 신속히 필요함을 시사, anchor_phrase: should be the standard of care whenever possible, grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-39064469, pmid: '39064469', location: Diagnosis, source_level: 리뷰(2024), summary_ko: 급성 담낭염은 우측 늑하부 또는 명치에 국한된 통증·압통과 발열 등 전신 염증 반응이 있으면 의심, anchor_phrase: pain and tenderness localized to the right hypochondrium or epigastrium, grounding: verified_in_fulltext, verification_url: null}
- {id: C7, source_id: SRC-PMID-26468310, pmid: '26468310', location: 초록, source_level: '리뷰(2015, 급성 담관염)', summary_ko: 급성 세균성 담관염은 생명을 위협할 수 있으며 발열·복통·황달(샤르코 3징후)이 특징, anchor_phrase: 'often characterized by fever, abdominal pain, and jaundice (Charcot''s triad)', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-33153472, type: guideline, pmid: '33153472', pmcid: PMC7643471, doi: 10.1186/s13017-020-00336-x, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7643471/', year: 2020, citation: 'Pisano M, Allievi N, Gurusamy K, et al. 2020 World Society of Emergency Surgery updated guidelines for the diagnosis and treatment of acute calculus cholecystitis. World J Emerg Surg. 2020;15(1):61.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-38731224, type: narrative_review, pmid: '38731224', pmcid: PMC11084823, doi: 10.3390/jcm13092695, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11084823/', year: 2024, citation: 'Mencarini L, Vestito A, Zagari RM, et al. The Diagnosis and Treatment of Acute Cholecystitis: A Comprehensive Narrative Review for a Practical Approach. J Clin Med. 2024;13(9).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-39064469, type: narrative_review, pmid: '39064469', pmcid: PMC11279103, doi: 10.3390/medicina60071040, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11279103/', year: 2024, citation: 'Fico V, La Greca A, Tropeano G, et al. Updates on Antibiotic Regimens in Acute Cholecystitis. Medicina (Kaunas). 2024;60(7).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-26468310, type: narrative_review, pmid: '26468310', pmcid: PMC4569195, doi: 10.1159/000430965, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4569195/', year: 2015, citation: 'Zimmer V, Lammert F. Acute Bacterial Cholangitis. Viszeralmedizin. 2015;31(3):166-72.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [위치 외 연관통(우측 어깨 등)은 출처 미확인, Murphy 징후 수치는 서술적 리뷰 인용 — 원 연구 대조 필요, 국내 지침(대한간담췌외과학회 등) 미확인]
---

# 급성 담낭염 (Acute cholecystitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 우측 늑하부(오른쪽 윗배 옆) (`abd9_right_hypochondriac`) | primary | C1, C2 |
| 상복부(명치) (`abd9_epigastric`) | possible | C6 |

## 2. 증상·소견 (출처 근거)
- 우상복부 통증 또는 압통이 진단에 유용한 특징으로 제시됨 *[C1, C2]*

**동반 증상 후보**: 발열 [C1, C2], 오심·구토(음식 불내성) [C1, C2]

**레드플래그(응급 안내 후보)**
- 고열·오한·황달·저혈압 등 패혈증/담관염 징후 — 근거 확인 필요, 의사 확정 후 규칙화 *[C7]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- Murphy 징후(진찰)
- CRP·백혈구(혈액검사)
- 복부 초음파 등 영상검사

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 진단에 유용한 특징: 발열, 우상복부 통증 또는 압통, 구토·음식 불내성, Murphy 징후, CRP·백혈구 상승, 염증을 시사하는 영상 소견 | SRC-PMID-33153472 — Section 1. Diagnosis of ACC | WSES 2020 진술(GRADE) | verified_in_fulltext |
| C2 | 우상복부 통증이 있고 때로 발열·오심·구토가 동반되면 의심; Murphy 징후는 양성일 때 특이도가 높다고 보고(87–97%) | SRC-PMID-38731224 — 4.1 Clinical Presentation | 서술적 리뷰(2024) | verified_in_fulltext |
| C3 | Tokyo 기준은 원 연구에서 민감도 91.2%·특이도 96.9%로 보고, 이후 타당화 연구가 따랐음 | SRC-PMID-33153472 — Section 1 | WSES 2020 본문 | verified_in_fulltext |
| C4 | 임신 중에는 백혈구 증가가 오해를 부를 수 있고 Murphy 징후 평가가 어려울 수 있음 | SRC-PMID-33153472 — 임신 항목 | WSES 2020 본문 | verified_in_fulltext |
| C5 | 가능한 한 조기 복강경 담낭절제술이 표준 치료이며 고령·취약 환자에서도 해당 — 의료진 평가가 신속히 필요함을 시사 | SRC-PMID-33153472 — 초록(Results) | WSES 2020 권고 | verified_in_fulltext |
| C6 | 급성 담낭염은 우측 늑하부 또는 명치에 국한된 통증·압통과 발열 등 전신 염증 반응이 있으면 의심 | SRC-PMID-39064469 — Diagnosis | 리뷰(2024) | verified_in_fulltext |
| C7 | 급성 세균성 담관염은 생명을 위협할 수 있으며 발열·복통·황달(샤르코 3징후)이 특징 | SRC-PMID-26468310 — 초록 | 리뷰(2015, 급성 담관염) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 일반외과, 응급의학과, 소화기내과
- 긴급도(제안): **당일** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-33153472 · PMID 33153472 · PMC7643471 | guideline | 2020 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-38731224 · PMID 38731224 · PMC11084823 | narrative_review | 2024 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-39064469 · PMID 39064469 · PMC11279103 | narrative_review | 2024 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-26468310 · PMID 26468310 · PMC4569195 | narrative_review | 2015 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 위치 외 연관통(우측 어깨 등)은 출처 미확인
- [ ] Murphy 징후 수치는 서술적 리뷰 인용 — 원 연구 대조 필요
- [ ] 국내 지침(대한간담췌외과학회 등) 미확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
