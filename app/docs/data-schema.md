# 데이터 스키마 / Data schema (v2) — Pain-to-Clinic (가칭) TEST

> 테스트 버전 · 의학적 진단 아님 · 기록은 **이 기기의 localStorage에만** 저장됩니다(서버 없음). 내보내기를 눌러야만 파일로 나갑니다.
> Test build · not a diagnosis · data lives **only in this device's localStorage**; it leaves the device only if the user exports it.

- 저장 키 / storage key: `p2c_test_v2` (JSON). 이전 `p2c_test_v1`은 첫 실행 때 자동 이전되고 원본은 `p2c_backup_v1`로 보존. / v1 is migrated on first load and the original kept as `p2c_backup_v1`.
- 기계 판독 스키마 / machine-readable: [`data-schema.schema.json`](data-schema.schema.json) (JSON Schema 2020-12, 내보내기 파일 전체 검증용 / validates the whole export file). 앱 사이트에도 `data/data-schema.schema.json`으로 포함.
- 코드 / code: `src/js/store.js` (모델·이전·검증·CSV), `analysis.js` (기술 통계), `forms.js`, `recheck.js`, `pattern.js`, `datatools.js`.

## 저장 상태 / Persisted state
```
{ schema_version: 2, profile:{sex, age, consent}, cur:{points,sym,text,matcher}  // 작성 중(임시)
  entries:[Entry…],                                                              // 분석 대상
  settings:{reminder:bool, snooze_until:ms} }
```
내보내기 JSON은 `profile`에 정확한 나이 대신 **age_bracket**만 담고 `source:"demo"` 항목은 제외합니다. / Export keeps only the age bracket and omits demo rows.

## Entry (기록 1건 = 저장 1회 또는 ‘다시 체크’ 1회)
| 필드 / field | 설명 / meaning |
|---|---|
| `id`, `schema_version` | 기록 ID, 스키마 버전(2) |
| `ts` (ISO 8601 + 로컬 UTC 오프셋), `ts_ms`, `tz{name,offset_min}` | 기록 시각. 예 `2026-11-30T19:03:58+09:00` |
| `local{weekday(0=일), hour, time_of_day}` | 기록 시각의 로컬 요일·시·시간대(`night` 0–5, `morning` 6–11, `afternoon` 12–17, `evening` 18–23) |
| `kind` = `initial` \| `followup` | 최초 기록 / 다시 체크 |
| `episode_id`, `parent_id` | 같은 통증(에피소드)으로 묶는 ID, 직전 기록 ID |
| `source` = `user` \| `demo` | 예시 데이터는 `demo` (내보내기 제외) |
| `sex`, `age_bracket` | `male/female`, `0-17,18-29,30-39,40-49,50-59,60-69,70+` 또는 null |
| `points[]` | 통증 포인트 (아래) |
| `symptoms[]` | 기록 전체의 동반 증상 (KB 증상 어휘 id) |
| `free_text`, `matcher{version,regions[],symptoms[],quality[],onset[]}` | 자유 서술과 키워드 매칭 결과(각 항목 `applied` 여부 포함; 외부 AI 아님) |
| `red_flags_fired[]` | 발동한 응급 규칙 id (결정론적 규칙) |
| `candidates_shown[]` `{id,score}`, `kb_version`, `kb_commit` | 당시 화면에 나온 후보 질환 id·점수와 KB 버전 (진단 결과 아님) |
| `context` \| null | 선택 입력: `sleep_poor, ate_recently, exercised, stress, medication_taken(+medication_names), menstrual_phase(period/pms/ovulation/none, 여성)`; 날씨는 수집하지 않음 / weather is intentionally not collected |
| `followup{status,visited,department,diagnosis_text,updated_ms}` | 경과: `better/same/worse`, 병원 방문 여부·진료과, **의사가 알려준 진단명(사용자 입력, 분석용 기준값)** |
| `migration` | v1에서 이전된 항목에만: `{from_schema:1, tz_assumed_device_local:true, legacy:{age}}` |

### Point
`id, region_id`(KB 영역 id) `, side`(R/L/M)`, view`(front/back)`, layer`(skin/msk/organ/null)`, x, y`(몸 이미지 720×1280 좌표) `, nrs`(0–10/null)`, character[]`(KB 양상 id)`, onset, duration`(`lt1h,h1_6,h6_24,d1_3,d3_7,w1_4,gt1m`)`, time_of_day_pattern`(사용자가 고른 “주로 아픈 시간대”)`, symptoms[], from_text`.

## CSV (부위 1개 = 1행) / one row per pain point
열 / columns: `entry_id, episode_id, kind, timestamp, weekday, local_hour, time_of_day, sex, age_bracket, point_no, region_id, side, view, layer, x, y, nrs, character, onset, duration, time_of_day_pattern, point_symptoms, entry_symptoms, free_text, red_flags_fired, candidates_shown, kb_version, ctx_*, followup_*, source`. 목록 값은 `|`로 구분, UTF-8 BOM 포함(엑셀에서 한글 정상 표시).

## 이전(migration) 규칙 / v1 → v2
v1 `history[]` → `entries[]`: 모든 포인트·증상·자유서술·응급 규칙·후보 id(`top`→`candidates_shown`, score=null)·KB 버전을 유지하고, 없던 필드는 null/기본값. 기록 시각은 기기 로컬 시간대로 가정(`tz_assumed_device_local`). v1 `profile.age`는 `age_bracket`으로 바꾸되 원값은 `migration.legacy.age`에 보존. v1 `cur`(작성 중)도 유지.

## 분석 원칙 / Principles
‘패턴’ 화면은 기술 통계(개수·평균·분포)만 보여 주며 진단·인과 주장을 하지 않습니다. / The pattern screen shows descriptive statistics only — no diagnosis or causal claims.
