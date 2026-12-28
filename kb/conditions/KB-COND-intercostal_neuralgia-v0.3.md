---
kb_id: KB-COND-intercostal_neuralgia
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [통증의학과, 신경과, 가정의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 늑간신경통
  name_en: Intercostal neuralgia
  icd10_family: [G58]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: trunk_dermatomal
    role: primary
    claims: [C1]
    evidence: sourced
    layer: skin
  - id: chest_lateral
    role: possible
    claims: []
    evidence: unverified
    layer: msk
  pain_quality:
  - id: electric
    claims: []
    evidence: unverified
  - id: burning
    claims: []
    evidence: unverified
  referred_regions: []
features:
  pain_pattern:
  - text: 흉추 신경근 또는 늑간신경 분포를 따라 뻗치는(신경근성) 통증으로 나타날 수 있음
    claims: [C1]
    evidence: sourced
  - text: 척수·신경줄기·신경근·말단 어디의 병변에서도 생길 수 있음(원인이 다양함)
    claims: [C2]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 가슴통증이면 심장·폐 원인 배제가 먼저 — 가슴 응급 규칙이 항상 먼저 적용됨
    claims: [C3]
    rule_ids: [RF-CHEST-ACUTE]
    evidence: sourced
  - text: 띠 모양 통증 뒤 며칠 안에 같은 부위에 물집 발진이 생기면 대상포진 카드로 이행
    claims: [C4]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [진찰(감각 검사·압통)·필요 시 흉부 영상(의료진 판단)]
recommendation:
  specialties: [통증의학과, 신경과, 가정의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-26448875, pmid: '26448875', location: Intercostal neuralgia, source_level: '리뷰(2015, 임신 중 통증)', summary_ko: 늑간신경통은 흉추 신경근 또는 늑간신경 분포의 신경근성 통증으로 나타날 수 있음, anchor_phrase: Intercostal neuralgia may manifest with radicular pain in the distribution of a thoracic root or intercostal nerve, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-26448875, pmid: '26448875', location: Intercostal neuralgia, source_level: 리뷰(2015), summary_ko: 늑간신경통은 척수·신경줄기·신경근·말단 수준의 병변에서 생길 수 있음, anchor_phrase: 'Intercostal neuralgia may arise as a result of lesions at the level of the spinal cord, nerve trunks, roots, or terminals', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-36039168, pmid: '36039168', location: Thoracic, source_level: 미국 통증·신경과학회 근거기반 지침(2022), summary_ko: 늑골 통증·개흉술 후 통증·늑간신경통·흉부 피부분절의 대상포진 후 신경통을 같은 '흉부 신경통' 범주로 다룸, anchor_phrase: 'rib pain, post-thoracotomy pain, intercostal neuralgia, and post-herpetic neuralgia located within thoracic dermatomes', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-23038608, pmid: '23038608', location: Diagnosis, source_level: '리뷰(2012, 대상포진 후 신경통)', summary_ko: 급성 대상포진에서는 피부 발진 없이 신경통이 먼저 나타날 수 있고(무발진 대상포진) 늑간신경통 형태로도 나타남, anchor_phrase: 'nerve pain may emerge in the absence of any skin eruption, as in a condition called zoster sine herpete or in the presence of intercostal neuralgia', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-26448875, type: narrative_review, pmid: '26448875', pmcid: PMC4584042, doi: 10.1155/2015/987483, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4584042/', year: 2015, citation: 'Shah S, Banh ET, Koury K, et al. Pain Management in Pregnancy: Multimodal Approaches. Pain Res Treat. 2015;2015:987483.', license: CC BY-3.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-23038608, type: narrative_review, pmid: '23038608', pmcid: PMC3693437, doi: 10.1007/s40266-012-0014-3, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3693437/', year: 2012, citation: 'Nalamachu S, Morley-Forster P. Diagnosing and managing postherpetic neuralgia. Drugs Aging. 2012;29(11):863-9.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-36039168, type: guideline, pmid: '36039168', pmcid: PMC9419727, doi: 10.2147/JPR.S362204, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9419727/', year: 2022, citation: 'Strand N, D''Souza RS, Hagedorn JM, et al. Evidence-Based Clinical Guidelines from the American Society of Pain and Neuroscience for the Use of Implantable Peripheral Nerve Stimulation in the Treatment of Chronic Pain. J Pain Res. 2022;15:2483-2504.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 증상 근거가 리뷰 2편 수준(tier D) — 원인별(대상포진·흉추 질환·수술 후·임신) 구분 필요, 통증 양상(전기·타는 듯한)은 출처 문장 없음 — unverified, 옆가슴(chest_lateral) 매핑은 해부(늑간신경이 늑골을 따라 주행) 기반 — 직접 증상 문장 없음(추론층 참고), 가슴통증 응급 규칙 선통과 연결(C3은 범주 근거일 뿐 응급 배제 근거 아님) — 의사 확정]
---

# 늑간신경통 (Intercostal neuralgia) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 몸통 한쪽의 띠 모양 피부 영역(피부분절) (`trunk_dermatomal`) | primary | C1 |
| 옆가슴(갈비뼈 옆) (`chest_lateral`) | possible | 근거 미확인 |

통증 양상 후보: 전기 오는 듯한(근거 미확인), 타는 듯한(근거 미확인)

## 2. 증상·소견 (출처 근거)
- 흉추 신경근 또는 늑간신경 분포를 따라 뻗치는(신경근성) 통증으로 나타날 수 있음 *[C1]*
- 척수·신경줄기·신경근·말단 어디의 병변에서도 생길 수 있음(원인이 다양함) *[C2]*

**레드플래그(응급 안내 후보)**
- 가슴통증이면 심장·폐 원인 배제가 먼저 — 가슴 응급 규칙이 항상 먼저 적용됨 *[C3]* → 규칙 RF-CHEST-ACUTE
- 띠 모양 통증 뒤 며칠 안에 같은 부위에 물집 발진이 생기면 대상포진 카드로 이행 *[C4]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(감각 검사·압통)·필요 시 흉부 영상(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 늑간신경통은 흉추 신경근 또는 늑간신경 분포의 신경근성 통증으로 나타날 수 있음 | SRC-PMID-26448875 — Intercostal neuralgia | 리뷰(2015, 임신 중 통증) | verified_in_fulltext |
| C2 | 늑간신경통은 척수·신경줄기·신경근·말단 수준의 병변에서 생길 수 있음 | SRC-PMID-26448875 — Intercostal neuralgia | 리뷰(2015) | verified_in_fulltext |
| C3 | 늑골 통증·개흉술 후 통증·늑간신경통·흉부 피부분절의 대상포진 후 신경통을 같은 '흉부 신경통' 범주로 다룸 | SRC-PMID-36039168 — Thoracic | 미국 통증·신경과학회 근거기반 지침(2022) | verified_in_fulltext |
| C4 | 급성 대상포진에서는 피부 발진 없이 신경통이 먼저 나타날 수 있고(무발진 대상포진) 늑간신경통 형태로도 나타남 | SRC-PMID-23038608 — Diagnosis | 리뷰(2012, 대상포진 후 신경통) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 통증의학과, 신경과, 가정의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-26448875 · PMID 26448875 · PMC4584042 | narrative_review | 2015 | CC BY-3.0 | excerpt_with_attribution |
| SRC-PMID-23038608 · PMID 23038608 · PMC3693437 | narrative_review | 2012 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-36039168 · PMID 36039168 · PMC9419727 | guideline | 2022 | CC BY-NC-3.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 증상 근거가 리뷰 2편 수준(tier D) — 원인별(대상포진·흉추 질환·수술 후·임신) 구분 필요
- [ ] 통증 양상(전기·타는 듯한)은 출처 문장 없음 — unverified
- [ ] 옆가슴(chest_lateral) 매핑은 해부(늑간신경이 늑골을 따라 주행) 기반 — 직접 증상 문장 없음(추론층 참고)
- [ ] 가슴통증 응급 규칙 선통과 연결(C3은 범주 근거일 뿐 응급 배제 근거 아님) — 의사 확정
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
