# 의료 지식베이스(KB) v0.3 — 초안 (+ 별도 추론층)

> ⚠️ **전 문서 `review_status: draft` — 의사 검수 전 앱 배포·사용자 노출 금지.** 이 KB는 *가능성 정보·진료 안내* 용도이며 진단이 아닙니다. 긴급도·레드플래그 조건은 AI가 출처에서 정리한 *제안*이고 의사 확정 전입니다.

- 카드 **82** · 레드플래그 규칙 **9** · 영역 **46** · 출처 **220** (생성: gen.py → build.py → validate.py)
- 배포용 번들 `kb.json`은 승인(approved/released)+검수자+모든 claim 검증 통과 문서만 포함 → 현재 **0건(정상)**. 전체 초안은 `kb.draft.json`.

## v0.2 → v0.3 변경(3차 보강 + 추론층)

| 항목 | v0.2 | v0.3 |
|---|---|---|
| 카드 | 68 | 82 |
| 레드플래그 규칙 | 8 | 9 |
| 영역 | 45 | 46 |
| 출처 | 158 | 220 (PMID 218 + 비-PMID 웹 2) |
| 검증된 claim(문구 대조 통과) | 257 (fulltext 192·abstract 44·웹 21) | 368 (fulltext 302·abstract 45·웹 21), 미검증 0 |
| 출처 없는 영역 매핑 | 41 | 15 |
| 출처 없는 증상 매핑 | 9 | 0 |
| 출처 없는 레드플래그 문구 | 26 | 20 |
| 출처 없는 통증양상 | 2 | 3 |
| open_questions | 218 | 265 |
| 추론(별도 번들, 검증 안 됨) | 0 | 21 |
- 신규 카드 14: 늑간신경통·대전자 통증 증후군·슬개대퇴 통증·내측 경골 스트레스 증후군·모턴 신경종·방아쇠수지·주관 증후군·말초동맥질환·요추관 협착증·고환 염전(응급)·치열·축성 척추관절염·대상포진 후 신경통·급성 위장관염 (`spec/cond_v03.yaml`)
- 신규 영역 `scrotum_testis`(음낭·고환), 신규 레드플래그 `RF-SCROTUM-ACUTE`(급성 음낭 통증, 응급), 신규 증상 어휘 5(파행·손가락 걸림·배변통·음낭 부종·이질통)
- 기존 카드 31개 보강(`spec/amend_v03.yaml`): 출처 없던 영역·증상·레드플래그 문구에 원문 문장 claim 연결, 연관통(담석→오른쪽 어깨·견갑, 결석→사타구니, 월경통→허리·허벅지, 자궁내막증→어깨 등) 추가
- 영역 매핑에 3D 레이어(`layer`: skin/msk/organ) 필드 추가 — 신규 카드·보강 매핑에 표기
- 새로 반영한 한국 학회·국내 지침: 대한혈관외과학회 DVT(2016)·대한자궁내막증학회(2018)·한국 IBS 지침(2017)·상기도감염 항생제 지침(2017)·소아 중이염 지침(2012)·한국 급성췌장염 지침(2023)·대한통증학회 PHN 지침(2026)·대한류마티스학회 축성 척추관절염 권고(2026)·한국 급성 위장관염 지침(2019)·대한비뇨의학회지 음낭통 리뷰(2015)
- validate.py: DOI를 PubMed articleids와 대조하는 검사 + 추론층 분리 검사 추가

## ⚠️ 추론층 — 추론 (AI 추론, 검증되지 않음)

> **여기의 내용은 사실이 아닙니다.** 검증된 출처 문장(premises)들을 AI가 조합해 세운 *가설*입니다. 앱·사용자에게 사실로 표시하거나 판정에 쓰면 안 됩니다.

- 위치: `inferences/KB-INF-INF-*.md` + 번들 `kb.inferences.draft.json`(`bundle_kind: inference_draft`), 원천 `spec/inferences.yaml`. `kb.json`·`kb.draft.json`에는 절대 들어가지 않음(validate.py가 혼입·라벨·빈 검수자·승인 강제 차단을 자체 시험)
- 각 추론: 전제(PMID+원문 문장, 모두 원문 대조 통과) → 추론 사슬 → 신뢰도(low/med/high)+근거 → 확인/반박 조건 → `review_status: draft`, `reviewers: []`
- 추론이 확인되더라도 그대로 승격하지 않음 — 새 출처를 확보해 검증된 claim으로 다시 작성해야 함

