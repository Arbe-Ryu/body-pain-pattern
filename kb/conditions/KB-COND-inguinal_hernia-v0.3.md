---
kb_id: KB-COND-inguinal_hernia
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [일반외과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 서혜부(사타구니) 탈장
  name_en: Inguinal (groin) hernia
  icd10_family: [K40]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: groin
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 되돌릴 수 있는(환납성) 사타구니 불룩함과 국소 불편감이 뚜렷하면 추가 검사 없이 진단되는 경우가 많음
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: groin_bulge
    label_ko: 사타구니 불룩함
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 불룩한 부위가 들어가지 않으며 심한 통증·구토·변비 → 감돈/교액 가능성(응급) — 근거 확인 필요
    claims: []
    rule_ids: [RF-ABD-ACUTE]
    evidence: unverified
  tests_to_confirm_by_clinician: [진찰, 진찰이 불명확하면 초음파(C2)]
recommendation:
  specialties: [일반외과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-29330835, pmid: '29330835', location: Introduction, source_level: HerniaSurge 2018 (CC BY-NC), summary_ko: 되돌릴 수 있는 사타구니 불룩함과 국소 불편감 같은 뚜렷한 임상 소견이 있으면 대개 추가 검사가 필요 없음, anchor_phrase: reducible groin bulge with local discomfort, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-32328842, pmid: '32328842', location: 초록(Conclusions), source_level: 체계적 고찰(2020), summary_ko: 진찰이 확정적이지 않을 때 초음파가 선호되는 영상 방법(시행자 숙련도 의존), anchor_phrase: ultrasound may be the preferred imaging modality when physical examination is inconclusive, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-29330835, type: guideline, pmid: '29330835', pmcid: PMC5809582, doi: 10.1007/s10029-017-1668-x, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5809582/', year: 2018, citation: 'HerniaSurge Group. International guidelines for groin hernia management. Hernia. 2018;22(1):1-165.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-32328842, type: systematic_review, pmid: '32328842', pmcid: null, doi: 10.1007/s10029-020-02189-4, url: 'https://pubmed.ncbi.nlm.nih.gov/32328842/', year: 2020, citation: 'Piga E, Zetner D, Andresen K, et al. Imaging modalities for inguinal hernia diagnosis: a systematic review. Hernia. 2020;24(5):917-926.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [감돈·교액의 응급 기준 근거 문장 미확보(HerniaSurge 본문 확인 필요), 여성 대퇴 탈장 누락 위험(PMID 39549170) 별도 반영 필요]
---

# 서혜부(사타구니) 탈장 (Inguinal (groin) hernia) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 사타구니(서혜부) (`groin`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 되돌릴 수 있는(환납성) 사타구니 불룩함과 국소 불편감이 뚜렷하면 추가 검사 없이 진단되는 경우가 많음 *[C1]*

**동반 증상 후보**: 사타구니 불룩함 [C1]

**레드플래그(응급 안내 후보)**
- 불룩한 부위가 들어가지 않으며 심한 통증·구토·변비 → 감돈/교액 가능성(응급) — 근거 확인 필요 *[근거 미확인]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰
- 진찰이 불명확하면 초음파(C2)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 되돌릴 수 있는 사타구니 불룩함과 국소 불편감 같은 뚜렷한 임상 소견이 있으면 대개 추가 검사가 필요 없음 | SRC-PMID-29330835 — Introduction | HerniaSurge 2018 (CC BY-NC) | verified_in_fulltext |
| C2 | 진찰이 확정적이지 않을 때 초음파가 선호되는 영상 방법(시행자 숙련도 의존) | SRC-PMID-32328842 — 초록(Conclusions) | 체계적 고찰(2020) | verified_in_abstract |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 일반외과
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-29330835 · PMID 29330835 · PMC5809582 | guideline | 2018 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-32328842 · PMID 32328842 | systematic_review | 2020 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 감돈·교액의 응급 기준 근거 문장 미확보(HerniaSurge 본문 확인 필요)
- [ ] 여성 대퇴 탈장 누락 위험(PMID 39549170) 별도 반영 필요
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
