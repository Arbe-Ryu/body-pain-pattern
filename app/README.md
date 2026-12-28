# Pain-to-Clinic (가칭) — 테스트 앱 (프로토타입)

정적 웹앱(서버 없음, 외부 AI 호출 없음). 모바일 우선(390px 기준).

## 열기
- `site/index.html`을 브라우저로 열면 됩니다(file:// 로도 동작). 또는 `cd site && python3 -m http.server 8080` 후 `http://localhost:8080`.
- 배포용 묶음: `../test-app.zip` (최상위 폴더 `pain-to-clinic-test-app/`).

## 구조
- `src/` — index.html, app.js, styles.css, img/(인체 이미지 원본), NOTICE.md
- `tools/regions_def.py` — 몸 이미지 위 터치 영역(KB 영역 id) 좌표
- `tools/build.py` — `../kb/kb.draft.json`·`kb.inferences.draft.json`·`spec/vocab.yaml`을 읽어 `site/data/kb-data.js` 생성, 이미지·폰트 복사 → `site/`
- `tools/test.js` — Playwright 스모크 테스트 + 스크린샷(`shots/`)
- 재빌드: `python3 tools/build.py && node tools/test.js`

## 기능
1. 시작: 남성/여성 선택(+선택 나이, 로컬 저장 동의). 성별 전용 영역(음낭·고환=남성)·질환(난소 염전·자궁외임신·자궁내막증·골반염·월경통=여성, 고환 염전=남성)·증상·추론 필터
2. 몸: 앞/뒤, 레이어(피부·근골격·장기[앞면]), 확대, 탭 → 근처 영역이 여러 개면 선택 → NRS 0–10·양상·시작·동반 증상(KB 어휘) 입력, 여러 지점
3. 결과: 후보 질환(부위·양상·증상 일치 점수, 논문 근거 요약·PMID 링크, CC 라이선스 출처만 원문 인용), 응급 규칙 결정론적 평가(119·응급실 배너), 연관통 힌트(출처 확인 경로만), **별도 구역**의 "추론 (AI 추론, 검증되지 않음)"
4. 증상 설명: 테스트용 키워드 매칭(부정 표현 감지), 확인 후 적용
5. 기록: localStorage만, 몸 위 히트맵·타임라인, 한 번에 전체 삭제(5초 되돌리기)
6. 상시 고지: 테스트 버전·진단 아님·의사 검수 전 초안·임상 의사 협업

## 안전·한계
- 모든 의학 내용은 `kb.draft.json`(의사 검수 전) 기반. 실서비스는 의사 승인 `kb.json`만 사용해야 함(현재 0개).
- 터치 영역 좌표·인체 이미지 해부 정확성 미검수. 나이 경계(가임기 12–55세 가정)는 TBD_physician.
- 인체 이미지는 이 프로젝트용 AI 생성 일러스트(외부 3D 모델 미사용). 실제 3D(three.js)는 후속 과제.

## 호스팅 (사용자 승인 후 배포됨)
- Cloudflare Workers(workers.dev), Worker 이름 `ptc-test-b3919f`, URL `https://ptc-test-b3919f.archive-arbe-r.workers.dev`. 정적 파일을 Worker 모듈로 내장(`deploy-work/worker.js`), noindex 헤더·robots.txt 적용.
- 삭제: Cloudflare 대시보드 → Workers & Pages → `ptc-test-b3919f` → Settings → Delete, 또는 API `DELETE /accounts/{id}/workers/scripts/ptc-test-b3919f`.

## v0.2 — 패턴 기록·분석 (데이터 모델 v2) / Pattern logging & analysis

- **기록**: 스키마 v2 (localStorage `p2c_test_v2`, 기기 내부 전용). 통증 부위별 KB region_id·NRS·양상·발생·지속·시간대·동반증상, 상황 체크(수면·식사·운동·스트레스·월경주기·복용약, 날씨 없음), 경과(나아짐/비슷/악화)·병원 방문·의사 진단명(선택). v1 기록은 자동 마이그레이션(원본은 `p2c_backup_v1`에 보관).
- **다시 체크** / 하루 체크인 배너(24시간 경과 + 진행 중일 때, 푸시 없음), **패턴** 화면(기술 통계만, 진단 아님), JSON·CSV 내보내기, JSON 가져오기, 예시 데이터(한 번에 삭제).
- 스키마 문서: `docs/data-schema.md`, JSON Schema: `docs/data-schema.schema.json` (빌드 시 `site/data/`로 복사).
- 모듈: `src/js/{store,analysis,charts,forms,history,recheck,pattern,datatools,boot}.js`, 코어 `src/app.js`(`window.P2C`, `registerView`).
- 테스트: `node tools/test.js [url]` (Playwright; 마이그레이션·플로우·내보내기/가져오기·390x844 / 1366x768 스크린샷). 배포 페이로드: `python3 tools/make_worker_payload.py` → `deploy-work/deploy.js`.
