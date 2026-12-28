---
kb_id: KB-COND-bacterial_meningitis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [응급의학과, 감염내과, 신경과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 세균성 뇌수막염
  name_en: Acute bacterial meningitis
  icd10_family: [G00]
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
  - id: neck_posterior
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 두통·발열·목경직·의식 변화 중 대부분(4가지 중 2가지 이상)이 나타나나, 고전적 3징후(발열+목경직+의식 변화)의 민감도는 낮음
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: fever
    label_ko: 발열
    claims: [C1]
    evidence: sourced
  - id: neck_stiffness
    label_ko: 목경직
    claims: [C1]
    evidence: sourced
  - id: altered_consciousness
    label_ko: 의식 변화
    claims: [C1]
    evidence: sourced
  - id: headache
    label_ko: 두통
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 두통+발열+목경직/의식 변화 → 즉시 응급(치료 지연이 심각한 결과로 이어질 수 있음)
    claims: [C1, C2]
    rule_ids: [RF-HEADACHE-THUNDERCLAP]
    evidence: sourced
  tests_to_confirm_by_clinician: [요추천자·뇌척수액 검사(의료진 판단)]
recommendation:
  specialties: [응급의학과, 감염내과, 신경과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C2]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-15509818, pmid: '15509818', location: 초록 CONCLUSIONS, source_level: 네덜란드 전국 코호트(NEJM 2004), summary_ko: 성인 세균성 수막염에서 고전적 3징후의 민감도는 낮으나 거의 모두 두통·발열·목경직·의식 변화 4가지 중 2개 이상 보유, anchor_phrase: 'almost all present with at least two of the four symptoms of headache, fever, neck stiffness, and altered mental status', grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-32524581, pmid: '32524581', location: Background, source_level: Cochrane 진단정확도 고찰(2020), summary_ko: 급성 수막염은 수 시간~수일에 걸쳐 진행하는 응급질환이며 치료 지연은 중대한 결과를 초래, anchor_phrase: Delay in treatment can lead to serious outcomes, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-15509818, type: primary_study, pmid: '15509818', pmcid: null, doi: 10.1056/NEJMoa040845, url: 'https://pubmed.ncbi.nlm.nih.gov/15509818/', year: 2004, citation: 'van de Beek D, de Gans J, Spanjaard L, et al. Clinical features and prognostic factors in adults with bacterial meningitis. N Engl J Med. 2004;351(18):1849-59.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-32524581, type: meta_analysis, pmid: '32524581', pmcid: PMC7386453, doi: 10.1002/14651858.CD012824.pub2, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7386453/', year: 2020, citation: 'Iguchi M, Noguchi Y, Yamamoto S, et al. Diagnostic test accuracy of jolt accentuation for headache in acute meningitis in the emergency setting. Cochrane Database Syst Rev. 2020;6(6):CD012824.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 발열·목경직 등 단독 증상의 민감도 수치는 이번 세션 미확인, ESCMID 2016(27062097)·프랑스 2019 지침은 초록·본문 접근 불가 → 미사용, NEJM 2004 사망률 21%는 수치만 확인(요약에 미사용), 소아·영아 증상은 다름(범위 외), neck_posterior는 '목경직' 증상 문장(C1)으로 연결 — 영역 매핑으로 충분한지 검수]
---

# 세균성 뇌수막염 (Acute bacterial meningitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 머리 전체/띠 두르듯 (`head_global`) | possible | 근거 미확인 |
| 목 뒤·어깨 윗쪽(경추) (`neck_posterior`) | possible | C1 |

## 2. 증상·소견 (출처 근거)
- 두통·발열·목경직·의식 변화 중 대부분(4가지 중 2가지 이상)이 나타나나, 고전적 3징후(발열+목경직+의식 변화)의 민감도는 낮음 *[C1]*

**동반 증상 후보**: 발열 [C1], 목경직 [C1], 의식 변화 [C1], 두통 [C1]

**레드플래그(응급 안내 후보)**
- 두통+발열+목경직/의식 변화 → 즉시 응급(치료 지연이 심각한 결과로 이어질 수 있음) *[C1, C2]* → 규칙 RF-HEADACHE-THUNDERCLAP

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 요추천자·뇌척수액 검사(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 성인 세균성 수막염에서 고전적 3징후의 민감도는 낮으나 거의 모두 두통·발열·목경직·의식 변화 4가지 중 2개 이상 보유 | SRC-PMID-15509818 — 초록 CONCLUSIONS | 네덜란드 전국 코호트(NEJM 2004) | verified_in_abstract |
| C2 | 급성 수막염은 수 시간~수일에 걸쳐 진행하는 응급질환이며 치료 지연은 중대한 결과를 초래 | SRC-PMID-32524581 — Background | Cochrane 진단정확도 고찰(2020) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 응급의학과, 감염내과, 신경과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-15509818 · PMID 15509818 | primary_study | 2004 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-32524581 · PMID 32524581 · PMC7386453 | meta_analysis | 2020 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 발열·목경직 등 단독 증상의 민감도 수치는 이번 세션 미확인
- [ ] ESCMID 2016(27062097)·프랑스 2019 지침은 초록·본문 접근 불가 → 미사용
- [ ] NEJM 2004 사망률 21%는 수치만 확인(요약에 미사용)
- [ ] 소아·영아 증상은 다름(범위 외)
- [ ] neck_posterior는 '목경직' 증상 문장(C1)으로 연결 — 영역 매핑으로 충분한지 검수
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
