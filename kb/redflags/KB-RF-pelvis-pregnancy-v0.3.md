---
kb_id: KB-RF-pelvis-pregnancy
rule_id: RF-PELVIS-PREGNANCY
kb_version: 0.3.0
doc_type: red_flag_rule
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [산부인과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안)
language: ko
rule_type: deterministic
name_ko: 임신 가능 여성의 아랫배 통증 응급 규칙
applies_to_regions: [abd9_hypogastric, abd9_right_iliac, abd9_left_iliac, perineum_saddle]
trigger:
  logic: ANY
  note: '''임신 가능성'' 입력(마지막 월경·임신 테스트)은 앱 입력 설계 필요. TBD_physician.'
  conditions:
  - id: T1
    all:
    - region_in: [abd9_hypogastric, abd9_right_iliac, abd9_left_iliac]
    - symptom_any: [vaginal_bleeding, amenorrhea]
    - {profile: female_of_reproductive_age}
    claims: [C1, C2]
  - id: T2
    all:
    - region_in: [abd9_hypogastric, abd9_right_iliac, abd9_left_iliac]
    - symptom_any: [syncope, shock_signs]
    - {profile: female_of_reproductive_age}
    claims: [C2, C3]
  - id: T3
    all:
    - region_in: [abd9_hypogastric, abd9_right_iliac, abd9_left_iliac]
    - quality_in: [sudden_severe]
    - symptom_any: [nausea_vomiting]
    - {profile: female}
    claims: [C4, C5]
output:
  screen: EMERGENCY_STOP
  message_id: MSG-RF-PELVIS-001
  draft_message_ko: 임신했을 수 있고 아랫배가 아프며 출혈이 있거나 어지럽다면 응급일 수 있습니다. 바로 응급실이나 산부인과 응급 진료를 받으세요. (문구 초안 — 의사 확정 전)
  message_status: draft_pending_physician_approval
  actions: [show_emergency_screen, offer_call_119, log_event]
  llm_override: forbidden
claims:
- {id: C1, source_id: SRC-PMID-40564186, pmid: '40564186', location: 초록, source_level: 리뷰(2025), summary_ko: 자궁외임신은 무월경·약간의 질출혈·골반/복부 통증이 특징, anchor_phrase: amenorrhea with some vaginal bleeding, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-40564186, pmid: '40564186', location: 초록, source_level: 리뷰(2025), summary_ko: '통증은 주로 아랫배, 퍼지는 통증은 생명 위협 가능성을 시사', anchor_phrase: It is mostly located in the lower abdomen, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-36999281, pmid: '36999281', location: 초록, source_level: 리뷰(2023), summary_ko: 자궁외임신 파열은 임신 초기 모성 사망의 주요 원인, anchor_phrase: ruptures are the leading cause of maternal mortality, grounding: verified_in_fulltext, verification_url: null}
- {id: C4, source_id: SRC-PMID-35770141, pmid: '35770141', location: 초록, source_level: 리뷰(2022), summary_ko: 난소 염전은 전형적으로 갑작스러운 복통과 구토, anchor_phrase: Torsion classically presents with sudden onset abdominal pai, grounding: verified_in_fulltext, verification_url: null}
- {id: C5, source_id: SRC-PMID-35770141, pmid: '35770141', location: 초록, source_level: 리뷰(2022), summary_ko: 수술 시 상당수에서 난소 괴사 확인 — 지연 위험, anchor_phrase: were found to have necrosis of the affected ovary at the tim, grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-40564186, type: narrative_review, pmid: '40564186', pmcid: PMC12191334, doi: 10.3390/biomedicines13061465, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12191334/', year: 2025, citation: 'Papageorgiou D, Sapantzoglou I, Prokopakis I, et al. Tubal Ectopic Pregnancy: From Diagnosis to Treatment. Biomedicines. 2025;13(6).', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-36999281, type: narrative_review, pmid: '36999281', pmcid: PMC10071153, doi: 10.1177/17455057231160349, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10071153/', year: 2023, citation: 'Mullany K, Minneci M, Monjazeb R, et al. Overview of ectopic pregnancy diagnosis, management, and innovation. Womens Health (Lond). 2023;19:17455057231160349.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-35770141, type: narrative_review, pmid: '35770141', pmcid: PMC9236466, doi: 10.2147/OAEM.S342725, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9236466/', year: 2022, citation: 'Scheier E. Diagnosis and Management of Pediatric Ovarian Torsion in the Emergency Department: Current Insights. Open Access Emerg Med. 2022;14:283-291.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
retrieval: {tool: NCBI E-utilities, retrieved_on: '2026-11-27'}
evidence_tier_app: B
safety: {sensitivity_first: true, llm_override: forbidden}
open_questions: [T3는 임신 여부와 무관(염전) — 성별/연령 프로필 입력 설계 필요, RLQ 통증은 충수염과 중복 — 동시 표시 정책 필요, 임신 테스트 음성이어도 배제 불가 문구 확정 필요]
---

# 레드플래그 규칙 RF-PELVIS-PREGNANCY — 임신 가능 여성의 아랫배 통증 응급 규칙 (초안)

> ⚠️ **의사 검수 전 초안 — 배포 불가.** 트리거 조건·임계값은 응급의학과 등 자문의사가 확정합니다. 이 문서의 조건은 *출처에 있는 사실을 규칙 구조로 옮긴 후보*입니다.

## 1. 목적
임신 가능성이 있는 여성의 아랫배 통증에서 자궁외임신 파열·난소 염전 가능성을 놓치지 않기 위해 응급 안내를 띄운다.

## 2. 트리거(결정론적, 민감도 우선)
```yaml
logic: ANY
note: '''임신 가능성'' 입력(마지막 월경·임신 테스트)은 앱 입력 설계 필요. TBD_physician.'
conditions:
- id: T1
  all:
  - region_in: [abd9_hypogastric, abd9_right_iliac, abd9_left_iliac]
  - symptom_any: [vaginal_bleeding, amenorrhea]
  - {profile: female_of_reproductive_age}
  claims: [C1, C2]
