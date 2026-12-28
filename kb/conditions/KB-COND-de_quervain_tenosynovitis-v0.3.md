---
kb_id: KB-COND-de_quervain_tenosynovitis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 재활의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 드퀘르뱅 건초염(손목 엄지쪽 통증)
  name_en: De Quervain tenosynovitis
  icd10_family: [M65]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: wrist_hand
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 손목 요측(엄지쪽)의 힘줄(긴엄지벌림근·짧은엄지폄근)에 생기는 통증성 질환
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 손·손가락 저림이나 열감·발열 동반 시 다른 원인 평가(근거 확인 필요)
    claims: []
    rule_ids: []
    evidence: unverified
  tests_to_confirm_by_clinician: [핀켈슈타인 검사 등(특이도 낮음 — 의료진 판단)]
recommendation:
  specialties: [정형외과, 재활의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-37252462, pmid: '37252462', location: Introduction, source_level: 고찰(2023), summary_ko: 드퀘르뱅 질환은 손목 요측(가쪽)의 힘줄에 생기는 통증성 질환, anchor_phrase: is a painful condition that affects the tendons on the lateral side of the wrist, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-37252462, pmid: '37252462', location: Abstract, source_level: 고찰(2023), summary_ko: 엄지 움직임을 담당하는 긴엄지벌림근·짧은엄지폄근 힘줄을 침범, anchor_phrase: specifically the abductor pollicis longus and extensor pollicis brevis, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-37252462, pmid: '37252462', location: Diagnosis, source_level: 고찰(2023), summary_ko: 핀켈슈타인·아이히호프 검사가 고전적으로 쓰이나 특이도가 낮음, anchor_phrase: these tests have been shown to have low specificity, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-37252462, type: narrative_review, pmid: '37252462', pmcid: PMC10208847, doi: 10.7759/cureus.38079, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10208847/', year: 2023, citation: 'Fakoya AO, Tarzian M, Sabater EL, et al. De Quervain''s Disease: A Discourse on Etiology, Diagnosis, and Treatment. Cureus. 2023;15(4):e38079.', license: CC BY-3.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-37889490, type: systematic_review, pmid: '37889490', pmcid: PMC10611995, doi: 10.1001/jamanetworkopen.2023.37001, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10611995/', year: 2023, citation: 'Challoumas D, Ramasubbu R, Rooney E, et al. Management of de Quervain Tenosynovitis: A Systematic Review and Network Meta-Analysis. JAMA Netw Open. 2023;6(10):e2337001.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 증상 양상(엄지 쥐기·움직일 때 악화) 문장 미확보, NMA 37889490은 치료 비교 — 증상 문장 없음]
---

# 드퀘르뱅 건초염(손목 엄지쪽 통증) (De Quervain tenosynovitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 손목·손·손가락 (`wrist_hand`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 손목 요측(엄지쪽)의 힘줄(긴엄지벌림근·짧은엄지폄근)에 생기는 통증성 질환 *[C1, C2]*

**레드플래그(응급 안내 후보)**
- 손·손가락 저림이나 열감·발열 동반 시 다른 원인 평가(근거 확인 필요) *[근거 미확인]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 핀켈슈타인 검사 등(특이도 낮음 — 의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 드퀘르뱅 질환은 손목 요측(가쪽)의 힘줄에 생기는 통증성 질환 | SRC-PMID-37252462 — Introduction | 고찰(2023) | verified_in_fulltext |
| C2 | 엄지 움직임을 담당하는 긴엄지벌림근·짧은엄지폄근 힘줄을 침범 | SRC-PMID-37252462 — Abstract | 고찰(2023) | verified_in_fulltext |
| C3 | 핀켈슈타인·아이히호프 검사가 고전적으로 쓰이나 특이도가 낮음 | SRC-PMID-37252462 — Diagnosis | 고찰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 재활의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-37252462 · PMID 37252462 · PMC10208847 | narrative_review | 2023 | CC BY-3.0 | excerpt_with_attribution |
| SRC-PMID-37889490 · PMID 37889490 · PMC10611995 | systematic_review | 2023 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] ★ 증상 양상(엄지 쥐기·움직일 때 악화) 문장 미확보
- [ ] NMA 37889490은 치료 비교 — 증상 문장 없음
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
