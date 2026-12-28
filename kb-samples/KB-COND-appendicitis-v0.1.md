---
# ===== 메타 (기계 판독용 YAML front matter) =====
kb_id: KB-COND-appendicitis
kb_version: 0.1.0
doc_type: condition_card            # condition_card | red_flag_rule | region_map | source_digest
status: DRAFT_NOT_FOR_RELEASE       # DRAFT → AI_PREPARED → DOCTOR_REVIEW → APPROVED → RELEASED
clinical_review:
  required_specialties: [일반외과(복부), 응급의학과]
  reviewers: []                     # 의사 검수 전 — 비어 있으면 배포 불가 (CI 게이트)
  approved_at: null
created: 2026-11-26
created_by: pipeline-sample (사람이 쓴 것 아님: 설계 예시용 초안)
language: ko
condition:
  name_ko: 급성 충수염
  name_en: Acute appendicitis
  icd10_family: K35            # 3단위 분류만 기재. 세부코드·KCD-9·SNOMED CT·ICD-11 매핑은 코딩 전문가 검수 후 채움 (확인 필요)
  snomed_ct: TODO              # SNOMED CT 사용 등록(MLDS) 후 채움
  icd11: TODO                  # WHO 라이선스(CC BY-ND, 매핑 제작 금지) 조건 확인 후 채움
body_mapping:                    # 신체 매핑 — 3D 바디의 영역 ID 체계와 연결
  surface_regions:               # 피부 표면 레이어
    - {scheme: abdomen_quadrant, id: RLQ,  label_ko: 우하복부}
    - {scheme: abdomen_nine_region, id: right_iliac, label_ko: 우측 장골부(우하복부)}
    - {scheme: abdomen_nine_region, id: umbilical,   label_ko: 배꼽 주변부, note: "초기 통증 위치(이동통 시작점)"}
  deep_structures:               # 장기 레이어
    - {name_en: Vermiform appendix, fma_id: TODO, bodyparts3d_id: TODO}
  pain_pattern: "배꼽 주변 → 우하복부로 이동(migration of pain)"   # 근거: SRC-ALVARADO-1986
sources:
  - id: SRC-WSES-2020
    type: guideline
    citation: "Di Saverio S, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg. 2020;15:27."
    pmid: "32295644"
    pmcid: PMC7386163
    doi: 10.1186/s13017-020-00306-3
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC7386163/
    license: "CC BY 4.0 (© The Author(s) 2020)"
    license_check: {method: "PMC 전문 XML의 <license> 확인", checked_on: 2026-11-26, commercial_use: allowed_with_attribution}
  - id: SRC-ALVARADO-1986
    type: primary_study
    citation: "Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557-64."
    pmid: "3963537"
    doi: 10.1016/s0196-0644(86)80993-3
    url: https://pubmed.ncbi.nlm.nih.gov/3963537/
    license: "초록만 확인(PubMed). 전문 저작권은 출판사 — 본문 복제 금지, 사실 요약 + 링크만"
  - id: SRC-OHLE-2011
    type: systematic_review
    citation: "Ohle R, et al. The Alvarado score for predicting acute appendicitis: a systematic review. BMC Med. 2011;9:139."
    pmid: "22204638"
    pmcid: PMC3299622
    doi: 10.1186/1741-7015-9-139
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC3299622/
    license: "CC BY 2.0"
retrieval: {tool: "NCBI E-utilities / Europe PMC REST", retrieved_on: 2026-11-26}
evidence_tier_app: B             # 앱 내부 등급(설계안): A=최신 가이드라인 강한 권고 / B=가이드라인+SR 일치 / C=전문가 합의·증례 / D=참고
tier_note: "등급 부여 기준 자체도 자문단 승인 대상"
safety:
  red_flag_handoff: true           # 아래 '레드플래그' 충족 시 일반 안내 대신 '당일 진료/응급' 화면
  user_facing_wording: "possible_hint_only"   # '진단' 표현 금지, '가능성을 시사하는 소견' 표현만
---

# 급성 충수염 (Acute appendicitis) — 증상·부위 매핑 카드 (초안)

> ⚠️ **이 문서는 설계 예시용 초안이며 의사 검수 전입니다. 앱에 배포할 수 없습니다.** 아래 내용은 출처에 적힌 사실을 요약한 것으로, 진단·치료 지시가 아닙니다.

## 1. 신체 매핑 요약
| 레이어 | 영역/구조 | 비고 |
|---|---|---|
| 피부 표면 | 우하복부(RLQ) / 9분면 중 우측 장골부 | 최종 통증 위치 |
| 피부 표면 | 배꼽 주변부 | 초기 통증 위치(이동통의 출발점) — 시간 경과에 따른 **포인트 이동**을 3D에서 시각화 가능 |
| 장기 | 충수(맹장 하단부) | FMA/BodyParts3D ID는 TODO |
| 연관통 | 내장통이 배꼽 주변에 먼저 느껴졌다가 국소 복막 자극 시 우하복부로 옮겨감 | **임상 기전 설명 문헌 추가 필요 — 현 초안은 Alvarado 1986 초록의 "migration of pain" 항목만 근거** |

## 2. 증상·소견 항목 (출처 근거)
Alvarado 1986 초록은 충수염 진단에 유용했던 8개 예측 인자를 **진단적 가중치 순**으로 다음과 같이 보고함 *(SRC-ALVARADO-1986)*:
1. 우하복부 국소 압통 2. 백혈구 증가 3. 통증 이동 4. 좌방 이동(shift to the left) 5. 체온 상승 6. 오심·구토 7. 식욕부진 8. 반발통

