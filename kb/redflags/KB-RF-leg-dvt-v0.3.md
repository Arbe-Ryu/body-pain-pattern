---
kb_id: KB-RF-leg-dvt
rule_id: RF-LEG-DVT
kb_version: 0.3.0
doc_type: red_flag_rule
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [혈관외과, 응급의학과, 순환기내과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안)
language: ko
rule_type: deterministic
name_ko: 다리 부종·통증(심부정맥혈전 의심) 규칙
applies_to_regions: [lower_leg_calf, thigh]
trigger:
  logic: ANY
  note: Wells 점수는 앱에서 계산하지 않음(검증 전). 조합은 TBD_physician.
  conditions:
  - id: T1
    all:
    - region_in: [lower_leg_calf, thigh]
    - symptom_any: [limb_swelling]
    claims: [C1, C3, C4]
  - id: T2
    all:
    - region_in: [lower_leg_calf, thigh]
    - symptom_any: [limb_swelling, calf_tenderness]
    - symptom_any: [dyspnea]
    claims: [C2]
    escalate_to: RF-CHEST-ACUTE
output:
  screen: SAME_DAY_ALERT
  message_id: MSG-RF-LEG-001
  draft_message_ko: 한쪽 다리가 붓고 아프다면 혈전일 수 있어 오늘 안에 진료를 받으세요. 숨이 차거나 가슴이 아프면 즉시 응급실로 가세요. (문구 초안 — 의사 확정 전)
  message_status: draft_pending_physician_approval
  actions: [show_same_day_alert, log_event]
  llm_override: forbidden
