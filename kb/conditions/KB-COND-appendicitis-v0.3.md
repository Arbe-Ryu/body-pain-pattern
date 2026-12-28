---
kb_id: KB-COND-appendicitis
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
  name_ko: 급성 충수염
  name_en: Acute appendicitis
  icd10_family: [K35]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd9_right_iliac
    role: primary
    claims: [C1]
    evidence: sourced
    layer: null
  - id: abd9_umbilical
    role: initial
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: Alvarado 1986은 우하복부 국소 압통·통증 이동(migration of pain)을 충수염 진단에 유용한 예측 인자로 보고
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: anorexia
    label_ko: 식욕부진
    claims: [C1]
    evidence: sourced
  - id: nausea_vomiting
    label_ko: 오심·구토
    claims: [C1]
    evidence: sourced
  - id: fever
    label_ko: 체온 상승
    claims: [C1]
    evidence: sourced
  - id: peritonitis_signs
    label_ko: 반발통(진찰 소견)
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 복막자극 소견(반발통)·전신 감염 징후가 있으면 일반 안내 대신 응급 경로 — 구체 조건은 의사 확정 필요
    claims: [C1]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [우하복부 압통·반발통(의료진 진찰), 백혈구·CRP(혈액검사), 영상검사(초음파/CT) 필요 여부는 점수 위험군에 따라 의료진이 판단]
