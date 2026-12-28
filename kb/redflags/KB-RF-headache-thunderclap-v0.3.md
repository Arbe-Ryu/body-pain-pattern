---
kb_id: KB-RF-headache-thunderclap
rule_id: RF-HEADACHE-THUNDERCLAP
kb_version: 0.3.0
doc_type: red_flag_rule
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [응급의학과, 신경과, 신경외과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안)
language: ko
rule_type: deterministic
name_ko: 벼락두통·뇌수막염 징후 규칙
applies_to_regions: [head_frontal, head_temporal, head_vertex, head_occipital, head_global, neck_posterior]
trigger:
  logic: ANY
  note: '''1분 내 최고 강도'' 같은 시간 기준은 신경과·응급의학과 확정(TBD_physician).'
  conditions:
  - id: T1
    all:
    - region_in: [head_frontal, head_temporal, head_vertex, head_occipital, head_global]
    - quality_in: [sudden_severe]
    claims: [C1, C2, C6]
  - id: T2
    all:
    - symptom_any: [headache]
    - symptom_any: [fever]
    - symptom_any: [neck_stiffness, altered_consciousness]
    claims: [C3, C4, C5]
  - id: T3
    all:
    - symptom_any: [headache]
    - symptom_any: [focal_neuro_deficit, altered_consciousness, seizure]
    claims: [C2]
output:
  screen: EMERGENCY_STOP
  message_id: MSG-RF-HEAD-001
  draft_message_ko: 갑자기 시작된 극심한 두통, 또는 열·목 뻣뻣함·의식 변화·팔다리 이상이 함께 있는 두통은 응급일 수 있습니다. 지금 응급실로 가세요. (문구 초안 — 의사 확정 전)
  message_status: draft_pending_physician_approval
  actions: [show_emergency_screen, offer_call_119, log_event]
  llm_override: forbidden
claims:
- {id: C1, source_id: SRC-PMID-30881537, pmid: '30881537', location: Clinical, source_level: 리뷰(2019), summary_ko: SAH 두통은 갑작스럽고 심하며 '생애 최악의 두통'으로 표현, anchor_phrase: 'sudden, severe headache often described as the worst of the patient', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-30587518, pmid: '30587518', location: 초록, source_level: SNNOOP10 리뷰(2019), summary_ko: '이차성 두통 경고: 갑작스러운 발병, 신경학적 결손(의식 저하 포함)', anchor_phrase: sudden or abrupt onset, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-30587518, pmid: '30587518', location: 초록, source_level: SNNOOP10 리뷰(2019), summary_ko: 경고 징후에 전신 증상(발열) 포함, anchor_phrase: systemic symptoms including fever, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-15509818, pmid: '15509818', location: 초록, source_level: 코호트(NEJM 2004), summary_ko: 세균성 수막염 환자 거의 모두 두통·발열·목경직·의식 변화 중 2개 이상, anchor_phrase: 'almost all present with at least two of the four symptoms of headache, fever, neck stiffness, and altered mental status', grounding: verified_in_abstract, verification_url: null}
- {id: C5, source_id: SRC-PMID-32524581, pmid: '32524581', location: Background, source_level: Cochrane 고찰(2020), summary_ko: '급성 수막염은 응급질환, 치료 지연은 중대한 결과', anchor_phrase: Delay in treatment can lead to serious outcomes, grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-29526058, pmid: '29526058', location: Diagnosis, source_level: '대한신경외과학회 진료지침(2018), class I LOE B', summary_ko: '갑자기 발생한 심한 두통에서는 지주막하출혈 의심, CT 후 필요 시 요추천자', anchor_phrase: A high level of suspicion for aSAH should exist in patients with acute onset of severe headache, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-30881537, type: narrative_review, pmid: '30881537', pmcid: PMC6404699, doi: 10.5811/westjem.2019.1.37352, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6404699/', year: 2019, citation: 'Marcolini E, Hine J. Approach to the Diagnosis and Management of Subarachnoid Hemorrhage. West J Emerg Med. 2019;20(2):203-211.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-30587518, type: narrative_review, pmid: '30587518', pmcid: PMC6340385, doi: 10.1212/WNL.0000000000006697, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6340385/', year: 2019, citation: 'Do TP, Remmers A, Schytz HW, et al. Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list. Neurology. 2019;92(3):134-144.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-15509818, type: primary_study, pmid: '15509818', pmcid: null, doi: 10.1056/NEJMoa040845, url: 'https://pubmed.ncbi.nlm.nih.gov/15509818/', year: 2004, citation: 'van de Beek D, de Gans J, Spanjaard L, et al. Clinical features and prognostic factors in adults with bacterial meningitis. N Engl J Med. 2004;351(18):1849-59.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-32524581, type: meta_analysis, pmid: '32524581', pmcid: PMC7386453, doi: 10.1002/14651858.CD012824.pub2, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7386453/', year: 2020, citation: 'Iguchi M, Noguchi Y, Yamamoto S, et al. Diagnostic test accuracy of jolt accentuation for headache in acute meningitis in the emergency setting. Cochrane Database Syst Rev. 2020;6(6):CD012824.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-37212182, type: guideline, pmid: '37212182', pmcid: null, doi: 10.1161/STR.0000000000000436, url: 'https://pubmed.ncbi.nlm.nih.gov/37212182/', year: 2023, citation: 'Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2023;54(7):e314-e370.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-29526058, type: guideline, pmid: '29526058', pmcid: PMC5853198, doi: 10.3340/jkns.2017.0404.005, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5853198/', year: 2018, citation: 'Cho WS, Kim JE, Park SQ, et al. Korean Clinical Practice Guidelines for Aneurysmal Subarachnoid Hemorrhage. J Korean Neurosurg Soc. 2018;61(2):127-166.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: NCBI E-utilities, retrieved_on: '2026-11-27'}
evidence_tier_app: B
safety: {sensitivity_first: true, llm_override: forbidden}
open_questions: [벼락두통 정의(1분 내 최고조) 문장 미확보 — SAH 리뷰 본문 재확인, 50세 이상 새 두통 등 SNNOOP10 나머지 항목을 오렌지 플래그(당일)로 둘지 의사 결정, 소아·영아 수막염은 범위 외]
---

# 레드플래그 규칙 RF-HEADACHE-THUNDERCLAP — 벼락두통·뇌수막염 징후 규칙 (초안)

> ⚠️ **의사 검수 전 초안 — 배포 불가.** 트리거 조건·임계값은 응급의학과 등 자문의사가 확정합니다. 이 문서의 조건은 *출처에 있는 사실을 규칙 구조로 옮긴 후보*입니다.

## 1. 목적
갑작스러운 극심한 두통(지주막하출혈 등), 발열·목경직 동반 두통(수막염), 신경학적 증상 동반 두통을 일반 두통 안내보다 먼저 응급으로 안내한다.

## 2. 트리거(결정론적, 민감도 우선)
```yaml
logic: ANY
note: '''1분 내 최고 강도'' 같은 시간 기준은 신경과·응급의학과 확정(TBD_physician).'
conditions:
- id: T1
  all:
  - region_in: [head_frontal, head_temporal, head_vertex, head_occipital, head_global]
  - quality_in: [sudden_severe]
  claims: [C1, C2, C6]
