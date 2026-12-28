---
kb_id: KB-COND-adnexal_torsion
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
  name_ko: 난소(부속기) 염전
  name_en: Adnexal (ovarian) torsion
  icd10_family: [N83]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_right_iliac
    role: possible
    claims: [C5]
    evidence: sourced
    layer: organ
  - id: abd9_left_iliac
    role: possible
    claims: [C5]
    evidence: sourced
    layer: organ
  - id: abd9_hypogastric
    role: possible
    claims: [C4]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 갑작스러운 복통과 구토로 시작하는 것이 고전적 양상(소아·청소년 응급실 리뷰)
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: nausea_vomiting
    label_ko: 구토
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 갑작스러운 하복부 통증+구토 → 응급 평가(난소 괴사 위험, 의사 확정 필요)
    claims: [C1, C2]
    rule_ids: [RF-PELVIS-PREGNANCY]
    evidence: sourced
  tests_to_confirm_by_clinician: ['골반 초음파(도플러 포함, 의료진 판단) — 초음파 징후별 정확도는 C3 참조']
recommendation:
  specialties: [산부인과, 응급의학과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C2]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-35770141, pmid: '35770141', location: Clinical Presentation, source_level: '리뷰(2022, CC BY-NC) — 소아·청소년 중심', summary_ko: 염전은 고전적으로 갑작스러운 복통과 구토로 나타남, anchor_phrase: Torsion classically presents with sudden onset abdominal pain and vomiting, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-35770141, pmid: '35770141', location: Introduction, source_level: '리뷰(2022, CC BY-NC)', summary_ko: 수술 시 초경 전 34%·초경 후 17% 소녀에서 난소 괴사가 확인됨(지연 위험), anchor_phrase: were found to have necrosis of the affected ovary at the time of surgery, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-35751902, pmid: '35751902', location: 초록(Conclusions), source_level: 체계적 고찰·메타분석(2023), summary_ko: '부속기 종괴·골반 유체는 염전 초음파 징후로서 정확도가 낮고, 난소 부종·소용돌이 징후·도플러 혈류 감소/소실은 특이도는 좋으나 민감도는 중등도', anchor_phrase: have good specificity but moderate sensitivity for detecting adnexal torsion, grounding: verified_in_abstract, verification_url: null}
