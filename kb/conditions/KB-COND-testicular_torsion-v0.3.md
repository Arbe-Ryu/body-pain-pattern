---
kb_id: KB-COND-testicular_torsion
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [비뇨의학과, 응급의학과, 소아외과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 고환 염전
  name_en: Testicular torsion
  icd10_family: [N44]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: scrotum_testis
    role: primary
    claims: [C4]
    evidence: sourced
    layer: organ
  pain_quality:
  - id: sudden_severe
    claims: [C4, C5]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 보통 한쪽 음낭의 심한 급성 통증과 오심·구토로 나타남
    claims: [C4]
    evidence: sourced
  - text: 6시간 이내 치료 시 97.2%에서 고환 절제를 피할 수 있으나 48시간 이후에는 7.4%로 떨어짐
    claims: [C3, C6]
    evidence: sourced
  associated_symptoms:
  - id: nausea_vomiting
    label_ko: 오심·구토
    claims: [C4, C5]
    evidence: sourced
  - id: scrotal_swelling
    label_ko: 음낭 부종
    claims: [C5]
    evidence: sourced
  red_flags:
  - text: 갑자기 생긴 한쪽 음낭(고환) 통증 → 즉시 응급(시간이 고환 보존을 좌우)
    claims: [C1, C2, C3]
    rule_ids: [RF-SCROTUM-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: ['도플러 초음파·수술적 탐색(의료진 판단 — 영상 때문에 수술이 지연되면 안 된다는 견해 있음, 확인 필요)']
recommendation:
  specialties: [비뇨의학과, 응급의학과, 소아외과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C1, C2, C3]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-40352219, pmid: '40352219', location: Introduction, source_level: 체계적 고찰·메타분석(2025), summary_ko: 고환 염전은 정삭이 꼬여 고환 허혈 위험이 있는 비뇨기 응급, anchor_phrase: Testicular torsion is a critical urological emergency caused by the twisting of the spermatic cord, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-25598931, pmid: '25598931', location: Testicular torsion, source_level: 리뷰(대한비뇨의학회지 Korean J Urol 2015), summary_ko: 급성 음낭 통증은 고환 염전을 배제하기 위해 신속한 처치가 필요한 응급, anchor_phrase: 'In its acute form, scrotal pain is a medical emergency requiring prompt attention to rule out testicular torsion', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-40352219, pmid: '40352219', location: Introduction, source_level: 체계적 고찰·메타분석(2025), summary_ko: 첫 6시간 내 치료하면 97.2%에서 고환 절제를 피할 수 있음, anchor_phrase: can prevent the need for orchiectomy in 97.2% of cases when treated within the first six hours, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-34043256, pmid: '34043256', location: Testicular torsion, source_level: 리뷰(2021), summary_ko: '고환 염전 환자는 보통 한쪽 음낭의 심한 급성 통증, 오심, 구토로 내원', anchor_phrase: 'patients with testicular torsion usually present with symptoms of severe acute unilateral scrotal pain, nausea, and vomiting', grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-40352219, pmid: '40352219', location: Introduction, source_level: 체계적 고찰·메타분석(2025), summary_ko: 48시간이 지나면 그 비율이 7.4%로 크게 떨어짐, anchor_phrase: this rate significantly drops to 7.4% after 48 hours, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-33116959, pmid: '33116959', location: History, source_level: '리뷰(2020, 응급실)', summary_ko: 24시간 이내 갑자기 생긴 심한 한쪽 고환 통증과 오심·구토·음낭 부종·압통 등이 의심을 높임, anchor_phrase: 'a sudden onset of severe unilateral testicular pain of less than a 24-hour duration associated with one or more of the following; nausea, vomiting, scrotal swelling', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-40352219, type: meta_analysis, pmid: '40352219', pmcid: PMC12059872, doi: 10.52225/narra.v5i1.1785, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12059872/', year: 2025, citation: 'Brodjonegoro SR, Rizal DM, Arfian N, et al. Association of MPV, NLR, PLR and CRP on testicular salvage in testicular torsion: A systematic review and meta-analysis. Narra J. 2025;5(1):e1785.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-25598931, type: narrative_review, pmid: '25598931', pmcid: PMC4294852, doi: 10.4111/kju.2015.56.1.3, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4294852/', year: 2015, citation: 'Gordhan CG, Sadeghi-Nejad H. Scrotal pain: evaluation and management. Korean J Urol. 2015;56(1):3-11.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
- {id: SRC-PMID-34043256, type: narrative_review, pmid: '34043256', pmcid: PMC8640938, doi: 10.1111/andr.13057, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8640938/', year: 2021, citation: 'Tenuta M, Sesti F, Bonaventura I, et al. Use of contrast enhanced ultrasound in testicular diseases: A comprehensive review. Andrology. 2021;9(5):1369-1382.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-33116959, type: narrative_review, pmid: '33116959', pmcid: PMC7567548, doi: 10.2147/OAEM.S236767, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7567548/', year: 2020, citation: 'Laher A, Ragavan S, Mehta P, et al. Testicular Torsion in the Emergency Room: A Review of Detection and Management Strategies. Open Access Emerg Med. 2020;12:237-246.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 응급 — 비뇨의학과·응급의학과 확정 필수, 어린 소아는 복통으로만 호소할 수 있다는 보고(추론층 INF 참고) — 하복부 통증 남아 질문 문구 필요, 사춘기 호발 연령 문장 미확보]
---

# 고환 염전 (Testicular torsion) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 음낭·고환 (`scrotum_testis`) | primary | C4 |

통증 양상 후보: 갑작스러운 극심한(벼락)(C4, C5)

## 2. 증상·소견 (출처 근거)
- 보통 한쪽 음낭의 심한 급성 통증과 오심·구토로 나타남 *[C4]*
- 6시간 이내 치료 시 97.2%에서 고환 절제를 피할 수 있으나 48시간 이후에는 7.4%로 떨어짐 *[C3, C6]*

**동반 증상 후보**: 오심·구토 [C4, C5], 음낭 부종 [C5]

**레드플래그(응급 안내 후보)**
- 갑자기 생긴 한쪽 음낭(고환) 통증 → 즉시 응급(시간이 고환 보존을 좌우) *[C1, C2, C3]* → 규칙 RF-SCROTUM-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 도플러 초음파·수술적 탐색(의료진 판단 — 영상 때문에 수술이 지연되면 안 된다는 견해 있음, 확인 필요)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 고환 염전은 정삭이 꼬여 고환 허혈 위험이 있는 비뇨기 응급 | SRC-PMID-40352219 — Introduction | 체계적 고찰·메타분석(2025) | verified_in_fulltext |
| C2 | 급성 음낭 통증은 고환 염전을 배제하기 위해 신속한 처치가 필요한 응급 | SRC-PMID-25598931 — Testicular torsion | 리뷰(대한비뇨의학회지 Korean J Urol 2015) | verified_in_fulltext |
| C3 | 첫 6시간 내 치료하면 97.2%에서 고환 절제를 피할 수 있음 | SRC-PMID-40352219 — Introduction | 체계적 고찰·메타분석(2025) | verified_in_fulltext |
| C4 | 고환 염전 환자는 보통 한쪽 음낭의 심한 급성 통증, 오심, 구토로 내원 | SRC-PMID-34043256 — Testicular torsion | 리뷰(2021) | verified_in_fulltext |
| C6 | 48시간이 지나면 그 비율이 7.4%로 크게 떨어짐 | SRC-PMID-40352219 — Introduction | 체계적 고찰·메타분석(2025) | verified_in_fulltext |
| C5 | 24시간 이내 갑자기 생긴 심한 한쪽 고환 통증과 오심·구토·음낭 부종·압통 등이 의심을 높임 | SRC-PMID-33116959 — History | 리뷰(2020, 응급실) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 비뇨의학과, 응급의학과, 소아외과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-40352219 · PMID 40352219 · PMC12059872 | meta_analysis | 2025 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-25598931 · PMID 25598931 · PMC4294852 | narrative_review | 2015 | CC BY-NC-3.0 | summary_and_link_only |
| SRC-PMID-34043256 · PMID 34043256 · PMC8640938 | narrative_review | 2021 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-33116959 · PMID 33116959 · PMC7567548 | narrative_review | 2020 | CC BY-NC-3.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 응급 — 비뇨의학과·응급의학과 확정 필수
- [ ] 어린 소아는 복통으로만 호소할 수 있다는 보고(추론층 INF 참고) — 하복부 통증 남아 질문 문구 필요
- [ ] 사춘기 호발 연령 문장 미확보
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
