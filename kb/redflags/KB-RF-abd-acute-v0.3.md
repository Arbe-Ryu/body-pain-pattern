---
kb_id: KB-RF-abd-acute
rule_id: RF-ABD-ACUTE
kb_version: 0.3.0
doc_type: red_flag_rule
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [응급의학과, 일반외과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안)
language: ko
rule_type: deterministic
name_ko: 급성복증(응급 복통) 규칙
applies_to_regions: [abd9_right_hypochondriac, abd9_epigastric, abd9_left_hypochondriac, abd9_right_iliac, abd9_left_iliac, abd_diffuse, abd9_umbilical, groin]
trigger:
  logic: ANY
  note: 복부 영역 지정은 앱의 9분할 id를 사용. 조합은 TBD_physician.
  conditions:
  - id: T1
    all:
    - region_in: [abd_diffuse, abd9_right_iliac, abd9_left_iliac, abd9_right_hypochondriac, abd9_left_hypochondriac, abd9_epigastric, abd9_umbilical]
    - symptom_any: [peritonitis_signs, shock_signs]
    claims: [C1]
  - id: T2
    all:
    - region_in: [abd_diffuse, abd9_umbilical, abd9_epigastric]
    - symptom_all: [nausea_vomiting, abdominal_distension, constipation]
    claims: [C2]
  - id: T3
    all:
    - region_in: [abd9_right_hypochondriac, abd9_epigastric]
    - symptom_all: [fever]
    - quality_in: [colicky, sudden_severe]
    claims: [C3, C4]
  - id: T4
    all:
    - region_in: [abd_diffuse, abd9_umbilical, abd9_epigastric]
    - quality_in: [sudden_severe]
    claims: [C5]
  - id: T5
    all:
    - region_in: [groin]
    - symptom_any: [groin_bulge]
    - symptom_any: [nausea_vomiting]
    claims: []
  - id: T6
    all:
    - symptom_any: [pulsatile_mass]
    - quality_in: [sudden_severe]
    claims: [C6]
output:
  screen: EMERGENCY_STOP
  message_id: MSG-RF-ABD-001
  draft_message_ko: 배가 매우 심하게 아프거나, 배가 딱딱하거나, 구토·열·어지러움이 함께 있으면 응급일 수 있습니다. 지금 응급실 진료를 받으세요. (문구 초안 — 의사 확정 전)
  message_status: draft_pending_physician_approval
  actions: [show_emergency_screen, offer_call_119, log_event]
  llm_override: forbidden
