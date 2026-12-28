---
kb_id: KB-COND-morton_neuroma
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 족부외과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 지간신경종(모턴 신경종)
  name_en: Morton neuroma
  icd10_family: [G57]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: foot_forefoot_toes
    role: primary
    claims: [C1, C2, C3]
    evidence: sourced
    layer: msk
  pain_quality:
  - id: burning
    claims: [C3, C4]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 주로 셋째(다음으로 둘째) 발가락 사이 공간의 발바닥 쪽 앞발 통증이 발가락으로 뻗침
    claims: [C1, C2, C3]
    evidence: sourced
  - text: 타는 듯하거나 찌르는 통증, 조약돌을 밟고 걷는 느낌
    claims: [C3, C4]
    evidence: sourced
  associated_symptoms:
  - id: paresthesia
    label_ko: 앞발·발가락 이상감각
    claims: [C4]
    evidence: sourced
  red_flags: []
  tests_to_confirm_by_clinician: [진찰·필요 시 초음파(의료진 판단)]
recommendation:
  specialties: [정형외과, 족부외과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-30809275, pmid: '30809275', location: Background, source_level: 체계적 고찰(2019), summary_ko: 모턴 신경종은 총족저지신경의 압박 신경병증으로 셋째 발가락 사이에 가장 흔하고 다음이 둘째·넷째, anchor_phrase: 'most commonly occurring in the third web space, followed by the second and then the fourth', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-30809275, pmid: '30809275', location: Background, source_level: 체계적 고찰(2019), summary_ko: '통증 위치는 앞발 발바닥 쪽이 가장 흔하고 다음이 발가락, 발등 쪽 지간', anchor_phrase: 'Pain localisation is most common in the plantar aspect of the forefoot, followed by the toe(s) and then the dorsal web space', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-38334217, pmid: '38334217', location: 초록, source_level: 체계적 고찰(2024), summary_ko: '증상: 발가락 사이에서 발가락으로 뻗치는 타는 듯한/찌르는 통증, 조약돌 위를 걷는 느낌', anchor_phrase: 'Symptoms include burning or shooting pain in the webspace that extends to the toes, or the sensation of walking on a pebble', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-30809275, pmid: '30809275', location: Background, source_level: 체계적 고찰(2019), summary_ko: 타는 듯한 느낌이나 쑤심 같은 비정상적 앞발 감각을 묘사, anchor_phrase: People with MN usually describe abnormal forefoot sensations such as a burning or ache, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-30809275, type: meta_analysis, pmid: '30809275', pmcid: PMC6375221, doi: 10.1186/s13047-019-0320-7, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6375221/', year: 2019, citation: 'Matthews BG, Hurn SE, Harding MP, et al. The effectiveness of non-surgical interventions for common plantar digital compressive neuropathy (Morton''s neuroma): a systematic review and meta-analysis. J Foot Ankle Res. 2019;12:12.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-38334217, type: systematic_review, pmid: '38334217', pmcid: PMC10853972, doi: 10.1002/14651858.CD014687.pub2, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10853972/', year: 2024, citation: 'Matthews BG, Thomson CE, Harding MP, et al. Treatments for Morton''s neuroma. Cochrane Database Syst Rev. 2024;2(2):CD014687.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: false, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [앞발 하위 영역(제1중족지관절 vs 2–4 지간) 구분이 3D 모델에 없음 — 통풍과 감별(추론층 참고)]
---

# 지간신경종(모턴 신경종) (Morton neuroma) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 발등·앞발·발가락 (`foot_forefoot_toes`) | primary | C1, C2, C3 |

통증 양상 후보: 타는 듯한(C3, C4)

## 2. 증상·소견 (출처 근거)
- 주로 셋째(다음으로 둘째) 발가락 사이 공간의 발바닥 쪽 앞발 통증이 발가락으로 뻗침 *[C1, C2, C3]*
- 타는 듯하거나 찌르는 통증, 조약돌을 밟고 걷는 느낌 *[C3, C4]*

**동반 증상 후보**: 앞발·발가락 이상감각 [C4]

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰·필요 시 초음파(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 모턴 신경종은 총족저지신경의 압박 신경병증으로 셋째 발가락 사이에 가장 흔하고 다음이 둘째·넷째 | SRC-PMID-30809275 — Background | 체계적 고찰(2019) | verified_in_fulltext |
| C2 | 통증 위치는 앞발 발바닥 쪽이 가장 흔하고 다음이 발가락, 발등 쪽 지간 | SRC-PMID-30809275 — Background | 체계적 고찰(2019) | verified_in_fulltext |
| C3 | 증상: 발가락 사이에서 발가락으로 뻗치는 타는 듯한/찌르는 통증, 조약돌 위를 걷는 느낌 | SRC-PMID-38334217 — 초록 | 체계적 고찰(2024) | verified_in_fulltext |
| C4 | 타는 듯한 느낌이나 쑤심 같은 비정상적 앞발 감각을 묘사 | SRC-PMID-30809275 — Background | 체계적 고찰(2019) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 족부외과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-30809275 · PMID 30809275 · PMC6375221 | meta_analysis | 2019 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-38334217 · PMID 38334217 · PMC10853972 | systematic_review | 2024 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 앞발 하위 영역(제1중족지관절 vs 2–4 지간) 구분이 3D 모델에 없음 — 통풍과 감별(추론층 참고)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