점수 체계(MANTRELS)의 항목별 배점은 Radiopaedia 요약 기준: 통증 이동 1, 식욕부진 1, 오심/구토 1, 우하복부 압통 2, 반발통 1, 체온 상승 1, 백혈구 증가 2, 좌방 이동 1 (합계 10). *(2차 출처: https://radiopaedia.org/articles/alvarado-score — 원 논문 표 대조 필요, **확인 필요**)*

### 앱이 직접 수집 가능한 것 vs. 의료진/검사가 필요한 것
| 구분 | 항목 |
|---|---|
| 앱에서 사용자 입력 가능 | 통증 위치·이동, 식욕부진, 오심/구토, (자가측정) 체온 |
| **의료진 진찰 필요** | 우하복부 압통(진찰 소견), 반발통 |
| **혈액검사 필요** | 백혈구 증가, 좌방 이동 |

→ **설계 결론**: 앱은 Alvarado 점수를 *계산해서 진단 가능성을 단정하지 않는다.* 검사·진찰 항목이 빠진 '부분 점수'는 검증된 도구가 아니므로(별도 임상 검증 전까지) 사용자에게 점수를 노출하지 않고, **"진료 시 확인받을 항목"** 으로 리포트에 정리한다.

## 3. 근거 요약 (clinical claims)
| claim_id | 내용(요약) | 출처·위치 | 출처 내 근거수준 |
|---|---|---|---|
| C1 | 임상 증상·진찰만으로 충수염을 진단하기는 어려울 수 있고, 개별 임상 변수의 가치는 낮아 연령·성별·질환 확률에 따른 개별화된 접근을 권고 | WSES 2020 Statement 1.1 / Rec 1.1 | QoE Moderate, 강한 권고, 1B |
| C2 | Alvarado·AIR·AAS 같은 임상 점수는 충수염을 **배제**하고 저위험군을 식별하는 데 충분히 민감 → 영상검사 필요 환자 선별에 사용 권고 | WSES 2020 Statement 1.2 / Rec 1.2.1 | QoE High, 강한 권고, 1A |
| C3 | 성인에서 Alvarado 점수로 충수염을 **확진**하는 것에는 반대(제안) — 특이도 불충분 | WSES 2020 Statement 1.3 / Rec 1.3 | QoE Moderate, 약한 권고, 2B |
| C4 | AIR·AAS 점수가 성인에서 현재 가장 성능 좋은 임상 예측 점수 | WSES 2020 Statement 1.4 / Rec 1.4 | QoE High, 강한 권고, 1A |
| C5 | 소아에서는 임상 점수만으로 진단하지 말 것(제안) | WSES 2020 Statement 1.5 / Rec 1.5 | QoE Low, 약한 권고, 2C |
| C6 | 임신 환자에서 증상·징후만으로 진단하지 말 것(제안); 검사 필수 | WSES 2020 Rec 1.2.2 | QoE Very Low, 약한 권고, 2C |
| C7 | 임상 변수 + 초음파 병용으로 진단 민감도·특이도 향상, CT 필요성 감소(성인) | WSES 2020 Statement 1.8 / Rec 1.7 | QoE Moderate, 강한 권고, 1B |
| C8 | Alvarado 컷오프 5점은 '배제'에 유용(민감도 전체 99%), 컷오프 7점은 '확진'에는 성능 낮음(특이도 전체 81%, 남 57%, 여 73%, 소아 76%); 여성에서 확률 과대예측 경향 | Ohle 2011 초록 | 체계적 문헌고찰(42개 연구) |

## 4. 앱 동작 규칙 후보 (※ 의사 검수 전 — 확정 아님)
- **표시 문구 후보**: "배꼽 주변에서 시작해 오른쪽 아랫배로 옮겨간 통증, 식욕부진·구토가 함께 있다면 충수염 같은 복부 질환의 *가능성을 시사하는 양상*일 수 있어요. 오늘 안에 진료(응급실 또는 외과)를 받아보세요."
- **연령·임신 분기**: 소아·임신·고령은 별도 규칙 필요(C5, C6). 고령은 WSES/SIFIPAC 2019 고령 가이드라인(PMID 32156296, PMC7063712)을 별도 수집·검토 대상으로 등록.
- **레드플래그(즉시 응급 안내 후보)**: 복부 전체로 퍼지는 극심한 통증, 배가 딱딱함, 고열·오한, 의식저하 등 — **구체 조건·문구는 응급의학과/외과 자문위원 확정 필요**. (본 초안은 출처에서 검증한 항목이 아님)

## 5. 라이선스·재배포 메모
- SRC-WSES-2020, SRC-OHLE-2011: CC BY — 상업 이용 가능, **저작자 표시·라이선스 링크·변경 사실 표기** 필요. 앱 내 출처 화면에 자동 표기.
- SRC-ALVARADO-1986: 초록 외 본문 복제 금지. 요약·링크만.
- 이 카드의 요약문은 파이프라인이 작성한 2차 저작물이므로 **원문 표현을 그대로 복사하지 않는다**(CC BY 문헌은 인용 가능하나 일관성을 위해 요약 원칙).

## 6. 미해결 항목 (확인 필요)
- [ ] FMA / BodyParts3D 충수 ID 매핑
- [ ] KCD-9(2026.1.1 시행) 코드·SNOMED CT·ICD-11 매핑 (코딩 전문가)
- [ ] 국내 지침(대한외과학회·대한응급의학회 등) 존재 여부 조사 — **국내 지침이 있으면 우선 반영**
- [ ] 레드플래그 조건 (의사 확정)
- [ ] Alvarado 원 논문 표의 배점 대조

## 7. 변경 이력
| 버전 | 일자 | 작성 | 검수 | 내용 |
|---|---|---|---|---|
| 0.1.0 | 2026-11-26 | 파이프라인 샘플 | (없음) | 초안 생성 |