recommendation:
  specialties: [일반외과, 응급의학과]
  urgency: same_day
  urgency_ko: 당일
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-3963537, pmid: '3963537', location: 초록, source_level: 후향 연구(305명), summary_ko: '충수염 진단에 유용한 8개 인자: 우하복부 국소 압통, 백혈구 증가, 통증 이동, 좌방 이동, 체온 상승, 오심·구토, 식욕부진, 반발통', anchor_phrase: migration of pain, grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-32295644, pmid: '32295644', location: Statement 1.2 / Rec 1.2.1, source_level: WSES 권고(강함), summary_ko: Alvarado·AIR·AAS 같은 임상 점수는 충수염을 배제하고 저위험군을 가려내기에 충분히 민감 — 영상검사 필요 환자 선별에 사용 권고, anchor_phrase: sufficiently sensitive to exclude acute appendicitis, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-32295644, pmid: '32295644', location: Statement 1.3 / Rec 1.3, source_level: 'QoE 중등도, 약한 권고(2B)', summary_ko: 성인에서 Alvarado 점수만으로 충수염을 확진하는 것에는 반대(제안) — 특이도 불충분, anchor_phrase: We suggest against the use of Alvarado score to positively confirm, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-32295644, pmid: '32295644', location: Statement 1.4, source_level: WSES 진술, summary_ko: AIR·AAS 점수가 성인 의심 환자에서 현재 가장 성능이 좋은 임상 예측 점수, anchor_phrase: currently to be the best performing clinical prediction scores, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-22204638, pmid: '22204638', location: 초록(Results), source_level: 체계적 문헌고찰(42개 연구), summary_ko: 'Alvarado 컷오프 5점은 ''배제''에 유용(민감도 전체 99%), 컷오프 7점은 ''확진'' 성능 낮음(특이도 전체 81%); 여성에서 확률을 과대 예측하는 경향', anchor_phrase: sensitivity 99% overall, grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-32295644, pmid: '32295644', location: Q1.2 (소아), source_level: WSES 본문, summary_ko: 소아 점수(PAS)는 Alvarado와 유사하되 기침·뛰기·타진 시 우하복부 통증이 포함됨, anchor_phrase: 'right lower quadrant pain with coughing, hopping, or percussion', grounding: verified_in_fulltext, verification_url: null}
- {id: C7, source_id: SRC-PMID-41604201, pmid: '41604201', location: 초록(Findings), source_level: WSES 2025 GRADE 권고, summary_ko: 임상 위험 점수와 영상검사는 진단 정확도를 높이고 불필요한 충수절제를 줄임, anchor_phrase: clinical risk scores and imaging improve diagnostic accuracy, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-32295644, type: guideline, pmid: '32295644', pmcid: PMC7386163, doi: 10.1186/s13017-020-00306-3, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7386163/', year: 2020, citation: 'Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15(1):27.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-41604201, type: guideline, pmid: '41604201', pmcid: null, doi: 10.1001/jamasurg.2025.6218, url: 'https://pubmed.ncbi.nlm.nih.gov/41604201/', year: 2026, citation: 'Podda M, Ceresoli M, De Simone B, et al. Diagnosis and Treatment of Acute Appendicitis: 2025 Edition of the World Society of Emergency Surgery Jerusalem Guidelines. JAMA Surg. 2026;161(3):283-295.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-22204638, type: meta_analysis, pmid: '22204638', pmcid: PMC3299622, doi: 10.1186/1741-7015-9-139, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3299622/', year: 2011, citation: 'Ohle R, O''Reilly F, O''Brien KK, et al. The Alvarado score for predicting acute appendicitis: a systematic review. BMC Med. 2011;9:139.', license: CC BY-2.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-3963537, type: primary_study, pmid: '3963537', pmcid: null, doi: 10.1016/s0196-0644(86)80993-3, url: 'https://pubmed.ncbi.nlm.nih.gov/3963537/', year: 1986, citation: 'Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557-64.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [임상 점수는 앱에서 계산·노출하지 않음(검사 항목 누락 시 검증되지 않은 부분점수) — 진료 시 확인 항목으로만 리포트, 소아·임신·고령 분기 규칙(별도 가이드라인 수집 필요), 국내 지침(대한외과학회 등) 존재 여부 미확인]
---

# 급성 충수염 (Acute appendicitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 우측 장골부(오른쪽 아랫배) (`abd9_right_iliac`) | primary | C1 |
| 배꼽 주변 (`abd9_umbilical`) | initial | C1 |

## 2. 증상·소견 (출처 근거)
- Alvarado 1986은 우하복부 국소 압통·통증 이동(migration of pain)을 충수염 진단에 유용한 예측 인자로 보고 *[C1]*

**동반 증상 후보**: 식욕부진 [C1], 오심·구토 [C1], 체온 상승 [C1], 반발통(진찰 소견) [C1]

**레드플래그(응급 안내 후보)**
- 복막자극 소견(반발통)·전신 감염 징후가 있으면 일반 안내 대신 응급 경로 — 구체 조건은 의사 확정 필요 *[C1]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 우하복부 압통·반발통(의료진 진찰)
- 백혈구·CRP(혈액검사)
- 영상검사(초음파/CT) 필요 여부는 점수 위험군에 따라 의료진이 판단

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 충수염 진단에 유용한 8개 인자: 우하복부 국소 압통, 백혈구 증가, 통증 이동, 좌방 이동, 체온 상승, 오심·구토, 식욕부진, 반발통 | SRC-PMID-3963537 — 초록 | 후향 연구(305명) | verified_in_abstract |
| C2 | Alvarado·AIR·AAS 같은 임상 점수는 충수염을 배제하고 저위험군을 가려내기에 충분히 민감 — 영상검사 필요 환자 선별에 사용 권고 | SRC-PMID-32295644 — Statement 1.2 / Rec 1.2.1 | WSES 권고(강함) | verified_in_fulltext |
| C3 | 성인에서 Alvarado 점수만으로 충수염을 확진하는 것에는 반대(제안) — 특이도 불충분 | SRC-PMID-32295644 — Statement 1.3 / Rec 1.3 | QoE 중등도, 약한 권고(2B) | verified_in_fulltext |
| C4 | AIR·AAS 점수가 성인 의심 환자에서 현재 가장 성능이 좋은 임상 예측 점수 | SRC-PMID-32295644 — Statement 1.4 | WSES 진술 | verified_in_fulltext |
| C5 | Alvarado 컷오프 5점은 '배제'에 유용(민감도 전체 99%), 컷오프 7점은 '확진' 성능 낮음(특이도 전체 81%); 여성에서 확률을 과대 예측하는 경향 | SRC-PMID-22204638 — 초록(Results) | 체계적 문헌고찰(42개 연구) | verified_in_fulltext |
| C6 | 소아 점수(PAS)는 Alvarado와 유사하되 기침·뛰기·타진 시 우하복부 통증이 포함됨 | SRC-PMID-32295644 — Q1.2 (소아) | WSES 본문 | verified_in_fulltext |
| C7 | 임상 위험 점수와 영상검사는 진단 정확도를 높이고 불필요한 충수절제를 줄임 | SRC-PMID-41604201 — 초록(Findings) | WSES 2025 GRADE 권고 | verified_in_abstract |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 일반외과, 응급의학과
- 긴급도(제안): **당일** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-32295644 · PMID 32295644 · PMC7386163 | guideline | 2020 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-41604201 · PMID 41604201 | guideline | 2026 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-22204638 · PMID 22204638 · PMC3299622 | meta_analysis | 2011 | CC BY-2.0 | excerpt_with_attribution |
| SRC-PMID-3963537 · PMID 3963537 | primary_study | 1986 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 임상 점수는 앱에서 계산·노출하지 않음(검사 항목 누락 시 검증되지 않은 부분점수) — 진료 시 확인 항목으로만 리포트
- [ ] 소아·임신·고령 분기 규칙(별도 가이드라인 수집 필요)
- [ ] 국내 지침(대한외과학회 등) 존재 여부 미확인
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