claims:
- {id: C1, source_id: SRC-PMID-3963537, pmid: '3963537', location: 초록, source_level: 진단 인자 분석(1985), summary_ko: 충수염 진단에 유용한 인자에 반발통 포함(국소 압통·백혈구 증가 등과 함께), anchor_phrase: migration of pain, grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-34217331, pmid: '34217331', location: 초록, source_level: 리뷰(2021), summary_ko: 소장 폐색은 외과적 응급; 전형 증상은 복통·구토·팽만·변비, anchor_phrase: Typical symptoms of small bowel obstruction are abdominal pa, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-34233488, pmid: '34233488', location: 초록, source_level: 리뷰(2021), summary_ko: '급성 담관염: 발열·쥐어짜는 상복부 통증·압통', anchor_phrase: 'fever, colicky upper abdominal pain, and tenderness', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-34023065, pmid: '34023065', location: 초록, source_level: 리뷰(2021), summary_ko: 담관염은 신속한 인지·치료가 필요한 소화기 응급질환, anchor_phrase: Cholangitis is a GI emergency requiring prompt recognition a, grounding: verified_in_abstract, verification_url: null}
- {id: C5, source_id: SRC-PMID-28794797, pmid: '28794797', location: 초록, source_level: '리뷰(2017, WSES)', summary_ko: 진찰 소견에 비해 극심한 복통은 반증될 때까지 급성 장간막 허혈로 간주, anchor_phrase: Severe abdominal pain out of proportion to physical examinat, grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-37576107, pmid: '37576107', location: 초록, source_level: 리뷰(2023), summary_ko: '증상 있는 AAA는 막연한 복부·허리통증, 박동성 덩어리 호소 가능', anchor_phrase: diffuse nonspecific abdominal and/or lower back pain, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-3963537, type: primary_study, pmid: '3963537', pmcid: null, doi: 10.1016/s0196-0644(86)80993-3, url: 'https://pubmed.ncbi.nlm.nih.gov/3963537/', year: 1986, citation: 'Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557-64.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-34217331, type: guideline, pmid: '34217331', pmcid: PMC8254282, doi: 10.1186/s13017-021-00379-8, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8254282/', year: 2021, citation: 'Amara Y, Leppaniemi A, Catena F, et al. Diagnosis and management of small bowel obstruction in virgin abdomen: a WSES position paper. World J Emerg Surg. 2021;16(1):36.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-34233488, type: narrative_review, pmid: '34233488', pmcid: PMC9327751, doi: 10.1259/bjr.20210417, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9327751/', year: 2021, citation: 'Pötter-Lang S, Ba-Ssalamah A, Bastati N, et al. Modern imaging of cholangitis. Br J Radiol. 2021;94(1125):20210417.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-34023065, type: guideline, pmid: '34023065', pmcid: null, doi: 10.1016/j.gie.2020.12.032, url: 'https://pubmed.ncbi.nlm.nih.gov/34023065/', year: 2021, citation: 'Buxbaum JL, Buitrago C, Lee A, et al. ASGE guideline on the management of cholangitis. Gastrointest Endosc. 2021;94(2):207-221.e14.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-28794797, type: guideline, pmid: '28794797', pmcid: PMC5545843, doi: 10.1186/s13017-017-0150-5, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5545843/', year: 2017, citation: 'Bala M, Kashuk J, Moore EE, et al. Acute mesenteric ischemia: guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2017;12:38.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-37576107, type: narrative_review, pmid: '37576107', pmcid: PMC10416641, doi: 10.3389/fcvm.2023.1199804, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10416641/', year: 2023, citation: 'Lin J, Chen S, Yao Y, et al. Status of diagnosis and therapy of abdominal aortic aneurysms. Front Cardiovasc Med. 2023;10:1199804.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: NCBI E-utilities, retrieved_on: '2026-11-27'}
evidence_tier_app: B
safety: {sensitivity_first: true, llm_override: forbidden}
open_questions: [T5(감돈 탈장)는 근거 문장 미확보 — 의사 판단, '복막자극 징후는 사용자가 스스로 판단하기 어려움 — UI 질문 문구 필요(예: 기침/걸을 때 악화?)', C1 anchor는 통증 이동 문구라 '반발통' 직접 근거가 아님 — 원문 재확인 필요, 임신 가능 여성은 RF-PELVIS-PREGNANCY 병행]
---

# 레드플래그 규칙 RF-ABD-ACUTE — 급성복증(응급 복통) 규칙 (초안)

> ⚠️ **의사 검수 전 초안 — 배포 불가.** 트리거 조건·임계값은 응급의학과 등 자문의사가 확정합니다. 이 문서의 조건은 *출처에 있는 사실을 규칙 구조로 옮긴 후보*입니다.

## 1. 목적
복부 통증에서 복막염·장폐색·장간막허혈·담관염·복부대동맥류 파열 같은 응급 상태를 가능성이 있을 때 먼저 안내한다.

## 2. 트리거(결정론적, 민감도 우선)
```yaml
logic: ANY
note: 복부 영역 지정은 앱의 9분할 id를 사용. 조합은 TBD_physician.
conditions:
- id: T1
  all:
  - region_in: [abd_diffuse, abd9_right_iliac, abd9_left_iliac, abd9_right_hypochondriac, abd9_left_hypochondriac, abd9_epigastric, abd9_umbilical]
  - symptom_any: [peritonitis_signs, shock_signs]
  claims: [C1]
- id: T2
  all:
  - region_in: [abd_diffuse, abd9_umbilical, abd9_epigastric]
  - symptom_all: [nausea_vomiting, abdominal_distension, constipation]
  claims: [C2]
- id: T3
  all:
  - region_in: [abd9_right_hypochondriac, abd9_epigastric]
  - symptom_all: [fever]
  - quality_in: [colicky, sudden_severe]
  claims: [C3, C4]
- id: T4
  all:
  - region_in: [abd_diffuse, abd9_umbilical, abd9_epigastric]
  - quality_in: [sudden_severe]
  claims: [C5]
- id: T5
  all:
  - region_in: [groin]
  - symptom_any: [groin_bulge]
  - symptom_any: [nausea_vomiting]
  claims: []
- id: T6
  all:
  - symptom_any: [pulsatile_mass]
  - quality_in: [sudden_severe]
  claims: [C6]
```

## 3. 근거 (claims)
| claim_id | 요약 | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 충수염 진단에 유용한 인자에 반발통 포함(국소 압통·백혈구 증가 등과 함께) | SRC-PMID-3963537 — 초록 | 진단 인자 분석(1985) | verified_in_abstract |
| C2 | 소장 폐색은 외과적 응급; 전형 증상은 복통·구토·팽만·변비 | SRC-PMID-34217331 — 초록 | 리뷰(2021) | verified_in_fulltext |
| C3 | 급성 담관염: 발열·쥐어짜는 상복부 통증·압통 | SRC-PMID-34233488 — 초록 | 리뷰(2021) | verified_in_fulltext |
| C4 | 담관염은 신속한 인지·치료가 필요한 소화기 응급질환 | SRC-PMID-34023065 — 초록 | 리뷰(2021) | verified_in_abstract |
| C5 | 진찰 소견에 비해 극심한 복통은 반증될 때까지 급성 장간막 허혈로 간주 | SRC-PMID-28794797 — 초록 | 리뷰(2017, WSES) | verified_in_fulltext |
| C6 | 증상 있는 AAA는 막연한 복부·허리통증, 박동성 덩어리 호소 가능 | SRC-PMID-37576107 — 초록 | 리뷰(2023) | verified_in_fulltext |

## 4. 출력
- 화면: EMERGENCY_STOP · 고정 문구 ID `MSG-RF-ABD-001` (생성형 아님)
- 문구 초안(미승인): 배가 매우 심하게 아프거나, 배가 딱딱하거나, 구토·열·어지러움이 함께 있으면 응급일 수 있습니다. 지금 응급실 진료를 받으세요. (문구 초안 — 의사 확정 전)
- 동작: show_emergency_screen, offer_call_119, log_event
- LLM 개입: 금지

## 5. 미해결 (확인 필요)
- [ ] T5(감돈 탈장)는 근거 문장 미확보 — 의사 판단
- [ ] 복막자극 징후는 사용자가 스스로 판단하기 어려움 — UI 질문 문구 필요(예: 기침/걸을 때 악화?)
- [ ] C1 anchor는 통증 이동 문구라 '반발통' 직접 근거가 아님 — 원문 재확인 필요
- [ ] 임신 가능 여성은 RF-PELVIS-PREGNANCY 병행
- [ ] gold vignette 세트(의사 작성)로 회귀 테스트
- [ ] 국내 응급 체계(119) 문구 확정
