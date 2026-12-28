---
kb_id: KB-COND-pelvic_inflammatory_disease
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [산부인과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 골반염
  name_en: Pelvic inflammatory disease
  icd10_family: [N73]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_hypogastric
    role: primary
    claims: [C1]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 골반 통증이 골반 진찰에서 흔히 확인되는 소견 중 하나
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: vaginal_discharge
    label_ko: 점액농성 질분비물
    claims: [C1]
    evidence: sourced
  - id: fever
    label_ko: 발열
    claims: [C5]
    evidence: sourced
  red_flags:
  - text: 고열·심한 복통·구토로 경구 불가 등 → 응급(근거 확인 필요)
    claims: [C6]
    rule_ids: [RF-PELVIS-PREGNANCY]
    evidence: sourced
  tests_to_confirm_by_clinician: [골반 진찰(자궁경부 운동 압통·부속기 압통), 성매개감염 검사(의료진 판단)]
recommendation:
  specialties: [산부인과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: [C2]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-36814428, pmid: '36814428', location: Diagnosis, source_level: '리뷰(2023, CC BY-NC)', summary_ko: 임상적으로 뚜렷한 환자의 골반 진찰에서 점액농성 분비물·골반 통증·자궁경부 운동 압통이 전형적으로 확인됨, anchor_phrase: 'mucopurulent discharge, pelvic pain, and cervical motion tenderness', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-36814428, pmid: '36814428', location: Diagnosis, source_level: '리뷰(2023, CC BY-NC)', summary_ko: 후유증 때문에 의심 단계에서 낮은 문턱으로 진단·치료하도록 지침이 권고, anchor_phrase: a high index of suspicion and a low threshold for diagnosing PID, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-36814428, pmid: '36814428', location: Diagnosis, source_level: '리뷰(2023, CC BY-NC)', summary_ko: 자궁경부 운동 압통 또는 부속기 압통 소견만으로도 임상 진단이 충분한 경우가 많음, anchor_phrase: usually sufficient for diagnosis, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-36814428, pmid: '36814428', location: Introduction, source_level: '리뷰(2023, CC BY-NC)', summary_ko: 다균성 감염으로 주로 성활동 젊은 여성에서 발생, anchor_phrase: predominantly affects sexually active young women, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-36814428, pmid: '36814428', location: Diagnosis, source_level: 리뷰(2023), summary_ko: 발열·부정출혈·배뇨 증상·성교통을 보고할 수 있음, anchor_phrase: 'Patients may also report fever, metrorrhagia, urinary symptoms, or dyspareunia', grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-36814428, pmid: '36814428', location: Treatment, source_level: 리뷰(2023), summary_ko: '임신부, 고열·구토·난관난소농양 등 중증 환자, 외래 치료가 어려운 환자는 입원·정맥 항생제 권고', anchor_phrase: 'hospitalization and parenteral antibiotics are recommended for pregnant or severely ill patients (eg, high fever, vomiting, tubo-ovarian abscess)', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-36814428, type: narrative_review, pmid: '36814428', pmcid: PMC9939802, doi: 10.2147/TCRM.S350750, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9939802/', year: 2023, citation: 'Yusuf H, Trent M. Management of Pelvic Inflammatory Disease in Clinical Practice. Ther Clin Risk Manag. 2023;19:183-192.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
- {id: SRC-PMID-34292926, type: guideline, pmid: '34292926', pmcid: PMC8344968, doi: 10.15585/mmwr.rr7004a1, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8344968/', year: 2021, citation: 'Workowski KA, Bachmann LH, Chan PA, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187.', license: CC0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-24216035, type: guideline, pmid: '24216035', pmcid: null, doi: 10.1177/0956462413498714, url: 'https://pubmed.ncbi.nlm.nih.gov/24216035/', year: 2014, citation: 'Ross J, Judlin P, Jensen J, et al. 2012 European guideline for the management of pelvic inflammatory disease. Int J STD AIDS. 2014;25(1):1-7.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [발열 등 증상 근거 문장 미확보(PID 증상 목록 별도 확인 필요), CDC 2021·IUSTI 2012 본문(치료 레짐)은 앱에서 생성하지 않음]
---

# 골반염 (Pelvic inflammatory disease) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 하복부(치골 위) (`abd9_hypogastric`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 골반 통증이 골반 진찰에서 흔히 확인되는 소견 중 하나 *[C1]*

**동반 증상 후보**: 점액농성 질분비물 [C1], 발열 [C5]

**레드플래그(응급 안내 후보)**
- 고열·심한 복통·구토로 경구 불가 등 → 응급(근거 확인 필요) *[C6]* → 규칙 RF-PELVIS-PREGNANCY

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 골반 진찰(자궁경부 운동 압통·부속기 압통)
- 성매개감염 검사(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 임상적으로 뚜렷한 환자의 골반 진찰에서 점액농성 분비물·골반 통증·자궁경부 운동 압통이 전형적으로 확인됨 | SRC-PMID-36814428 — Diagnosis | 리뷰(2023, CC BY-NC) | verified_in_fulltext |
| C2 | 후유증 때문에 의심 단계에서 낮은 문턱으로 진단·치료하도록 지침이 권고 | SRC-PMID-36814428 — Diagnosis | 리뷰(2023, CC BY-NC) | verified_in_fulltext |
| C3 | 자궁경부 운동 압통 또는 부속기 압통 소견만으로도 임상 진단이 충분한 경우가 많음 | SRC-PMID-36814428 — Diagnosis | 리뷰(2023, CC BY-NC) | verified_in_fulltext |
| C4 | 다균성 감염으로 주로 성활동 젊은 여성에서 발생 | SRC-PMID-36814428 — Introduction | 리뷰(2023, CC BY-NC) | verified_in_fulltext |
| C5 | 발열·부정출혈·배뇨 증상·성교통을 보고할 수 있음 | SRC-PMID-36814428 — Diagnosis | 리뷰(2023) | verified_in_fulltext |
| C6 | 임신부, 고열·구토·난관난소농양 등 중증 환자, 외래 치료가 어려운 환자는 입원·정맥 항생제 권고 | SRC-PMID-36814428 — Treatment | 리뷰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 산부인과
- 긴급도(제안): **당일** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-36814428 · PMID 36814428 · PMC9939802 | narrative_review | 2023 | CC BY-NC-3.0 | summary_and_link_only |
| SRC-PMID-34292926 · PMID 34292926 · PMC8344968 | guideline | 2021 | CC0 | excerpt_with_attribution |
| SRC-PMID-24216035 · PMID 24216035 | guideline | 2014 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 발열 등 증상 근거 문장 미확보(PID 증상 목록 별도 확인 필요)
- [ ] CDC 2021·IUSTI 2012 본문(치료 레짐)은 앱에서 생성하지 않음
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
