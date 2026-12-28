---
kb_id: KB-COND-lateral_ankle_sprain
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 가정의학과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 발목 염좌(외측 인대)
  name_en: Lateral ankle sprain
  icd10_family: [S93]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: ankle
    role: primary
    claims: [C1]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 인대 손상 정도는 외상 후 4–5일에 하는 지연 진찰로 가장 신뢰성 있게 평가된다고 이전 지침이 제시
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: trauma_history
    label_ko: 외상(발목 접질림) 병력
    claims: [C1]
    evidence: sourced
  - id: joint_swelling
    label_ko: 발목 붓기
    claims: [C3]
    evidence: sourced
  red_flags:
  - text: 체중을 전혀 싣지 못하거나 뼈 압통이 뚜렷하면 골절 배제를 위한 X선 필요(오타와 발목 규칙)
    claims: [C2]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [오타와 발목 규칙(의료진 적용), 지연 진찰(4–5일 후)]
recommendation:
  specialties: [정형외과, 가정의학과, 응급의학과]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: [C2]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-29514819, pmid: '29514819', location: 초록, source_level: BJSM 임상진료지침 업데이트(2018), summary_ko: '이전 지침: 인대 손상 정도는 외상 후 4–5일의 지연 진찰이 가장 신뢰성 있게 평가', anchor_phrase: the severity of ligament damage can be assessed most reliably by delayed physical examination (4-5 days post trauma), grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-12595378, pmid: '12595378', location: 초록, source_level: 메타분석(BMJ 2003), summary_ko: '오타와 발목 규칙의 음성 우도비 0.08(발목·중족부), 민감도 거의 100%로 불필요한 X선을 30–40% 줄일 수 있음', anchor_phrase: its use should reduce the number of unnecessary radiographs by 30-40%, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-29514819, pmid: '29514819', location: 초록, source_level: 근거기반 지침(2018), summary_ko: '짧은 고정이 통증과 부기를 줄이는 데 도움될 수 있다고 기술(=염좌에서 부기가 흔함을 전제, 치료 문맥)', anchor_phrase: a short time of immobilisation may be helpful in relieving pain and swelling, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-29514819, type: guideline, pmid: '29514819', pmcid: null, doi: 10.1136/bjsports-2017-098106, url: 'https://pubmed.ncbi.nlm.nih.gov/29514819/', year: 2018, citation: 'Vuurberg G, Hoorntje A, Wink LM, et al. Diagnosis, treatment and prevention of ankle sprains: update of an evidence-based clinical guideline. Br J Sports Med. 2018;52(15):956.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-12595378, type: meta_analysis, pmid: '12595378', pmcid: PMC149439, doi: 10.1136/bmj.326.7386.417, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC149439/', year: 2003, citation: 'Bachmann LM, Kolb E, Koller MT, et al. Accuracy of Ottawa ankle rules to exclude fractures of the ankle and mid-foot: systematic review. BMJ. 2003;326(7386):417.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [오타와 규칙 세부 조건(뼈 압통 위치·체중부하 불가 4걸음)은 원문 미확인 → 레드플래그 문구는 일반 표현, 붓기 증상 문장 미확보(unverified), 만성 불안정·고위험 스포츠 문장 미반영, 'v3: 부종 근거(C3)는 치료 문맥 문장 — 증상 빈도 문장은 여전히 미확보']
---

# 발목 염좌(외측 인대) (Lateral ankle sprain) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 발목 (`ankle`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 인대 손상 정도는 외상 후 4–5일에 하는 지연 진찰로 가장 신뢰성 있게 평가된다고 이전 지침이 제시 *[C1]*

**동반 증상 후보**: 외상(발목 접질림) 병력 [C1], 발목 붓기 [C3]

**레드플래그(응급 안내 후보)**
- 체중을 전혀 싣지 못하거나 뼈 압통이 뚜렷하면 골절 배제를 위한 X선 필요(오타와 발목 규칙) *[C2]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 오타와 발목 규칙(의료진 적용)
- 지연 진찰(4–5일 후)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 이전 지침: 인대 손상 정도는 외상 후 4–5일의 지연 진찰이 가장 신뢰성 있게 평가 | SRC-PMID-29514819 — 초록 | BJSM 임상진료지침 업데이트(2018) | verified_in_abstract |
| C2 | 오타와 발목 규칙의 음성 우도비 0.08(발목·중족부), 민감도 거의 100%로 불필요한 X선을 30–40% 줄일 수 있음 | SRC-PMID-12595378 — 초록 | 메타분석(BMJ 2003) | verified_in_fulltext |
| C3 | 짧은 고정이 통증과 부기를 줄이는 데 도움될 수 있다고 기술(=염좌에서 부기가 흔함을 전제, 치료 문맥) | SRC-PMID-29514819 — 초록 | 근거기반 지침(2018) | verified_in_abstract |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 가정의학과, 응급의학과
- 긴급도(제안): **수일내** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-29514819 · PMID 29514819 | guideline | 2018 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-12595378 · PMID 12595378 · PMC149439 | meta_analysis | 2003 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 오타와 규칙 세부 조건(뼈 압통 위치·체중부하 불가 4걸음)은 원문 미확인 → 레드플래그 문구는 일반 표현
- [ ] 붓기 증상 문장 미확보(unverified)
- [ ] 만성 불안정·고위험 스포츠 문장 미반영
- [ ] v3: 부종 근거(C3)는 치료 문맥 문장 — 증상 빈도 문장은 여전히 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
