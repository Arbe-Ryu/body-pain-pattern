---
kb_id: KB-RF-chest-acute
rule_id: RF-CHEST-ACUTE
kb_version: 0.3.0
doc_type: red_flag_rule
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [응급의학과, 순환기내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안)
language: ko
rule_type: deterministic
name_ko: 급성 가슴통증 응급 규칙
applies_to_regions: [chest_retrosternal, chest_left, chest_right, chest_lateral, chest_upper_back]
trigger:
  logic: ANY
  note: 임계값(통증 강도·연령·지속시간)은 응급의학과 확정 전까지 TBD_physician. 현재는 보수적(해당 시 발동).
  conditions:
  - id: T1
    all:
    - region_in: [chest_retrosternal, chest_left, chest_right]
    - quality_in: [pressure]
    claims: [C1, C2, C8]
  - id: T2
    all:
    - region_in: [chest_retrosternal, chest_left, chest_right, chest_lateral, chest_upper_back]
    - symptom_any: [diaphoresis, dyspnea, syncope, radiation_arm_jaw, nausea_vomiting]
    claims: [C1, C2, C3, C8, C9]
  - id: T3
    all:
    - region_in: [chest_retrosternal, chest_upper_back]
    - quality_in: [tearing, sudden_severe]
    claims: [C4, C5]
  - id: T4
    all:
    - region_in: [chest_lateral, chest_left, chest_right]
    - symptom_any: [dyspnea]
    - {onset: sudden}
    claims: [C6, C7]
  - id: T5
    all:
    - region_in: [chest_retrosternal, chest_left, chest_right, chest_lateral]
    - symptom_any: [limb_swelling, calf_tenderness]
    claims: [C7]
output:
  screen: EMERGENCY_STOP
  message_id: MSG-RF-CHEST-001
  draft_message_ko: 가슴 통증은 응급 상황일 수 있습니다. 지금 바로 119에 연락하거나 가까운 응급실로 가세요. 스스로 운전하지 마세요. (문구 초안 — 의사·법무 확정 전)
  message_status: draft_pending_physician_approval
  actions: [show_emergency_screen, hide_condition_list, offer_call_119, log_event]
  llm_override: forbidden