- id: T2
  all:
  - symptom_any: [headache]
  - symptom_any: [fever]
  - symptom_any: [neck_stiffness, altered_consciousness]
  claims: [C3, C4, C5]
- id: T3
  all:
  - symptom_any: [headache]
  - symptom_any: [focal_neuro_deficit, altered_consciousness, seizure]
  claims: [C2]
```

## 3. 근거 (claims)
| claim_id | 요약 | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | SAH 두통은 갑작스럽고 심하며 '생애 최악의 두통'으로 표현 | SRC-PMID-30881537 — Clinical | 리뷰(2019) | verified_in_fulltext |
| C2 | 이차성 두통 경고: 갑작스러운 발병, 신경학적 결손(의식 저하 포함) | SRC-PMID-30587518 — 초록 | SNNOOP10 리뷰(2019) | verified_in_fulltext |
| C3 | 경고 징후에 전신 증상(발열) 포함 | SRC-PMID-30587518 — 초록 | SNNOOP10 리뷰(2019) | verified_in_fulltext |
| C4 | 세균성 수막염 환자 거의 모두 두통·발열·목경직·의식 변화 중 2개 이상 | SRC-PMID-15509818 — 초록 | 코호트(NEJM 2004) | verified_in_abstract |
| C5 | 급성 수막염은 응급질환, 치료 지연은 중대한 결과 | SRC-PMID-32524581 — Background | Cochrane 고찰(2020) | verified_in_fulltext |
| C6 | 갑자기 발생한 심한 두통에서는 지주막하출혈 의심, CT 후 필요 시 요추천자 | SRC-PMID-29526058 — Diagnosis | 대한신경외과학회 진료지침(2018), class I LOE B | verified_in_fulltext |

## 4. 출력
- 화면: EMERGENCY_STOP · 고정 문구 ID `MSG-RF-HEAD-001` (생성형 아님)
- 문구 초안(미승인): 갑자기 시작된 극심한 두통, 또는 열·목 뻣뻣함·의식 변화·팔다리 이상이 함께 있는 두통은 응급일 수 있습니다. 지금 응급실로 가세요. (문구 초안 — 의사 확정 전)
- 동작: show_emergency_screen, offer_call_119, log_event
- LLM 개입: 금지

## 5. 미해결 (확인 필요)
- [ ] 벼락두통 정의(1분 내 최고조) 문장 미확보 — SAH 리뷰 본문 재확인
- [ ] 50세 이상 새 두통 등 SNNOOP10 나머지 항목을 오렌지 플래그(당일)로 둘지 의사 결정
- [ ] 소아·영아 수막염은 범위 외
- [ ] gold vignette 세트(의사 작성)로 회귀 테스트
- [ ] 국내 응급 체계(119) 문구 확정
