---
kb_id: KB-COND-anterior_cruciate_ligament_injury
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 스포츠의학]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 전방십자인대(ACL) 손상
  name_en: Anterior cruciate ligament (ACL) injury
  icd10_family: [S83]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: knee
    role: primary
    claims: [C1]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: '병력 요소: 접촉 없이 비트는(pivoting) 외상 기전, ''딱/툭'' 하는 느낌, 2시간 이내 관절 삼출, 무릎 불안정'
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: popping_sensation
    label_ko: 딱/툭 하는 느낌
    claims: [C1]
    evidence: sourced
  - id: joint_swelling
    label_ko: 부상 직후 무릎 붓기(관절 삼출)
    claims: [C1]
    evidence: sourced
  - id: locking_giving_way
    label_ko: 무릎 불안정(꺾임)
    claims: [C1]
    evidence: sourced
  - id: trauma_history
    label_ko: 외상 병력
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 무릎이 심하게 변형되었거나 발·다리 감각·혈색 이상이 있으면 응급(근거 확인 필요)
    claims: [C4, C5]
    rule_ids: []
    evidence: sourced
  tests_to_confirm_by_clinician: [진찰(라크만·전방전위·피벗시프트는 의료진 시행), MRI(의료진 판단)]
recommendation:
  specialties: [정형외과, 스포츠의학]
  urgency: within_days
  urgency_ko: 수일내
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-35150292, pmid: '35150292', location: Introduction, source_level: 진단 메타분석(2022), summary_ko: 'ACL 파열 병력 요소: 접촉 없는 비틀림 기전, ''딱/툭'' 느낌, 2시간 내 삼출, 불안정', anchor_phrase: 'a traumatic pivoting mechanism, typically without direct contact to the knee', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-35150292, pmid: '35150292', location: Results, source_level: 진단 메타분석(2022), summary_ko: '민감도/특이도 풀링: 라크만 81%/85%, 피벗시프트 55%/94%, 레버 징후 83%/91%', anchor_phrase: 'Lachman test 81% [95% CI, 73–87] and 85% [95% CI, 73–92]', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-35150292, pmid: '35150292', location: Conclusions, source_level: 진단 메타분석(2022), summary_ko: '피벗시프트는 양성일 때 가능성을 높이는(rule in) 데, 레버 징후는 배제(rule out)에 최선이었으며 라크만 정확도는 기존 보고보다 낮음', anchor_phrase: The pivot shift and Lever sign were the best tests overall for ruling in or ruling out, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-32296548, pmid: '32296548', location: Key points, source_level: '리뷰(2020, 다발인대 손상)', summary_ko: 다발인대 무릎 손상의 최대 18%에 혈관 손상이 동반, anchor_phrase: Up to 18% of multiligament knee injuries (MLKI) have an associated vascular injury, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-32296548, pmid: '32296548', location: Key points, source_level: 리뷰(2020), summary_ko: 무릎 탈구 후 허혈성 다리는 즉시 수술실로 옮겨 고정·재관류가 필요, anchor_phrase: An ischaemic limb following knee dislocation must be taken to the operating theatre immediately for stabilization and re-vascularization, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-35150292, type: meta_analysis, pmid: '35150292', pmcid: PMC9464183, doi: 10.1007/s00167-022-06898-4, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9464183/', year: 2022, citation: 'Sokal PA, Norris R, Maddox TW, et al. The diagnostic accuracy of clinical tests for anterior cruciate ligament tears are comparable but the Lachman test has been previously overestimated: a systematic review and meta-analysis. Knee Surg Sports Traumatol Arthrosc. 2022;30(10):3287-3303.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-32296548, type: narrative_review, pmid: '32296548', pmcid: PMC7144894, doi: 10.1302/2058-5241.5.190012, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7144894/', year: 2020, citation: 'Ng JWG, Myint Y, Ali FM. Management of multiligament knee injuries. EFORT Open Rev. 2020;5(3):145-155.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 검사 수치는 의료진용 — 앱 노출 금지, '''꺾임'' 증상과 ''불안정'' 동일시 여부 검수', 무릎 급성 외상 시 골절 배제(Ottawa 무릎 규칙) 미반영]
---

# 전방십자인대(ACL) 손상 (Anterior cruciate ligament (ACL) injury) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 무릎 (`knee`) | primary | C1 |

## 2. 증상·소견 (출처 근거)
- 병력 요소: 접촉 없이 비트는(pivoting) 외상 기전, '딱/툭' 하는 느낌, 2시간 이내 관절 삼출, 무릎 불안정 *[C1]*

**동반 증상 후보**: 딱/툭 하는 느낌 [C1], 부상 직후 무릎 붓기(관절 삼출) [C1], 무릎 불안정(꺾임) [C1], 외상 병력 [C1]

**레드플래그(응급 안내 후보)**
- 무릎이 심하게 변형되었거나 발·다리 감각·혈색 이상이 있으면 응급(근거 확인 필요) *[C4, C5]* → 규칙 미연결

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰(라크만·전방전위·피벗시프트는 의료진 시행)
- MRI(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | ACL 파열 병력 요소: 접촉 없는 비틀림 기전, '딱/툭' 느낌, 2시간 내 삼출, 불안정 | SRC-PMID-35150292 — Introduction | 진단 메타분석(2022) | verified_in_fulltext |
| C2 | 민감도/특이도 풀링: 라크만 81%/85%, 피벗시프트 55%/94%, 레버 징후 83%/91% | SRC-PMID-35150292 — Results | 진단 메타분석(2022) | verified_in_fulltext |
| C3 | 피벗시프트는 양성일 때 가능성을 높이는(rule in) 데, 레버 징후는 배제(rule out)에 최선이었으며 라크만 정확도는 기존 보고보다 낮음 | SRC-PMID-35150292 — Conclusions | 진단 메타분석(2022) | verified_in_fulltext |
| C4 | 다발인대 무릎 손상의 최대 18%에 혈관 손상이 동반 | SRC-PMID-32296548 — Key points | 리뷰(2020, 다발인대 손상) | verified_in_fulltext |
| C5 | 무릎 탈구 후 허혈성 다리는 즉시 수술실로 옮겨 고정·재관류가 필요 | SRC-PMID-32296548 — Key points | 리뷰(2020) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 스포츠의학
- 긴급도(제안): **수일내** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-35150292 · PMID 35150292 · PMC9464183 | meta_analysis | 2022 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-32296548 · PMID 32296548 · PMC7144894 | narrative_review | 2020 | CC BY-NC-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 검사 수치는 의료진용 — 앱 노출 금지
- [ ] '꺾임' 증상과 '불안정' 동일시 여부 검수
- [ ] 무릎 급성 외상 시 골절 배제(Ottawa 무릎 규칙) 미반영
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
