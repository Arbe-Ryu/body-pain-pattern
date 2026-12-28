---
kb_id: KB-INF-INF-002
inference_id: INF-002
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [비뇨의학과, 소아외과, 응급의학과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: red_flag_candidate
title_ko: 어린 남아의 하복부·오른쪽 아랫배 통증 → 고환 염전 확인 질문 후보
hypothesis_ko: 남아(특히 어린 소아)가 하복부/오른쪽 아랫배 통증만 호소해도 '고환(음낭)이 아픈가/부었는가'를 묻는 질문을 띄우면 고환 염전 놓침을 줄일 수 있다.
targets:
  conditions: [testicular_torsion, appendicitis]
  regions: [abd9_right_iliac, abd9_hypogastric, scrotum_testis]
  symptoms: [nausea_vomiting]
  layer: organ
premises:
- {id: P1, from_claim: null, source_id: SRC-PMID-29468365, pmid: '29468365', doi: 10.1007/s00247-018-4093-0, location: Discussion, quote: 'we noted that they all presented with abdominal pain, nausea and vomiting', summary_ko: 3–6세 최연소 환자들은 모두 복통·오심·구토로 내원해 충수염 배제 검사를 받았음, grounding: verified_in_fulltext}
- {id: P2, from_claim: null, source_id: SRC-PMID-29468365, pmid: '29468365', doi: 10.1007/s00247-018-4093-0, location: Discussion, quote: A clinical examination of the scrotum is recommended in all boys with right lower quadrant pain, summary_ko: 오른쪽 아랫배 통증이 있는 모든 남아에서 음낭 진찰 권고, grounding: verified_in_fulltext}
- {id: P3, from_claim: testicular_torsion.C3, source_id: SRC-PMID-40352219, pmid: '40352219', doi: 10.52225/narra.v5i1.1785, location: Introduction, quote: can prevent the need for orchiectomy in 97.2% of cases when treated within the first six hours, summary_ko: 첫 6시간 내 치료하면 97.2%에서 고환 절제를 피할 수 있음, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 어린 소아의 고환 염전은 음낭 통증이 아니라 복통으로 나타날 수 있음', 'P2: 저자들은 오른쪽 아랫배 통증 남아 전원에서 음낭 진찰을 권고', 'P3: 6시간 내 치료 여부가 고환 보존을 크게 좌우', → 3D 몸에서 남아가 abd9_right_iliac/hypogastric 를 고르면 scrotum_testis 확인 질문을 덧붙이는 규칙 후보(현재 RF-SCROTUM-ACUTE 는 음낭 영역 선택 시에만 발동)]
confidence: med
confidence_rationale_ko: P1은 소수 사례 관찰(관찰 연구 수준), P2는 저자 권고 — 지침 수준 아님
would_confirm_ko: [소아 고환 염전 코호트에서 복통 단독 호소 비율 보고, 소아비뇨의학 지침의 동일 권고]
would_refute_ko: [복통만 호소한 고환 염전이 극히 드물다는 대규모 자료, 질문 추가가 응급 방문만 늘린다는 자료]
open_questions: [앱이 나이·성별을 받는지(개인정보) 결정 필요]
---

# [추론] 어린 남아의 하복부·오른쪽 아랫배 통증 → 고환 염전 확인 질문 후보

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `red_flag_candidate` · 신뢰도(AI 자체 평가): **med** — P1은 소수 사례 관찰(관찰 연구 수준), P2는 저자 권고 — 지침 수준 아님
- 대상 카드: testicular_torsion, appendicitis · 대상 영역(3D): abd9_right_iliac, abd9_hypogastric, scrotum_testis · 레이어: organ

## 1. 가설(추론 결론)
남아(특히 어린 소아)가 하복부/오른쪽 아랫배 통증만 호소해도 '고환(음낭)이 아픈가/부었는가'를 묻는 질문을 띄우면 고환 염전 놓침을 줄일 수 있다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 | SRC-PMID-29468365 · DOI 10.1007/s00247-018-4093-0 | Discussion | "we noted that they all presented with abdominal pain, nausea and vomiting" | 3–6세 최연소 환자들은 모두 복통·오심·구토로 내원해 충수염 배제 검사를 받았음 | verified_in_fulltext |
| P2 | SRC-PMID-29468365 · DOI 10.1007/s00247-018-4093-0 | Discussion | "A clinical examination of the scrotum is recommended in all boys with right lower quadrant pain" | 오른쪽 아랫배 통증이 있는 모든 남아에서 음낭 진찰 권고 | verified_in_fulltext |
| P3 (testicular_torsion.C3) | SRC-PMID-40352219 · DOI 10.52225/narra.v5i1.1785 | Introduction | "can prevent the need for orchiectomy in 97.2% of cases when treated within the first six hours" | 첫 6시간 내 치료하면 97.2%에서 고환 절제를 피할 수 있음 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 어린 소아의 고환 염전은 음낭 통증이 아니라 복통으로 나타날 수 있음
2. P2: 저자들은 오른쪽 아랫배 통증 남아 전원에서 음낭 진찰을 권고
3. P3: 6시간 내 치료 여부가 고환 보존을 크게 좌우
4. → 3D 몸에서 남아가 abd9_right_iliac/hypogastric 를 고르면 scrotum_testis 확인 질문을 덧붙이는 규칙 후보(현재 RF-SCROTUM-ACUTE 는 음낭 영역 선택 시에만 발동)

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 소아 고환 염전 코호트에서 복통 단독 호소 비율 보고
- 소아비뇨의학 지침의 동일 권고

**반박 근거가 될 것**
- 복통만 호소한 고환 염전이 극히 드물다는 대규모 자료
- 질문 추가가 응급 방문만 늘린다는 자료

## 5. 미해결
- [ ] 앱이 나이·성별을 받는지(개인정보) 결정 필요
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