| id | 종류 | 제목 | 신뢰도 |
|---|---|---|---|
| `INF-001` | differential_link | 흉막성(숨 쉴 때 아픈) 가슴통증 → 폐·근골격·심낭 3갈래 감별 묶음 | med |
| `INF-002` | red_flag_candidate | 어린 남아의 하복부·오른쪽 아랫배 통증 → 고환 염전 확인 질문 후보 | med |
| `INF-003` | differential_link | 발진 없는 띠 모양 몸통 통증 = 늑간신경통 vs 발진 전 대상포진 | med |
| `INF-004` | layer_mapping | 늑간신경 경로 = 옆가슴(chest_lateral) msk/skin 레이어 | med |
| `INF-005` | differential_link | 다리 파행 — 자세 의존(요추관 협착) vs 휴식 의존(말초동맥질환) | med |
| `INF-006` | differential_link | 무릎·발목처럼 큰 관절의 발적 없는 심한 붓기 → 통풍 가능성을 지우지 말고, 열이 있으면 화농성 관절염 우선 | high |
| `INF-007` | differential_link | 만성 골반통 + 장 증상 → 자궁내막증과 과민성장증후군 겹침 | med |
| `INF-008` | referred_pain | 오른쪽 어깨 통증의 복부·골반 기원 가능성 | low |
| `INF-009` | red_flag_candidate | 요로결석 통증 + 발열 → 감염된 폐쇄 의심(응급 상향 후보) | med |
| `INF-010` | region_condition | 여성의 오른쪽 아랫배 통증 = 충수염 + 난소 염전 동시 고려 | med |
| `INF-011` | differential_link | 아킬레스건 2–6cm 구간 — 힘줄병증과 파열의 같은 위치, '딱 소리' 질문이 분기점 | high |
| `INF-012` | layer_mapping | 앞발 하위 영역 분할 — 엄지발가락 관절(통풍) vs 3번째 발가락 사이(모턴 신경종) | high |
| `INF-013` | differential_link | 허리통증 3분기 — 젊은 나이·운동 시 호전(축성 척추관절염) / 걷기·서기 악화(협착증) / 그 외(비특이) | med |
| `INF-014` | differential_link | 엉덩이 바깥쪽 통증 — 대전자 통증 증후군 vs 고관절 골관절염 vs 허리 연관통 | low |
| `INF-015` | differential_link | 넷째·다섯째 손가락 저림 — 팔꿈치(주관 증후군) vs 목(경추 신경근병증) | low |
| `INF-016` | region_condition | 종아리 통증 4갈래 — DVT·정강이 통증·아킬레스 파열·말초동맥질환, 그리고 '대부분은 혈전이 아님' | med |
| `INF-017` | symptom_cluster | 월경 주기와 겹치는 허리·허벅지 통증 → 월경통 연관통 질문 | med |
| `INF-018` | symptom_cluster | 인후통(목구멍 통증) 뒤 귀 통증 → 중이염 합병 가능성 질문 | low |
| `INF-019` | symptom_cluster | 같은 띠 부위의 과거 대상포진 + 90일 넘는 통증 → 대상포진 후 신경통 분류 | high |
| `INF-020` | differential_link | 여성 가슴통증을 '비전형'이라 낮춰 보지 말 것 | med |
| `INF-021` | differential_link | 설사 없는 복통이 배꼽→오른쪽 아랫배로 옮겨가면 위장관염보다 충수염 우선 | med |

## v0.1 → v0.2 변경(2차 보강)

