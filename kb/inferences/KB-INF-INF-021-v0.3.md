---
kb_id: KB-INF-INF-021
inference_id: INF-021
type: inference
doc_type: inference
label: 추론 (AI 추론, 검증되지 않음)
display: {banner_ko: '⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.', must_show_label: true, user_facing: false}
kb_version: 0.3.0
status: INFERENCE_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [일반외과, 응급의학과]
  reviewers: []
  approved_at: null
release_policy: never_in_kb_json (추론은 승인되더라도 별도 연구 검증·새 출처 확보 후 '검증된 claim'으로 다시 작성해야 함)
created: '2026-11-27'
created_by: kb-pipeline (AI 추론 — 사람이 검수하지 않음)
language: ko
inference_kind: differential_link
title_ko: 설사 없는 복통이 배꼽→오른쪽 아랫배로 옮겨가면 위장관염보다 충수염 우선
hypothesis_ko: abd_diffuse 로 시작한 복통이 오른쪽 아랫배로 이동하고 설사가 없으면 급성 위장관염 카드보다 충수염 카드를 우선 제시해야 한다.
targets:
  conditions: [acute_gastroenteritis, appendicitis]
  regions: [abd_diffuse, abd9_umbilical, abd9_right_iliac]
  symptoms: [diarrhea]
  layer: organ
premises:
- {id: P1, from_claim: acute_gastroenteritis.C1, source_id: SRC-PMID-31271003, pmid: '31271003', doi: 10.3947/ic.2019.51.2.217, location: Introduction, quote: most cases of acute gastroenteritis present as acute-onset diarrhea, summary_ko: 급성 위장관염 대부분은 급성 설사로 나타남, grounding: verified_in_fulltext}
- {id: P2, from_claim: appendicitis.C1, source_id: SRC-PMID-3963537, pmid: '3963537', doi: 10.1016/s0196-0644(86)80993-3, location: 초록, quote: migration of pain, summary_ko: '충수염 진단에 유용한 8개 인자: 우하복부 국소 압통, 백혈구 증가, 통증 이동, 좌방 이동, 체온 상승, 오심·구토, 식욕부진, 반발통', grounding: verified_in_abstract}
- {id: P3, from_claim: appendicitis.C6, source_id: SRC-PMID-32295644, pmid: '32295644', doi: 10.1186/s13017-020-00306-3, location: Q1.2 (소아), quote: 'right lower quadrant pain with coughing, hopping, or percussion', summary_ko: 소아 점수(PAS)는 Alvarado와 유사하되 기침·뛰기·타진 시 우하복부 통증이 포함됨, grounding: verified_in_fulltext}
reasoning_chain_ko: ['P1: 위장관염 대부분은 급성 설사로 나타남', 'P2: 충수염은 통증 이동이 특징', 'P3: 충수염은 오른쪽 아랫배 통증(기침·뛰기 시 악화)', → '설사 없음 + 통증 이동'이 두 카드의 우선순위를 뒤집는 조합이라고 추론]
confidence: med
confidence_rationale_ko: 각 특징은 직접적, 조합의 진단 성능은 근거 없음
would_confirm_ko: [복통 이동·설사 유무의 충수염 우도비 자료]
would_refute_ko: [충수염 환자에서도 설사가 흔하다는 자료]
open_questions: []
---

# [추론] 설사 없는 복통이 배꼽→오른쪽 아랫배로 옮겨가면 위장관염보다 충수염 우선

> ⚠️ 추론 (AI 추론, 검증되지 않음) — 출처 문장들을 AI가 조합해 세운 가설입니다. 사실로 표시·사용 금지.
> 이 문서는 검증된 근거(claim)가 아니며 질환 카드·레드플래그·kb.json 에 들어가지 않습니다. 의사 검수 및 확인 연구 전에는 앱 화면·AI 답변에 사용할 수 없습니다.

- 유형: `differential_link` · 신뢰도(AI 자체 평가): **med** — 각 특징은 직접적, 조합의 진단 성능은 근거 없음
- 대상 카드: acute_gastroenteritis, appendicitis · 대상 영역(3D): abd_diffuse, abd9_umbilical, abd9_right_iliac · 레이어: organ

## 1. 가설(추론 결론)
abd_diffuse 로 시작한 복통이 오른쪽 아랫배로 이동하고 설사가 없으면 급성 위장관염 카드보다 충수염 카드를 우선 제시해야 한다.

## 2. 전제 — 출처 문장(검증 상태 포함)
| 전제 | 출처 | 위치 | 인용(원문) | 요약 | 문구 검증 |
|---|---|---|---|---|---|
| P1 (acute_gastroenteritis.C1) | SRC-PMID-31271003 · DOI 10.3947/ic.2019.51.2.217 | Introduction | "most cases of acute gastroenteritis present as acute-onset diarrhea" | 급성 위장관염 대부분은 급성 설사로 나타남 | verified_in_fulltext |
| P2 (appendicitis.C1) | SRC-PMID-3963537 · DOI 10.1016/s0196-0644(86)80993-3 | 초록 | "migration of pain" | 충수염 진단에 유용한 8개 인자: 우하복부 국소 압통, 백혈구 증가, 통증 이동, 좌방 이동, 체온 상승, 오심·구토, 식욕부진, 반발통 | verified_in_abstract |
| P3 (appendicitis.C6) | SRC-PMID-32295644 · DOI 10.1186/s13017-020-00306-3 | Q1.2 (소아) | "right lower quadrant pain with coughing, hopping, or percussion" | 소아 점수(PAS)는 Alvarado와 유사하되 기침·뛰기·타진 시 우하복부 통증이 포함됨 | verified_in_fulltext |

## 3. 추론 과정(쉬운 말)
1. P1: 위장관염 대부분은 급성 설사로 나타남
2. P2: 충수염은 통증 이동이 특징
3. P3: 충수염은 오른쪽 아랫배 통증(기침·뛰기 시 악화)
4. → '설사 없음 + 통증 이동'이 두 카드의 우선순위를 뒤집는 조합이라고 추론

## 4. 무엇이 확인/반박하나
**확인 근거가 될 것**
- 복통 이동·설사 유무의 충수염 우도비 자료

**반박 근거가 될 것**
- 충수염 환자에서도 설사가 흔하다는 자료

## 5. 미해결
- [ ] 의사 검수(추론 타당성·위험성)
- [ ] 추론을 직접 지지하는 1차 출처 탐색 — 찾으면 카드 claim 으로 새로 작성(이 문서는 보관)
