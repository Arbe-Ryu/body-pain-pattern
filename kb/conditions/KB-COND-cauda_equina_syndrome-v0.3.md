---
kb_id: KB-COND-cauda_equina_syndrome
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [신경외과, 정형외과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 마미증후군
  name_en: Cauda equina syndrome
  icd10_family: [G83]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: back_lumbar
    role: possible
    claims: [C5]
    evidence: sourced
    layer: msk
  - id: perineum_saddle
    role: primary
    claims: [C2]
    evidence: sourced
    layer: null
  - id: leg_posterior_radiating
    role: possible
    claims: [C3]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 허리·다리 통증에 더해 항문·회음부(안장 부위) 감각 이상과 배뇨/배변 기능 이상 — 문헌의 공통 경고 소견
    claims: [C2, C3]
    evidence: sourced
  associated_symptoms:
  - id: saddle_anesthesia
    label_ko: 안장 부위 감각 이상
    claims: [C2]
    evidence: sourced
  - id: bladder_bowel_dysfunction
    label_ko: 배뇨·배변 기능 이상
    claims: [C2]
    evidence: sourced
  - id: radiation_leg
    label_ko: 좌골신경통성 다리 통증
    claims: [C3]
    evidence: sourced
  - id: limb_weakness
    label_ko: 새로 생긴 다리 근력 저하
    claims: [C3]
    evidence: sourced
  red_flags:
  - text: 안장 부위 감각 이상 또는 배뇨/배변 이상 → 즉시 응급(긴급 MRI 필요)
    claims: [C1, C2]
    rule_ids: [RF-CAUDA-EQUINA]
    evidence: sourced
  tests_to_confirm_by_clinician: [긴급 MRI(의료진 판단), 배뇨 후 잔뇨량 측정]
recommendation:
  specialties: [신경외과, 정형외과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C1, C2]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-40000448, pmid: '40000448', location: BACKGROUND, source_level: '체계적 고찰(2025, 국제 지침 비교)', summary_ko: 마미증후군은 영상상 척수 압박과 연관된 응급 임상증후군이며 신속한 인지·치료가 핵심, anchor_phrase: is an emergency clinical syndrome, grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-40000448, pmid: '40000448', location: RESULTS, source_level: 체계적 고찰(2025), summary_ko: '검토한 지침 모두 적색경보에 회음부/안장 감각 이상과 방광·장 기능 이상을 포함했고, 경보 소견 시 긴급 MRI를 권고', anchor_phrase: Red flags included in all papers were perianal/perineal/saddle sensory disturbance and bladder or bowel dysfunction, grounding: verified_in_abstract, verification_url: null}
