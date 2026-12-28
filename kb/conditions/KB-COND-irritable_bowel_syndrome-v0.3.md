---
kb_id: KB-COND-irritable_bowel_syndrome
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [소화기내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 과민성 대장 증후군
  name_en: Irritable bowel syndrome
  icd10_family: [K58]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: abd_diffuse
    role: possible
    claims: [C3]
    evidence: sourced
    layer: organ
  pain_quality: []
  referred_regions: []
features:
  pain_pattern:
  - text: 반복되는 복통·불편감이 배변 습관 변화와 연관되며 기질적 원인이 없는 상태로 정의
    claims: [C1]
    evidence: sourced
  associated_symptoms:
  - id: bowel_habit_change
    label_ko: 배변 습관 변화
    claims: [C1, C3]
    evidence: sourced
  red_flags:
  - text: 혈변·체중 감소·야간 증상·발열 등 알람 증상 → IBS로 보지 않고 진료 권고(근거 보강 필요)
    claims: [C4]
    rule_ids: [RF-ABD-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [의료진 진단(증상 기반 기준 + 필요 시 검사)]
recommendation:
  specialties: [소화기내과]
  urgency: routine
  urgency_ko: 일반
  urgency_claims: []
  urgency_status: proposed_unverified_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-27159638, pmid: '27159638', location: Brain and behaviour, source_level: Nat Rev Dis Primers 2016, summary_ko: IBS는 기질적 원인이 없을 때 배변 습관 변화와 연관된 반복적 복통·불편감으로 좁게 정의, anchor_phrase: recurrent abdominal pain and discomfort associated with altered bowel habits, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-33315591, pmid: '33315591', location: 초록, source_level: ACG 2021 지침, summary_ko: IBS는 매우 흔한 만성 질환으로 삶의 질을 크게 떨어뜨림, anchor_phrase: 'highly prevalent, chronic disorder that significantly reduces patients'' quality of life', grounding: verified_in_abstract, verification_url: null}
- {id: C3, source_id: SRC-PMID-29605976, pmid: '29605976', location: Introduction, source_level: 대한소화기기능성질환·운동학회 한국 IBS 지침(2017 개정), summary_ko: IBS의 특징은 배변 습관 변화를 동반한 반복성 복통(복통 부위는 특정되지 않음), anchor_phrase: The hallmark of IBS is recurrent abdominal pain accompanying a change in bowel habits, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-29605976, pmid: '29605976', location: Diagnosis, source_level: 한국 IBS 지침(2017 개정), summary_ko: 설명되지 않는 체중 감소·혈변·빈혈·최근 배변 습관 변화 같은 경보 징후가 있으면 다른 질환을 먼저 고려, anchor_phrase: 'unexplained weight loss, blood in the stool, anemia, and a recent change in bowel habits', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-27159638, type: narrative_review, pmid: '27159638', pmcid: PMC5001845, doi: 10.1038/nrdp.2016.14, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5001845/', year: 2016, citation: 'Enck P, Aziz Q, Barbara G, et al. Irritable bowel syndrome. Nat Rev Dis Primers. 2016;2:16014.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-33315591, type: guideline, pmid: '33315591', pmcid: null, doi: 10.14309/ajg.0000000000001036, url: 'https://pubmed.ncbi.nlm.nih.gov/33315591/', year: 2021, citation: 'Lacy BE, Pimentel M, Brenner DM, et al. ACG Clinical Guideline: Management of Irritable Bowel Syndrome. Am J Gastroenterol. 2021;116(1):17-44.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-33903147, type: guideline, pmid: '33903147', pmcid: null, doi: 10.1136/gutjnl-2021-324598, url: 'https://pubmed.ncbi.nlm.nih.gov/33903147/', year: 2021, citation: 'Vasant DH, Paine PA, Black CJ, et al. British Society of Gastroenterology guidelines on the management of irritable bowel syndrome. Gut. 2021;70(7):1214-1240.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-29605976, type: guideline, pmid: '29605976', pmcid: PMC5885719, doi: 10.5056/jnm17145, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5885719/', year: 2018, citation: 'Song KH, Jung HK, Kim HJ, et al. Clinical Practice Guidelines for Irritable Bowel Syndrome in Korea, 2017 Revised Edition. J Neurogastroenterol Motil. 2018;24(2):197-215.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: C
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [Rome IV 진단 기준 원문·알람 증상 근거 미확보, BSG 2021 본문 미검토(초록만), 'v3: C3은 복통 ''부위 미특정'' 문장 — abd_diffuse(복부 전체/위치 불분명) 연결은 이 의미로만 사용']
---

# 과민성 대장 증후군 (Irritable bowel syndrome) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 복부 전체/위치 불분명 (`abd_diffuse`) | possible | C3 |

## 2. 증상·소견 (출처 근거)
- 반복되는 복통·불편감이 배변 습관 변화와 연관되며 기질적 원인이 없는 상태로 정의 *[C1]*

**동반 증상 후보**: 배변 습관 변화 [C1, C3]

**레드플래그(응급 안내 후보)**
- 혈변·체중 감소·야간 증상·발열 등 알람 증상 → IBS로 보지 않고 진료 권고(근거 보강 필요) *[C4]* → 규칙 RF-ABD-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 의료진 진단(증상 기반 기준 + 필요 시 검사)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | IBS는 기질적 원인이 없을 때 배변 습관 변화와 연관된 반복적 복통·불편감으로 좁게 정의 | SRC-PMID-27159638 — Brain and behaviour | Nat Rev Dis Primers 2016 | verified_in_fulltext |
| C2 | IBS는 매우 흔한 만성 질환으로 삶의 질을 크게 떨어뜨림 | SRC-PMID-33315591 — 초록 | ACG 2021 지침 | verified_in_abstract |
| C3 | IBS의 특징은 배변 습관 변화를 동반한 반복성 복통(복통 부위는 특정되지 않음) | SRC-PMID-29605976 — Introduction | 대한소화기기능성질환·운동학회 한국 IBS 지침(2017 개정) | verified_in_fulltext |
| C4 | 설명되지 않는 체중 감소·혈변·빈혈·최근 배변 습관 변화 같은 경보 징후가 있으면 다른 질환을 먼저 고려 | SRC-PMID-29605976 — Diagnosis | 한국 IBS 지침(2017 개정) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 소화기내과
- 긴급도(제안): **일반** — 상태: proposed_unverified_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-27159638 · PMID 27159638 · PMC5001845 | narrative_review | 2016 | PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인 | summary_and_link_only |
| SRC-PMID-33315591 · PMID 33315591 | guideline | 2021 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-33903147 · PMID 33903147 | guideline | 2021 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-29605976 · PMID 29605976 · PMC5885719 | guideline | 2018 | CC BY-NC-4.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] Rome IV 진단 기준 원문·알람 증상 근거 미확보
- [ ] BSG 2021 본문 미검토(초록만)
- [ ] v3: C3은 복통 '부위 미특정' 문장 — abd_diffuse(복부 전체/위치 불분명) 연결은 이 의미로만 사용
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