- {id: C4, source_id: SRC-PMID-26985329, pmid: '26985329', location: 초록, source_level: 리뷰(2016), summary_ko: 부인과 급성 골반통의 원인 중 난소 염전은 외과적 응급, anchor_phrase: ovarian torsion represents a surgical emergency, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-35751675, pmid: '35751675', location: Results, source_level: '체계적 고찰(2023, 소아·청소년)', summary_ko: '병변 쪽은 오른쪽 54.6%, 왼쪽 43.3%, 양측 2.1%(97례)', anchor_phrase: 'involvement of the right ovary in 53 cases (54.6%), while the left side was involved in 42 patients (43.3%)', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-35770141, type: narrative_review, pmid: '35770141', pmcid: PMC9236466, doi: 10.2147/OAEM.S342725, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9236466/', year: 2022, citation: 'Scheier E. Diagnosis and Management of Pediatric Ovarian Torsion in the Emergency Department: Current Insights. Open Access Emerg Med. 2022;14:283-291.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
- {id: SRC-PMID-35751902, type: meta_analysis, pmid: '35751902', pmcid: null, doi: 10.1002/uog.24976, url: 'https://pubmed.ncbi.nlm.nih.gov/35751902/', year: 2023, citation: 'Garde I, Paredes C, Ventura L, et al. Diagnostic accuracy of ultrasound signs for detecting adnexal torsion: systematic review and meta-analysis. Ultrasound Obstet Gynecol. 2023;61(3):310-324.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-28241927, type: guideline, pmid: '28241927', pmcid: null, doi: 10.1016/j.jogc.2016.10.001, url: 'https://pubmed.ncbi.nlm.nih.gov/28241927/', year: 2017, citation: 'Kives S, Gascon S, Dubuc É, et al. No. 341-Diagnosis and Management of Adnexal Torsion in Children, Adolescents, and Adults. J Obstet Gynaecol Can. 2017;39(2):82-90.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-26985329, type: narrative_review, pmid: '26985329', pmcid: PMC4793162, doi: 10.22074/ijfs.2015.4598, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4793162/', year: 2016, citation: 'Laganà AS, Sofo V, Salmeri FM, et al. Oxidative Stress during Ovarian Torsion in Pediatric and Adolescent Patients: Changing The Perspective of The Disease. Int J Fertil Steril. 2016;9(4):416-23.', license: CC BY-2.5, reuse: excerpt_with_attribution}
- {id: SRC-PMID-35751675, type: systematic_review, pmid: '35751675', pmcid: PMC10191953, doi: 10.1007/s00404-022-06522-3, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10191953/', year: 2023, citation: 'Spinelli C, Tröbs RB, Nissen M, et al. Ovarian torsion in the pediatric population: predictive factors for ovarian-sparing surgery-an international retrospective multicenter study and a systematic review. Arch Gynecol Obstet. 2023;308(1):1-12.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [성인·임신 중 양상 근거 미확보(SOGC 2017 초록에 상세 없음), 통증 편측성·위치 매핑 문장 미확보(영역은 미검증), 'v3: 좌우 비율(C5)은 소아·청소년 자료 — 성인 비율 미확인. 우측 우세는 충수염과 감별 필요(추론층 참고)']
---

# 난소(부속기) 염전 (Adnexal (ovarian) torsion) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 우측 장골부(오른쪽 아랫배) (`abd9_right_iliac`) | possible | C5 |
| 좌측 장골부(왼쪽 아랫배) (`abd9_left_iliac`) | possible | C5 |
| 하복부(치골 위) (`abd9_hypogastric`) | possible | C4 |

## 2. 증상·소견 (출처 근거)
- 갑작스러운 복통과 구토로 시작하는 것이 고전적 양상(소아·청소년 응급실 리뷰) *[C1]*

**동반 증상 후보**: 구토 [C1]

**레드플래그(응급 안내 후보)**
- 갑작스러운 하복부 통증+구토 → 응급 평가(난소 괴사 위험, 의사 확정 필요) *[C1, C2]* → 규칙 RF-PELVIS-PREGNANCY

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 골반 초음파(도플러 포함, 의료진 판단) — 초음파 징후별 정확도는 C3 참조

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 염전은 고전적으로 갑작스러운 복통과 구토로 나타남 | SRC-PMID-35770141 — Clinical Presentation | 리뷰(2022, CC BY-NC) — 소아·청소년 중심 | verified_in_fulltext |
| C2 | 수술 시 초경 전 34%·초경 후 17% 소녀에서 난소 괴사가 확인됨(지연 위험) | SRC-PMID-35770141 — Introduction | 리뷰(2022, CC BY-NC) | verified_in_fulltext |
| C3 | 부속기 종괴·골반 유체는 염전 초음파 징후로서 정확도가 낮고, 난소 부종·소용돌이 징후·도플러 혈류 감소/소실은 특이도는 좋으나 민감도는 중등도 | SRC-PMID-35751902 — 초록(Conclusions) | 체계적 고찰·메타분석(2023) | verified_in_abstract |
| C4 | 부인과 급성 골반통의 원인 중 난소 염전은 외과적 응급 | SRC-PMID-26985329 — 초록 | 리뷰(2016) | verified_in_fulltext |
| C5 | 병변 쪽은 오른쪽 54.6%, 왼쪽 43.3%, 양측 2.1%(97례) | SRC-PMID-35751675 — Results | 체계적 고찰(2023, 소아·청소년) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 산부인과, 응급의학과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-35770141 · PMID 35770141 · PMC9236466 | narrative_review | 2022 | CC BY-NC-3.0 | summary_and_link_only |
| SRC-PMID-35751902 · PMID 35751902 | meta_analysis | 2023 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-28241927 · PMID 28241927 | guideline | 2017 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-26985329 · PMID 26985329 · PMC4793162 | narrative_review | 2016 | CC BY-2.5 | excerpt_with_attribution |
| SRC-PMID-35751675 · PMID 35751675 · PMC10191953 | systematic_review | 2023 | CC BY-4.0 | excerpt_with_attribution |

## 6. 미해결 (확인 필요)
- [ ] 성인·임신 중 양상 근거 미확보(SOGC 2017 초록에 상세 없음)
- [ ] 통증 편측성·위치 매핑 문장 미확보(영역은 미검증)
- [ ] v3: 좌우 비율(C5)은 소아·청소년 자료 — 성인 비율 미확인. 우측 우세는 충수염과 감별 필요(추론층 참고)
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
