---
kb_id: KB-COND-gout_acute_flare
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [류마티스내과, 가정의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 통풍(급성 발작)
  name_en: Gout flare
  icd10_family: [M10]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: foot_forefoot_toes
    role: possible
    claims: [C10, C11]
    evidence: sourced
    layer: msk
  - id: ankle
    role: possible
    claims: [C13]
    evidence: sourced
    layer: msk
  - id: knee
    role: possible
    claims: [C11, C13]
    evidence: sourced
    layer: msk
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 통풍은 요산염 결정이 관절·주변 조직에 침착해 생기는 통증이 심한 염증성 관절염
    claims: [C1, C2]
    evidence: sourced
  associated_symptoms:
  - id: joint_swelling
    label_ko: 관절 부종
    claims: [C12, C13]
    evidence: sourced
  - id: joint_redness_warmth
    label_ko: 발적·열감
    claims: [C12]
    evidence: sourced
  red_flags:
  - text: 발열 동반 한 관절의 심한 붓기·열감 → 감염성 관절염 배제를 위해 당일 평가(근거 확인 필요)
    claims: [C9]
    rule_ids: [RF-JOINT-HOT]
    evidence: sourced
  tests_to_confirm_by_clinician: [관절액 검사·혈중 요산(의료진 판단)]
recommendation:
  specialties: [류마티스내과, 가정의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-41146690, pmid: '41146690', location: Introduction, source_level: 리뷰(2025), summary_ko: 통풍은 흔하고 통증이 심하며 쇠약을 유발할 수 있는 염증성 관절염; MSU 결정 침착, anchor_phrase: 'Gout is a common, painful, and often debilitating inflammatory arthritis', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-16707533, pmid: '16707533', location: 초록, source_level: EULAR 근거기반 권고(2006) 진단, summary_ko: '전형적 족통풍(podagra)과 통풍결절은 통풍 진단 임상가치가 가장 높음(LR 30.64, 39.95)', anchor_phrase: Classic podagra and presence of tophi have the highest clinical diagnostic value for gout, grounding: verified_in_fulltext, verification_url: null}
- {id: C9, source_id: SRC-PMID-31899698, pmid: '31899698', location: Key points, source_level: 리뷰(JBJS Rev 2020), summary_ko: 무릎의 급성 세균성 화농성 관절염은 정형외과적 응급, anchor_phrase: Acute bacterial septic arthritis of the knee is an orthopaedic emergency, grounding: verified_in_abstract, verification_url: null}
- {id: C10, source_id: SRC-PMID-37491293, pmid: '37491293', location: Introduction, source_level: 체계적 고찰(2023), summary_ko: '통풍은 간헐적 급성 발작으로 시작하며 주로 하지, 특히 엄지발가락 관절(제1중족지관절)을 침범', anchor_phrase: 'typically affecting the lower extremities, especially the first metatarsophalangeal joint of the foot', grounding: verified_in_fulltext, verification_url: null}
- {id: C11, source_id: SRC-PMID-36079783, pmid: '36079783', location: Introduction, source_level: 리뷰(2022), summary_ko: 제1중족지관절·무릎·손가락 주변의 요산염 결정 침착이 통풍의 임상 징후, anchor_phrase: 'MSU crystal deposition in and around the first metatarsophalangeal joint, knee, and fingers represents a clinical sign of gout', grounding: verified_in_fulltext, verification_url: null}
- {id: C12, source_id: SRC-PMID-28748116, pmid: '28748116', location: Clinical features, source_level: 리뷰(2017), summary_ko: 급성 통풍 발작은 보통 한 관절에 생겨 수 시간 안에 정점에 이르며 발적·열감·압통·부종·기능 저하를 보임, anchor_phrase: 'cardinal signs of inflammation including redness, hotness, tenderness, swelling and loss of function', grounding: verified_in_fulltext, verification_url: null}
- {id: C13, source_id: SRC-PMID-28748116, pmid: '28748116', location: Clinical features, source_level: 리뷰(2017), summary_ko: 무릎·발목 같은 큰 관절에서는 피부 징후(발적)가 드물지만 붓기와 통증은 심할 수 있음, anchor_phrase: 'In large joints such as knees and ankles, skin signs are infrequent, but swelling and pain can be intense', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-41146690, type: narrative_review, pmid: '41146690', pmcid: PMC12553874, doi: 10.1177/1759720X251384584, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12553874/', year: 2025, citation: 'McCarty KL, Gaffo AL, Diaz-Torne C. Gout therapy updated. Ther Adv Musculoskelet Dis. 2025;17:1759720X251384584.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-37635283, type: guideline, pmid: '37635283', pmcid: PMC10493448, doi: 10.3904/kjim.2023.206, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10493448/', year: 2023, citation: 'Lee JJ, Lee JS, Chung MK, et al. Korean guidelines for the management of gout. Korean J Intern Med. 2023;38(5):641-650.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-16707533, type: guideline, pmid: '16707533', pmcid: PMC1798330, doi: 10.1136/ard.2006.055251, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1798330/', year: 2006, citation: 'Zhang W, Doherty M, Pascual E, et al. EULAR evidence based recommendations for gout. Part I: Diagnosis. Report of a task force of the Standing Committee for International Clinical Studies Including Therapeutics (ESCISIT). Ann Rheum Dis. 2006;65(10):1301-11.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-31899698, type: narrative_review, pmid: '31899698', pmcid: null, doi: 10.2106/JBJS.RVW.19.00059, url: 'https://pubmed.ncbi.nlm.nih.gov/31899698/', year: 2020, citation: 'Elsissy JG, Liu JN, Wilton PJ, et al. Bacterial Septic Arthritis of the Adult Native Knee Joint: A Review. JBJS Rev. 2020;8(1):e0059.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-37491293, type: systematic_review, pmid: '37491293', pmcid: PMC10367374, doi: 10.1186/s13075-023-03098-4, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10367374/', year: 2023, citation: 'Schlesinger N, Pillinger MH, Simon LS, et al. Interleukin-1β inhibitors for the management of acute gout flares: a systematic literature review. Arthritis Res Ther. 2023;25(1):128.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-36079783, type: narrative_review, pmid: '36079783', pmcid: PMC9459802, doi: 10.3390/nu14173525, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9459802/', year: 2022, citation: 'Zhang Y, Chen S, Yuan M, et al. Gout and Diet: A Comprehensive Review of Mechanisms and Management. Nutrients. 2022;14(17).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-28748116, type: narrative_review, pmid: '28748116', pmcid: PMC5512152, doi: 10.1016/j.jare.2017.04.008, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5512152/', year: 2017, citation: 'Ragab G, Elshahaly M, Bardin T. Gout: An old disease in new perspective - A review. J Adv Res. 2017;8(5):495-511.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: D
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [한국 통풍 지침(37635283)은 치료 중심 — 증상 근거 없음, 요산 수치·약물 정보는 앱 범위 밖, podagra의 정의(엄지발가락 첫 중족지관절)는 이 초록에 없음 → foot 영역 매핑은 여전히 unverified, 'EULAR 2006 진단 권고 — 오래된 자료, 갱신본 확인 필요(2018 EULAR 통풍 근거 기반 권고 등)', 감염 감별 문구는 '화농성 관절염=응급'(C9)만 지지 — 통풍과 감염이 함께 올 수 있다는 문장은 미확보, 'v3: 호발 부위(제1중족지관절·무릎·발목) 근거 연결(C10–C13). 큰 관절은 발적이 드물다는 문장(C13) — 앱이 ''발적 없음''을 통풍 가능성 하향 근거로 쓰지 않도록 의사 확인']
---

# 통풍(급성 발작) (Gout flare) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 발등·앞발·발가락 (`foot_forefoot_toes`) | possible | C10, C11 |
| 발목 (`ankle`) | possible | C13 |
| 무릎 (`knee`) | possible | C11, C13 |

## 2. 증상·소견 (출처 근거)
- 통풍은 요산염 결정이 관절·주변 조직에 침착해 생기는 통증이 심한 염증성 관절염 *[C1, C2]*

**동반 증상 후보**: 관절 부종 [C12, C13], 발적·열감 [C12]

**레드플래그(응급 안내 후보)**
- 발열 동반 한 관절의 심한 붓기·열감 → 감염성 관절염 배제를 위해 당일 평가(근거 확인 필요) *[C9]* → 규칙 RF-JOINT-HOT

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 관절액 검사·혈중 요산(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 통풍은 흔하고 통증이 심하며 쇠약을 유발할 수 있는 염증성 관절염; MSU 결정 침착 | SRC-PMID-41146690 — Introduction | 리뷰(2025) | verified_in_fulltext |
| C2 | 전형적 족통풍(podagra)과 통풍결절은 통풍 진단 임상가치가 가장 높음(LR 30.64, 39.95) | SRC-PMID-16707533 — 초록 | EULAR 근거기반 권고(2006) 진단 | verified_in_fulltext |
| C9 | 무릎의 급성 세균성 화농성 관절염은 정형외과적 응급 | SRC-PMID-31899698 — Key points | 리뷰(JBJS Rev 2020) | verified_in_abstract |
| C10 | 통풍은 간헐적 급성 발작으로 시작하며 주로 하지, 특히 엄지발가락 관절(제1중족지관절)을 침범 | SRC-PMID-37491293 — Introduction | 체계적 고찰(2023) | verified_in_fulltext |
| C11 | 제1중족지관절·무릎·손가락 주변의 요산염 결정 침착이 통풍의 임상 징후 | SRC-PMID-36079783 — Introduction | 리뷰(2022) | verified_in_fulltext |
| C12 | 급성 통풍 발작은 보통 한 관절에 생겨 수 시간 안에 정점에 이르며 발적·열감·압통·부종·기능 저하를 보임 | SRC-PMID-28748116 — Clinical features | 리뷰(2017) | verified_in_fulltext |
| C13 | 무릎·발목 같은 큰 관절에서는 피부 징후(발적)가 드물지만 붓기와 통증은 심할 수 있음 | SRC-PMID-28748116 — Clinical features | 리뷰(2017) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 류마티스내과, 가정의학과
- 긴급도(제안): **당일** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-41146690 · PMID 41146690 · PMC12553874 | narrative_review | 2025 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-37635283 · PMID 37635283 · PMC10493448 | guideline | 2023 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-16707533 · PMID 16707533 · PMC1798330 | guideline | 2006 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-31899698 · PMID 31899698 | narrative_review | 2020 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-37491293 · PMID 37491293 · PMC10367374 | systematic_review | 2023 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-36079783 · PMID 36079783 · PMC9459802 | narrative_review | 2022 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-28748116 · PMID 28748116 · PMC5512152 | narrative_review | 2017 | CC BY-NC-ND-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 한국 통풍 지침(37635283)은 치료 중심 — 증상 근거 없음
- [ ] 요산 수치·약물 정보는 앱 범위 밖
- [ ] podagra의 정의(엄지발가락 첫 중족지관절)는 이 초록에 없음 → foot 영역 매핑은 여전히 unverified
- [ ] EULAR 2006 진단 권고 — 오래된 자료, 갱신본 확인 필요(2018 EULAR 통풍 근거 기반 권고 등)
- [ ] 감염 감별 문구는 '화농성 관절염=응급'(C9)만 지지 — 통풍과 감염이 함께 올 수 있다는 문장은 미확보
- [ ] v3: 호발 부위(제1중족지관절·무릎·발목) 근거 연결(C10–C13). 큰 관절은 발적이 드물다는 문장(C13) — 앱이 '발적 없음'을 통풍 가능성 하향 근거로 쓰지 않도록 의사 확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
