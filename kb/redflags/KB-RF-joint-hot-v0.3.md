---
kb_id: KB-RF-joint-hot
rule_id: RF-JOINT-HOT
kb_version: 0.3.0
doc_type: red_flag_rule
status: DRAFT_NOT_FOR_RELEASE
review_status: draft
reviewers: []
clinical_review:
  required_specialties: [정형외과, 류마티스내과, 응급의학과]
  reviewers: []
  approved_at: null
created: '2026-11-27'
created_by: kb-pipeline (AI 보조 초안)
language: ko
rule_type: deterministic
name_ko: 열감·발열 동반 관절 부종(화농성 관절염 배제) 규칙
applies_to_regions: [knee, ankle, hip, shoulder, elbow, wrist_hand]
trigger:
  logic: ANY
  note: TBD_physician
  conditions:
  - id: T1
    all:
    - region_in: [knee, ankle, hip, shoulder, elbow, wrist_hand]
    - symptom_any: [joint_swelling, joint_redness_warmth]
    - symptom_any: [fever]
    claims: [C1, C2]
output:
  screen: SAME_DAY_ALERT
  message_id: MSG-RF-JOINT-001
  draft_message_ko: 한 관절이 붓고 뜨겁고 열이 난다면 관절 감염일 수 있어 오늘 안에 진료를 받으세요. (문구 초안 — 의사 확정 전)
  message_status: draft_pending_physician_approval
  actions: [show_same_day_alert, log_event]
  llm_override: forbidden
claims:
- {id: C1, source_id: SRC-PMID-37249986, pmid: '37249986', location: Introduction, source_level: 리뷰(2023), summary_ko: '급성 화농성 관절염은 드물지만 심각한 정형외과 응급이며, 치료하지 않으면 패혈증으로 진행 가능', anchor_phrase: rare and serious orthopedic emergency, grounding: verified_in_fulltext, verification_url: null}
- {id: C2, source_id: SRC-PMID-37919201, pmid: '37919201', location: 초록, source_level: 스페인 지침 요약(2024), summary_ko: 화농성 관절염은 관절 파괴 위험 때문에 의학적 응급, anchor_phrase: is a medical emergency because of the risk of joint destruction and subsequent sequelae, grounding: verified_in_abstract, verification_url: null}
sources:
- {id: SRC-PMID-37249986, type: narrative_review, pmid: '37249986', pmcid: PMC10214960, doi: 10.3389/fcimb.2023.1193645, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10214960/', year: 2023, citation: 'He M, Arthur Vithran DT, Pan L, et al. An update on recent progress of the epidemiology, etiology, diagnosis, and treatment of acute septic arthritis: a review. Front Cell Infect Microbiol. 2023;13:1193645.', license: CC BY-4.0, reuse: excerpt_with_attribution}
- {id: SRC-PMID-37919201, type: guideline, pmid: '37919201', pmcid: null, doi: 10.1016/j.eimce.2023.07.007, url: 'https://pubmed.ncbi.nlm.nih.gov/37919201/', year: 2024, citation: 'Benito N, Martínez-Pastor JC, Lora-Tamayo J, et al. Executive summary: Guidelines for the diagnosis and treatment of septic arthritis in adults and children, developed by the GEIO (SEIMC), SEIP and SECOT. Enferm Infecc Microbiol Clin (Engl Ed). 2024;42(4):208-214.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
- {id: SRC-PMID-31899698, type: narrative_review, pmid: '31899698', pmcid: null, doi: 10.2106/JBJS.RVW.19.00059, url: 'https://pubmed.ncbi.nlm.nih.gov/31899698/', year: 2020, citation: 'Elsissy JG, Liu JN, Wilton PJ, et al. Bacterial Septic Arthritis of the Adult Native Knee Joint: A Review. JBJS Rev. 2020;8(1):e0059.', license: '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지', reuse: summary_and_link_only}
retrieval: {tool: NCBI E-utilities, retrieved_on: '2026-11-27'}
evidence_tier_app: D
safety: {sensitivity_first: true, llm_override: forbidden}
open_questions: [★ 증상 조합 근거 문장 미확보 — 트리거는 unverified, 스페인 지침(37919201) 초록은 '의료 응급' 서술만 — 본문 확인 필요, 출처가 '화농성 관절염은 응급'임을 확인 — 발열+열감+붓기 조합 트리거는 여전히 근거 문장 없음(unverified), 출처상 응급인데 규칙 수준은 same_day — 의사 확정 필요(상향 검토)]
---

# 레드플래그 규칙 RF-JOINT-HOT — 열감·발열 동반 관절 부종(화농성 관절염 배제) 규칙 (초안)

> ⚠️ **의사 검수 전 초안 — 배포 불가.** 트리거 조건·임계값은 응급의학과 등 자문의사가 확정합니다. 이 문서의 조건은 *출처에 있는 사실을 규칙 구조로 옮긴 후보*입니다.

## 1. 목적
열감·붓기·발열이 있는 한 관절은 화농성 관절염(정형외과 응급) 가능성이 있어 당일 평가를 안내한다.

## 2. 트리거(결정론적, 민감도 우선)
```yaml
logic: ANY
note: TBD_physician
conditions:
- id: T1
  all:
  - region_in: [knee, ankle, hip, shoulder, elbow, wrist_hand]
  - symptom_any: [joint_swelling, joint_redness_warmth]
  - symptom_any: [fever]
  claims: [C1, C2]
```

## 3. 근거 (claims)
| claim_id | 요약 | 출처·위치 | 출처 내 근거수준 | 근거 문구 검증 |
|---|---|---|---|---|
| C1 | 급성 화농성 관절염은 드물지만 심각한 정형외과 응급이며, 치료하지 않으면 패혈증으로 진행 가능 | SRC-PMID-37249986 — Introduction | 리뷰(2023) | verified_in_fulltext |
| C2 | 화농성 관절염은 관절 파괴 위험 때문에 의학적 응급 | SRC-PMID-37919201 — 초록 | 스페인 지침 요약(2024) | verified_in_abstract |

## 4. 출력
- 화면: SAME_DAY_ALERT · 고정 문구 ID `MSG-RF-JOINT-001` (생성형 아님)
- 문구 초안(미승인): 한 관절이 붓고 뜨겁고 열이 난다면 관절 감염일 수 있어 오늘 안에 진료를 받으세요. (문구 초안 — 의사 확정 전)
- 동작: show_same_day_alert, log_event
- LLM 개입: 금지

## 5. 미해결 (확인 필요)
- [ ] ★ 증상 조합 근거 문장 미확보 — 트리거는 unverified
- [ ] 스페인 지침(37919201) 초록은 '의료 응급' 서술만 — 본문 확인 필요
- [ ] 출처가 '화농성 관절염은 응급'임을 확인 — 발열+열감+붓기 조합 트리거는 여전히 근거 문장 없음(unverified)
- [ ] 출처상 응급인데 규칙 수준은 same_day — 의사 확정 필요(상향 검토)
- [ ] gold vignette 세트(의사 작성)로 회귀 테스트
- [ ] 국내 응급 체계(119) 문구 확정