| 항목 | v0.1 | v0.2 |
|---|---|---|
| 카드 | 54 | 68 |
| 출처 | 120 | 158 (PMID 156 + 비-PMID 웹 2) |
| claim 근거 검증 | 169건 중 161 verified(fulltext 130·abstract 31), 8 이어받음·미검증 | 257건 중 257 verified(fulltext 192·abstract 44·웹본문 21), 이어받음·미검증 0 |
| open_questions | 161 | 218 |
- 추가 카드 14: 회전근개 질환·동결견·외측/내측 상과염·아킬레스건병증/파열·ACL 손상·류마티스 관절염·화농성 관절염·발목 염좌·드퀘르뱅·고관절 골관절염·섬유근통·아급성 갑상선염. (늑간신경통은 증상 출처를 확보하지 못해 미추가)
- 원천은 `spec/cond_msk2.yaml`, `cond_misc2.yaml` + 보강층 `spec/amend_v02*.yaml`(기존 spec은 보존, `tools/common.py: apply_amend`로 덧씌움)
- 비-PMID 출처(`SRC-WEB-*`)는 요약+링크만. 확인 문구·URL·스냅샷 해시는 `sources/web_verification.json`(스냅샷 원문은 저작권 때문에 git 제외)

## 폴더

| 폴더 | 내용 |
|---|---|
| `regions/` | 신체 영역 정의(복부 9분할·흉부·두경부·등·팔다리), 층(피부/근골격/장기), 연관통 링크(출처 있는 것만) |
| `conditions/` | 질환 카드 MD(front matter: ICD-10, 영역, 통증양상, 동반증상, 레드플래그, 진료과, 긴급도, claim↔출처) |
| `redflags/` | 결정론적 응급 규칙(LLM 개입 금지, 문구는 의사 승인 전 초안) |
| `sources/` | 출처 메타 + 재사용 허용 PMC OA 라이선스 출처만 원문 발췌 |
| `index/` | region→conditions, symptom→conditions, redflags JSON |
| `schemas/` | JSON Schema(카드·규칙·영역·출처·색인) |
| `spec/` | 카드·규칙·영역·어휘의 원천 YAML(여기를 고치고 `gen.py` 재실행) |
| `tools/` | E-utilities 헬퍼, 생성기(gen.py), 검색 스크립트 |

## 사용법

```bash
python3 tools/gen.py     # spec/*.yaml → 문서·색인 생성 + 근거 문구 검증(E-utilities, ≤3 req/s, 캐시)
python3 build.py         # kb.json(배포) / kb.draft.json(초안) 생성
python3 validate.py      # 스키마·PMID 실재·근거·어휘·금지표현·라이선스·릴리스 게이트 검사 (--offline 가능)
python3 tools/readme.py  # 이 README 재생성
```

## 영역 그룹별 카드 수

| 그룹 | 카드 수 |
|---|---|
| 복부·골반 | 25 |
| 흉부 | 11 |
| 두경부 | 14 |
| 등·허리 | 6 |
| 팔다리·관절 | 26 |
| **합계** | **82** |

### 복부·골반

| 카드(id) | 질환 | 긴급도(제안) | 앱 등급 | 검증 요약 |
|---|---|---|---|---|
| `abdominal_aortic_aneurysm` | 복부 대동맥류(파열 위험 포함) | 응급 | C | claim 2 |
| `acute_cholangitis` | 급성 담관염 | 응급 | B | claim 4 |
| `acute_cholecystitis` | 급성 담낭염 | 당일 | B | claim 7 |
| `acute_cystitis` | 급성 방광염(단순 요로감염) | 수일내 | B | claim 6 |
| `acute_diverticulitis` | 급성 게실염 | 당일 | B | claim 4 |
| `acute_gastroenteritis` | 급성 위장관염 | 일반 | C | claim 2 |
| `acute_mesenteric_ischemia` | 급성 장간막 허혈 | 응급 | B | claim 4 |
| `acute_pancreatitis` | 급성 췌장염 | 응급 | B | claim 5 |
| `acute_pyelonephritis` | 급성 신우신염 | 당일 | D | claim 5 |
| `adnexal_torsion` | 난소(부속기) 염전 | 응급 | C | claim 5 |
| `anal_fissure` | 치열(항문열창) | 일반 | C | claim 2 |
| `appendicitis` | 급성 충수염 | 당일 | B | claim 7 |
| `ectopic_pregnancy` | 자궁외임신 | 응급 | B | claim 4 |
| `endometriosis` | 자궁내막증 | 수일내 | C | claim 4 |
| `functional_dyspepsia` | 기능성 소화불량 | 일반 | C | claim 4 |
| `gallstone_biliary_colic` | 담석 증상(담석통) | 수일내 | C | claim 8 |
| `gerd` | 위식도역류질환(역류성 식도염 포함) | 일반 | B | claim 5 |
| `inguinal_hernia` | 서혜부(사타구니) 탈장 | 수일내 | C | claim 2 |
| `irritable_bowel_syndrome` | 과민성 대장 증후군 | 일반 | C | claim 4 |
| `pelvic_inflammatory_disease` | 골반염 | 당일 | C | claim 6 |
| `peptic_ulcer` | 소화성 궤양(천공·출혈 합병 포함) | 당일 | B | claim 4 |
| `primary_dysmenorrhea` | 원발성 월경통 | 일반 | C | claim 5 |
| `small_bowel_obstruction` | 장폐색(소장 폐색) | 응급 | B | claim 3 |
| `testicular_torsion` | 고환 염전 | 응급 | B | claim 6 |
| `urolithiasis_renal_colic` | 요로결석(신장·요관 결석, 신산통) | 당일 | B | claim 6 · 영역 미확인 1/3 |