claims:
- {id: C1, source_id: SRC-PMID-34709879, pmid: '34709879', location: 'Setting Considerations, Rec 2 (COR 1, LOE C-LD)', source_level: AHA/ACC 2021 권고(공식 슬라이드), summary_ko: '진료실에서 ACS 등 생명 위협 원인이 의심되는 급성 가슴통증은 응급실로 긴급 이송, 가급적 EMS', anchor_phrase: 'should be transported urgently to the ED, ideally by EMS', grounding: verified_in_web_text, verification_url: 'https://professional.heart.org/en/-/media/PHD-Files-2/Science-News/2/2021/2021-Chest-Pain-Guideline-Slide-Set-PDF-102821.pdf'}
- {id: C2, source_id: SRC-PMID-34709879, pmid: '34709879', location: 'Table 3, associated symptoms', source_level: AHA/ACC 2021 표, summary_ko: '허혈과 흔히 동반: 호흡곤란, 두근거림, 식은땀, 어지러움, 전실신/실신, 상복부 통증, 오심·구토', anchor_phrase: 'Common symptoms associated with myocardial ischemia include, but are not limited to, dyspnea, palpitations, diaphoresis, lightheadedness, presyncope or syncope, upper abdominal pain, or heartburn unrelated to meals and nausea or vomiting', grounding: verified_in_web_text, verification_url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029'}
- {id: C3, source_id: SRC-PMID-37904413, pmid: '37904413', location: Clinical evaluation, source_level: 리뷰(2023), summary_ko: STEMI의 흔한 증상에 왼팔·목·턱 방사통 포함, anchor_phrase: 'radiation of pain to the left arm, neck, or jaw', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-38983974, pmid: '38983974', location: Clinical symptoms specific for AD, source_level: 리뷰(2024), summary_ko: 찢어지는/째지는 통증은 대동맥박리 양성우도비 10.8로 보고, anchor_phrase: tearing or ripping pain (+LR 10.8), grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-38983974, pmid: '38983974', location: Clinical symptoms specific for AD, source_level: 리뷰(2024), summary_ko: 갑작스러운 발병(+LR 2.6)도 의심 단서, anchor_phrase: Sudden onset pain (+LR 2.6), grounding: verified_in_fulltext, verification_url: null}
- {id: C6, source_id: SRC-PMID-40374117, pmid: '40374117', location: Types and characteristics, source_level: 리뷰(2025), summary_ko: 기흉은 갑작스러운 가슴통증/숨참으로 나타남, anchor_phrase: usually present with a sudden-onset chest pain and/or breathlessness, grounding: verified_in_fulltext, verification_url: null}
- {id: C7, source_id: SRC-PMID-37207830, pmid: '37207830', location: 초록, source_level: 리뷰(2023), summary_ko: 폐색전증은 비특이적 증상으로 나타날 수 있고 치료 지연은 치명적일 수 있음, anchor_phrase: A delay in treatment can be fatal, grounding: verified_in_fulltext, verification_url: null}
- {id: C8, source_id: SRC-WEB-kjm_chest_pain_2023, pmid: null, location: 우선순위에 따른 급성 흉통의 감별 진단, source_level: 대한내과학회지 리뷰(2023), summary_ko: '즉시 진단·치료가 없으면 생명을 위협하는 초응급 질환: 급성 심근경색증, 대동맥박리, 폐색전증을 우선 감별', anchor_phrase: '대표적인 질환으로는 급성 심근경색증(myocardial infarction), 대동맥 박리(aortic dissection), 폐동맥 색전(pulmonary embolism) 등이 있다', grounding: verified_in_web_text, verification_url: 'https://ekjm.org/journal/view.php?number=25842&viewtype=pubreader'}
- {id: C9, source_id: SRC-PMID-34709879, pmid: '34709879', location: 'Setting Considerations, Rec 3 (COR 1, LOE C-LD)', source_level: AHA/ACC 2021 권고(공식 슬라이드), summary_ko: 급성 가슴통증은 장소와 무관하게 도착 10분 이내 심전도 획득·STEMI 판독, anchor_phrase: an ECG should be acquired and reviewed for STEMI within 10 minutes of arrival, grounding: verified_in_web_text, verification_url: 'https://professional.heart.org/en/-/media/PHD-Files-2/Science-News/2/2021/2021-Chest-Pain-Guideline-Slide-Set-PDF-102821.pdf'}
sources:
- {id: SRC-PMID-34709879, type: guideline, pmid: '34709879', pmcid: null, doi: 10.1161/CIR.0000000000001029, url: 'https://pubmed.ncbi.nlm.nih.gov/34709879/', year: 2021, citation: 'Gulati M, Levy PD, Mukherjee D, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2021;144(22):e368-e454.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-39308022, type: meta_analysis, pmid: '39308022', pmcid: PMC11834805, doi: 10.1080/02813432.2024.2406266, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11834805/', year: 2025, citation: 'Raat W, Nees L, Vaes B. Diagnostic accuracy of signs and symptoms in acute coronary syndrome and acute myocardial infarction. Scand J Prim Health Care. 2025;43(1):111-119.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-37904413, type: narrative_review, pmid: '37904413', pmcid: PMC10615529, doi: 10.1097/MD.0000000000035687, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10615529/', year: 2023, citation: 'Elendu C, Amaechi DC, Elendu TC, et al. Comprehensive review of ST-segment elevation myocardial infarction: Understanding pathophysiology, diagnostic strategies, and current treatment approaches. Medicine (Baltimore). 2023;102(43):e35687.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-38983974, type: narrative_review, pmid: '38983974', pmcid: PMC11231041, doi: 10.1002/emp2.13225, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11231041/', year: 2024, citation: 'Briggs B, Cline D. Diagnosing aortic dissection: A review of this elusive, lethal diagnosis. J Am Coll Emerg Physicians Open. 2024;5(4):e13225.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-40374117, type: narrative_review, pmid: '40374117', pmcid: PMC12159893, doi: 10.1016/j.clinme.2025.100327, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12159893/', year: 2025, citation: 'Iqbal B, Hallifax R, Rahman NM. Pneumothorax: An update on clinical spectrum, diagnosis and management. Clin Med (Lond). 2025;25(3):100327.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-37207830, type: narrative_review, pmid: '37207830', pmcid: PMC10568061, doi: 10.1016/j.ihj.2023.05.007, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10568061/', year: 2023, citation: 'Khandait H, Harkut P, Khandait V, et al. Acute pulmonary embolism: Diagnosis and management. Indian Heart J. 2023;75(5):335-342.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-WEB-kjm_chest_pain_2023, type: narrative_review, pmid: null, pmcid: null, doi: null, url: 'https://ekjm.org/journal/view.php?number=25842&viewtype=pubreader', year: 2023, citation: '이승헌, 김민철, 심두선, 홍영준, 김주한, 안영근, 정명호. 급성 흉통의 평가 및 감별 진단. Korean J Med. 2023;98(3):125-131.', license: 저널 라이선스 미확인 — 요약+링크만, reuse: summary_and_link_only}
retrieval: {tool: NCBI E-utilities, retrieved_on: '2026-11-27'}
evidence_tier_app: A
safety: {sensitivity_first: true, llm_override: forbidden}
open_questions: [★ 가장 중요한 규칙 — 응급의학과·순환기내과 확정 필수, 임계값(강도·연령·위험인자)과 '모든 가슴통증에 발동' 여부(과다 경고 vs 놓침) 정책 결정 필요, T5(가슴통증+다리 부종)는 근거가 간접적 — 의사 판단, 여성·당뇨·고령 비전형 증상 처리 미정, C1·C2·C9는 공개 웹 본문으로 대조 완료(verified_in_web_text) — 원문 PDF 최종 대조는 검수 시 수행, AHA 권고 Rec 2는 '진료실' 상황 — 앱(원격 사용자) 상황에 그대로 적용할 수 있는지 의사 판단 필요]
---

# 레드플래그 규칙 RF-CHEST-ACUTE — 급성 가슴통증 응급 규칙 (초안)

> ⚠️ **의사 검수 전 초안 — 배포 불가.** 트리거 조건·임계값은 응급의학과 등 자문의사가 확정합니다. 이 문서의 조건은 *출처에 있는 사실을 규칙 구조로 옮긴 후보*입니다.

## 1. 목적
가슴 영역 통증에서 급성관상동맥증후군·대동맥박리·폐색전증·긴장성 기흉 등 치명적 원인 가능성을 놓치지 않기 위해, 다른 모든 상태 안내보다 먼저 응급 안내를 띄운다(민감도 우선).

## 2. 트리거(결정론적, 민감도 우선)
```yaml
logic: ANY
note: 임계값(통증 강도·연령·지속시간)은 응급의학과 확정 전까지 TBD_physician. 현재는 보수적(해당 시 발동).
conditions:
- id: T1
  all:
  - region_in: [chest_retrosternal, chest_left, chest_right]
  - quality_in: [pressure]
  claims: [C1, C2, C8]
- id: T2
  all:
  - region_in: [chest_retrosternal, chest_left, chest_right, chest_lateral, chest_upper_back]
  - symptom_any: [diaphoresis, dyspnea, syncope, radiation_arm_jaw, nausea_vomiting]
  claims: [C1, C2, C3, C8, C9]
- id: T3
  all:
  - region_in: [chest_retrosternal, chest_upper_back]
  - quality_in: [tearing, sudden_severe]
  claims: [C4, C5]
- id: T4
  all:
  - region_in: [chest_lateral, chest_left, chest_right]
  - symptom_any: [dyspnea]
  - {onset: sudden}
  claims: [C6, C7]
- id: T5
  all:
  - region_in: [chest_retrosternal, chest_left, chest_right, chest_lateral]
  - symptom_any: [limb_swelling, calf_tenderness]
  claims: [C7]
```

## 3. 근거 (claims)
| claim_id | 요약 | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 진료실에서 ACS 등 생명 위협 원인이 의심되는 급성 가슴통증은 응급실로 긴급 이송, 가급적 EMS | SRC-PMID-34709879 — Setting Considerations, Rec 2 (COR 1, LOE C-LD) | AHA/ACC 2021 권고(공식 슬라이드) | verified_in_web_text |
| C2 | 허혈과 흔히 동반: 호흡곤란, 두근거림, 식은땀, 어지러움, 전실신/실신, 상복부 통증, 오심·구토 | SRC-PMID-34709879 — Table 3, associated symptoms | AHA/ACC 2021 표 | verified_in_web_text |
| C3 | STEMI의 흔한 증상에 왼팔·목·턱 방사통 포함 | SRC-PMID-37904413 — Clinical evaluation | 리뷰(2023) | verified_in_fulltext |
| C4 | 찢어지는/째지는 통증은 대동맥박리 양성우도비 10.8로 보고 | SRC-PMID-38983974 — Clinical symptoms specific for AD | 리뷰(2024) | verified_in_fulltext |
| C5 | 갑작스러운 발병(+LR 2.6)도 의심 단서 | SRC-PMID-38983974 — Clinical symptoms specific for AD | 리뷰(2024) | verified_in_fulltext |
| C6 | 기흉은 갑작스러운 가슴통증/숨참으로 나타남 | SRC-PMID-40374117 — Types and characteristics | 리뷰(2025) | verified_in_fulltext |
| C7 | 폐색전증은 비특이적 증상으로 나타날 수 있고 치료 지연은 치명적일 수 있음 | SRC-PMID-37207830 — 초록 | 리뷰(2023) | verified_in_fulltext |
| C8 | 즉시 진단·치료가 없으면 생명을 위협하는 초응급 질환: 급성 심근경색증, 대동맥박리, 폐색전증을 우선 감별 | SRC-WEB-kjm_chest_pain_2023 — 우선순위에 따른 급성 흉통의 감별 진단 | 대한내과학회지 리뷰(2023) | verified_in_web_text |
| C9 | 급성 가슴통증은 장소와 무관하게 도착 10분 이내 심전도 획득·STEMI 판독 | SRC-PMID-34709879 — Setting Considerations, Rec 3 (COR 1, LOE C-LD) | AHA/ACC 2021 권고(공식 슬라이드) | verified_in_web_text |

## 4. 출력
- 화면: EMERGENCY_STOP · 고정 문구 ID `MSG-RF-CHEST-001` (생성형 아님)
- 문구 초안(미승인): 가슴 통증은 응급 상황일 수 있습니다. 지금 바로 119에 연락하거나 가까운 응급실로 가세요. 스스로 운전하지 마세요. (문구 초안 — 의사·법무 확정 전)
- 동작: show_emergency_screen, hide_condition_list, offer_call_119, log_event
- LLM 개입: 금지

## 5. 미해결 (확인 필요)
- [ ] ★ 가장 중요한 규칙 — 응급의학과·순환기내과 확정 필수
- [ ] 임계값(강도·연령·위험인자)과 '모든 가슴통증에 발동' 여부(과다 경고 vs 놓침) 정책 결정 필요
- [ ] T5(가슴통증+다리 부종)는 근거가 간접적 — 의사 판단
- [ ] 여성·당뇨·고령 비전형 증상 처리 미정
- [ ] C1·C2·C9는 공개 웹 본문으로 대조 완료(verified_in_web_text) — 원문 PDF 최종 대조는 검수 시 수행
- [ ] AHA 권고 Rec 2는 '진료실' 상황 — 앱(원격 사용자) 상황에 그대로 적용할 수 있는지 의사 판단 필요
- [ ] gold vignette 세트(의사 작성)로 회귀 테스트
- [ ] 국내 응급 체계(119) 문구 확정
