---
kb_id: KB-COND-pulmonary_embolism
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [응급의학과, 호흡기내과, 순환기내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 폐색전증
  name_en: Pulmonary embolism
  icd10_family: [I26]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: chest_lateral
    role: possible
    claims: []
    evidence: unverified
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern: []
  associated_symptoms:
  - id: dyspnea
    label_ko: 호흡곤란
    claims: [C4]
    evidence: sourced
  - id: pleuritic_pain
    label_ko: 호흡 시 악화되는 가슴통증
    claims: [C4]
    evidence: sourced
  red_flags:
  - text: 갑작스러운 호흡곤란·가슴통증, 특히 다리 부종·통증(심부정맥혈전) 동반 시 응급 평가(근거 확인 필요)
    claims: [C1]
    rule_ids: [RF-CHEST-ACUTE, RF-LEG-DVT]
    evidence: sourced
  tests_to_confirm_by_clinician: [CT 폐동맥 조영(영상 선택은 의료진), D-dimer 등은 의료진 판단]
recommendation:
  specialties: [응급의학과, 호흡기내과, 순환기내과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C2]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-37207830, pmid: '37207830', location: 초록, source_level: 리뷰(2023), summary_ko: 급성 폐색전증은 비특이적인 징후·증상으로 나타날 수 있어 진단이 간단하지 않음, anchor_phrase: can present with non-specific signs and symptoms, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-37207830, pmid: '37207830', location: 초록, source_level: 리뷰(2023), summary_ko: 치료 지연은 치명적일 수 있음, anchor_phrase: A delay in treatment can be fatal, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-37207830, pmid: '37207830', location: Triage for imaging/diagnosis, source_level: 리뷰(2023), summary_ko: 진단에 선호되는 영상검사는 CT 폐동맥 조영(CTPA), anchor_phrase: The preferred imaging modality for diagnosis is CTPA, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-WEB-kjm_chest_pain_2023, pmid: null, location: 우선순위에 따른 급성 흉통의 감별 진단, source_level: 대한내과학회지 리뷰(2023), summary_ko: '특징적 심전도 소견, 빈맥, 호흡곤란, 흡기 시 통증이 동반되면 폐색전증을 우선 의심', anchor_phrase: '빈맥, 호흡 곤란, 흡기 시 통증이 동반될 경우 우선적으로 의심해 볼 수 있다', grounding: verified_in_web_text, verification_url: 'https://ekjm.org/journal/view.php?number=25842&viewtype=pubreader'}
sources:
- {id: SRC-PMID-37207830, type: narrative_review, pmid: '37207830', pmcid: PMC10568061, doi: 10.1016/j.ihj.2023.05.007, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10568061/', year: 2023, citation: 'Khandait H, Harkut P, Khandait V, et al. Acute pulmonary embolism: Diagnosis and management. Indian Heart J. 2023;75(5):335-342.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-41712898, type: guideline, pmid: '41712898', pmcid: null, doi: 10.1016/j.jacc.2025.11.005, url: 'https://pubmed.ncbi.nlm.nih.gov/41712898/', year: 2026, citation: 'Creager MA, Barnes GD, Giri J, et al. 2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN Guideline for the Evaluation and Management of Acute Pulmonary Embolism in Adults: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. J Am Coll Cardiol. 2026;87(13):1626-1710.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-31504429, type: guideline, pmid: '31504429', pmcid: null, doi: 10.1093/eurheartj/ehz405, url: 'https://pubmed.ncbi.nlm.nih.gov/31504429/', year: 2020, citation: 'Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society (ERS). Eur Heart J. 2020;41(4):543-603.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-WEB-kjm_chest_pain_2023, type: narrative_review, pmid: null, pmcid: null, doi: null, url: 'https://ekjm.org/journal/view.php?number=25842&viewtype=pubreader', year: 2023, citation: '이승헌, 김민철, 심두선, 홍영준, 김주한, 안영근, 정명호. 급성 흉통의 평가 및 감별 진단. Korean J Med. 2023;98(3):125-131.', license: 저널 라이선스 미확인 — 요약+링크만, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [Wells·Geneva 점수는 앱에서 계산하지 않음(검증 전), 영역 매핑 근거 미확보, 증상 분포 수치(비율)는 여전히 미확보 — 질적 서술만 한국 리뷰에서 확인; ESC 2019/AHA 2026 본문 확인 필요]
---

# 폐색전증 (Pulmonary embolism) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 옆가슴(갈비뼈 옆) (`chest_lateral`) | possible | 근거 미확인 |

## 2. 증상·소견 (출처 근거)

**동반 증상 후보**: 호흡곤란 [C4], 호흡 시 악화되는 가슴통증 [C4]

**레드플래그(응급 안내 후보)**
- 갑작스러운 호흡곤란·가슴통증, 특히 다리 부종·통증(심부정맥혈전) 동반 시 응급 평가(근거 확인 필요) *[C1]* → 규칙 RF-CHEST-ACUTE, RF-LEG-DVT

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- CT 폐동맥 조영(영상 선택은 의료진)
- D-dimer 등은 의료진 판단

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 급성 폐색전증은 비특이적인 징후·증상으로 나타날 수 있어 진단이 간단하지 않음 | SRC-PMID-37207830 — 초록 | 리뷰(2023) | verified_in_fulltext |
| C2 | 치료 지연은 치명적일 수 있음 | SRC-PMID-37207830 — 초록 | 리뷰(2023) | verified_in_fulltext |
| C3 | 진단에 선호되는 영상검사는 CT 폐동맥 조영(CTPA) | SRC-PMID-37207830 — Triage for imaging/diagnosis | 리뷰(2023) | verified_in_fulltext |
| C4 | 특징적 심전도 소견, 빈맥, 호흡곤란, 흡기 시 통증이 동반되면 폐색전증을 우선 의심 | SRC-WEB-kjm_chest_pain_2023 — 우선순위에 따른 급성 흉통의 감별 진단 | 대한내과학회지 리뷰(2023) | verified_in_web_text |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 응급의학과, 호흡기내과, 순환기내과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-37207830 · PMID 37207830 · PMC10568061 | narrative_review | 2023 | CC BY-NC-ND-4.0 | summary_and_link_only |
| SRC-PMID-41712898 · PMID 41712898 | guideline | 2026 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-31504429 · PMID 31504429 | guideline | 2020 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-WEB-kjm_chest_pain_2023 · PMID None | narrative_review | 2023 | 저널 라이선스 미확인 — 요약+링크만 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] Wells·Geneva 점수는 앱에서 계산하지 않음(검증 전)
- [ ] 영역 매핑 근거 미확보
- [ ] 증상 분포 수치(비율)는 여전히 미확보 — 질적 서술만 한국 리뷰에서 확인; ESC 2019/AHA 2026 본문 확인 필요
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