### 흉부

| 카드(id) | 질환 | 긴급도(제안) | 앱 등급 | 검증 요약 |
|---|---|---|---|---|
| `acute_aortic_dissection` | 급성 대동맥박리 | 응급 | B | claim 4 |
| `acute_coronary_syndrome` | 급성 관상동맥증후군(심근경색·불안정 협심증) | 응급 | A | claim 12 |
| `acute_myocarditis` | 급성 심근염 | 응급 | D | claim 1 · 영역 미확인 1/1 |
| `acute_pericarditis` | 급성 심낭염 | 당일 | C | claim 4 · 영역 미확인 1/2 |
| `community_acquired_pneumonia` | 폐렴(지역사회획득) | 당일 | C | claim 3 · 영역 미확인 3/3 |
| `costochondritis` | 늑연골염(흉벽 근골격계 가슴통증) | 수일내 | C | claim 4 |
| `herpes_zoster` | 대상포진 | 당일 | C | claim 3 |
| `intercostal_neuralgia` | 늑간신경통 | 일반 | D | claim 4 · 영역 미확인 1/2 |
| `postherpetic_neuralgia` | 대상포진 후 신경통 | 일반 | B | claim 5 |
| `pulmonary_embolism` | 폐색전증 | 응급 | C | claim 4 · 영역 미확인 1/1 |
| `spontaneous_pneumothorax` | 자연기흉 | 당일 | C | claim 2 · 영역 미확인 3/3 |

### 두경부

| 카드(id) | 질환 | 긴급도(제안) | 앱 등급 | 검증 요약 |
|---|---|---|---|---|
| `acute_angle_closure_glaucoma` | 급성 폐쇄각 녹내장 | 응급 | C | claim 2 |
| `acute_otitis_media` | 급성 중이염 | 수일내 | C | claim 2 |
| `acute_pharyngitis` | 급성 인두염(목 통증) | 일반 | D | claim 3 |
| `acute_rhinosinusitis` | 급성 부비동염 | 일반 | C | claim 4 |
| `bacterial_meningitis` | 세균성 뇌수막염 | 응급 | C | claim 2 · 영역 미확인 1/2 |
| `cervical_radiculopathy` | 경추 신경근병증(목디스크 증상) | 수일내 | C | claim 2 |
| `cluster_headache` | 군발두통 | 수일내 | C | claim 3 |
| `giant_cell_arteritis` | 거대세포동맥염(측두동맥염) | 당일 | C | claim 3 |
| `migraine` | 편두통 | 일반 | B | claim 8 |
| `subacute_thyroiditis` | 아급성 갑상선염(앞목 통증) | 수일내 | C | claim 3 |
| `subarachnoid_hemorrhage` | 지주막하출혈(벼락두통) | 응급 | B | claim 7 · 영역 미확인 2/2 |
| `temporomandibular_disorder` | 턱관절 장애 | 일반 | C | claim 3 |
| `tension_type_headache` | 긴장형 두통 | 일반 | C | claim 1 |
| `trigeminal_neuralgia` | 삼차신경통 | 수일내 | C | claim 2 |

