---
kb_id: KB-COND-ectopic_pregnancy
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [산부인과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 자궁외임신
  name_en: Ectopic pregnancy
  icd10_family: [O00]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_hypogastric
    role: primary
    claims: [C2]
    evidence: sourced
    layer: null
  - id: abd9_right_iliac
    role: possible
    claims: [C2]
    evidence: sourced
    layer: null
  - id: abd9_left_iliac
    role: possible
    claims: [C2]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 통증은 한쪽 또는 양쪽, 경도~중증이며 활동·성교 시 악화될 수 있고 주로 아랫배에 위치; 통증이 퍼지면 생명 위협 가능성(신속 대응 필요)
    claims: [C2]
    evidence: sourced
  associated_symptoms:
  - id: amenorrhea
    label_ko: 무월경(생리 지연)
    claims: [C1]
    evidence: sourced
  - id: vaginal_bleeding
    label_ko: 평소 생리보다 적고 갈색인 질출혈
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 임신 가능성+아랫배 통증+질출혈, 특히 통증이 퍼지거나 어지러움·실신 → 즉시 응급
    claims: [C2, C3]
    rule_ids: [RF-PELVIS-PREGNANCY]
    evidence: sourced
  tests_to_confirm_by_clinician: [임신 검사(소변/혈액 hCG), 경질 초음파(의료진 판단)]
recommendation:
  specialties: [산부인과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C3]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-40564186, pmid: '40564186', location: 4. Clinical Signs and Symptoms, source_level: 리뷰(2025), summary_ko: '무월경과 약간의 질출혈, 골반·복부 통증으로 특징지어지며 출혈은 평소 생리보다 가볍고 갈색 분비물이 흔함', anchor_phrase: amenorrhea with some vaginal bleeding, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-40564186, pmid: '40564186', location: 4. Clinical Signs and Symptoms, source_level: 리뷰(2025), summary_ko: '통증은 한쪽/양쪽, 경도~중증이며 주로 아랫배; 퍼지는 통증은 생명 위협 가능성을 시사해 신속 대응 필요', anchor_phrase: It is mostly located in the lower abdomen, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-36999281, pmid: '36999281', location: Introduction, source_level: '리뷰(2023, CC BY-NC)', summary_ko: 자궁외임신 파열은 임신 초기 모성 사망의 주요 원인, anchor_phrase: ruptures are the leading cause of maternal mortality, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-25766776, pmid: '25766776', location: 초록(Conclusion), source_level: 체계적 문헌고찰(2016), summary_ko: 명확한 자궁외 배아가 안 보일 때 초음파는 '배제'보다 '확진(rule in)'에 더 유용, anchor_phrase: ultrasound is more useful for 'ruling in' a tubal pregnancy than 'ruling out' one, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-40564186, type: narrative_review, pmid: '40564186', pmcid: PMC12191334, doi: 10.3390/biomedicines13061465, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12191334/', year: 2025, citation: 'Papageorgiou D, Sapantzoglou I, Prokopakis I, et al. Tubal Ectopic Pregnancy: From Diagnosis to Treatment. Biomedicines. 2025;13(6).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-36999281, type: narrative_review, pmid: '36999281', pmcid: PMC10071153, doi: 10.1177/17455057231160349, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10071153/', year: 2023, citation: 'Mullany K, Minneci M, Monjazeb R, et al. Overview of ectopic pregnancy diagnosis, management, and innovation. Womens Health (Lond). 2023;19:17455057231160349.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-25766776, type: meta_analysis, pmid: '25766776', pmcid: null, doi: 10.1002/uog.14844, url: 'https://pubmed.ncbi.nlm.nih.gov/25766776/', year: 2016, citation: 'Richardson A, Gallos I, Dobson S, et al. Accuracy of first-trimester ultrasound in diagnosis of tubal ectopic pregnancy in the absence of an obvious extrauterine embryo: systematic review and meta-analysis. Ultrasound Obstet Gynecol. 2016;47(1):28-37.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-31722871, type: guideline, pmid: '31722871', pmcid: null, doi: 10.1136/bmj.l6283, url: 'https://pubmed.ncbi.nlm.nih.gov/31722871/', year: 2019, citation: 'Webster K, Eadon H, Fishburn S, et al. Ectopic pregnancy and miscarriage: diagnosis and initial management: summary of updated NICE guidance. BMJ. 2019;367:l6283.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [NICE 2019(BMJ 요약) 본문 미확인(초록 없음), 통증이 한쪽 어느 쪽인지·어깨 끝 통증 등 문장 미확보, 국내 지침(대한산부인과학회) 미확인]
---

# 자궁외임신 (Ectopic pregnancy) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 하복부(치골 위) (`abd9_hypogastric`) | primary | C2 |
| 우측 장골부(오른쪽 아랫배) (`abd9_right_iliac`) | possible | C2 |
| 좌측 장골부(왼쪽 아랫배) (`abd9_left_iliac`) | possible | C2 |

## 2. 증상·소견 (출처 근거)
- 통증은 한쪽 또는 양쪽, 경도~중증이며 활동·성교 시 악화될 수 있고 주로 아랫배에 위치; 통증이 퍼지면 생명 위협 가능성(신속 대응 필요) *[C2]*

**동반 증상 후보**: 무월경(생리 지연) [C1], 평소 생리보다 적고 갈색인 질출혈 [C1]

**레드플래그(응급 안내 후보)**
- 임신 가능성+아랫배 통증+질출혈, 특히 통증이 퍼지거나 어지러움·실신 → 즉시 응급 *[C2, C3]* → 규칙 RF-PELVIS-PREGNANCY

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 임신 검사(소변/혈액 hCG)
- 경질 초음파(의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 무월경과 약간의 질출혈, 골반·복부 통증으로 특징지어지며 출혈은 평소 생리보다 가볍고 갈색 분비물이 흔함 | SRC-PMID-40564186 — 4. Clinical Signs and Symptoms | 리뷰(2025) | verified_in_fulltext |
| C2 | 통증은 한쪽/양쪽, 경도~중증이며 주로 아랫배; 퍼지는 통증은 생명 위협 가능성을 시사해 신속 대응 필요 | SRC-PMID-40564186 — 4. Clinical Signs and Symptoms | 리뷰(2025) | verified_in_fulltext |
| C3 | 자궁외임신 파열은 임신 초기 모성 사망의 주요 원인 | SRC-PMID-36999281 — Introduction | 리뷰(2023, CC BY-NC) | verified_in_fulltext |
| C4 | 명확한 자궁외 배아가 안 보일 때 초음파는 '배제'보다 '확진(rule in)'에 더 유용 | SRC-PMID-25766776 — 초록(Conclusion) | 체계적 문헌고찰(2016) | verified_in_abstract |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 산부인과, 응급의학과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-40564186 · PMID 40564186 · PMC12191334 | narrative_review | 2025 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-36999281 · PMID 36999281 · PMC10071153 | narrative_review | 2023 | CC BY-NC-4.0 | summary_and_link_only |
| SRC-PMID-25766776 · PMID 25766776 | meta_analysis | 2016 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-31722871 · PMID 31722871 | guideline | 2019 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] NICE 2019(BMJ 요약) 본문 미확인(초록 없음)
- [ ] 통증이 한쪽 어느 쪽인지·어깨 끝 통증 등 문장 미확보
- [ ] 국내 지침(대한산부인과학회) 미확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
