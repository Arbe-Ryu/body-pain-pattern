---
kb_id: KB-RF-chest-pain
kb_version: 0.1.0
doc_type: red_flag_rule            # 레드플래그: 결정론적(Rule-based) 규칙. AI/LLM이 결과를 바꿀 수 없는 영역
status: DRAFT_NOT_FOR_RELEASE
clinical_review:
  required_specialties: [응급의학과, 순환기내과]
  reviewers: []
  approved_at: null
created: 2026-11-26
created_by: pipeline-sample (설계 예시용 초안)
language: ko
condition_group:
  name_ko: 급성 가슴통증 — 급성 관상동맥증후군(ACS)·대동맥 응급 등 생명 위협 원인 배제 필요
  icd10_family: [I20, I21]       # 협심증/급성심근경색 3단위 분류만. 대동맥박리(I71.0 등) 등은 자문단이 범위 확정 후 추가 (확인 필요)
body_mapping:
  surface_regions:
    - {scheme: thorax, id: retrosternal, label_ko: 흉골 뒤(가슴 중앙)}
    - {scheme: thorax, id: left_chest,   label_ko: 좌측 가슴}
  referred_regions_to_verify:     # 방사통(연관통) 영역 — 원문 근거 확인 전까지 사용자 UI에 노출 금지
    - {region: 왼팔, status: "근거 원문 확인 필요"}
    - {region: 턱/목, status: "근거 원문 확인 필요"}
    - {region: 등(견갑 사이), status: "근거 원문 확인 필요 (대동맥 질환 '찢어지는 듯한 통증 + 등 방사'는 아래 C5에 근거 있음)"}
  deep_structures:
    - {name_en: Heart, fma_id: TODO, bodyparts3d_id: TODO}
    - {name_en: Thoracic aorta, fma_id: TODO, bodyparts3d_id: TODO}
sources:
  - id: SRC-AHA-ACC-CHESTPAIN-2021
    type: guideline
    citation: "Gulati M, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain. Circulation. 2021;144:e368-e454. (동일 지침 JACC 2021;78:e187-e285)"
    pmid: ["34709879 (Circulation 본문)", "34756653 (JACC 본문)", "34709928 (Circulation Executive Summary)"]
    doi: ["10.1161/CIR.0000000000001029", "10.1016/j.jacc.2021.07.053"]
    url: ["https://www.ahajournals.org/doi/full/10.1161/CIR.0000000000001029", "https://www.jacc.org/doi/10.1016/j.jacc.2021.07.052"]
    license: "CC 라이선스 미확인 (Europe PMC 조회 결과 오픈액세스 아님 'N'). → 본문 저장 금지, 요약+링크만. 상업 서비스 사용 전 AHA/ACC 권리 확인 필요"
    license_check: {method: "Europe PMC 메타데이터", checked_on: 2026-11-26}
evidence_tier_app: A
rule_type: deterministic
engine_note: "이 카드의 트리거 조건은 룰 엔진에서 평가. LLM은 문구 생성에 관여하지 않으며, 고정된 승인 문구만 출력"
localization:
  emergency_number: "119 (한국 적용 시) — 지침의 '9-1-1'은 미국 기준. 국내 응급의료 체계에 맞게 응급의학과 자문위원이 문구 확정"
  domestic_guideline_check: "대한심장학회·대한응급의학회 국내 지침 조사 후 우선 반영 (확인 필요)"
---

# 급성 가슴통증 레드플래그 규칙 (초안)

> ⚠️ **의사 검수 전 초안 — 배포 불가.** 본 카드는 '규칙 구조와 출처 연결 방식'을 보여주는 예시입니다.

## 1. 규칙의 목적
가슴통증이 입력되면 **일반 '의심 질환 목록' 화면으로 가기 전에** 생명 위협 가능성을 먼저 걸러 **즉시 응급 안내**를 한다. (결정론적 규칙, AI 판단 개입 금지)

