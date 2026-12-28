---
kb_id: KB-INF-INF-020
inference_id: INF-020
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [순환기내과, 응급의학과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 여성 가슴통증을 '비전형'이라 낮춰 보지 말 것
hypothesis_ko: 여성 사용자의 가슴통증에서도 RF-CHEST-ACUTE 를 남성과 동일하게 적용해야 하며, 성별로 가슴통증 가중치를 낮추는 로직은 넣지 않아야 한다.
targets:
  conditions: [acute_coronary_syndrome]
  regions: [chest_retrosternal, chest_left]
  symptoms: [radiation_arm_jaw, dyspnea, diaphoresis]
  layer: organ
premises:
- {id: P1, from_claim: null, source_id: SRC-PMID-29922097, pmid: '29922097', doi: 10.2147/IJWH.S107371, location: 초록, quote: several observational data confirm that men and women experience similar rates of chest pain, summary_ko: 여성은 고전적으로 비전형 가슴통증이라 여겨지지만 남녀의 가슴통증 빈도는 비슷하고 강도·지속·방사·표현만 다소 다름, grounding: verified_in_fulltext}
- {id: P2, from_claim: acute_coronary_syndrome.C12, source_id: SRC-PMID-29922097, pmid: '29922097', doi: 10.2147/IJWH.S107371, location: Sex differences, quote: men who experience typical left-sided chest pain radiating to the left shoulder and jaw, summary_ko: '남성은 왼쪽 가슴통증이 왼어깨·턱으로 뻗치는 전형적 양상을, 여성은 오른쪽 가슴·목·어깨 통증 같은 비전형 양상을 더 흔히 보인다는 보고', grounding: verified_in_fulltext}
- {id: P3, from_claim: acute_coronary_syndrome.C6, source_id: SRC-PMID-34709879, pmid: '34709879', doi: 10.1161/CIR.0000000000001029, location: 'Table 3, associated symptoms', quote: 'Common symptoms associated with myocardial ischemia include, but are not limited to, dyspnea, palpitations, diaphoresis, lightheadedness, presyncope or syncope, upper abdominal pain, or heartburn unrelated to meals and nausea or vomiting', summary_ko: '심근허혈과 흔히 동반: 호흡곤란, 두근거림, 식은땀, 어지러움, 전실신/실신, 상복부 통증·식사와 무관한 속쓰림, 오심·구토', grounding: verified_in_web_text}
reasoning_chain_ko: ['P1: 남녀 가슴통증 빈도 유사', 'P2: 전형적 왼쪽 가슴→어깨·턱 방사 설명은 남성 기준으로 서술됨', 'P3: 동반 증상(호흡곤란·식은땀·오심 등)이 허혈과 흔히 동반', '→ 성별 가중치 하향은 근거 없고 위험, 동반 증상 질문을 성별 무관하게 유지해야 한다고 추론']
confidence: med
confidence_rationale_ko: P1이 직접적; 앱 로직 정책은 출처 밖
would_confirm_ko: [AHA/ACC 2021 원문 성별 섹션 확인]
would_refute_ko: [여성에서 가슴통증 외 증상만으로 나타나는 ACS가 다수라서 가슴통증 중심 규칙 자체를 바꿔야 한다는 자료(이 경우 결론 보완 필요)]
open_questions: []
---

# [추론] 여성 가슴통증을 '비전형'이라 낮춰 보지 말 것

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **med** — P1이 직접적; 앱 로직 정책은 출처 밖
- 대상 카드: acute_coronary_syndrome · 대상 영역(3D): chest_retrosternal, chest_left · 레이어: organ

## 1. 가설(추론 결론)
여성 사용자의 가슴통증에서도 RF-CHEST-ACUTE 를 남성과 동일하게 적용해야 하며, 성별로 가슴통증 가중치를 낮추는 로직은 넣지 않아야 한다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 | SRC-PMID-29922097 · DOI 10.2147/IJWH.S107371 | 초록 | "several observational data confirm that men and women experience similar rates of chest pain" | 여성은 고전적으로 비전형 가슴통증이라 여겨지지만 남녀의 가슴통증 빈도는 비슷하고 강도·지속·방사·표현만 다소 다름 | verified_in_fulltext |
| P2 (acute_coronary_syndrome.C12) | SRC-PMID-29922097 · DOI 10.2147/IJWH.S107371 | Sex differences | "men who experience typical left-sided chest pain radiating to the left shoulder and jaw" | 남성은 왼쪽 가슴통증이 왼어깨·턱으로 뻗치는 전형적 양상을, 여성은 오른쪽 가슴·목·어깨 통증 같은 비전형 양상을 더 흔히 보인다는 보고 | verified_in_fulltext |
| P3 (acute_coronary_syndrome.C6) | SRC-PMID-34709879 · DOI 10.1161/CIR.0000000000001029 | Table 3, associated symptoms | "Common symptoms associated with myocardial ischemia include, but are not limited to, dyspnea, palpitations, diaphoresis, lightheadedness, presyncope or syncope, upper abdominal pain, or heartburn unrelated to meals and nausea or vomiting" | 심근허혈과 흔히 동반: 호흡곤란, 두근거림, 식은땀, 어지러움, 전실신/실신, 상복부 통증·식사와 무관한 속쓰림, 오심·구토 | verified_in_web_text |

## 3. 추론 과정(쉬운 말)
1. P1: 남녀 가슴통증 빈도 유사
2. P2: 전형적 왼쪽 가슴→어깨·턱 방사 설명은 남성 기준으로 서술됨
3. P3: 동반 증상(호흡곤란·식은땀·오심 등)이 허혈과 흔히 동반
4. → 성별 가중치 하향은 근거 없고 위험, 동반 증상 질문을 성별 무관하게 유지해야 한다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- AHA/ACC 2021 원문 성별 섹션 확인

**반박 근거가 될 것**
- 여성에서 가슴통증 외 증상만으로 나타나는 ACS가 다수라서 가슴통증 중심 규칙 자체를 바꿔야 한다는 자료(이 경우 결론 보완 필요)

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
