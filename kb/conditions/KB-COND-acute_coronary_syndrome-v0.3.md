---
kb_id: KB-COND-acute_coronary_syndrome
kb_version: 0.3.0
doc_type: condition_card
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [응급의학과, 순환기내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안 — 사람이 검수하지 않음)
language: ko
condition:
  name_ko: 급성 관상동맥증후군(심근경색·불안정 협심증)
  name_en: Acute coronary syndrome
  icd10_family: [I20, I21, I24]
  icd10_note: 3단위 분류만 기재(코딩 전문가 검수 필요). KCD-9 세부코드·ICD-11·SNOMED CT는 라이선스·검수 후 채움
  icd11: null
  snomed_ct: null
body_mapping:
  regions:
  - id: chest_retrosternal
    role: primary
    claims: [C5]
    evidence: sourced
    layer: organ
  - id: chest_left
    role: possible
    claims: [C12]
    evidence: sourced
    layer: organ
  pain_quality:
  - id: pressure
    claims: [C5]
    evidence: sourced
  referred_regions:
  - id: upper_arm
    claims: [C1, C8]
    evidence: sourced
  - id: neck_anterior
    claims: [C1, C8]
    evidence: sourced
  - id: face_jaw
    claims: [C1, C8]
    evidence: sourced
  - id: shoulder
    claims: [C8]
    evidence: sourced
  - id: abd9_epigastric
    claims: [C8]
    evidence: sourced
features:
  pain_pattern:
  - text: 흉골 뒤의 묵직함·조임·압박감·쥐어짬 같은 불편감; 안정 시 또는 최소한의 활동에서 생기면 ACS를 시사
    claims: [C5]
    evidence: sourced
  - text: 왼팔·목·턱으로 퍼지는 통증이 동반될 수 있음
    claims: [C1]
    evidence: sourced
  - text: 심근 허혈성 통증은 보통 깊은 곳에서 느껴지고 퍼져 있어 정확한 한 지점을 짚기 어려움(한국 순환기내과 리뷰)
    claims: [C9]
    evidence: sourced
  - text: 압박·묵직함·쥐어짬이면 가능성이 높고, 날카롭거나 옮겨 다니거나 호흡·자세에 따라 달라지면 가능성이 낮다고 설명(한국 리뷰)
    claims: [C10, C11]
    evidence: sourced
  associated_symptoms:
  - id: dyspnea
    label_ko: 호흡곤란
    claims: [C1, C6]
    evidence: sourced
  - id: diaphoresis
    label_ko: 식은땀
    claims: [C1, C2, C6]
    evidence: sourced
  - id: nausea_vomiting
    label_ko: 오심·구토
    claims: [C6]
    evidence: sourced
  - id: syncope
    label_ko: 실신/전실신
    claims: [C6]
    evidence: sourced
  - id: radiation_arm_jaw
    label_ko: 팔·턱·목으로 방사
    claims: [C1]
    evidence: sourced
  red_flags:
  - text: 급성 가슴통증은 응급 호출·응급실 이송이 우선(자가용 이동 지양) — 한국 119 문구는 응급의학과 확정
    claims: [C3]
    rule_ids: [RF-CHEST-ACUTE]
    evidence: sourced
  tests_to_confirm_by_clinician: [12유도 심전도(도착 10분 이내가 권고됨), 심근 트로포닌(혈액검사)]
recommendation:
  specialties: [응급의학과, 순환기내과]
  urgency: emergency
  urgency_ko: 응급
  urgency_claims: [C3, C4]
  urgency_status: sourced_partial_pending_physician
