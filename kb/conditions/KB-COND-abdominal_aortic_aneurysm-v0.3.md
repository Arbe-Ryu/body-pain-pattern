---
kb_id: KB-COND-abdominal_aortic_aneurysm
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [혈관외과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 복부 대동맥류(파열 위험 포함)
  name_en: Abdominal aortic aneurysm
  icd10_family: [I71]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd_diffuse
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  - id: back_lumbar
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 증상이 있으면 복부 및/또는 허리의 막연한 통증으로 나타나는 경우가 많고, 복부 박동감·박동성 덩어리를 느낄 수 있음
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: pulsatile_mass
    label_ko: 박동성 복부 덩어리
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 갑작스러운 극심한 복통·허리통+어지러움·실신·쇼크 징후 → 즉시 응급(근거 문장 확보 필요)
    claims: [C2]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [복부 초음파/CT(의료진 판단)]
recommendation:
  specialties: [혈관외과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-37576107, pmid: '37576107', location: Clinical features, source_level: 리뷰(2023), summary_ko: 증상이 있는 AAA 환자는 막연한 복부 및/또는 허리 통증을 보이며 복부 박동감·박동성 덩어리를 호소하기도 함, anchor_phrase: diffuse nonspecific abdominal and/or lower back pain, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-29268916, pmid: '29268916', location: 초록(Background), source_level: SVS 2018 지침, summary_ko: 동맥류는 파열 위험이 다양함, anchor_phrase: varying risks of rupture, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-37576107, type: narrative_review, pmid: '37576107', pmcid: PMC10416641, doi: 10.3389/fcvm.2023.1199804, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10416641/', year: 2023, citation: 'Lin J, Chen S, Yao Y, et al. Status of diagnosis and therapy of abdominal aortic aneurysms. Front Cardiovasc Med. 2023;10:1199804.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-29268916, type: guideline, pmid: '29268916', pmcid: null, doi: 10.1016/j.jvs.2017.10.044, url: 'https://pubmed.ncbi.nlm.nih.gov/29268916/', year: 2018, citation: 'Chaikof EL, Dalman RL, Eskandari MK, et al. The Society for Vascular Surgery practice guidelines on the care of patients with an abdominal aortic aneurysm. J Vasc Surg. 2018;67(1):2-77.e2.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [파열 시 증상(통증·저혈압·박동성 종괴) 문장 미확보 — SVS/ESVS 본문 확인, 응급 판단은 의사 확정 필요]
---

# 복부 대동맥류(파열 위험 포함) (Abdominal aortic aneurysm) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 복부 전체/위치 불분명 (`abd_diffuse`) | possible | C1 |
| 허리(요추부) (`back_lumbar`) | possible | C1 |

## 2. 증상·소견 (출처 근거)
- 증상이 있으면 복부 및/또는 허리의 막연한 통증으로 나타나는 경우가 많고, 복부 박동감·박동성 덩어리를 느낄 수 있음 *[C1]*

**동반 증상 후보**: 박동성 복부 덩어리 [C1]

**레드플래그(응급 안내 후보)**
- 갑작스러운 극심한 복통·허리통+어지러움·실신·쇼크 징후 → 즉시 응급(근거 문장 확보 필요) *[C2]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 복부 초음파/CT(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 증상이 있는 AAA 환자는 막연한 복부 및/또는 허리 통증을 보이며 복부 박동감·박동성 덩어리를 호소하기도 함 | SRC-PMID-37576107 — Clinical features | 리뷰(2023) | verified_in_fulltext |
| C2 | 동맥류는 파열 위험이 다양함 | SRC-PMID-29268916 — 초록(Background) | SVS 2018 지침 | verified_in_abstract |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 혈관외과, 응급의학과
- 긴급도(제안): **응급** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-37576107 · PMID 37576107 · PMC10416641 | narrative_review | 2023 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-29268916 · PMID 29268916 | guideline | 2018 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 파열 시 증상(통증·저혈압·박동성 종괴) 문장 미확보 — SVS/ESVS 본문 확인
- [ ] 응급 판단은 의사 확정 필요
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