### 등·허리

| 카드(id) | 질환 | 긴급도(제안) | 앱 등급 | 검증 요약 |
|---|---|---|---|---|
| `axial_spondyloarthritis` | 축성 척추관절염(강직척추염 포함) | 일반 | C | claim 4 |
| `cauda_equina_syndrome` | 마미증후군 | 응급 | B | claim 5 |
| `lumbar_radiculopathy` | 요추 추간판탈출증 등 신경근병증(좌골신경통) | 수일내 | C | claim 4 |
| `lumbar_spinal_stenosis` | 요추관 협착증(신경성 파행) | 일반 | C | claim 4 |
| `nonspecific_low_back_pain` | 비특이적 요통(근골격계 요통) | 일반 | D | claim 4 |
| `osteoporotic_vertebral_compression_fracture` | 척추 압박골절(골다공증성) | 수일내 | D | claim 5 |

### 팔다리·관절

| 카드(id) | 질환 | 긴급도(제안) | 앱 등급 | 검증 요약 |
|---|---|---|---|---|
| `achilles_tendinopathy` | 아킬레스건병증 | 일반 | D | claim 4 · 영역 미확인 1/2 |
| `achilles_tendon_rupture` | 아킬레스건 파열 | 당일 | D | claim 6 |
| `adhesive_capsulitis` | 동결견(유착성 관절낭염) | 일반 | C | claim 3 |
| `anterior_cruciate_ligament_injury` | 전방십자인대(ACL) 손상 | 수일내 | C | claim 5 |
| `carpal_tunnel_syndrome` | 손목터널증후군 | 수일내 | C | claim 2 |
| `cubital_tunnel_syndrome` | 주관 증후군(팔꿈치 척골신경 포착) | 일반 | C | claim 2 |
| `de_quervain_tenosynovitis` | 드퀘르뱅 건초염(손목 엄지쪽 통증) | 일반 | C | claim 3 |
| `deep_vein_thrombosis` | 심부정맥혈전증(다리) | 당일 | D | claim 9 |
| `fibromyalgia` | 섬유근통 | 일반 | C | claim 3 |
| `gout_acute_flare` | 통풍(급성 발작) | 당일 | D | claim 7 |
| `greater_trochanteric_pain_syndrome` | 대전자 통증 증후군(둔근 힘줄병증) | 일반 | C | claim 3 |
| `hip_osteoarthritis` | 고관절 골관절염 | 일반 | C | claim 3 |
| `knee_osteoarthritis` | 무릎 골관절염 | 일반 | D | claim 4 |
| `lateral_ankle_sprain` | 발목 염좌(외측 인대) | 수일내 | C | claim 3 |
| `lateral_epicondylitis` | 외측상과염(테니스엘보) | 일반 | C | claim 4 |
| `medial_epicondylitis` | 내측상과염(골퍼엘보) | 일반 | D | claim 3 |
| `medial_tibial_stress_syndrome` | 정강이 통증(내측 경골 스트레스 증후군, 신 스플린트) | 일반 | C | claim 3 |
| `meniscal_tear` | 반월상연골 파열(무릎) | 수일내 | D | claim 2 |
| `morton_neuroma` | 지간신경종(모턴 신경종) | 일반 | C | claim 4 |
| `patellofemoral_pain` | 슬개대퇴 통증 증후군 | 일반 | C | claim 3 |
| `peripheral_artery_disease` | 말초동맥질환(간헐적 파행) | 일반 | C | claim 3 |
| `plantar_fasciitis` | 족저근막염 | 일반 | C | claim 1 |
| `rheumatoid_arthritis` | 류마티스 관절염 | 수일내 | C | claim 3 |
| `rotator_cuff_disease` | 회전근개 질환(힘줄병증·파열) | 일반 | C | claim 7 |
| `septic_arthritis` | 화농성(감염성) 관절염 | 응급 | C | claim 5 |
| `trigger_finger` | 방아쇠수지(협착성 굴건 건초염) | 일반 | C | claim 3 |

