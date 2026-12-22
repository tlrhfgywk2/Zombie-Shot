# 거리 격자 검증

## 개정본과 실제 계산 비교

기준 문서는 `Zombie_Shot_Grid_Balance_v0.04_KO.md` 2026-12-22 개정본이다. 4~6절에서 [검사용 시작값과 기대 결과](../../../src/run/fixtures/gridTimings.ts)를 옮기고 [실제 배치 데이터](../../../src/run/gridSpawns.ts)와 분리했다. 원문 파일 없이도 아래 검사를 재현할 수 있다.

- 원문 SHA-256은 `15ca10a25a7a6cc4d54cbc44c42a799a5a7bbed968912ef39872fd1f0b00f6a3`이다.
- [초안 f517fbc](https://github.com/tlrhfgywk2/Zombie-Shot/blob/f517fbcc54985ada54c6d5cb622ae6cd141313a0/src/run/gridSpawns.ts)에서 시작 칸 또는 초기점을 수정한 행은 최초 배치 32/44, 소환 7/9, 증원 4/4다. 소각로는 6·7·7·8칸을 유지하고 충각수와 도약수의 초기점을 각각 0·50으로 바꿨다.
- [격리 검사](../../../src/run/gridTiming.test.ts)는 표적별로 첫 피해가 날 때까지 생존을 가정한다. 20개 전장과 층별 참호 예외, 세 소환 장소의 첫 새끼 생사, 양쪽 증원 자리와 1·2·3턴 포격 준비를 모두 포함한다. 증원 기본 자리 검사에서는 성채수를 비켜 두고 대체 자리는 [별도 검사](../../../src/prototype/combatGrid.test.ts)에서 확인한다.

| 원문 기대값과 일치한 건수 | 초기 배치 | 소환 | 증원 | 첫 피해 턴과 피해량 | 파열 위험 첫 사격 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 기존 미터 | 254/256 | 60/60 | 56/56 | 370/372 | 40/40 |
| 새 격자 | 256/256 | 60/60 | 56/56 | 372/372 | 40/40 |

첫 피해의 두 차이는 소각로 잔존자에게 경량 탄창을 적용한 일반·안개 조건이다. 기준 커밋 `eaec73c`과 호환 미터 모드에서는 부동소수점 잔차 때문에 11턴에 피해 2를 준다. 격자에서는 8칸에서 10회 접근하면 정확히 0칸이 되어 **10턴에 피해 2**를 준다.

- 기대값의 열 순서는 기본·전술·확장·경량이다. 이상 구역은 일반·저온·안개 순서로 네 열씩 반복한다. 초기 배치와 소환은 교전 시작부터, 증원은 합류 다음 턴을 1로 센다. 파열 위험은 사격 전에 이미 2칸 이내인 첫 턴이다. 소각로 파열낭은 5턴에 3칸에서 2칸으로 접근하고 6턴 사격부터 위험하다.
- 지연 소환은 1·3턴 각각의 예정 위치에서 어미가 더 전진한 칸만큼 시작 칸을 줄인다. 0칸에서도 초기점을 보존하고 다음 턴부터 행동한다. 기본 증원 자리가 막혔을 때만 대체 논리 좌표를 한 번 환산한다.
- [저장 검사](../../../src/run/gridSave.test.ts)는 `eaec73c`의 시드 `v004-0`에서 생성한 [2층 수문 입구](../../../src/run/fixtures/v20-meter-gate.json)와 [사망 보고서](../../../src/run/fixtures/v20-meter-report.json)를 사용한다. 새 작전은 `grid-v1`을 기록한다. 이 값이 없는 판본 20은 같은 저장 키에서 네 교전과 미터 판정을 유지한다.

## 같은 입력으로 진행한 두 층

[재생 비교](../../../tools/compare-grid.mjs)는 시드 `v004-0`부터 `v004-31`까지 첫 번째 경로를 골라 2층 수문을 끝내거나 사망할 때까지 진행한다. 미터 방식의 표적·탄약 ID·순서·교환·방전 입력을 격자에서 재생하고 경로·상점·보상 선택까지 매 단계 대조한다. 두 규칙 모두 32건 중 1층 수문에 28건, 2층 수문에 15건 도달했고 11건이 2층을 통과했다. 사망은 접촉 10건, 충격파 9건, 포격 2건으로 같았다. 정해진 입력으로 얻은 표본이며 실제 플레이어의 승률을 추정하지 않는다.

## 브라우저에서 확인한 화면

Chromium WebGL에서 디버그 옵션 없이 확인했다. PC는 마우스, 세로 화면은 터치 에뮬레이션을 사용했다. 일반 플레이는 로컬 프로덕션 빌드, 상황별 화면은 개발 서버에서 촬영했다. 화면 오른쪽의 `BUILD LOCAL`은 배포 리비전을 나타내지 않는다.

### 일반 플레이

빌드한 게임의 시작 화면에서 부착물 도감을 확인한 뒤 `v004-0`으로 시작했다. 표준탄 한 발을 쏘고 새로고침해 이어하기로 교전 입구를 복구했다. 정비 통로를 통과하고 첫 상점에서 다음 조우로 넘어가 2-2 소각로를 선택했다. 시작 화면으로 돌아가 같은 시드로 새 작전도 다시 시작했다.

| 장면 | PC 1440×900 | 세로 390×844 |
| --- | --- | --- |
| 변경 전 미터 표시 | [기준 화면](1440-meter.jpg) | [기준 화면](390-meter.jpg) |
| 정비 통로, 선택 전과 빈 탄창 | [입구](1440-entry.jpg) · [빈 탄창](1440-empty.jpg) | [입구](390-entry.jpg) · [빈 탄창](390-empty.jpg) |
| 공통 기동력 도움말 | [PC](1440-help.jpg) | [세로](390-help.jpg) |
| 잔존자 한 칸 접근 | [7](1440-before.jpg) → [6](1440-after.jpg) | [7](390-before.jpg) → [6](390-after.jpg) |
| 소각로 6·7·7·8 | [입구](1440-route.jpg) · [교전](1440-play.jpg) | [입구](390-route.jpg) · [교전](390-play.jpg) |
| 재진입과 재시작 | [이어하기](1440-resume.jpg) · [새 작전](1440-restart.jpg) | [이어하기](390-resume.jpg) · [새 작전](390-restart.jpg) |

테스트용 브라우저에 기준 저장을 넣은 뒤 [PC](1440-legacy.jpg)와 [세로](390-legacy.jpg)에서 이전 미터 방식으로 2층 수문을 이어 했다.

### 상황별 재현

일부 상황은 별도 테스트 문서에 실제 전투 제어기와 장면을 불러와 재현했다. 16·22칸은 전장을 늘려 시야와 눈금 간격을 확인하기 위해 지정한 시험 거리다. 충각수와 파열낭은 각각 홀로 남겨 해당 행동까지 진행한 뒤 화면에서 사격했다. 수문은 증원 두 차례가 등장하도록 준비한 뒤 체력 5로 관찰했다. 소각로 네 기와 수문 다섯 기 모두 모델과 카드로 각각 선택했다. 화면 크기를 바꾸고 되돌린 뒤 전투 상태가 같았고, 세로 화면의 표적 목록은 가로로 스크롤할 수 있었다.

| 장면 | PC 1440×900 | 세로 390×844 |
| --- | --- | --- |
| 소각로의 같은 선 위 두 적 | [초기](1440-furnace.jpg) · [거리 7](1440-shared-7.jpg) | [초기](390-furnace.jpg) · [거리 7](390-shared-7.jpg) |
| 참호 돌진과 접근, 체력 5 → 3 | [4](1440-charge-4.jpg) → [1](1440-charge-1.jpg) → [0](1440-contact.jpg) | [4](390-charge-4.jpg) → [1](390-charge-1.jpg) → [0](390-contact.jpg) |
| 파열낭 위험 예고와 처치 피해 | [3](1440-rupture-3.jpg) → [2](1440-rupture-2.jpg) | [3](390-rupture-3.jpg) → [2](390-rupture-2.jpg) |
| 제자리 전진 준비 | [전술](1440-tacticalMagazine.jpg) · [경량](1440-lightweightMagazine.jpg) | [전술](390-tacticalMagazine.jpg) · [경량](390-lightweightMagazine.jpg) |
| 도약수 착지 | [7](1440-leap-7.jpg) → [4](1440-leap-4.jpg) | [7](390-leap-7.jpg) → [4](390-leap-4.jpg) |
| 분리 저장고와 바닥 확장 시험 | [11칸](1440-far.jpg) · [16칸](1440-extended.jpg) · [22칸](1440-extended-22.jpg) | [11칸](390-far.jpg) · [16칸](390-extended.jpg) · [22칸](390-extended-22.jpg) |
| 2층 수문 5기 | [증원](1440-waves.jpg) · [회전 후](1440-resized.jpg) | [증원](390-waves.jpg) · [회전 후](390-resized.jpg) |
| 긴 이름과 상태 수치, 예상 처치 | [4칸 장전](1440-full.jpg) · [미발사](1440-unfired.jpg) | [4칸 장전](390-full.jpg) · [미발사](390-unfired.jpg) |

## 재현 방법

저장소 루트에서 다음 검사를 실행한다. 검증용 브라우저는 별도로 설치한 Playwright와 Chromium을 사용한다. 기본 모듈 또는 실행 파일 위치가 다르면 `PLAYWRIGHT_MODULE`과 `CHROMIUM_PATH`에 경로를 지정한다.

```sh
npm ci
npm test -- src/run/gridTiming.test.ts src/run/gridSave.test.ts src/prototype/combatGrid.test.ts src/presentation/RangeLines.test.ts
node tools/compare-grid.mjs
npm test -- src/prototype/combat.test.ts
npm test
npm run check:ammo-spec
npm run lint
npm run build
```

상황별 재현은 소스 모듈을 읽는다. 새 개발 서버를 열고 재현 중에는 소스를 변경하지 않는다. 두 번째 터미널에서 [브라우저 검사](../../../tools/validate-grid.mjs)를 실행한다.

```sh
npm run dev -- --host 127.0.0.1 --port 5173
# 두 번째 터미널
node tools/validate-grid.mjs http://127.0.0.1:5173/Zombie-Shot/ /tmp/grid-check
```

빌드 결과에서는 일반 플레이만 실행할 수 있다.

```sh
npx vite preview --host 127.0.0.1 --port 4180
# 두 번째 터미널
node tools/validate-grid.mjs http://127.0.0.1:4180/Zombie-Shot/ /tmp/grid-play --play
```