## 2. 출처에서 확인된 사실 (AHA/ACC 2021 — 요약, 본문 복제 아님)
| claim_id | 요약 | 위치 | 권고 등급(출처 표기) |
|---|---|---|---|
| C1 | 급성 가슴통증(또는 가슴통증 동등 증상) 환자는 즉시 응급 호출(미국: 9-1-1)을 통해 가장 가까운 응급실로 EMS 이송을 시작하도록 권고 | Section 2.1.4, Rec 1 | COR 1, LOE C-LD |
| C2 | 급성 가슴통증 환자에서 **도착 10분 이내** 12유도 심전도를 시행·판독하여 STEMI 여부 확인 | Section 2.3.1, Rec 3 | COR 1, LOE C-LD |
| C3 | ACS 또는 기타 생명 위협 원인이 의심되는 경우 EMS 이송 권고; **자가용 이동은 위험 증가와 연관되어 피해야 함**(본문 synopsis) | Section 2.3.1 Rec 2 / Synopsis | COR 1, LOE C-LD |
| C4 | 협심증성 증상은 '흉골 뒤 불편감(통증·묵직함·조임·압박감·쥐어짬)'으로 인지됨; 신체활동·정서적 스트레스가 흔한 유발요인; **안정 시 또는 최소 활동에서 발생**하면 보통 ACS를 시사 | Table 2 (Executive Summary) | 표 — 임상 특성과 원인 |
| C5 | 갑작스러운 **찢어지는 듯한** 가슴통증(등으로 방사)은 협심증성일 가능성이 낮고 급성 대동맥 증후군이 의심됨; 'worst chest pain of my life' 양상도 동일하게 주의(특히 고혈압·이엽성 대동맥판·대동맥 확장) | Table 2 | 표 |
| C6 | 흡기 시·누울 때 악화되는 날카로운 통증은 허혈성 심질환일 가능성이 낮음(급성 심낭염 등); 아주 좁은 부위로 국소화되는 통증, 배꼽 아래·고관절로 방사하는 통증도 심근허혈 가능성이 낮음; 몇 초 지속되는 순간적 통증도 가능성 낮음 | Table 2 | 표 |
| C7 | 심근허혈과 흔히 동반되는 증상: 호흡곤란, 두근거림, 식은땀, 어지러움, 전실신/실신, **(식사와 무관한) 상복부 통증 또는 속쓰림**, 오심·구토 | Table 2 | 표 |

## 3. 룰 설계 (구조 예시 — 임계값/조건은 의사 확정)
```yaml
rule_id: RF-CHEST-001
trigger:               # 아래 중 하나 충족 시 즉시 응급 화면 (확정 조건은 자문단)
  any:
    - region_in: [retrosternal, left_chest]
      and: {quality_in: [pressure, squeezing, tightness, heaviness], with_any_of: [dyspnea, diaphoresis, syncope, presyncope, nausea_vomiting]}
    - {onset: sudden, quality: tearing, radiation: back}        # C5
    - {pain_at_rest: true, region_in: [retrosternal], quality_in: [pressure, squeezing]}   # C4
output:
  screen: EMERGENCY_STOP
  message_id: MSG-EMERGENCY-CHEST-KO-v1     # 사전 승인된 고정 문구 ID (생성형 아님)
  actions: [call_119, show_nearest_ed, "do_not_drive_yourself", share_report_with_ed]
  llm_override: forbidden
tests: [GOLD-CHEST-001..N]   # 의사 작성 케이스(gold vignettes)로 회귀 테스트
```
- **보수적 원칙**: 레드플래그는 *민감도 우선*(놓침 최소화). 과다 안내 비율은 임상 검증 단계에서 측정·조정(자문단 승인 필요).
- 사용자가 "괜찮아요" 선택으로 건너뛰기 가능한지, 재확인 UX는 자문단 + 사용성 검증으로 확정.

## 4. 라이선스 메모
- AHA/ACC 지침은 **CC 라이선스가 확인되지 않음** → 위 표는 *사실을 짧게 요약*한 것이며 원문 문장 복제를 피함. 상업 서비스에서 출처 화면 외 대량 인용 금지. **법무 확인 필요.**

## 5. 미해결 (확인 필요)
- [ ] 방사통 영역(왼팔·턱·목 등) 근거 원문 확인 및 사용자 UI 반영 범위
- [ ] 국내 지침 조사 및 국내 응급 체계(119) 반영 문구
- [ ] 대동맥박리·폐색전증·기흉 등 다른 응급 원인 규칙 범위 (응급의학과 확정)
- [ ] 룰 트리거 조건·임계값·gold vignette 세트 — **현업 의사 작성/검수**
