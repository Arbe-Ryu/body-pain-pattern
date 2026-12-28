---
kb_id: KB-COND-community_acquired_pneumonia
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [호흡기내과, 가정의학과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 폐렴(지역사회획득)
  name_en: Community-acquired pneumonia
  icd10_family: [J18]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: chest_lateral
    role: possible
    claims: []
    evidence: unverified
    layer: null
  - id: chest_right
    role: possible
    claims: []
    evidence: unverified
    layer: null
  - id: chest_left
    role: possible
    claims: []
    evidence: unverified
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 갑자기 시작하는 발열·오한과 기침(가래 동반 가능)에 피로·식욕부진·호흡 시 악화되는 가슴통증이 흔히 동반
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: fever
    label_ko: 발열·오한
    claims: [C1]
    evidence: sourced
  - id: cough
    label_ko: 기침
    claims: [C1]
    evidence: sourced
  - id: anorexia
    label_ko: 식욕부진
    claims: [C1]
    evidence: sourced
  - id: pleuritic_pain
    label_ko: 호흡 시 악화되는 가슴통증
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 호흡곤란·의식 변화·저산소 등은 응급(근거 확인 필요)
    claims: [C3]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [흉부 X선·산소포화도(의료진 판단)]
recommendation:
  specialties: [호흡기내과, 가정의학과, 응급의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-30115336, pmid: '30115336', location: Diagnosis, source_level: 리뷰(2018), summary_ko: 급성 발열/오한과 기침이 있을 때 폐렴을 고려; 피로·식욕부진·흉막성 가슴통증이 흔히 동반, anchor_phrase: 'Additional symptoms frequently seen include fatigue, anorexia, and pleuritic chest pain', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-30115336, pmid: '30115336', location: Pneumonia in the elderly, source_level: 리뷰(2018), summary_ko: 고령에서는 흉막성 통증·기침·발열 등 전형 증상이 없을 수 있고 낙상·식욕 저하·의식 변화가 단서가 될 수 있음, anchor_phrase: Elderly patients with pneumonia may not exhibit typical symptoms, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-31573350, pmid: '31573350', location: Site of care / severity, source_level: ATS/IDSA 지침(2019), summary_ko: 중증도 기준들에는 저산소증·의식 혼란·호흡수·다엽성 음영·저혈압이 공통으로 포함, anchor_phrase: 'hypoxia, confusion, respiratory rate, multilobar radiographic opacities, and low systolic blood pressure', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-30115336, type: guideline, pmid: '30115336', pmcid: PMC7112285, doi: 10.1016/j.pop.2018.04.001, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7112285/', year: 2018, citation: 'Grief SN, Loza JK. Guidelines for the Evaluation and Treatment of Pneumonia. Prim Care. 2018;45(3):485-503.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-31573350, type: guideline, pmid: '31573350', pmcid: PMC6812437, doi: 10.1164/rccm.201908-1581ST, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6812437/', year: 2019, citation: 'Metlay JP, Waterer GW, Long AC, et al. Diagnosis and Treatment of Adults with Community-acquired Pneumonia. An Official Clinical Practice Guideline of the American Thoracic Society and Infectious Diseases Society of America. Am J Respir Crit Care Med. 2019;200(7):e45-e67.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [ATS/IDSA 2019(31573350) 초록은 진단·치료 일반 — 증상 문장 없음, 국내 지침 미확인, 통증 위치(편측) 근거 미확보, 'v3: 흉부 영역(옆가슴·좌우 가슴) 매핑은 여전히 출처 문장 없음 — ''흉막성 흉통''은 부위 미특정']
---

# 폐렴(지역사회획득) (Community-acquired pneumonia) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 옆가슴(갈비뼈 옆) (`chest_lateral`) | possible | 근거 미확인 |
| 우측 가슴(전면) (`chest_right`) | possible | 근거 미확인 |
| 좌측 가슴(전면) (`chest_left`) | possible | 근거 미확인 |

## 2. 증상·소견 (출처 근거)
- 갑자기 시작하는 발열·오한과 기침(가래 동반 가능)에 피로·식욕부진·호흡 시 악화되는 가슴통증이 흔히 동반 *[C1]*

**동반 증상 후보**: 발열·오한 [C1], 기침 [C1], 식욕부진 [C1], 호흡 시 악화되는 가슴통증 [C1]

**레드플래그(응급 안내 후보)**
- 호흡곤란·의식 변화·저산소 등은 응급(근거 확인 필요) *[C3]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 흉부 X선·산소포화도(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 급성 발열/오한과 기침이 있을 때 폐렴을 고려; 피로·식욕부진·흉막성 가슴통증이 흔히 동반 | SRC-PMID-30115336 — Diagnosis | 리뷰(2018) | verified_in_fulltext |
| C2 | 고령에서는 흉막성 통증·기침·발열 등 전형 증상이 없을 수 있고 낙상·식욕 저하·의식 변화가 단서가 될 수 있음 | SRC-PMID-30115336 — Pneumonia in the elderly | 리뷰(2018) | verified_in_fulltext |
| C3 | 중증도 기준들에는 저산소증·의식 혼란·호흡수·다엽성 음영·저혈압이 공통으로 포함 | SRC-PMID-31573350 — Site of care / severity | ATS/IDSA 지침(2019) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 호흡기내과, 가정의학과, 응급의학과
- 긴급도(제안): **당일** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-30115336 · PMID 30115336 · PMC7112285 | guideline | 2018 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-31573350 · PMID 31573350 · PMC6812437 | guideline | 2019 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ATS/IDSA 2019(31573350) 초록은 진단·치료 일반 — 증상 문장 없음
- [ ] 국내 지침 미확인
- [ ] 통증 위치(편측) 근거 미확보
- [ ] v3: 흉부 영역(옆가슴·좌우 가슴) 매핑은 여전히 출처 문장 없음 — '흉막성 흉통'은 부위 미특정
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