- id: T2
  all:
  - region_in: [abd9_hypogastric, abd9_right_iliac, abd9_left_iliac]
  - symptom_any: [syncope, shock_signs]
  - {profile: female_of_reproductive_age}
  claims: [C2, C3]
- id: T3
  all:
  - region_in: [abd9_hypogastric, abd9_right_iliac, abd9_left_iliac]
  - quality_in: [sudden_severe]
  - symptom_any: [nausea_vomiting]
  - {profile: female}
  claims: [C4, C5]
```

## 3. 근거 (claims)
| claim_id | 요약 | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 자궁외임신은 무월경·약간의 질출혈·골반/복부 통증이 특징 | SRC-PMID-40564186 — 초록 | 리뷰(2025) | verified_in_fulltext |
| C2 | 통증은 주로 아랫배, 퍼지는 통증은 생명 위협 가능성을 시사 | SRC-PMID-40564186 — 초록 | 리뷰(2025) | verified_in_fulltext |
| C3 | 자궁외임신 파열은 임신 초기 모성 사망의 주요 원인 | SRC-PMID-36999281 — 초록 | 리뷰(2023) | verified_in_fulltext |
| C4 | 난소 염전은 전형적으로 갑작스러운 복통과 구토 | SRC-PMID-35770141 — 초록 | 리뷰(2022) | verified_in_fulltext |
| C5 | 수술 시 상당수에서 난소 괴사 확인 — 지연 위험 | SRC-PMID-35770141 — 초록 | 리뷰(2022) | verified_in_fulltext |

## 4. 출력
- 화면: EMERGENCY_STOP · 고정 문구 ID `MSG-RF-PELVIS-001` (생성형 아님)
- 문구 초안(미승인): 임신했을 수 있고 아랫배가 아프며 출혈이 있거나 어지럽다면 응급일 수 있습니다. 바로 응급실이나 산부인과 응급 진료를 받으세요. (문구 초안 — 의사 확정 전)
- 동작: show_emergency_screen, offer_call_119, log_event
- LLM 개입: 금지

## 5. 미해결 (확인 필요)
- [ ] T3는 임신 여부와 무관(염전) — 성별/연령 프로필 입력 설계 필요
- [ ] RLQ 통증은 충수염과 중복 — 동시 표시 정책 필요
- [ ] 임신 테스트 음성이어도 배제 불가 문구 확정 필요
- [ ] gold vignette 세트(의사 작성)로 회귀 테스트
- [ ] 국내 응급 체계(119) 문구 확정
