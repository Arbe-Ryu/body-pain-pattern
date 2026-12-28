---
kb_id: KB-COND-acute_myocarditis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [순환기내과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 심근염
  name_en: Acute myocarditis
  icd10_family: [I40, I41]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: chest_retrosternal
    role: possible
    claims: []
    evidence: unverified
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 급성 관상동맥증후군과 비슷하게 나타날 수 있어 가슴통증 시 응급 평가가 필요
    claims: [C1]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 가슴통증+최근 바이러스 감염·호흡곤란·실신·심한 두근거림 → 응급(근거 확인 필요)
    claims: [C1]
    rule_ids: [RF-CHEST-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [심전도·트로포닌·심장 초음파/MRI(의료진 판단)]
recommendation:
  specialties: [순환기내과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C1]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-22185868, pmid: '22185868', location: Myopericarditis resembling an ACS, source_level: Lancet Seminar(2012), summary_ko: 심근염은 급성 관상동맥증후군을 흉내 낼 수 있음, anchor_phrase: Myocarditis can mimic an acute coronary syndrome, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-22185868, type: narrative_review, pmid: '22185868', pmcid: PMC5814111, doi: 10.1016/S0140-6736(11)60648-X, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5814111/', year: 2012, citation: 'Sagar S, Liu PP, Cooper LT. Myocarditis. Lancet. 2012;379(9817):738-47.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-39179417, type: guideline, pmid: '39179417', pmcid: null, doi: 10.1093/ehjqcco/qcae069, url: 'https://pubmed.ncbi.nlm.nih.gov/39179417/', year: 2024, citation: 'Shyam-Sundar V, Mahmood A, Slabaugh G, et al. Management of acute myocarditis: a systematic review of clinical practice guidelines and recommendations. Eur Heart J Qual Care Clin Outcomes. 2024;10(8):658-668.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-36908170, type: guideline, pmid: '36908170', pmcid: null, doi: 10.1253/circj.CJ-22-0696, url: 'https://pubmed.ncbi.nlm.nih.gov/36908170/', year: 2023, citation: 'Nagai T, Inomata T, Kohno T, et al. JCS 2023 Guideline on the Diagnosis and Treatment of Myocarditis. Circ J. 2023;87(5):674-754.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [증상 목록·연령/바이러스 감염 연관 문장 미확보, JCS 2023(36908170)·SR 39179417 본문 미검토, 기준 부족으로 앱 등급 D(단독 사용 금지)]
---

# 급성 심근염 (Acute myocarditis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 가슴 중앙(흉골 뒤) (`chest_retrosternal`) | possible | 근거 미확인 |

## 2. 증상·소견 (출처 근거)
- 급성 관상동맥증후군과 비슷하게 나타날 수 있어 가슴통증 시 응급 평가가 필요 *[C1]*

**레드플래그(응급 안내 후보)**
- 가슴통증+최근 바이러스 감염·호흡곤란·실신·심한 두근거림 → 응급(근거 확인 필요) *[C1]* → 규칙 RF-CHEST-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 심전도·트로포닌·심장 초음파/MRI(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 심근염은 급성 관상동맥증후군을 흉내 낼 수 있음 | SRC-PMID-22185868 — Myopericarditis resembling an ACS | Lancet Seminar(2012) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 순환기내과, 응급의학과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-22185868 · PMID 22185868 · PMC5814111 | narrative_review | 2012 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-39179417 · PMID 39179417 | guideline | 2024 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-36908170 · PMID 36908170 | guideline | 2023 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 증상 목록·연령/바이러스 감염 연관 문장 미확보
- [ ] JCS 2023(36908170)·SR 39179417 본문 미검토
- [ ] 기준 부족으로 앱 등급 D(단독 사용 금지)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
