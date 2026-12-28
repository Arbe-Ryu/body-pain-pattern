---
kb_id: KB-RF-cauda-equina
rule_id: RF-CAUDA-EQUINA
kb_version: 0.3.0
doc_type: red_flag_rule
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [신경외과, 정형외과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안)
language: ko
rule_type: deterministic
name_ko: 마미증후군 의심 규칙
applies_to_regions: [back_lumbar, back_sacral_buttock, perineum_saddle, leg_posterior_radiating]
trigger:
  logic: ANY
  note: 경고 소견 중 '1개'로 발동(민감도 우선) — 특이도·과다 경고는 의사 결정(TBD_physician).
  conditions:
  - id: T1
    all:
    - region_in: [back_lumbar, back_sacral_buttock, leg_posterior_radiating, perineum_saddle]
    - symptom_any: [saddle_anesthesia]
    claims: [C1]
  - id: T2
    all:
    - region_in: [back_lumbar, back_sacral_buttock, leg_posterior_radiating, perineum_saddle]
    - symptom_any: [bladder_bowel_dysfunction]
    claims: [C1]
  - id: T3
    all:
    - region_in: [back_lumbar, leg_posterior_radiating]
    - symptom_any: [limb_weakness]
    - symptom_any: [radiation_leg]
    claims: [C2]
output:
  screen: EMERGENCY_STOP
  message_id: MSG-RF-CES-001
  draft_message_ko: 허리 통증과 함께 항문·성기 주변 감각 이상, 소변·대변 조절 문제, 다리 힘 빠짐이 있다면 응급일 수 있습니다. 바로 응급실로 가세요. (문구 초안 — 의사 확정 전)
  message_status: draft_pending_physician_approval
  actions: [show_emergency_screen, offer_call_119, log_event]
  llm_override: forbidden
