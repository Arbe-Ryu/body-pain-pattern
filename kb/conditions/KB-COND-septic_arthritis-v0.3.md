---
kb_id: KB-COND-septic_arthritis
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 감염내과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 화농성(감염성) 관절염
  name_en: Septic arthritis (native joint)
  icd10_family: [M00]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: knee
    role: possible
    claims: [C3]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 대개 한 관절을 침범하며 방치하면 관절 파괴로 이어질 수 있는 응급 질환
    claims: [C1, C2, C4]
    evidence: sourced
  associated_symptoms: []
  red_flags:
  - text: 한 관절이 뜨겁고 붓고 열이 나면 당일~응급 평가(감염성 관절염 배제)
    claims: [C1, C2]
    rule_ids: [RF-JOINT-HOT]
    evidence: sourced
  tests_to_confirm_by_clinician: ['관절 천자·관절액 검사, 혈액배양(의료진 판단)']
recommendation:
  specialties: [정형외과, 감염내과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C1, C2]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-37919201, pmid: '37919201', location: 초록, source_level: 스페인 지침 요약(2024), summary_ko: 화농성 관절염은 관절 파괴·후유증 위험 때문에 의학적 응급이며 진단에는 높은 의심이 필요, anchor_phrase: is a medical emergency because of the risk of joint destruction and subsequent sequelae, grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-37249986, pmid: '37249986', location: Introduction, source_level: 리뷰(2023), summary_ko: 드물지만 심각한 정형외과 응급; 치료하지 않으면 패혈증으로 진행 가능, anchor_phrase: rare and serious orthopedic emergency, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-37249986, pmid: '37249986', location: Epidemiology, source_level: 리뷰(2023), summary_ko: 무릎이 가장 흔한 감염 부위(거의 절반), anchor_phrase: the knee is the most common site of infection (affecting almost half of all cases), grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-37249986, pmid: '37249986', location: Introduction, source_level: 리뷰(2023), summary_ko: 대개 단일 관절 침범(5–10%에서 여러 관절), anchor_phrase: mainly affecting a single joint, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-37249986, pmid: '37249986', location: Introduction, source_level: 리뷰(2023), summary_ko: 진단·치료 지연은 영구 관절 손상·장애를 초래할 수 있음, anchor_phrase: Improper or delayed diagnosis and treatment may result in permanent joint damage and disability, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-37249986, type: narrative_review, pmid: '37249986', pmcid: PMC10214960, doi: 10.3389/fcimb.2023.1193645, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10214960/', year: 2023, citation: 'He M, Arthur Vithran DT, Pan L, et al. An update on recent progress of the epidemiology, etiology, diagnosis, and treatment of acute septic arthritis: a review. Front Cell Infect Microbiol. 2023;13:1193645.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-31899698, type: narrative_review, pmid: '31899698', pmcid: null, doi: 10.2106/JBJS.RVW.19.00059, url: 'https://pubmed.ncbi.nlm.nih.gov/31899698/', year: 2020, citation: 'Elsissy JG, Liu JN, Wilton PJ, et al. Bacterial Septic Arthritis of the Adult Native Knee Joint: A Review. JBJS Rev. 2020;8(1):e0059.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-37919201, type: guideline, pmid: '37919201', pmcid: null, doi: 10.1016/j.eimce.2023.07.007, url: 'https://pubmed.ncbi.nlm.nih.gov/37919201/', year: 2024, citation: 'Benito N, Martínez-Pastor JC, Lora-Tamayo J, et al. Executive summary: Guidelines for the diagnosis and treatment of septic arthritis in adults and children, developed by the GEIO (SEIMC), SEIP and SECOT. Enferm Infecc Microbiol Clin (Engl Ed). 2024;42(4):208-214.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-28366221, type: narrative_review, pmid: '28366221', pmcid: null, doi: 10.1016/j.idc.2017.01.001, url: 'https://pubmed.ncbi.nlm.nih.gov/28366221/', year: 2017, citation: 'Ross JJ. Septic Arthritis of Native Joints. Infect Dis Clin North Am. 2017;31(2):203-218.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 증상(발열·열감·운동 시 통증 등)·발적 문장 미확보 — 증상 매핑 unverified, 관절 위치(무릎 외 고관절·어깨 등)·소아 연령대 미반영, 위험인자(고령·당뇨·인공관절) 문장은 JBJS Rev 초록에 있으나 앱 입력 설계 필요]
---

# 화농성(감염성) 관절염 (Septic arthritis (native joint)) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 무릎 (`knee`) | possible | C3 |

## 2. 증상·소견 (출처 근거)
- 대개 한 관절을 침범하며 방치하면 관절 파괴로 이어질 수 있는 응급 질환 *[C1, C2, C4]*

**레드플래그(응급 안내 후보)**
- 한 관절이 뜨겁고 붓고 열이 나면 당일~응급 평가(감염성 관절염 배제) *[C1, C2]* → 규칙 RF-JOINT-HOT

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 관절 천자·관절액 검사, 혈액배양(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 화농성 관절염은 관절 파괴·후유증 위험 때문에 의학적 응급이며 진단에는 높은 의심이 필요 | SRC-PMID-37919201 — 초록 | 스페인 지침 요약(2024) | verified_in_abstract |
| C2 | 드물지만 심각한 정형외과 응급; 치료하지 않으면 패혈증으로 진행 가능 | SRC-PMID-37249986 — Introduction | 리뷰(2023) | verified_in_fulltext |
| C3 | 무릎이 가장 흔한 감염 부위(거의 절반) | SRC-PMID-37249986 — Epidemiology | 리뷰(2023) | verified_in_fulltext |
| C4 | 대개 단일 관절 침범(5–10%에서 여러 관절) | SRC-PMID-37249986 — Introduction | 리뷰(2023) | verified_in_fulltext |
| C5 | 진단·치료 지연은 영구 관절 손상·장애를 초래할 수 있음 | SRC-PMID-37249986 — Introduction | 리뷰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 정형외과, 감염내과, 응급의학과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-37249986 · PMID 37249986 · PMC10214960 | narrative_review | 2023 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-31899698 · PMID 31899698 | narrative_review | 2020 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-37919201 · PMID 37919201 | guideline | 2024 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-28366221 · PMID 28366221 | narrative_review | 2017 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] ★ 증상(발열·열감·운동 시 통증 등)·발적 문장 미확보 — 증상 매핑 unverified
- [ ] 관절 위치(무릎 외 고관절·어깨 등)·소아 연령대 미반영
- [ ] 위험인자(고령·당뇨·인공관절) 문장은 JBJS Rev 초록에 있으나 앱 입력 설계 필요
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
