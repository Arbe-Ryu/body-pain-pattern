---
kb_id: KB-COND-migraine
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [신경과, 가정의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 편두통
  name_en: Migraine
  icd10_family: [G43]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: head_temporal
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  - id: head_frontal
    role: possible
    claims: [C1]
    evidence: sourced
    layer: null
  pain_quality:
  - id: throbbing
    claims: [C1]
    evidence: sourced
  referred_regions: []
features:
  pain_pattern:
  - text: 4–72시간 지속되는 반복성 두통 발작; 한쪽 위치·박동성·중등도~중증·일상 활동으로 악화되는 양상이 전형
    claims: [C1, C5]
    evidence: sourced
  associated_symptoms:
  - id: photophobia
    label_ko: 빛 과민
    claims: [C2]
    evidence: sourced
  - id: phonophobia
    label_ko: 소리 과민
    claims: [C2]
    evidence: sourced
  - id: nausea_vomiting
    label_ko: 오심·구토
    claims: [C2, C6]
    evidence: sourced
  - id: aura
    label_ko: 전조(대부분 시각)
    claims: [C3, C7]
    evidence: sourced
  red_flags:
  - text: 갑작스러운 벼락 두통·신경학적 결손·발열+목경직 등은 편두통으로 가정하지 말고 응급 규칙 우선
    claims: [C4]
    rule_ids: [RF-HEADACHE-THUNDERCLAP]
    evidence: sourced
  tests_to_confirm_by_clinician: [진찰·병력으로 진단(경고 징후 없으면 영상 불필요 — 의료진 판단)]
recommendation:
  specialties: [신경과, 가정의학과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-34145431, pmid: '34145431', location: Step 1/Diagnosis, source_level: 리뷰(2021), summary_ko: '편두통은 4–72시간 지속되는 반복성 두통 발작; 전형 특징은 한쪽 위치, 박동성, 중등도~중증 강도, 일상 신체활동으로 악화', anchor_phrase: recurrent headache attacks that last 4–72 h, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-34145431, pmid: '34145431', location: Diagnosis, source_level: 리뷰(2021), summary_ko: '반복되는 중등도~중증 두통, 특히 한쪽/박동성이며 빛·소리 과민, 오심/구토가 동반되면 전조 없는 편두통을 의심', anchor_phrase: 'photophobia, phonophobia, nausea and/or vomiting', grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-34145431, pmid: '34145431', location: Aura, source_level: 리뷰(2021), summary_ko: 전조가 있는 사람의 90% 초과에서 시각 증상, anchor_phrase: 'In >90% of affected individuals, aura manifests visually', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-30587518, pmid: '30587518', location: 초록, source_level: SNNOOP10 리뷰(2019), summary_ko: '이차성 두통의 경고 징후 목록: 전신 증상(발열), 신경학적 결손, 갑작스러운 발병 등', anchor_phrase: systemic symptoms including fever, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-WEB-kdca_migraine, pmid: null, location: 진단 및 검사, source_level: 질병관리청 건강정보(대한두통학회 ICHD-3 한글판 참고), summary_ko: '무조짐편두통: 4~72시간, 편측·박동성·중등도 이상·일상 활동으로 악화 중 2가지 이상 + 구역/구토 또는 빛·소리 과민 중 1가지 이상', anchor_phrase: '편측 위치, 박동성 양상, 중등도 이상의 강도, 일상 신체 활동에 의해 악화되는 경향 중 최소 두 가지', grounding: verified_in_web_text, verification_url: 'https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6557'}
- {id: C6, source_id: SRC-WEB-kdca_migraine, pmid: null, location: 개요, source_level: 질병관리청 건강정보, summary_ko: '편두통 환자의 90%는 메스꺼움을, 50%는 구토를 경험', anchor_phrase: '편두통 환자의 90%는 메스꺼움을, 50%는 구토를 경험합니다', grounding: verified_in_web_text, verification_url: 'https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6557'}
- {id: C7, source_id: SRC-WEB-kdca_migraine, pmid: null, location: 개요, source_level: 질병관리청 건강정보, summary_ko: 조짐은 번쩍임·검은 점 같은 시각 조짐이 가장 흔함, anchor_phrase: 번쩍이게 보이거나 까만 점이 보이는 시각 조짐이 가장 흔하고, grounding: verified_in_web_text, verification_url: 'https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6557'}
- {id: C8, source_id: SRC-WEB-kdca_migraine, pmid: null, location: 진단 및 검사, source_level: 질병관리청 건강정보, summary_ko: '뇌출혈·뇌수막염 등과 구분하기 위해 필요 시 뇌 MRI/CT, 혈관 영상, 뇌척수액 검사를 시행', anchor_phrase: 뇌출혈 등의 뇌 질환과 편두통을 구분하기 위해 필요에 따라 뇌 MRI(또는 CT), grounding: verified_in_web_text, verification_url: 'https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6557'}
sources:
- {id: SRC-PMID-34145431, type: narrative_review, pmid: '34145431', pmcid: PMC8321897, doi: 10.1038/s41582-021-00509-5, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8321897/', year: 2021, citation: 'Eigenbrodt AK, Ashina H, Khan S, et al. Diagnosis and management of migraine in ten steps. Nat Rev Neurol. 2021;17(8):501-514.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-30587518, type: narrative_review, pmid: '30587518', pmcid: PMC6340385, doi: 10.1212/WNL.0000000000006697, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6340385/', year: 2019, citation: 'Do TP, Remmers A, Schytz HW, et al. Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list. Neurology. 2019;92(3):134-144.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-WEB-kdca_migraine, type: reference_text, pmid: null, pmcid: null, doi: null, url: 'https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6557', year: 2024, citation: '질병관리청 국가건강정보포털. 편두통. 등록 2024-07-30, 업데이트 2026-10-06. 대한두통학회 한글판 국제두통질환분류 3판(2018)·두통학 3판(2020)을 참고문헌으로 표기.', license: 공공기관 건강정보 페이지 — 재사용 조건 미확인(요약+링크만), reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: B
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [편두통의 정확한 통증 위치(영역) 근거는 '한쪽'뿐 — 영역 매핑은 possible/수동 확인, ICHD-3 기준 원문(PMID 29368949) 미검토, 한국 두통학회 지침 미확인, '한국 자료는 질병관리청 건강정보 페이지(대한두통학회 번역 ICHD-3 참고) — 대한두통학회 진료지침 원문(2판 PDF 2009, 삽화 예방 2019)은 이번 세션에서 본문 접근 불가']
---

# 편두통 (Migraine) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 관자놀이(측두부) (`head_temporal`) | possible | C1 |
| 이마 (`head_frontal`) | possible | C1 |

통증 양상 후보: 욱신/박동성(C1)

## 2. 증상·소견 (출처 근거)
- 4–72시간 지속되는 반복성 두통 발작; 한쪽 위치·박동성·중등도~중증·일상 활동으로 악화되는 양상이 전형 *[C1, C5]*

**동반 증상 후보**: 빛 과민 [C2], 소리 과민 [C2], 오심·구토 [C2, C6], 전조(대부분 시각) [C3, C7]

**레드플래그(응급 안내 후보)**
- 갑작스러운 벼락 두통·신경학적 결손·발열+목경직 등은 편두통으로 가정하지 말고 응급 규칙 우선 *[C4]* → 규칙 RF-HEADACHE-THUNDERCLAP

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 진찰·병력으로 진단(경고 징후 없으면 영상 불필요 — 의료진 판단)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 편두통은 4–72시간 지속되는 반복성 두통 발작; 전형 특징은 한쪽 위치, 박동성, 중등도~중증 강도, 일상 신체활동으로 악화 | SRC-PMID-34145431 — Step 1/Diagnosis | 리뷰(2021) | verified_in_fulltext |
| C2 | 반복되는 중등도~중증 두통, 특히 한쪽/박동성이며 빛·소리 과민, 오심/구토가 동반되면 전조 없는 편두통을 의심 | SRC-PMID-34145431 — Diagnosis | 리뷰(2021) | verified_in_fulltext |
| C3 | 전조가 있는 사람의 90% 초과에서 시각 증상 | SRC-PMID-34145431 — Aura | 리뷰(2021) | verified_in_fulltext |
| C4 | 이차성 두통의 경고 징후 목록: 전신 증상(발열), 신경학적 결손, 갑작스러운 발병 등 | SRC-PMID-30587518 — 초록 | SNNOOP10 리뷰(2019) | verified_in_fulltext |
| C5 | 무조짐편두통: 4~72시간, 편측·박동성·중등도 이상·일상 활동으로 악화 중 2가지 이상 + 구역/구토 또는 빛·소리 과민 중 1가지 이상 | SRC-WEB-kdca_migraine — 진단 및 검사 | 질병관리청 건강정보(대한두통학회 ICHD-3 한글판 참고) | verified_in_web_text |
| C6 | 편두통 환자의 90%는 메스꺼움을, 50%는 구토를 경험 | SRC-WEB-kdca_migraine — 개요 | 질병관리청 건강정보 | verified_in_web_text |
| C7 | 조짐은 번쩍임·검은 점 같은 시각 조짐이 가장 흔함 | SRC-WEB-kdca_migraine — 개요 | 질병관리청 건강정보 | verified_in_web_text |
| C8 | 뇌출혈·뇌수막염 등과 구분하기 위해 필요 시 뇌 MRI/CT, 혈관 영상, 뇌척수액 검사를 시행 | SRC-WEB-kdca_migraine — 진단 및 검사 | 질병관리청 건강정보 | verified_in_web_text |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 신경과, 가정의학과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-34145431 · PMID 34145431 · PMC8321897 | narrative_review | 2021 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-30587518 · PMID 30587518 · PMC6340385 | narrative_review | 2019 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-WEB-kdca_migraine · PMID None | reference_text | 2024 | 공공기관 건강정보 페이지 — 재사용 조건 미확인(요약+링크만) | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] 편두통의 정확한 통증 위치(영역) 근거는 '한쪽'뿐 — 영역 매핑은 possible/수동 확인
- [ ] ICHD-3 기준 원문(PMID 29368949) 미검토
- [ ] 한국 두통학회 지침 미확인
- [ ] 한국 자료는 질병관리청 건강정보 페이지(대한두통학회 번역 ICHD-3 참고) — 대한두통학회 진료지침 원문(2판 PDF 2009, 삽화 예방 2019)은 이번 세션에서 본문 접근 불가
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