- {id: C3, source_id: SRC-PMID-40000448, pmid: '40000448', location: RESULTS, source_level: 체계적 고찰(2025), summary_ko: '9편 중 8편이 방사통/좌골신경통, 5편이 새 운동 약화를 포함', anchor_phrase: '8/9 papers included radicular/sciatic pain, 5/9 included new motor weakness', grounding: verified_in_abstract, verification_url: null}
- {id: C4, source_id: SRC-PMID-28637110, pmid: '28637110', location: 초록, source_level: 체계적 고찰(2017), summary_ko: '지침의 ''적색경보'' 증상 상당수는 이미 되돌릴 수 없는 후기 증상이며, 진짜 적색경보는 32%라는 분석 — 조기 위험 환자 의뢰 강조', anchor_phrase: Only 32% of the symptoms/signs were true, grounding: verified_in_abstract, verification_url: null}
- {id: C5, source_id: SRC-PMID-37141301, pmid: '37141301', location: Introduction, source_level: 체계적 고찰(2023), summary_ko: '마미증후군의 흔한 증상·징후: 허리통증, 방광·장 기능 장애, 하지 근력 약화, 안장 부위 감각 저하', anchor_phrase: 'Common symptoms and signs of CES include lower back pain, bladder and bowel dysfunction, motor weakness of the lower limbs, and saddle anaesthesia', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-40000448, type: guideline, pmid: '40000448', pmcid: null, doi: 10.1007/s00586-025-08732-0, url: 'https://pubmed.ncbi.nlm.nih.gov/40000448/', year: 2025, citation: 'Hennessy O, Devitt AT, Synnott K, et al. Assessment and early investigation of cauda equina syndrome- a systematic review of existing international guidelines and summary of the current evidence. Eur Spine J. 2025;34(4):1545-1551.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-28637110, type: guideline, pmid: '28637110', pmcid: null, doi: 10.1080/02688697.2017.1297364, url: 'https://pubmed.ncbi.nlm.nih.gov/28637110/', year: 2017, citation: 'Todd NV. Guidelines for cauda equina syndrome. Red flags and white flags. Systematic review and implications for triage. Br J Neurosurg. 2017;31(3):336-339.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-35180641, type: meta_analysis, pmid: '35180641', pmcid: null, doi: 10.1016/j.msksp.2022.102523, url: 'https://pubmed.ncbi.nlm.nih.gov/35180641/', year: 2022, citation: 'Tabrah J, Wilson N, Phillips D, et al. Can digital rectal examination be used to detect cauda equina compression in people presenting with acute cauda equina syndrome? A systematic review and meta-analysis of diagnostic test accuracy studies. Musculoskelet Sci Pract. 2022;58:102523.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-37141301, type: systematic_review, pmid: '37141301', pmcid: PMC10159340, doi: 10.1371/journal.pone.0285006, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10159340/', year: 2023, citation: 'Mustafa MA, Richardson GE, Gillespie CS, et al. Definition and surgical timing in cauda equina syndrome-An updated systematic review. PLoS One. 2023;18(5):e0285006.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [★ 직장수지검사(DRE) 항문긴장도는 위음성 위험이 높아 단독 배제에 쓰면 안 됨(PMID 35180641 결론) — 앱은 DRE를 안내하지 않음, ‘조기(불완전) 마미증후군’ 증상 구분은 의료진 검토 필요, C4 anchor 검증 결과 확인]
---

# 마미증후군 (Cauda equina syndrome) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 허리(요추부) (`back_lumbar`) | possible | C5 |
| 회음부(안장 부위) (`perineum_saddle`) | primary | C2 |
| 다리 뒤·바깥쪽으로 뻗치는 통증(좌골신경 경로) (`leg_posterior_radiating`) | possible | C3 |

## 2. 증상·소견 (출처 근거)
- 허리·다리 통증에 더해 항문·회음부(안장 부위) 감각 이상과 배뇨/배변 기능 이상 — 문헌의 공통 경고 소견 *[C2, C3]*

**동반 증상 후보**: 안장 부위 감각 이상 [C2], 배뇨·배변 기능 이상 [C2], 좌골신경통성 다리 통증 [C3], 새로 생긴 다리 근력 저하 [C3]

**레드플래그(응급 안내 후보)**
- 안장 부위 감각 이상 또는 배뇨/배변 이상 → 즉시 응급(긴급 MRI 필요) *[C1, C2]* → 규칙 RF-CAUDA-EQUINA

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 긴급 MRI(의료진 판단)
- 배뇨 후 잔뇨량 측정

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 마미증후군은 영상상 척수 압박과 연관된 응급 임상증후군이며 신속한 인지·치료가 핵심 | SRC-PMID-40000448 — BACKGROUND | 체계적 고찰(2025, 국제 지침 비교) | verified_in_abstract |
| C2 | 검토한 지침 모두 적색경보에 회음부/안장 감각 이상과 방광·장 기능 이상을 포함했고, 경보 소견 시 긴급 MRI를 권고 | SRC-PMID-40000448 — RESULTS | 체계적 고찰(2025) | verified_in_abstract |
| C3 | 9편 중 8편이 방사통/좌골신경통, 5편이 새 운동 약화를 포함 | SRC-PMID-40000448 — RESULTS | 체계적 고찰(2025) | verified_in_abstract |
| C4 | 지침의 '적색경보' 증상 상당수는 이미 되돌릴 수 없는 후기 증상이며, 진짜 적색경보는 32%라는 분석 — 조기 위험 환자 의뢰 강조 | SRC-PMID-28637110 — 초록 | 체계적 고찰(2017) | verified_in_abstract |
| C5 | 마미증후군의 흔한 증상·징후: 허리통증, 방광·장 기능 장애, 하지 근력 약화, 안장 부위 감각 저하 | SRC-PMID-37141301 — Introduction | 체계적 고찰(2023) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 신경외과, 정형외과, 응급의학과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-40000448 · PMID 40000448 | guideline | 2025 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-28637110 · PMID 28637110 | guideline | 2017 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-35180641 · PMID 35180641 | meta_analysis | 2022 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-37141301 · PMID 37141301 · PMC10159340 | systematic_review | 2023 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] ★ 직장수지검사(DRE) 항문긴장도는 위음성 위험이 높아 단독 배제에 쓰면 안 됨(PMID 35180641 결론) — 앱은 DRE를 안내하지 않음
- [ ] ‘조기(불완전) 마미증후군’ 증상 구분은 의료진 검토 필요
- [ ] C4 anchor 검증 결과 확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
