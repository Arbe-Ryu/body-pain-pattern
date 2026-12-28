---
kb_id: KB-INF-INF-010
inference_id: INF-010
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [산부인과, 일반외과, 응급의학과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: region_condition
title_ko: 여성의 오른쪽 아랫배 통증 = 충수염 + 난소 염전 동시 고려
hypothesis_ko: 가임기·소아 여성의 오른쪽 아랫배 급성 통증에서는 충수염과 난소(부속기) 염전을 함께 제시해야 한다.
targets:
  conditions: [appendicitis, adnexal_torsion]
  regions: [abd9_right_iliac]
  symptoms: [nausea_vomiting]
  layer: organ
premises:
- {id: P1, from_claim: adnexal_torsion.C5, source_id: SRC-PMID-35751675, pmid: '35751675', doi: 10.1007/s00404-022-06522-3, location: Results, quote: 'involvement of the right ovary in 53 cases (54.6%), while the left side was involved in 42 patients (43.3%)', summary_ko: '병변 쪽은 오른쪽 54.6%, 왼쪽 43.3%, 양측 2.1%(97례)', grounding: verified_in_fulltext}
- {id: P2, from_claim: adnexal_torsion.C1, source_id: SRC-PMID-35770141, pmid: '35770141', doi: 10.2147/OAEM.S342725, location: Clinical Presentation, quote: Torsion classically presents with sudden onset abdominal pain and vomiting, summary_ko: 염전은 고전적으로 갑작스러운 복통과 구토로 나타남, grounding: verified_in_fulltext}
- {id: P3, from_claim: appendicitis.C6, source_id: SRC-PMID-32295644, pmid: '32295644', doi: 10.1186/s13017-020-00306-3, location: Q1.2 (소아), quote: 'right lower quadrant pain with coughing, hopping, or percussion', summary_ko: 소아 점수(PAS)는 Alvarado와 유사하되 기침·뛰기·타진 시 우하복부 통증이 포함됨, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 소아 난소 염전은 오른쪽이 54.6%로 약간 더 많음', 'P2: 염전은 갑작스러운 복통·구토로 나타남', 'P3: 충수염은 오른쪽 아랫배 통증(기침·뛰기 시 악화)', → 같은 영역·같은 급성 양상이라 두 응급 수술 질환을 함께 띄워야 한다고 추론]
confidence: med
confidence_rationale_ko: 좌우 비율 차이가 작아(54.6 vs 43.3%) 오른쪽 '우세' 근거는 약함; 공존 제시 자체는 안전 쪽
would_confirm_ko: [오른쪽 아랫배 통증 여성의 최종 진단 분포]
would_refute_ko: ['난소 염전이 오른쪽 아랫배 통증 여성의 최종 진단에서 극히 드물어(예: <0.5%) 동시 제시가 과다 경고만 만든다는 자료']
open_questions: []
---

# [추론] 여성의 오른쪽 아랫배 통증 = 충수염 + 난소 염전 동시 고려

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `region_condition` · 신뢰도(AI 자체 평가): **med** — 좌우 비율 차이가 작아(54.6 vs 43.3%) 오른쪽 '우세' 근거는 약함; 공존 제시 자체는 안전 쪽
- 대상 카드: appendicitis, adnexal_torsion · 대상 영역(3D): abd9_right_iliac · 레이어: organ

## 1. 가설(추론 결론)
가임기·소아 여성의 오른쪽 아랫배 급성 통증에서는 충수염과 난소(부속기) 염전을 함께 제시해야 한다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (adnexal_torsion.C5) | SRC-PMID-35751675 · DOI 10.1007/s00404-022-06522-3 | Results | "involvement of the right ovary in 53 cases (54.6%), while the left side was involved in 42 patients (43.3%)" | 병변 쪽은 오른쪽 54.6%, 왼쪽 43.3%, 양측 2.1%(97례) | verified_in_fulltext |
| P2 (adnexal_torsion.C1) | SRC-PMID-35770141 · DOI 10.2147/OAEM.S342725 | Clinical Presentation | "Torsion classically presents with sudden onset abdominal pain and vomiting" | 염전은 고전적으로 갑작스러운 복통과 구토로 나타남 | verified_in_fulltext |
| P3 (appendicitis.C6) | SRC-PMID-32295644 · DOI 10.1186/s13017-020-00306-3 | Q1.2 (소아) | "right lower quadrant pain with coughing, hopping, or percussion" | 소아 점수(PAS)는 Alvarado와 유사하되 기침·뛰기·타진 시 우하복부 통증이 포함됨 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 소아 난소 염전은 오른쪽이 54.6%로 약간 더 많음
2. P2: 염전은 갑작스러운 복통·구토로 나타남
3. P3: 충수염은 오른쪽 아랫배 통증(기침·뛰기 시 악화)
4. → 같은 영역·같은 급성 양상이라 두 응급 수술 질환을 함께 띄워야 한다고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 오른쪽 아랫배 통증 여성의 최종 진단 분포

**반박 근거가 될 것**
- 난소 염전이 오른쪽 아랫배 통증 여성의 최종 진단에서 극히 드물어(예: <0.5%) 동시 제시가 과다 경고만 만든다는 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