## 영역별 매핑된 질환 수

| 영역 id | 이름 | primary/initial | possible |
|---|---|---|---|
| `abd9_epigastric` | 상복부(명치) | 3 | 4 |
| `abd9_hypogastric` | 하복부(치골 위) | 2 | 4 |
| `abd9_left_hypochondriac` | 좌측 늑하부(왼쪽 윗배 옆) | 0 | 0 |
| `abd9_left_iliac` | 좌측 장골부(왼쪽 아랫배) | 1 | 2 |
| `abd9_left_lumbar` | 좌측 옆구리(요부) | 0 | 2 |
| `abd9_right_hypochondriac` | 우측 늑하부(오른쪽 윗배 옆) | 1 | 2 |
| `abd9_right_iliac` | 우측 장골부(오른쪽 아랫배) | 1 | 2 |
| `abd9_right_lumbar` | 우측 옆구리(요부) | 0 | 2 |
| `abd9_umbilical` | 배꼽 주변 | 1 | 0 |
| `abd_diffuse` | 복부 전체/위치 불분명 | 3 | 4 |
| `ankle` | 발목 | 1 | 3 |
| `back_lumbar` | 허리(요추부) | 3 | 6 |
| `back_sacral_buttock` | 엉치·엉덩이(천장관절 부위) | 2 | 1 |
| `chest_lateral` | 옆가슴(갈비뼈 옆) | 0 | 4 |
| `chest_left` | 좌측 가슴(전면) | 0 | 5 |
| `chest_retrosternal` | 가슴 중앙(흉골 뒤) | 2 | 4 |
| `chest_right` | 우측 가슴(전면) | 0 | 3 |
| `chest_upper_back` | 등 윗부분(견갑 사이·흉추) | 0 | 1 |
| `ear` | 귀 | 1 | 1 |
| `elbow` | 팔꿈치 | 3 | 0 |
| `face_jaw` | 턱·턱관절·귀 앞 | 1 | 1 |
| `face_maxillary` | 볼·광대(상악) 부위 | 0 | 2 |
| `face_periorbital` | 눈 주위·눈 뒤 | 2 | 1 |
| `foot_forefoot_toes` | 발등·앞발·발가락 | 1 | 1 |
| `foot_heel_plantar` | 발뒤꿈치·발바닥 | 1 | 0 |
| `forearm` | 아래팔 | 0 | 0 |
| `groin` | 사타구니(서혜부) | 1 | 1 |
| `head_frontal` | 이마 | 0 | 2 |
| `head_global` | 머리 전체/띠 두르듯 | 0 | 3 |
| `head_occipital` | 뒤통수(후두부) | 0 | 1 |
| `head_temporal` | 관자놀이(측두부) | 1 | 2 |
| `head_vertex` | 정수리 | 0 | 0 |
| `hip` | 고관절·엉덩이 옆 | 2 | 0 |
| `knee` | 무릎 | 4 | 2 |
| `leg_posterior_radiating` | 다리 뒤·바깥쪽으로 뻗치는 통증(좌골신경 경로) | 2 | 1 |
| `lower_leg_calf` | 종아리·정강이 | 3 | 2 |
| `neck_anterior` | 목 앞쪽 | 1 | 0 |
| `neck_posterior` | 목 뒤·어깨 윗쪽(경추) | 1 | 1 |
| `perineum_saddle` | 회음부(안장 부위) | 2 | 0 |
| `scrotum_testis` | 음낭·고환 | 1 | 0 |
| `shoulder` | 어깨 | 2 | 1 |
| `thigh` | 허벅지 | 0 | 2 |
| `throat` | 목구멍(인후) | 1 | 0 |
| `trunk_dermatomal` | 몸통 한쪽의 띠 모양 피부 영역(피부분절) | 3 | 0 |
| `upper_arm` | 위팔 | 0 | 1 |
| `wrist_hand` | 손목·손·손가락 | 3 | 2 |

## 레드플래그 규칙

