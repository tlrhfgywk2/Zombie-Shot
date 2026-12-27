# 원정 D 판본 27 검증 기록

[게임 시작](https://tlrhfgywk2.github.io/Zombie-Shot/) · [판본 26 이어하기](https://tlrhfgywk2.github.io/Zombie-Shot/?rules=v26#continue) · [탄약·교범·개조·투척 목록](catalog.json) · [밸런스와 실험 한계](../../expedition-chamber-balance.md)

## 조작

교범에서 **약실 이월**을 고르고 두 발 이상 장전한다. 마지막 탄 위의 이월을 누르면 한 발을 남기고 쏜다. 다음 사격에서 잠긴 약실이 먼저 나간다. 그 탄만 쏠 수도 있고 새 이월과 교대할 수도 있다. **예비 약실**은 미사용 실탄을 손패에 남긴다. 고정 약실에 넣지 않는다.

**저지탄**은 직격 4와 열 5로 생존한 표적을 두 칸 밀고 교전 동안 소진된다. **유인탄**은 직격 5와 열 5로 맞힌 칸 뒤의 적 하나를 그 칸까지 최대 두 칸 당긴다. 기폭 범위는 발사 직전 기준이다. 이동한 적에게 폭발을 맞히려면 다음 탄의 범위를 확인한다.

시작 섬광탄은 한 개다. 전장 옆 두 칸에서 투척물을 선택하고 총기와 별도로 표적이나 위치를 고른다. 취소하거나 다른 물품으로 바꿔도 무료다. **투척 확정**만 소비한다. 디코이는 그 턴 사격 뒤 적 행동 직전에 작동한다. 가방은 교전이 끝나도 유지한다. 15회 상점에서 방문당 한 개를 2장에 구매한다. 18교전 뒤의 마지막 상점에서 결전용 파편을 남겨 둘지 결정한다.

- PC에서는 1~6으로 칸을 고르고 Tab으로 이월·방출 버튼에 이동한다. Enter와 Space로 선택하고 R로 발사한다. 투척 조준 중 좌우로 조절하고 Enter로 확정하거나 Esc로 취소한다.
- 세로 화면은 **전장·투척**과 **장전·발사**를 오가며 편집한다. 잠긴 약실은 고정되고 여섯 칸일 때 정규 칸을 좌우로 움직인다.

## 실제 판정과 저장

기준은 최신 develop을 가져와 확인한 `b43ee48`이다. 설계 2.0의 수치와 21교전 일정을 적용했다. 시안의 세 장면은 별도 브라우저에서 시험했다. 체력 24 처치 시 손패 8장 또는 10장과 취약탄 한 발, 5칸 디코이와 8→6칸 유인, 폭압·파편의 사용 순서에 따른 범위 변화가 확인됐다. 시안의 격자와 모의 계산은 게임에 포함하지 않았다.

- [발사 계획](../../../src/prototype/firingPlan.ts)은 정규탄 수와 고정 약실을 더하고 새 이월을 뺀다. [교전 판정](../../../src/prototype/labEncounter.ts)은 계획 중 실행된 발만 정산한다. [실탄 덱](../../../src/prototype/ammoDeck.ts)은 고유 번호로 보존·소진·약실 중복을 막는다. [적 행동](../../../src/prototype/labMonsters.ts)과 [투척 판정](../../../src/prototype/throwables.ts)은 행동 직전의 거리와 접촉 위협을 사용한다.
- [작전](../../../src/run/campaign.ts)과 [저장](../../../src/run/save.ts)은 교전 입구와 순서가 고정된 행동으로 상태를 복원한다. 장전·표적·방출·이월 편집은 따로 검증한다. 확정이 저장되어야 다음 입력과 연출이 진행된다. 판본 26은 별도 키에서 그 당시의 후보와 규칙을 사용한다.
- 일반 게임에서는 과충전과 부식이 모두 꺼져 있다. [실험 옵션](../../../simulation/expedition/README.md)으로 각각 켤 수 있다. 과충전은 개조 한 자리를 쓰고 첫 직격에 기본 피해 10을 더하며 소진한다. 부식은 첫 정산 뒤 완성된 손에서 최대 두 발을 고른다. 신규 적을 추가하지 않았다.
- 원정 전용 [내보내기](../../../tools/export-expedition-catalog.mjs)는 런타임에서 27종을 추출한다. 기존 엑셀은 다른 전투 모드의 47행을 대조하므로 원문을 유지했다.

## 합격 기준 01~34

각 행의 번호는 연결한 테스트 파일의 검사명 앞 번호와 같다. 표의 결과는 자동 검사에서 기대값과 일치한 동작이다. 판본 26은 [변경 전 별도 작업 트리에서 생성한 기록](../../../src/run/fixtures/v26-before-chamber.json)과 비교했다.

| 번호 | 자동 검사 | 확인한 결과 |
|---|---|---|
| 01 | [실탄](../../../src/prototype/chamber.test.ts) | 특성 없는 시작 화면에서 약실과 이월 조작을 숨긴다. |
| 02 | [실탄](../../../src/prototype/chamber.test.ts) | 일반 한 발만으로 이월하거나 가짜 약실·중복 실탄을 지정할 수 없다. |
| 03 | [실탄](../../../src/prototype/chamber.test.ts) | 1·3번에만 장전하면 3번 실탄만 이월 가능하다. 같은 실탄이 마지막에 남으면 유지된다. |
| 04 | [실탄](../../../src/prototype/chamber.test.ts) | 동명 실탄으로 바꾸거나 뒤에 다른 탄을 넣으면 이월이 풀린다. |
| 05 | [실탄](../../../src/prototype/chamber.test.ts) | 4/4 이월은 세 발을 쏘고 새로 여섯 발을 뽑는다. |
| 06 | [실탄](../../../src/prototype/chamber.test.ts) | 3/4 이월은 두 발을 쏘고 전술적 재장전으로 여덟 발을 뽑는다. |
| 07 | [실탄](../../../src/prototype/chamber.test.ts) | 약실과 정규 네 발에서 다섯 발 발사 또는 네 발 발사와 한 발 이월이 가능하다. 연속 만탄은 3+5와 4+4 모두 여덟 발이다. |
| 08 | [실탄](../../../src/prototype/chamber.test.ts) | 약실 단독은 추가 뽑기 0, 정규 한 발과 교대하면 +2다. 초동 6칸이 4칸이 돼도 약실은 별도다. |
| 09 | [실탄](../../../src/prototype/chamber.test.ts) | 체력 24 적을 첫 강화탄으로 처치하면 중복 없이 손패 8발과 약실 취약탄 1발이다. 표준탄을 생략하면 손패 10발이다. |
| 10 | [실탄](../../../src/prototype/chamber.test.ts) | 보존탄 뒤 강화탄을 이월하면 다음 턴 기본 상태다. 옛 약실의 첫 처치 반환은 손 맨 앞 한 번이다. |
| 11 | [실탄](../../../src/prototype/chamber.test.ts) | 약실 보존탄 뒤의 저지탄은 +10을 받고 소진한다. 첫 처치 기회를 다시 지급하지 않는다. |
| 12 | [실탄](../../../src/prototype/chamber.test.ts) | 예비 약실은 이월탄과 미발사 보존 개조를 제외한 후보에서만 뽑는다. |
| 13 | [실탄](../../../src/prototype/chamber.test.ts) | 경량과 예열은 실제 드로우에만 반응한다. |
| 14 | [실탄](../../../src/prototype/chamber.test.ts) | 같은 실탄 방출은 이월하면 해제되고 취소해도 부활하지 않는다. 다른 탄과 복제 원본 자격을 재검사한다. |
| 15 | [전투](../../../src/prototype/controlCombat.test.ts) | 대기·강제 냉각은 약실을 유지한다. 마지막 선행탄 과열만 이월에 성공한다. |
| 16 | [전투](../../../src/prototype/controlCombat.test.ts) | 약실 선도탄·복제탄·종결탄, 그립과 방출은 고정 순서를 따른다. |
| 17 | [전투](../../../src/prototype/controlCombat.test.ts) | 2칸 파열낭이 즉사하면 그 자리에서 파열한다. 생존 시 4칸으로 한 번 밀린다. 복제는 다시 판정한다. |
| 18 | [전투](../../../src/prototype/controlCombat.test.ts) | 유인 전의 기폭 범위를 지키고 다음 발부터 당긴 적을 포함한다. |
| 19 | [전투](../../../src/prototype/controlCombat.test.ts) | 조준 취소와 재확정은 소비하지 않는다. 같은 종류의 두 번째 실물은 별도로 쓸 수 있다. |
| 20 | [전투](../../../src/prototype/controlCombat.test.ts) | 섬광은 포격을 취소하고 다음 준비를 요구한다. 총기 표적과 착지·탄약·변태 시계를 검증했다. |
| 21 | [전투](../../../src/prototype/controlCombat.test.ts) | 점착을 갱신해도 두 단계 동안 신규 기동력만 절반이다. 도약의 소수 잔량도 보존한다. |
| 22 | [전투](../../../src/prototype/controlCombat.test.ts) | 경계에서 잘린 ±1·±2 범위의 각 개체에 한 번씩 적용한다. 순서를 바꾸면 파편 범위가 달라진다. |
| 23 | [전투](../../../src/prototype/controlCombat.test.ts) | 디코이는 중심과 양옆의 무해한 접근만 바꾼다. 중심에서는 제자리다. |
| 24 | [전투](../../../src/prototype/controlCombat.test.ts) | 접촉 공격과 특수 이동·포격·견제는 유지한다. 둔화로 접촉할 수 없는 접근은 유인된다. |
| 25 | [전투](../../../src/prototype/controlCombat.test.ts) | 5칸 디코이와 6칸 표적에서 8칸 적을 당긴다. 폭압·날갯짓 이후에도 실행 시점에 다시 판단한다. |
| 26 | [전투](../../../src/prototype/controlCombat.test.ts) | 중첩 디코이는 가까운 중심, 같은 거리에서는 먼저 던진 순으로 한 번만 이동시킨다. |
| 27 | [전투](../../../src/prototype/controlCombat.test.ts) | 섬광이 우선하며 둔화 시간은 줄고 디코이 이동은 발생하지 않는다. |
| 28 | [전투](../../../src/prototype/controlCombat.test.ts) | 파편 단독 처치는 바로 종료한다. 부활 대기라면 적 행동만 진행한다. 파열 패배를 우선하며 새 개체를 다시 치지 않는다. |
| 29 | [전투](../../../src/prototype/controlCombat.test.ts) | 실제 약실 공격만 발수에 포함한다. 정규 용량과 청음수 두 턴 한도를 유지한다. |
| 30 | [전투](../../../src/prototype/controlCombat.test.ts) | 기원체의 지정 칸 이월은 누락, 지원탄은 0이다. 파편과 약실은 정규 칸을 채우지 않는다. |
| 31 | [전투](../../../src/prototype/controlCombat.test.ts) | 심연 반향은 마지막 정규 실손 기준으로 만탄 지연, 부분 즉시, 약실·투척 단독 없음이다. |
| 32 | [저장](../../../src/run/chamberSave.test.ts) | 투척·교환·사격 전후에 복원하면 확정 행동은 한 번만 반영되고 잘못된 편집만 사라진다. 21교전 결과까지 대조했다. |
| 33 | [저장](../../../src/run/chamberSave.test.ts) · [부식](../../../src/prototype/controlCombat.test.ts) | 부식은 보존·교환·이월해도 해당 실탄에 남고 격발 시 소진한다. 교전 종료 시 해제된다. |
| 34 | [저장](../../../src/run/chamberSave.test.ts) | 이전 손패·적 위치·행동 시계·상점 원장과 결과가 일치하고 신규 기능은 나타나지 않는다. |

[무작위 입력 검사](../../../src/prototype/controlSequences.test.ts)는 3~6칸과 21교전을 조합한 84개 상황에서 실탄 보존, 결정 가능한 예고, 실제 격발 순서와 종료를 확인한다. [조작 검사](../../../src/prototype/TacticalPlanner.test.ts)는 저장 거부, 취소, 무작위 보존 가림, 빠른 재생과 건너뛰기를 비교한다. [보고서 검사](../../../src/run/debug/report.test.ts)는 교환·약실 격발과 섬광 직후 재개를 기록하고 부식 설정을 포함해 사망 원인을 재생한다.

## 렌더링 증거

Chromium 기반 브라우저에서 1440×900 마우스·키보드와 390×844 터치 입력을 적용했다. 새 작전은 시작 화면에서 직접 진입했다. 가방 교체는 실제 두 교전을 거친 저장을 넣어 재개했고, 특정 보스·탄종·개조는 개발용 연습 입구를 사용했다. 이 입구는 배포 빌드에서 비활성이다. 21교전 자연 경로와 특성·구매 기회는 별도 원장으로 검증했다.

| 상황 | 1440×900 | 390×844 |
|---|---|---|
| 새 작전, 특성 미보유, 빈 탄창 | [PC](d-ordinary.png) | [세로](m-ordinary.png) |
| 특성 미보유, 정규 네 칸과 시작 섬광 | [PC](d-ordinaryfull.png) | [세로](m-ordinaryfull.png) |
| 동명 교체로 이월 해제 | [PC](d-changed.png) | [세로](m-changed.png) |
| 여섯 칸, 긴 이름, 속사와 소진 | [PC](d-carry11.png) | [세로](m-carry11.png) |
| 예상 승리로 5·6번 미발사 | [PC](d-fill1.png) | [세로](m-fill1.png) |
| 5칸 조준과 사격 잠금 | [PC](d-decoy.png) | [세로](m-decoy.png) |
| 디코이 직후 이어하기 | [PC](d-resume.png) | [세로](m-resume.png) |
| 총기와 섬광의 독립 표적 | [PC](d-flash.png) | [세로](m-flash.png) |
| 두 번째 투척 뒤 장전 유지 | [PC](d-returned.png) | [세로](m-returned.png) |
| 사격 중 재개와 약실 단독 발사 | [PC](d-locked.png) | [세로](m-locked.png) |
| 약실 방출과 정규탄 이월을 동시에 예약 | [PC](d-chambercharge.png) | [세로](m-chambercharge.png) |
| 두 칸 모두 찬 상태에서 교체와 비용 확인 | [PC](d-replace.png) | [세로](m-replace.png) |
| 지정한 한 칸 교체 완료 | [PC](d-purchased.png) | [세로](m-purchased.png) |
| 기원체 4번 칸 이월 경고 | [PC](d-carry20.png) | [세로](m-carry20.png) |

4칸은 약실까지 가로 356픽셀에 들어갔다. 초동 6칸에서는 정규 칸만 가로로 넘겨 6번까지 확인했다. 긴 손패 아래쪽을 누른 뒤 바깥 문서까지 밀리던 문제를 고쳤고, 충격 방출·이월 편집 후 바깥 스크롤은 0이었다. 5칸 디코이 확정 직후 새로고침해 소비 한 건, 별도 섬광 확정 뒤 두 건, 사격 도중 재개 후 약실 단독 발사까지 네 건을 확인했다. 연출은 기존 WebGL 총기·슬라이드·투사체와 실제 발사 기록을 사용한다. 손 모델과 Unity 자산은 변경하지 않았다.

## 실행 결과

Node 24.24.0에서 잠금 파일로 의존성을 설치했다. 다음은 최종 코드 기준이다.

| 실행 | 결과 |
|---|---|
| `npm ci` | 설치 완료 |
| `npm test` | 134개 파일, 2,155건 통과 |
| `npm run test:balance` | 2개 파일, 8건 통과 |
| `npm run check:ammo-spec` | 47행 49열 전체, 시트·고정·필터 일치 |
| `node tools/export-expedition-catalog.mjs --check` | 원정 27종 및 신규 규칙 일치 |
| `npm run lint`, `npm run build` | 통과 |
| `node tools/validate-chamber.mjs` | 두 화면에서 조작과 새로고침 검증, 페이지 오류·가로 초과 없음 |
| `node tools/validate-expedition.mjs` | 위험 경로 D-cal-7, 두 해상도 32개 화면 확인 |
| `node tools/verify-pages-build.mjs <주소> <리비전>` | 로컬에서 새 게임, 판본 26·25와 이전 재고 모드 확인. 공개 배포 결과는 [PR](https://github.com/tlrhfgywk2/Zombie-Shot/pull/163)에 기록 |
| `npm run simulate:expedition -- --help` 및 [비교 명령](../../expedition-chamber-balance.md#재현) | 33조건 3,300회 재생 일치. 변경 전 원장 500개 추가 대조 |

브라우저 도구는 Playwright와 Chromium을 사용한다. 별도 설치 환경에서는 `PLAYWRIGHT_MODULE`과 `CHROMIUM_PATH`를 지정한다. 공개 빌드 검사에는 Playwright의 `index.mjs` 경로를 넘긴다. 원본 시안의 768개 조합은 실게임 검사 수에 합산하지 않았다.

자연 혼합 경로에서 완주 수는 판본 26의 80회에서 27의 67회로 줄었다. 27판에서 투척물을 사지 않으면 80회였다. 표본은 조건마다 같은 시드 100개를 사용했다. 자동 구매 정책과 성장 비용을 함께 반영한 결과이므로 사람의 완주율로 해석할 수 없다. 가격·시작 지급·개조 수치는 유지했다. [시드별 비교 방법, 대리 지표와 권고](../../expedition-chamber-balance.md)와 [조건별 집계](../../../simulation/expedition/chamber-summary.json)를 함께 본다.