claims:
- {id: C1, source_id: SRC-PMID-40000448, pmid: '40000448', location: RESULTS, source_level: 체계적 고찰(2025), summary_ko: '지침들의 공통 적색경보: 회음부/안장 감각 이상, 방광·장 기능 이상; 경보 시 긴급 MRI', anchor_phrase: Red flags included in all papers were perianal/perineal/saddle sensory disturbance and bladder or bowel dysfunction, grounding: verified_in_abstract, verification_url: null}
- {id: C2, source_id: SRC-PMID-40000448, pmid: '40000448', location: RESULTS, source_level: 체계적 고찰(2025), summary_ko: '9편 중 8편 좌골신경통, 5편 새 운동 약화 포함', anchor_phrase: '8/9 papers included radicular/sciatic pain, 5/9 included new motor weakness', grounding: verified_in_abstract, verification_url: null}
- {id: C3, source_id: SRC-PMID-28637110, pmid: '28637110', location: 초록, source_level: 체계적 고찰(2017), summary_ko: '''적색경보'' 증상 다수가 이미 후기·비가역 소견 — 조기 위험 환자 의뢰 강조', anchor_phrase: Only 32% of the symptoms/signs were true, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-40000448, type: guideline, pmid: '40000448', pmcid: null, doi: 10.1007/s00586-025-08732-0, url: 'https://pubmed.ncbi.nlm.nih.gov/40000448/', year: 2025, citation: 'Hennessy O, Devitt AT, Synnott K, et al. Assessment and early investigation of cauda equina syndrome- a systematic review of existing international guidelines and summary of the current evidence. Eur Spine J. 2025;34(4):1545-1551.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-28637110, type: guideline, pmid: '28637110', pmcid: null, doi: 10.1080/02688697.2017.1297364, url: 'https://pubmed.ncbi.nlm.nih.gov/28637110/', year: 2017, citation: 'Todd NV. Guidelines for cauda equina syndrome. Red flags and white flags. Systematic review and implications for triage. Br J Neurosurg. 2017;31(3):336-339.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-35180641, type: meta_analysis, pmid: '35180641', pmcid: null, doi: 10.1016/j.msksp.2022.102523, url: 'https://pubmed.ncbi.nlm.nih.gov/35180641/', year: 2022, citation: 'Tabrah J, Wilson N, Phillips D, et al. Can digital rectal examination be used to detect cauda equina compression in people presenting with acute cauda equina syndrome? A systematic review and meta-analysis of diagnostic test accuracy studies. Musculoskelet Sci Pract. 2022;58:102523.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: NCBI E-utilities, retrieved_on: '2026-11-27'}
evidence_tier_app: B
safety: {sensitivity_first: true, llm_override: forbidden}
open_questions: [★ 후기 증상만 경고하면 늦음(C3) — 조기 단계 증상(양측 좌골신경통·진행성 약화) 처리를 의사와 설계, DRE는 앱이 안내하지 않음(35180641), 허리디스크 환자 전체에 경고가 뜨는 과다 경고 문제]
---

# 레드플래그 규칙 RF-CAUDA-EQUINA — 마미증후군 의심 규칙 (초안)

> ⚠️ **의사 검수 전 초안 — 배포 불가.** 트리거 조건·임계값은 응급의학과 등 자문의사가 확정합니다. 이 문서의 조건은 *출처에 있는 사실을 규칙 구조로 옮긴 후보*입니다.

## 1. 목적
허리·다리 통증에 안장 부위 감각 이상, 배뇨·배변 기능 이상, 진행하는 다리 근력 저하가 있으면 긴급 MRI가 필요한 마미증후군 가능성을 응급으로 안내한다.

## 2. 트리거(결정론적, 민감도 우선)
```yaml
logic: ANY
note: 경고 소견 중 '1개'로 발동(민감도 우선) — 특이도·과다 경고는 의사 결정(TBD_physician).
conditions:
- id: T1
  all:
  - region_in: [back_lumbar, back_sacral_buttock, leg_posterior_radiating, perineum_saddle]
  - symptom_any: [saddle_anesthesia]
  claims: [C1]
- id: T2
  all:
  - region_in: [back_lumbar, back_sacral_buttock, leg_posterior_radiating, perineum_saddle]
  - symptom_any: [bladder_bowel_dysfunction]
  claims: [C1]
- id: T3
  all:
  - region_in: [back_lumbar, leg_posterior_radiating]
  - symptom_any: [limb_weakness]
  - symptom_any: [radiation_leg]
  claims: [C2]
```

## 3. 근거 (claims)
| claim_id | 요약 | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 지침들의 공통 적색경보: 회음부/안장 감각 이상, 방광·장 기능 이상; 경보 시 긴급 MRI | SRC-PMID-40000448 — RESULTS | 체계적 고찰(2025) | verified_in_abstract |
| C2 | 9편 중 8편 좌골신경통, 5편 새 운동 약화 포함 | SRC-PMID-40000448 — RESULTS | 체계적 고찰(2025) | verified_in_abstract |
| C3 | '적색경보' 증상 다수가 이미 후기·비가역 소견 — 조기 위험 환자 의뢰 강조 | SRC-PMID-28637110 — 초록 | 체계적 고찰(2017) | verified_in_abstract |

## 4. 출력
- 화면: EMERGENCY_STOP · 고정 문구 ID `MSG-RF-CES-001` (생성형 아님)
- 문구 초안(미승인): 허리 통증과 함께 항문·성기 주변 감각 이상, 소변·대변 조절 문제, 다리 힘 빠짐이 있다면 응급일 수 있습니다. 바로 응급실로 가세요. (문구 초안 — 의사 확정 전)
- 동작: show_emergency_screen, offer_call_119, log_event
- LLM 개입: 금지

## 5. 미해결 (확인 필요)
- [ ] ★ 후기 증상만 경고하면 늦음(C3) — 조기 단계 증상(양측 좌골신경통·진행성 약화) 처리를 의사와 설계
- [ ] DRE는 앱이 안내하지 않음(35180641)
- [ ] 허리디스크 환자 전체에 경고가 뜨는 과다 경고 문제
- [ ] gold vignette 세트(의사 작성)로 회귀 테스트
- [ ] 국내 응급 체계(119) 문구 확정