| 규칙 | 이름 | 수준 | claim | 열린 항목 |
|---|---|---|---|---|
| `RF-ABD-ACUTE` | 급성복증(응급 복통) 규칙 | EMERGENCY_STOP | 6 | 4 |
| `RF-CAUDA-EQUINA` | 마미증후군 의심 규칙 | EMERGENCY_STOP | 3 | 3 |
| `RF-CHEST-ACUTE` | 급성 가슴통증 응급 규칙 | EMERGENCY_STOP | 9 | 6 |
| `RF-EYE-ACUTE` | 급성 눈 통증·시력 이상 규칙 | EMERGENCY_STOP | 1 | 2 |
| `RF-HEADACHE-THUNDERCLAP` | 벼락두통·뇌수막염 징후 규칙 | EMERGENCY_STOP | 6 | 3 |
| `RF-JOINT-HOT` | 열감·발열 동반 관절 부종(화농성 관절염 배제) 규칙 | SAME_DAY_ALERT | 2 | 4 |
| `RF-LEG-DVT` | 다리 부종·통증(심부정맥혈전 의심) 규칙 | SAME_DAY_ALERT | 4 | 2 |
| `RF-PELVIS-PREGNANCY` | 임신 가능 여성의 아랫배 통증 응급 규칙 | EMERGENCY_STOP | 5 | 3 |
| `RF-SCROTUM-ACUTE` | 급성 음낭(고환) 통증 응급 규칙(고환 염전 배제) | EMERGENCY_STOP | 3 | 3 |

## 출처 통계

- 유형: {'meta_analysis': 22, 'primary_study': 6, 'guideline': 88, 'narrative_review': 88, 'systematic_review': 15, 'reference_text': 1}
- 재사용: {'summary_and_link_only': 151, 'excerpt_with_attribution': 69}
- 라이선스(상위): {'CC BY-4.0': 58, '출판사 저작권(CC 확인 불가) — 초록 메타데이터만 확인, 본문·초록 복제 금지': 55, 'PMC 게재(CC 라이선스 표기 없음/맞춤 약관) — 재사용 조건 미확인': 43, 'CC BY-NC-4.0': 28, 'CC BY-NC-3.0': 11, 'CC BY-NC-ND-4.0': 10, 'CC BY-2.0': 5, 'CC BY-3.0': 4}
- claim 근거 문구 검증: {'verified_in_fulltext': 302, 'verified_in_abstract': 45, 'verified_in_web_text': 21}  (`inherited_unverified` = 이전 샘플에서 이어받았으나 이번에 원문 재확인 못 한 것 — 검수 전 필수 대조)

## 확인 필요(요약)

- 열린 항목(open_questions) 총 265건 — 카드별 문서 하단 '확인 필요' 참고
- `evidence: unverified` 매핑(영역·증상·레드플래그 문구)은 출처 문장이 아직 없는 후보 — 의사 검수 전 사용 금지
- 긴급도(응급/당일/수일내/일반)는 전부 '제안' — 근거 claim이 연결된 경우에도 의사 확정 필요
- ICD-10은 3단위 분류만 기재(KCD 코딩 전문가 검수 필요), ICD-11/SNOMED 미기재
- FMA/BodyParts3D id는 TODO (3D 모델과 매핑 시 해부학자 검수)
- 앱 근거 등급 A–D는 설계안(자문위원회 승인 필요). 출처 자체의 근거수준은 claim 별로 별도 보존
- 한국 학회 지침: v0.2(GERD·소화성궤양·기능성소화불량·통풍·SAH 2018·요로감염 2018·질병관리청 편두통·대한내과학회지 흉통 리뷰) + v0.3(위 10건). 대한심장학회·대한두통학회·대한정형외과학회 지침은 증상 문장 확보 실패/미반영
- 추론층(`inferences/`)은 전부 가설 — 앱 노출 금지, 라벨 "추론 (AI 추론, 검증되지 않음)" 필수 표시
- AHA/ACC 2021 흉통 인용은 공개 웹 발췌로 대조(원문 PDF 절·권고 번호 최종 확인 필요)
- 초안 작성: AI 보조(kb-pipeline). 모든 수치는 출처 문장에서만 옮김; 확인 못 한 수치는 '확인 필요'로 표기

