---
kb_id: KB-COND-spontaneous_pneumothorax
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [호흡기내과, 흉부외과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 자연기흉
  name_en: Spontaneous pneumothorax
  icd10_family: [J93]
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
  - id: chest_left
    role: possible
    claims: []
    evidence: unverified
    layer: null
  - id: chest_right
    role: possible
    claims: []
    evidence: unverified
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 갑작스럽게 시작하는 가슴통증 및/또는 숨참이 대표적 양상; 유발 요인 없이 갑자기 오는 경우가 많음
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: dyspnea
    label_ko: 숨참
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 갑작스러운 가슴통증+심한 숨참·청색증·어지러움 → 응급(근거 확인 필요)
    claims: [C1]
    rule_ids: [RF-CHEST-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [흉부 X선/초음파(의료진 판단)]
recommendation:
  specialties: [호흡기내과, 흉부외과, 응급의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-40374117, pmid: '40374117', location: 'Pneumothorax: types and characteristics', source_level: 리뷰(2025), summary_ko: '기흉은 보통 갑작스러운 가슴통증 및/또는 숨참으로 나타나며, 유발 요인이 있기도 하나 대개 ''갑자기'' 발생', anchor_phrase: usually present with a sudden-onset chest pain and/or breathlessness, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-38806203, pmid: '38806203', location: 초록(Background), source_level: ERS/EACTS/ESTS 2024 지침, summary_ko: 자연기흉의 최적 관리는 논쟁적이며 이 지침이 근거 기반 권고를 제시, anchor_phrase: The optimal management for spontaneous pneumothorax, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-40374117, type: narrative_review, pmid: '40374117', pmcid: PMC12159893, doi: 10.1016/j.clinme.2025.100327, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12159893/', year: 2025, citation: 'Iqbal B, Hallifax R, Rahman NM. Pneumothorax: An update on clinical spectrum, diagnosis and management. Clin Med (Lond). 2025;25(3):100327.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-38806203, type: guideline, pmid: '38806203', pmcid: null, doi: 10.1183/13993003.00797-2023, url: 'https://pubmed.ncbi.nlm.nih.gov/38806203/', year: 2024, citation: 'Walker S, Hallifax R, Ricciardi S, et al. Joint ERS/EACTS/ESTS clinical practice guidelines on adults with spontaneous pneumothorax. Eur Respir J. 2024;63(5).', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [좌/우·위치 매핑 근거 미확보, 긴장성 기흉 응급 기준 문장 미확보(BTS 2010 본문 확인 필요)]
---

# 자연기흉 (Spontaneous pneumothorax) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 옆가슴(갈비뼈 옆) (`chest_lateral`) | possible | 근거 미확인 |
| 좌측 가슴(전면) (`chest_left`) | possible | 근거 미확인 |
| 우측 가슴(전면) (`chest_right`) | possible | 근거 미확인 |

## 2. 증상·소견 (출처 근거)
- 갑작스럽게 시작하는 가슴통증 및/또는 숨참이 대표적 양상; 유발 요인 없이 갑자기 오는 경우가 많음 *[C1]*

**동반 증상 후보**: 숨참 [C1]

**레드플래그(응급 안내 후보)**
- 갑작스러운 가슴통증+심한 숨참·청색증·어지러움 → 응급(근거 확인 필요) *[C1]* → 규칙 RF-CHEST-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 흉부 X선/초음파(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 기흉은 보통 갑작스러운 가슴통증 및/또는 숨참으로 나타나며, 유발 요인이 있기도 하나 대개 '갑자기' 발생 | SRC-PMID-40374117 — Pneumothorax: types and characteristics | 리뷰(2025) | verified_in_fulltext |
| C2 | 자연기흉의 최적 관리는 논쟁적이며 이 지침이 근거 기반 권고를 제시 | SRC-PMID-38806203 — 초록(Background) | ERS/EACTS/ESTS 2024 지침 | verified_in_abstract |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 호흡기내과, 흉부외과, 응급의학과
- 긴급도(제안): **당일** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-40374117 · PMID 40374117 · PMC12159893 | narrative_review | 2025 | CC BY-NC-ND-4.0 | summary_and_link_only |
| SRC-PMID-38806203 · PMID 38806203 | guideline | 2024 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 좌/우·위치 매핑 근거 미확보
- [ ] 긴장성 기흉 응급 기준 문장 미확보(BTS 2010 본문 확인 필요)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
