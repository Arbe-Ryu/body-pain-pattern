---
kb_id: KB-RF-eye-acute
rule_id: RF-EYE-ACUTE
kb_version: 0.3.0
doc_type: red_flag_rule
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [안과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안)
language: ko
rule_type: deterministic
name_ko: 급성 눈 통증·시력 이상 규칙
applies_to_regions: [face_periorbital]
trigger:
  logic: ANY
  note: TBD_physician
  conditions:
  - id: T1
    all:
    - region_in: [face_periorbital]
    - symptom_any: [visual_disturbance]
    - symptom_any: [nausea_vomiting, headache, eye_redness]
    claims: [C1]
output:
  screen: EMERGENCY_STOP
  message_id: MSG-RF-EYE-001
  draft_message_ko: 눈이 갑자기 아프고 시야가 흐려지거나 구토가 있으면 시력을 잃을 수 있는 응급일 수 있습니다. 지금 응급실이나 안과 응급 진료를 받으세요. (문구 초안 — 의사 확정 전)
  message_status: draft_pending_physician_approval
  actions: [show_emergency_screen, log_event]
  llm_override: forbidden
claims:
- {id: C1, source_id: SRC-PMID-26535174, pmid: '26535174', location: 초록, source_level: 리뷰(2015), summary_ko: 급성 폐쇄각 녹내장은 안과 응급; 늦은 인지는 실명 초래; 전형 증상은 갑작스러운 눈 통증·두통·시야 흐림·오심·구토, anchor_phrase: 'Typical presenting symptoms are acute onset of ocular pain, headache, blurred vision, nausea and vomiting', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-26535174, type: narrative_review, pmid: '26535174', pmcid: PMC4614311, doi: 10.5339/qmj.2015.6, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4614311/', year: 2015, citation: 'Ah-Kee EY, Egong E, Shafi A, et al. A review of drug-induced acute angle closure glaucoma for non-ophthalmologists. Qatar Med J. 2015;2015(1):6.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
retrieval: {tool: NCBI E-utilities, retrieved_on: '2026-11-27'}
evidence_tier_app: C
safety: {sensitivity_first: true, llm_override: forbidden}
open_questions: [콘택트렌즈·외상·화학물질 노출 등 다른 안과 응급은 미포함, 충혈 매핑 근거 없음]
---

# 레드플래그 규칙 RF-EYE-ACUTE — 급성 눈 통증·시력 이상 규칙 (초안)

> ⚠️ **의사 검수 전 초안 — 배포 불가.** 트리거 조건·임계값은 응급의학과 등 자문의사가 확정합니다. 이 문서의 조건은 *출처에 있는 사실을 규칙 구조로 옮긴 후보*입니다.

## 1. 목적
급성 폐쇄각 녹내장 등 시력을 위협하는 상태 가능성에서 응급 안내를 띄운다.

## 2. 트리거(결정론적, 민감도 우선)
```yaml
logic: ANY
note: TBD_physician
conditions:
- id: T1
  all:
  - region_in: [face_periorbital]
  - symptom_any: [visual_disturbance]
  - symptom_any: [nausea_vomiting, headache, eye_redness]
  claims: [C1]
```

## 3. 근거 (claims)
| claim_id | 요약 | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 급성 폐쇄각 녹내장은 안과 응급; 늦은 인지는 실명 초래; 전형 증상은 갑작스러운 눈 통증·두통·시야 흐림·오심·구토 | SRC-PMID-26535174 — 초록 | 리뷰(2015) | verified_in_fulltext |

## 4. 출력
- 화면: EMERGENCY_STOP · 고정 문구 ID `MSG-RF-EYE-001` (생성형 아님)
- 문구 초안(미승인): 눈이 갑자기 아프고 시야가 흐려지거나 구토가 있으면 시력을 잃을 수 있는 응급일 수 있습니다. 지금 응급실이나 안과 응급 진료를 받으세요. (문구 초안 — 의사 확정 전)
- 동작: show_emergency_screen, log_event
- LLM 개입: 금지

## 5. 미해결 (확인 필요)
- [ ] 콘택트렌즈·외상·화학물질 노출 등 다른 안과 응급은 미포함
- [ ] 충혈 매핑 근거 없음
- [ ] gold vignette 세트(의사 작성)로 회귀 테스트
- [ ] 국내 응급 체계(119) 문구 확정