claims:
- {id: C1, source_id: SRC-PMID-37904413, pmid: '37904413', location: 5.3.1 Clinical evaluation, source_level: 리뷰(2023), summary_ko: 'STEMI의 흔한 증상: 가슴통증·불편감, 호흡곤란, 식은땀, 왼팔·목·턱으로의 방사통', anchor_phrase: 'radiation of pain to the left arm, neck, or jaw', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-39308022, pmid: '39308022', location: Results, source_level: 진단 메타분석(24편), summary_ko: '증상·징후만의 진단 가치는 제한적이며, 심근경색에서 비교적 유용했던 것은 양팔/오른팔 방사통, 흉벽 압통 없음, 식은땀(교차비 보고)', anchor_phrase: signs and symptoms have a limited role in the diagnosis of AMI or ACS, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-34709879, pmid: '34709879', location: 'Setting Considerations, Rec 2 (COR 1, LOE C-LD)', source_level: AHA/ACC 2021 권고(공식 슬라이드), summary_ko: '진료실에서 ACS 등 생명 위협 원인이 임상적으로 의심되는 급성 가슴통증 환자는 응급실로 긴급 이송, 가급적 EMS', anchor_phrase: 'should be transported urgently to the ED, ideally by EMS', grounding: verified_in_web_text, verification_url: 'https://professional.heart.org/en/-/media/PHD-Files-2/Science-News/2/2021/2021-Chest-Pain-Guideline-Slide-Set-PDF-102821.pdf'}
- {id: C4, source_id: SRC-PMID-34709879, pmid: '34709879', location: 'Setting Considerations, Rec 3 (COR 1, LOE C-LD)', source_level: AHA/ACC 2021 권고(공식 슬라이드), summary_ko: 장소와 무관하게 급성 가슴통증 환자는 도착 10분 이내 심전도를 얻어 STEMI 여부 판독, anchor_phrase: an ECG should be acquired and reviewed for STEMI within 10 minutes of arrival, grounding: verified_in_web_text, verification_url: 'https://professional.heart.org/en/-/media/PHD-Files-2/Science-News/2/2021/2021-Chest-Pain-Guideline-Slide-Set-PDF-102821.pdf'}
- {id: C5, source_id: SRC-PMID-34709879, pmid: '34709879', location: 'Table 3, Nature', source_level: AHA/ACC 2021 표, summary_ko: 협심증성 증상은 흉골 뒤 불편감(통증·묵직함·조임·압박감·쥐어짬)으로 느껴짐, anchor_phrase: Anginal symptoms are perceived as retrosternal chest discomfort, grounding: verified_in_web_text, verification_url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029'}
- {id: C6, source_id: SRC-PMID-34709879, pmid: '34709879', location: 'Table 3, associated symptoms', source_level: AHA/ACC 2021 표, summary_ko: '심근허혈과 흔히 동반: 호흡곤란, 두근거림, 식은땀, 어지러움, 전실신/실신, 상복부 통증·식사와 무관한 속쓰림, 오심·구토', anchor_phrase: 'Common symptoms associated with myocardial ischemia include, but are not limited to, dyspnea, palpitations, diaphoresis, lightheadedness, presyncope or syncope, upper abdominal pain, or heartburn unrelated to meals and nausea or vomiting', grounding: verified_in_web_text, verification_url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029'}
- {id: C7, source_id: SRC-PMID-34709879, pmid: '34709879', location: 'Table 3, Precipitating factors', source_level: AHA/ACC 2021 표, summary_ko: 협심증성 증상이 안정 시 또는 최소 활동에서 생기면 보통 ACS를 시사, anchor_phrase: Occurrence at rest or with minimal exertion associated with anginal symptoms usually indicates ACS, grounding: verified_in_web_text, verification_url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029'}
- {id: C8, source_id: SRC-PMID-34709879, pmid: '34709879', location: 1.4.2 Defining Chest Pain, source_level: AHA/ACC 2021 본문, summary_ko: 환자는 가슴 외에 어깨·팔·목·등·상복부·턱 부위로 증상을 말하기도 함, anchor_phrase: 'They may also report a location other than the chest, including the shoulder, arm, neck, back, upper abdomen, or jaw', grounding: verified_in_web_text, verification_url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029'}
- {id: C9, source_id: SRC-WEB-kjm_chest_pain_2023, pmid: null, location: 증상 양상에 따른 고려 사항, source_level: '대한내과학회지 리뷰(2023, 순환기내과 저자)', summary_ko: 심근 허혈 통증은 깊은 곳에서 느껴지고 퍼져 있어 아픈 부위를 특정하기 어려움, anchor_phrase: '심근 허혈에 의한 통증은 특징적으로 심부(deep)에서 느껴지고, 보통 미만성(diffuse)이므로 아픈 부위를 특정할(localize) 수 없다', grounding: verified_in_web_text, verification_url: 'https://ekjm.org/journal/view.php?number=25842&viewtype=pubreader'}
- {id: C10, source_id: SRC-WEB-kjm_chest_pain_2023, pmid: null, location: 증상 양상에 따른 고려 사항, source_level: 대한내과학회지 리뷰(2023), summary_ko: 압박·묵직함·쥐어짬·움켜쥠 양상이면 심근 허혈성 통증 가능성이 높다, anchor_phrase: 심근 허혈성 통증일 가능성이 높다고 할 수 있다, grounding: verified_in_web_text, verification_url: 'https://ekjm.org/journal/view.php?number=25842&viewtype=pubreader'}
- {id: C11, source_id: SRC-WEB-kjm_chest_pain_2023, pmid: null, location: 증상 양상에 따른 고려 사항, source_level: 대한내과학회지 리뷰(2023), summary_ko: 날카롭거나 옮겨 다니거나 호흡·자세에 따라 달라지는 통증이면 심근 허혈성 통증 가능성이 낮다, anchor_phrase: 심근 허혈성 통증일 가능성이 낮다고 할 수 있다, grounding: verified_in_web_text, verification_url: 'https://ekjm.org/journal/view.php?number=25842&viewtype=pubreader'}
- {id: C12, source_id: SRC-PMID-29922097, pmid: '29922097', location: Sex differences, source_level: 리뷰(2018), summary_ko: '남성은 왼쪽 가슴통증이 왼어깨·턱으로 뻗치는 전형적 양상을, 여성은 오른쪽 가슴·목·어깨 통증 같은 비전형 양상을 더 흔히 보인다는 보고', anchor_phrase: men who experience typical left-sided chest pain radiating to the left shoulder and jaw, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-34709879, type: guideline, pmid: '34709879', pmcid: null, doi: 10.1161/CIR.0000000000001029, url: 'https://pubmed.ncbi.nlm.nih.gov/34709879/', year: 2021, citation: 'Gulati M, Levy PD, Mukherjee D, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2021;144(22):e368-e454.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-39308022, type: meta_analysis, pmid: '39308022', pmcid: PMC11834805, doi: 10.1080/02813432.2024.2406266, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11834805/', year: 2025, citation: 'Raat W, Nees L, Vaes B. Diagnostic accuracy of signs and symptoms in acute coronary syndrome and acute myocardial infarction. Scand J Prim Health Care. 2025;43(1):111-119.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-37904413, type: narrative_review, pmid: '37904413', pmcid: PMC10615529, doi: 10.1097/MD.0000000000035687, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10615529/', year: 2023, citation: 'Elendu C, Amaechi DC, Elendu TC, et al. Comprehensive review of ST-segment elevation myocardial infarction: Understanding pathophysiology, diagnostic strategies, and current treatment approaches. Medicine (Baltimore). 2023;102(43):e35687.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-40014670, type: guideline, pmid: '40014670', pmcid: null, doi: 10.1161/CIR.0000000000001309, url: 'https://pubmed.ncbi.nlm.nih.gov/40014670/', year: 2025, citation: 'Rao SV, O''Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2025;151(13):e771-e862.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-WEB-kjm_chest_pain_2023, type: narrative_review, pmid: null, pmcid: null, doi: null, url: 'https://ekjm.org/journal/view.php?number=25842&viewtype=pubreader', year: 2023, citation: '이승헌, 김민철, 심두선, 홍영준, 김주한, 안영근, 정명호. 급성 흉통의 평가 및 감별 진단. Korean J Med. 2023;98(3):125-131.', license: 저널 라이선스 미확인 — 요약+링크만, reuse: summary_and_link_only}
- {id: SRC-PMID-29922097, type: narrative_review, pmid: '29922097', pmcid: PMC5995294, doi: 10.2147/IJWH.S107371, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5995294/', year: 2018, citation: 'Chandrasekhar J, Gill A, Mehran R. Acute myocardial infarction in young women: current perspectives. Int J Womens Health. 2018;10:267-284.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
retrieval: {tool: 'NCBI E-utilities (esearch/esummary/efetch), PMC XML', retrieved_on: '2026-11-27'}
evidence_tier_app: A
tier_note: 앱 등급(A–D)은 설계안이며 부여 기준·결과 모두 자문단 승인 대상
safety: {red_flag_handoff: true, user_facing_wording: possible_hint_only, llm_override_of_urgency: forbidden}
open_questions: [AHA/ACC 지침은 CC 미확인 → 요약+링크만, ESC 2023(PMID 37622654)·ACC/AHA 2025(PMID 40014670)는 초록에 상세 없음 — 본문 확인 필요, 국내 지침(대한심장학회) 미확인, 여성·고령·당뇨 환자의 비전형 증상 근거 미확보, 'AHA 지침 인용은 공개 웹 본문(학회 사이트 발췌)으로 대조 완료 — 정식 절 번호(예: 2.3.1)와 권고 번호는 원문 PDF로 최종 확인 필요', '한국 ACS 지침은 약물치료 중심(KCJ 2024, 대한심근경색학회·NECA) — 증상/진단 문장 없음, 이 카드에는 미사용', 'v3: 왼쪽 가슴 근거(C12)는 ''남성 전형'' 문장 — 여성은 비전형 부위가 더 흔하다는 같은 문장의 앞부분 때문에 영역만으로 ACS 가능성을 낮추면 안 됨']
---

# 급성 관상동맥증후군(심근경색·불안정 협심증) (Acute coronary syndrome) — 증상·부위 매핑 카드 (초안)

> ⚠️ **의사 검수 전 초안이며 앱에 배포할 수 없습니다.** 아래는 출처에 적힌 사실을 한국어로 요약한 것이며 진단·치료 지시가 아닙니다. 사용자 노출 문구는 "~가능성을 시사하는 양상일 수 있어요. 진료로 확인이 필요해요" 수준으로 제한합니다.

## 1. 신체 매핑 요약
| 영역 | 역할 | 근거 |
|---|---|---|
| 가슴 중앙(흉골 뒤) (`chest_retrosternal`) | primary | C5 |
| 좌측 가슴(전면) (`chest_left`) | possible | C12 |
| (연관·방사) 위팔 (`upper_arm`) | referred | C1, C8 |
| (연관·방사) 목 앞쪽 (`neck_anterior`) | referred | C1, C8 |
| (연관·방사) 턱·턱관절·귀 앞 (`face_jaw`) | referred | C1, C8 |
| (연관·방사) 어깨 (`shoulder`) | referred | C8 |
| (연관·방사) 상복부(명치) (`abd9_epigastric`) | referred | C8 |

통증 양상 후보: 압박감/묵직한(C5)

## 2. 증상·소견 (출처 근거)
- 흉골 뒤의 묵직함·조임·압박감·쥐어짬 같은 불편감; 안정 시 또는 최소한의 활동에서 생기면 ACS를 시사 *[C5]*
- 왼팔·목·턱으로 퍼지는 통증이 동반될 수 있음 *[C1]*
- 심근 허혈성 통증은 보통 깊은 곳에서 느껴지고 퍼져 있어 정확한 한 지점을 짚기 어려움(한국 순환기내과 리뷰) *[C9]*
- 압박·묵직함·쥐어짬이면 가능성이 높고, 날카롭거나 옮겨 다니거나 호흡·자세에 따라 달라지면 가능성이 낮다고 설명(한국 리뷰) *[C10, C11]*

**동반 증상 후보**: 호흡곤란 [C1, C6], 식은땀 [C1, C2, C6], 오심·구토 [C6], 실신/전실신 [C6], 팔·턱·목으로 방사 [C1]

**레드플래그(응급 안내 후보)**
- 급성 가슴통증은 응급 호출·응급실 이송이 우선(자가용 이동 지양) — 한국 119 문구는 응급의학과 확정 *[C3]* → 규칙 RF-CHEST-ACUTE

**진료 시 확인받을 항목(앱이 판정하지 않음)**
- 12유도 심전도(도착 10분 이내가 권고됨)
- 심근 트로포닌(혈액검사)

## 3. 근거 요약 (claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | STEMI의 흔한 증상: 가슴통증·불편감, 호흡곤란, 식은땀, 왼팔·목·턱으로의 방사통 | SRC-PMID-37904413 — 5.3.1 Clinical evaluation | 리뷰(2023) | verified_in_fulltext |
| C2 | 증상·징후만의 진단 가치는 제한적이며, 심근경색에서 비교적 유용했던 것은 양팔/오른팔 방사통, 흉벽 압통 없음, 식은땀(교차비 보고) | SRC-PMID-39308022 — Results | 진단 메타분석(24편) | verified_in_fulltext |
| C3 | 진료실에서 ACS 등 생명 위협 원인이 임상적으로 의심되는 급성 가슴통증 환자는 응급실로 긴급 이송, 가급적 EMS | SRC-PMID-34709879 — Setting Considerations, Rec 2 (COR 1, LOE C-LD) | AHA/ACC 2021 권고(공식 슬라이드) | verified_in_web_text |
| C4 | 장소와 무관하게 급성 가슴통증 환자는 도착 10분 이내 심전도를 얻어 STEMI 여부 판독 | SRC-PMID-34709879 — Setting Considerations, Rec 3 (COR 1, LOE C-LD) | AHA/ACC 2021 권고(공식 슬라이드) | verified_in_web_text |
| C5 | 협심증성 증상은 흉골 뒤 불편감(통증·묵직함·조임·압박감·쥐어짬)으로 느껴짐 | SRC-PMID-34709879 — Table 3, Nature | AHA/ACC 2021 표 | verified_in_web_text |
| C6 | 심근허혈과 흔히 동반: 호흡곤란, 두근거림, 식은땀, 어지러움, 전실신/실신, 상복부 통증·식사와 무관한 속쓰림, 오심·구토 | SRC-PMID-34709879 — Table 3, associated symptoms | AHA/ACC 2021 표 | verified_in_web_text |
| C7 | 협심증성 증상이 안정 시 또는 최소 활동에서 생기면 보통 ACS를 시사 | SRC-PMID-34709879 — Table 3, Precipitating factors | AHA/ACC 2021 표 | verified_in_web_text |
| C8 | 환자는 가슴 외에 어깨·팔·목·등·상복부·턱 부위로 증상을 말하기도 함 | SRC-PMID-34709879 — 1.4.2 Defining Chest Pain | AHA/ACC 2021 본문 | verified_in_web_text |
| C9 | 심근 허혈 통증은 깊은 곳에서 느껴지고 퍼져 있어 아픈 부위를 특정하기 어려움 | SRC-WEB-kjm_chest_pain_2023 — 증상 양상에 따른 고려 사항 | 대한내과학회지 리뷰(2023, 순환기내과 저자) | verified_in_web_text |
| C10 | 압박·묵직함·쥐어짬·움켜쥠 양상이면 심근 허혈성 통증 가능성이 높다 | SRC-WEB-kjm_chest_pain_2023 — 증상 양상에 따른 고려 사항 | 대한내과학회지 리뷰(2023) | verified_in_web_text |
| C11 | 날카롭거나 옮겨 다니거나 호흡·자세에 따라 달라지는 통증이면 심근 허혈성 통증 가능성이 낮다 | SRC-WEB-kjm_chest_pain_2023 — 증상 양상에 따른 고려 사항 | 대한내과학회지 리뷰(2023) | verified_in_web_text |
| C12 | 남성은 왼쪽 가슴통증이 왼어깨·턱으로 뻗치는 전형적 양상을, 여성은 오른쪽 가슴·목·어깨 통증 같은 비전형 양상을 더 흔히 보인다는 보고 | SRC-PMID-29922097 — Sex differences | 리뷰(2018) | verified_in_fulltext |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- 권장 진료과: 응급의학과, 순환기내과
- 긴급도(제안): **응급** — 상태: sourced_partial_pending_physician
- 긴급도·레드플래그 조건은 규칙 엔진이 결정하며 LLM이 바꿀 수 없음. 연령·임신·기저질환 분기는 자문단 확정 필요.

## 5. 출처·라이선스 메모
| 출처 | 유형 | 연도 | 라이선스 | 재사용 |
|---|---|---|---|---|
| SRC-PMID-34709879 · PMID 34709879 | guideline | 2021 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-PMID-39308022 · PMID 39308022 · PMC11834805 | meta_analysis | 2025 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-37904413 · PMID 37904413 · PMC10615529 | narrative_review | 2023 | CC BY-4.0 | excerpt_with_attribution |
| SRC-PMID-40014670 · PMID 40014670 | guideline | 2025 | 출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지 | summary_and_link_only |
| SRC-WEB-kjm_chest_pain_2023 · PMID None | narrative_review | 2023 | 저널 라이선스 미확인 — 요약+링크만 | summary_and_link_only |
| SRC-PMID-29922097 · PMID 29922097 · PMC5995294 | narrative_review | 2018 | CC BY-NC-3.0 | summary_and_link_only |

## 6. 미해결 (확인 필요)
- [ ] AHA/ACC 지침은 CC 미확인 → 요약+링크만
- [ ] ESC 2023(PMID 37622654)·ACC/AHA 2025(PMID 40014670)는 초록에 상세 없음 — 본문 확인 필요
- [ ] 국내 지침(대한심장학회) 미확인
- [ ] 여성·고령·당뇨 환자의 비전형 증상 근거 미확보
- [ ] AHA 지침 인용은 공개 웹 본문(학회 사이트 발췌)으로 대조 완료 — 정식 절 번호(예: 2.3.1)와 권고 번호는 원문 PDF로 최종 확인 필요
- [ ] 한국 ACS 지침은 약물치료 중심(KCJ 2024, 대한심근경색학회·NECA) — 증상/진단 문장 없음, 이 카드에는 미사용
- [ ] v3: 왼쪽 가슴 근거(C12)는 '남성 전형' 문장 — 여성은 비전형 부위가 더 흔하다는 같은 문장의 앞부분 때문에 영역만으로 ACS 가능성을 낮추면 안 됨
- [ ] ICD-10/KCD-9/SNOMED/ICD-11 코드 매핑 (코딩 전문가)
- [ ] 의사 검수 및 긴급도·레드플래그 확정

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.3.0 | 2026-11-27 | kb-pipeline | (없음) | 초안 생성 |
