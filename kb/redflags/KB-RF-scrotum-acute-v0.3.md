---
kb_id: KB-RF-scrotum-acute
rule_id: RF-SCROTUM-ACUTE
kb_version: 0.3.0
doc_type: red_flag_rule
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [비뇨의학과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안)
language: ko
rule_type: deterministic
name_ko: 급성 음낭(고환) 통증 응급 규칙(고환 염전 배제)
applies_to_regions: [scrotum_testis]
trigger:
  logic: ANY
  note: TBD_physician — 현재는 보수적(음낭 영역 통증이면 발동). 소아의 하복부·사타구니 통증 연결은 추론층(INF) 후보로만 존재, 규칙 아님.
  conditions:
  - id: T1
    all:
    - region_in: [scrotum_testis]
    claims: [C1, C2]
  - id: T2
    all:
    - region_in: [scrotum_testis]
    - quality_in: [sudden_severe]
    claims: [C3]
  - id: T3
    all:
    - region_in: [scrotum_testis]
    - symptom_any: [nausea_vomiting]
    claims: [C3]
output:
  screen: EMERGENCY_STOP
  message_id: MSG-RF-SCROTUM-001
  draft_message_ko: 갑자기 고환(음낭)이 아프다면 고환이 꼬인 응급 상황일 수 있습니다. 몇 시간 안에 치료해야 고환을 살릴 수 있으니 지금 응급실로 가세요. (문구 초안 — 의사 확정 전)
  message_status: draft_pending_physician_approval
  actions: [show_emergency_screen, hide_condition_list, offer_call_119, log_event]
  llm_override: forbidden
