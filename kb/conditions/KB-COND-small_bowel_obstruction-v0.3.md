---
kb_id: KB-COND-small_bowel_obstruction
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [일반외과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 장폐색(소장 폐색)
  name_en: Small bowel obstruction
  icd10_family: [K56]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd_diffuse
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality:
  - id: colicky
    claims: [C3]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 복통·구토·복부 팽만·배변/방귀 정지가 전형 증상이나 고령에서는 모두 나타나지 않을 수 있음
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: nausea_vomiting
    label_ko: 구토
    claims: [C1]
    evidence: sourced
  - id: abdominal_distension
    label_ko: 복부 팽만
    claims: [C1]
    evidence: sourced
  - id: constipation
    label_ko: 변비/배변 정지
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 복통+반복 구토+복부 팽만+배변·방귀 정지 → 응급 평가(의사 확정 후 규칙화)
    claims: [C1]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [복부 영상(CT 등), 수술력(복부 수술 후 유착) 확인]
recommendation:
  specialties: [일반외과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C1]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-34217331, pmid: '34217331', location: Small bowel obstruction, source_level: WSES 2021 입장문, summary_ko: 소장 폐색은 외과적 응급이며 전형 증상은 복통·구토·팽만·변비, anchor_phrase: 'Typical symptoms of small bowel obstruction are abdominal pain, vomiting, distension, and constipation', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-34217331, pmid: '34217331', location: Small bowel obstruction, source_level: WSES 2021 입장문, summary_ko: 특히 고령에서는 이 증상들이 모두 나타나지 않을 수 있음, anchor_phrase: not all these symptoms may be present especially in the elderly, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-29946347, pmid: '29946347', location: Diagnosis, source_level: 볼로냐 지침(2018), summary_ko: 유착성 장폐색은 전통적으로 간헐적 쥐어짜는 복통·팽만·오심(±구토)·배변 정지로 진단, anchor_phrase: 'intermittent colicky abdominal pain, distention, and nausea', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-34217331, type: guideline, pmid: '34217331', pmcid: PMC8254282, doi: 10.1186/s13017-021-00379-8, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8254282/', year: 2021, citation: 'Amara Y, Leppaniemi A, Catena F, et al. Diagnosis and management of small bowel obstruction in virgin abdomen: a WSES position paper. World J Emerg Surg. 2021;16(1):36.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-29946347, type: guideline, pmid: '29946347', pmcid: PMC6006983, doi: 10.1186/s13017-018-0185-2, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6006983/', year: 2018, citation: 'Ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the world society of emergency surgery ASBO working group. World J Emerg Surg. 2018;13:24.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [통증 부위·양상(경련성 등) 근거 문장 미확보, Bologna 2018(유착성 SBO) 본문 미검토]
---

# 장폐색(소장 폐색) (Small bowel obstruction) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 복부 전체/위치 불분명 (`abd_diffuse`) | primary | C1 |

통증 양상 후보: 쥐어짜는/경련성(C3)

## 2. 증상·소견 (출처 근거)
- 복통·구토·복부 팽만·배변/방귀 정지가 전형 증상이나 고령에서는 모두 나타나지 않을 수 있음 *[C1, C2]*

**동반 증상 후보**: 구토 [C1], 복부 팽만 [C1], 변비/배변 정지 [C1]

**레드플래그(응급 안내 후보)**
- 복통+반복 구토+복부 팽만+배변·방귀 정지 → 응급 평가(의사 확정 후 규칙화) *[C1]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 복부 영상(CT 등)
- 수술력(복부 수술 후 유착) 확인

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 소장 폐색은 외과적 응급이며 전형 증상은 복통·구토·팽만·변비 | SRC-PMID-34217331 — Small bowel obstruction | WSES 2021 입장문 | verified_in_fulltext |
| C2 | 특히 고령에서는 이 증상들이 모두 나타나지 않을 수 있음 | SRC-PMID-34217331 — Small bowel obstruction | WSES 2021 입장문 | verified_in_fulltext |
| C3 | 유착성 장폐색은 전통적으로 간헐적 쥐어짜는 복통·팽만·오심(±구토)·배변 정지로 진단 | SRC-PMID-29946347 — Diagnosis | 볼로냐 지침(2018) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 일반외과, 응급의학과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-34217331 · PMID 34217331 · PMC8254282 | guideline | 2021 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-29946347 · PMID 29946347 · PMC6006983 | guideline | 2018 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 통증 부위·양상(경련성 등) 근거 문장 미확보
- [ ] Bologna 2018(유착성 SBO) 본문 미검토
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