claims:
- {id: C1, source_id: SRC-PMID-40956909, pmid: '40956909', location: Conclusion, source_level: '서술적 리뷰(2025, 원위부 DVT)', summary_ko: 원위부 DVT는 양성·자연소실 질환이 아니며 잠재적으로 심각한 위험, anchor_phrase: is not a benign and self-limiting condition, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-37207830, pmid: '37207830', location: 초록, source_level: 리뷰(2023), summary_ko: 폐색전증 치료 지연은 치명적일 수 있음, anchor_phrase: A delay in treatment can be fatal, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-22287864, pmid: '22287864', location: Clinical presentation, source_level: 리뷰(2011), summary_ko: 증상이 있는 근위부 DVT는 다리 통증·종아리 압통·다리 부종으로 나타날 수 있음, anchor_phrase: 'Symptomatic patients with proximal DVT may present with lower extremity pain, calf tenderness, and lower extremity swelling', grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-27699156, pmid: '27699156', location: Diagnosis, source_level: 한국 진료지침(2016), summary_ko: DVT 증상(부종·통증·홍반)은 비특이적, anchor_phrase: 'symptoms of acute DVT, including edema, pain, and erythema, are non-specific', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-40956909, type: narrative_review, pmid: '40956909', pmcid: PMC12441256, doi: 10.1177/00368504251364934, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12441256/', year: 2025, citation: 'Tang Y, Luo Z, Ye X. Isolated distal deep vein thrombosis: Diagnosis and management. Sci Prog. 2025;108(3):368504251364934.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-37207830, type: narrative_review, pmid: '37207830', pmcid: PMC10568061, doi: 10.1016/j.ihj.2023.05.007, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10568061/', year: 2023, citation: 'Khandait H, Harkut P, Khandait V, et al. Acute pulmonary embolism: Diagnosis and management. Indian Heart J. 2023;75(5):335-342.', license: CC BY-NC-ND-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-22287864, type: primary_study, pmid: '22287864', pmcid: PMC3262341, doi: 10.2147/JBM.S19009, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3262341/', year: 2011, citation: 'Kesieme E, Kesieme C, Jebbin N, et al. Deep vein thrombosis: a clinical review. J Blood Med. 2011;2:59-69.', license: PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인, reuse: summary_and_link_only}
- {id: SRC-PMID-27699156, type: guideline, pmid: '27699156', pmcid: PMC5045251, doi: 10.5758/vsi.2016.32.3.77, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5045251/', year: 2016, citation: 'Min SK, Kim YH, Joh JH, et al. Diagnosis and Treatment of Lower Extremity Deep Vein Thrombosis: Korean Practice Guidelines. Vasc Specialist Int. 2016;32(3):77-104.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
retrieval: {tool: NCBI E-utilities, retrieved_on: '2026-11-27'}
evidence_tier_app: D
safety: {sensitivity_first: true, llm_override: forbidden}
open_questions: [근거 출처가 원위부 DVT 한정 서술적 리뷰 — 임상 가이드라인(ASH/NICE)으로 보강 필요, 'v3: T1(다리 부종) 근거 연결(C3·C4). 비특이성(C4) 때문에 과다 경보 가능 — 임계·문구는 의사 확정']
---

# 레드플래그 규칙 RF-LEG-DVT — 다리 부종·통증(심부정맥혈전 의심) 규칙 (초안)

> ⚠️ **의사 검수 전 초안 — 배포 불가.** 트리거 조건·임계값은 응급의학과 등 자문의사가 확정합니다. 이 문서의 조건은 *출처에 있는 사실을 규칙 구조로 옮긴 후보*입니다.

## 1. 목적
한쪽 다리의 부종과 통증은 심부정맥혈전·폐색전 위험이 있어 당일 평가를 안내하고, 호흡곤란·가슴통증이 동반되면 응급(RF-CHEST-ACUTE)으로 상향한다.

## 2. 트리거(결정론적, 민감도 우선)
```yaml
logic: ANY
note: Wells 점수는 앱에서 계산하지 않음(검증 전). 조합은 TBD_physician.
conditions:
- id: T1
  all:
  - region_in: [lower_leg_calf, thigh]
  - symptom_any: [limb_swelling]
  claims: [C1, C3, C4]
- id: T2
  all:
  - region_in: [lower_leg_calf, thigh]
  - symptom_any: [limb_swelling, calf_tenderness]
  - symptom_any: [dyspnea]
  claims: [C2]
  escalate_to: RF-CHEST-ACUTE
```

## 3. 근거 (claims)
| claim_id | 요약 | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 원위부 DVT는 양성·자연소실 질환이 아니며 잠재적으로 심각한 위험 | SRC-PMID-40956909 — Conclusion | 서술적 리뷰(2025, 원위부 DVT) | verified_in_fulltext |
| C2 | 폐색전증 치료 지연은 치명적일 수 있음 | SRC-PMID-37207830 — 초록 | 리뷰(2023) | verified_in_fulltext |
| C3 | 증상이 있는 근위부 DVT는 다리 통증·종아리 압통·다리 부종으로 나타날 수 있음 | SRC-PMID-22287864 — Clinical presentation | 리뷰(2011) | verified_in_fulltext |
| C4 | DVT 증상(부종·통증·홍반)은 비특이적 | SRC-PMID-27699156 — Diagnosis | 한국 진료지침(2016) | verified_in_fulltext |

## 4. 출력
- 화면: SAME_DAY_ALERT · 고정 문구 ID `MSG-RF-LEG-001` (생성형 아님)
- 문구 초안(미승인): 한쪽 다리가 붓고 아프다면 혈전일 수 있어 오늘 안에 진료를 받으세요. 숨이 차거나 가슴이 아프면 즉시 응급실로 가세요. (문구 초안 — 의사 확정 전)
- 동작: show_same_day_alert, log_event
- LLM 개입: 금지

## 5. 미해결 (확인 필요)
- [ ] 근거 출처가 원위부 DVT 한정 서술적 리뷰 — 임상 가이드라인(ASH/NICE)으로 보강 필요
- [ ] v3: T1(다리 부종) 근거 연결(C3·C4). 비특이성(C4) 때문에 과다 경보 가능 — 임계·문구는 의사 확정
- [ ] gold vignette 세트(의사 작성)로 회귀 테스트
- [ ] 국내 응급 체계(119) 문구 확정