claims:
- {id: C1, source_id: SRC-PMID-25598931, pmid: '25598931', location: Testicular torsion, source_level: 리뷰(대한비뇨의학회지 Korean J Urol 2015), summary_ko: 급성 음낭 통증은 고환 염전 배제를 위해 신속한 처치가 필요한 응급, anchor_phrase: 'In its acute form, scrotal pain is a medical emergency requiring prompt attention to rule out testicular torsion', grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-40352219, pmid: '40352219', location: Introduction, source_level: 체계적 고찰·메타분석(2025), summary_ko: 첫 6시간 내 치료 시 97.2%에서 고환 절제를 피함, anchor_phrase: can prevent the need for orchiectomy in 97.2% of cases when treated within the first six hours, grounding: verified_in_fulltext, verification_url: null}
- {id: C3, source_id: SRC-PMID-34043256, pmid: '34043256', location: Testicular torsion, source_level: 리뷰(2021), summary_ko: 고환 염전은 보통 한쪽 음낭의 심한 급성 통증·오심·구토로 나타남, anchor_phrase: 'patients with testicular torsion usually present with symptoms of severe acute unilateral scrotal pain, nausea, and vomiting', grounding: verified_in_fulltext, verification_url: null}
sources:
- {id: SRC-PMID-25598931, type: narrative_review, pmid: '25598931', pmcid: PMC4294852, doi: 10.4111/kju.2015.56.1.3, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4294852/', year: 2015, citation: 'Gordhan CG, Sadeghi-Nejad H. Scrotal pain: evaluation and management. Korean J Urol. 2015;56(1):3-11.', license: CC BY-NC-3.0, reuse: summary_and_link_only}
- {id: SRC-PMID-40352219, type: meta_analysis, pmid: '40352219', pmcid: PMC12059872, doi: 10.52225/narra.v5i1.1785, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12059872/', year: 2025, citation: 'Brodjonegoro SR, Rizal DM, Arfian N, et al. Association of MPV, NLR, PLR and CRP on testicular salvage in testicular torsion: A systematic review and meta-analysis. Narra J. 2025;5(1):e1785.', license: CC BY-NC-4.0, reuse: summary_and_link_only}
- {id: SRC-PMID-34043256, type: narrative_review, pmid: '34043256', pmcid: PMC8640938, doi: 10.1111/andr.13057, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8640938/', year: 2021, citation: 'Tenuta M, Sesti F, Bonaventura I, et al. Use of contrast enhanced ultrasound in testicular diseases: A comprehensive review. Andrology. 2021;9(5):1369-1382.', license: CC BY-4.0, reuse: excerpt_with_attribution}
retrieval: {tool: NCBI E-utilities, retrieved_on: '2026-11-27'}
evidence_tier_app: B
safety: {sensitivity_first: true, llm_override: forbidden}
open_questions: [★ 응급 — 비뇨의학과·응급의학과 확정 필수, T1(음낭 통증만으로 발동)은 과다 경고 가능 — 부고환염 등 비응급 원인과의 정책 결정 필요, 소아 복통만 호소하는 경우 미포함(추론층 INF 참고)]
---

# 레드플래그 규칙 RF-SCROTUM-ACUTE — 급성 음낭(고환) 통증 응급 규칙(고환 염전 배제) (초안)

> ⚠️ **의사 검수 전 초안 — 배포 불가.** 트리거 조건·임계값은 응급의학과 등 자문의사가 확정합니다. 이 문서의 조건은 *출처에 있는 사실을 규칙 구조로 옮긴 후보*입니다.

## 1. 목적
급성 음낭 통증은 고환 염전 가능성 때문에 시간이 고환 보존을 좌우하므로, 다른 안내보다 먼저 응급 안내를 띄운다(민감도 우선).

## 2. 트리거(결정론적, 민감도 우선)
```yaml
logic: ANY
note: TBD_physician — 현재는 보수적(음낭 영역 통증이면 발동). 소아의 하복부·사타구니 통증 연결은 추론층(INF) 후보로만 존재, 규칙 아님.
conditions:
- id: T1
  all:
  - region_in: [scrotum_testis]
  claims: [C1, C2]
- id: T2
  all:
  - region_in: [scrotum_testis]
  - quality_in: [sudden_severe]
  claims: [C3]
- id: T3
  all:
  - region_in: [scrotum_testis]
  - symptom_any: [nausea_vomiting]
  claims: [C3]
```

## 3. 근거 (claims)
| claim_id | 요약 | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 급성 음낭 통증은 고환 염전 배제를 위해 신속한 처치가 필요한 응급 | SRC-PMID-25598931 — Testicular torsion | 리뷰(대한비뇨의학회지 Korean J Urol 2015) | verified_in_fulltext |
| C2 | 첫 6시간 내 치료 시 97.2%에서 고환 절제를 피함 | SRC-PMID-40352219 — Introduction | 체계적 고찰·메타분석(2025) | verified_in_fulltext |
| C3 | 고환 염전은 보통 한쪽 음낭의 심한 급성 통증·오심·구토로 나타남 | SRC-PMID-34043256 — Testicular torsion | 리뷰(2021) | verified_in_fulltext |

## 4. 출력
- 화면: EMERGENCY_STOP · 고정 문구 ID `MSG-RF-SCROTUM-001` (생성형 아님)
- 문구 초안(미승인): 갑자기 고환(음낭)이 아프다면 고환이 꼬인 응급 상황일 수 있습니다. 몇 시간 안에 치료해야 고환을 살릴 수 있으니 지금 응급실로 가세요. (문구 초안 — 의사 확정 전)
- 동작: show_emergency_screen, hide_condition_list, offer_call_119, log_event
- LLM 개입: 금지

## 5. 미해결 (확인 필요)
- [ ] ★ 응급 — 비뇨의학과·응급의학과 확정 필수
- [ ] T1(음낭 통증만으로 발동)은 과다 경고 가능 — 부고환염 등 비응급 원인과의 정책 결정 필요
- [ ] 소아 복통만 호소하는 경우 미포함(추론층 INF 참고)
- [ ] gold vignette 세트(의사 작성)로 회귀 테스트
- [ ] 국내 응급 체계(119) 문구 확정
