---
kb_id: KB-COND-acute_diverticulitis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [소화기내과, 일반외과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 게실염
  name_en: Acute colonic diverticulitis
  icd10_family: [K57]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_left_iliac
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 급성 또는 아급성으로 시작하는 좌하복부 통증이 가장 흔한 증상
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: fever
    label_ko: 발열
    claims: [C1]
    evidence: sourced
  - id: bowel_habit_change
    label_ko: 배변 습관 변화
    claims: [C1]
    evidence: sourced
  - id: nausea_vomiting
    label_ko: 오심(구토 없는 오심이 흔하다고 보고)
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 복막염·농양·폐색 같은 합병증 징후(심한 복통, 복부 강직 등) → 응급 평가
    claims: [C2]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [CT 등 영상검사(임상 진찰만으로 진단하지 말 것을 제안), CRP·백혈구]
recommendation:
  specialties: [소화기내과, 일반외과, 응급의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-33279517, pmid: '33279517', location: Best practice advice 1, source_level: AGA 2021 전문가 리뷰, summary_ko: '복통은 대개 급성·아급성으로 시작해 좌하복부에 위치하며 가장 흔한 증상; 발열, 배변 습관 변화, 구토 없는 오심, 백혈구·CRP 상승도 동반', anchor_phrase: located in the left lower quadrant, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-33279517, pmid: '33279517', location: Introduction, source_level: AGA 2021 전문가 리뷰, summary_ko: 합병성 게실염은 농양·복막염·폐색·협착·누공을 포함, anchor_phrase: 'Complicated diverticulitis additionally includes the presence of abscess, peritonitis, obstruction, stricture and/or fistula', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-32381121, pmid: '32381121', location: 'What is the best way to make a diagnosis of ALCD?', source_level: 'WSES 2020, 약한 권고(2D)', summary_ko: 의심 환자에서 임상 진찰만으로 진단하지 말 것을 제안, anchor_phrase: we suggest against diagnosis based only on clinical examination, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-33279517, pmid: '33279517', location: Best practice advice 3, source_level: AGA 2021, summary_ko: 악성종양이 게실염으로 오진될 수 있어 추적 대장내시경 여부는 병력·경과에 따라 결정, anchor_phrase: A malignancy can be misdiagnosed as diverticulitis, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-33279517, type: guideline, pmid: '33279517', pmcid: PMC7878331, doi: 10.1053/j.gastro.2020.09.059, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7878331/', year: 2021, citation: 'Peery AF, Shaukat A, Strate LL. AGA Clinical Practice Update on Medical Management of Colonic Diverticulitis: Expert Review. Gastroenterology. 2021;160(3):906-911.e1.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-32381121, type: guideline, pmid: '32381121', pmcid: PMC7206757, doi: 10.1186/s13017-020-00313-4, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7206757/', year: 2020, citation: 'Sartelli M, Weber DG, Kluger Y, et al. 2020 update of the WSES guidelines for the management of acute colonic diverticulitis in the emergency setting. World J Emerg Surg. 2020;15(1):32.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [한국 환자(우측 게실염 비율이 높음) 특성 반영 — 국내 근거 미수집, WSES 2020 본문 외 2022 개정판(PMC8781436) 미검토]
---

# 급성 게실염 (Acute colonic diverticulitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 좌측 장골부(왼쪽 아랫배) (`abd9_left_iliac`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 급성 또는 아급성으로 시작하는 좌하복부 통증이 가장 흔한 증상 *[C1]*

**동반 증상 후보**: 발열 [C1], 배변 습관 변화 [C1], 오심(구토 없는 오심이 흔하다고 보고) [C1]

**레드플래그(응급 안내 후보)**
- 복막염·농양·폐색 같은 합병증 징후(심한 복통, 복부 강직 등) → 응급 평가 *[C2]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- CT 등 영상검사(임상 진찰만으로 진단하지 말 것을 제안)
- CRP·백혈구

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 복통은 대개 급성·아급성으로 시작해 좌하복부에 위치하며 가장 흔한 증상; 발열, 배변 습관 변화, 구토 없는 오심, 백혈구·CRP 상승도 동반 | SRC-PMID-33279517 — Best practice advice 1 | AGA 2021 전문가 리뷰 | verified_in_fulltext |
| C2 | 합병성 게실염은 농양·복막염·폐색·협착·누공을 포함 | SRC-PMID-33279517 — Introduction | AGA 2021 전문가 리뷰 | verified_in_fulltext |
| C3 | 의심 환자에서 임상 진찰만으로 진단하지 말 것을 제안 | SRC-PMID-32381121 — What is the best way to make a diagnosis of ALCD? | WSES 2020, 약한 권고(2D) | verified_in_fulltext |
| C4 | 악성종양이 게실염으로 오진될 수 있어 추적 대장내시경 여부는 병력·경과에 따라 결정 | SRC-PMID-33279517 — Best practice advice 3 | AGA 2021 | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 소화기내과, 일반외과, 응급의학과
- 긴급도(제안): **당일** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-33279517 · PMID 33279517 · PMC7878331 | guideline | 2021 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-32381121 · PMID 32381121 · PMC7206757 | guideline | 2020 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 한국 환자(우측 게실염 비율이 높음) 특성 반영 — 국내 근거 미수집
- [ ] WSES 2020 본문 외 2022 개정판(PMC8781436) 미검토
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
