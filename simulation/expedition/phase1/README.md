# 원정 D 부착물 1차 실험 재현

[판정과 권고](../../../docs/expedition-attachments-phase1.md) · [전략과 대안](profiles.md) · [동일 전투와 동가 덱](control.md) · [상점 분포](distribution.md) · [완주 쌍](pairs.md) · [장비별 사용](items.md) · [교전·결전](combat.md) · [부위 경쟁과 재진열](focus.md) · [회송 대조](retention.md) · [두 해상도](screens/README.md) · [27판 복원 기록](v27.json)

## 실험 조건

기준은 origin/develop의 `12b58102a4fd5afae38f633d6568252554c98bf6`이다. 문서의 기준 커밋과 같았다. 판정기와 정책을 담은 커밋은 `392febf1ff1345f7aa4cf955ed8d22b8790f7f2d`이다. 재현할 때는 도구와 결과를 포함하는 이 문서의 버전을 사용한다. CLI가 확인하는 값은 아래와 같다.

|대상|해시 또는 설정|
|---|---|
|실행 번들 SHA-256| `75a7dd9c8c30c1acbbc3c07402f9c51963d1824b226407dbedcfbb1d192f9265` |
|계획 SHA-256| `ee1d643b9da906215789754ed1e5438d2f36102ddd2f676de8691e7b747fe866` |
|실행기 SHA-256| `500cf10868b91d156f8ea6f363440c3497de370b89b98b76bfa9b21429f27177` |
|V27 규칙| `7740e281229cd792fc25b515d99f47a486ca695c46a88fb559dc0f5918b717c4` |
|A32·C32 공통 규칙| `675e638509223abc664ae6fccb395d5eed48410e8ae4e778b3668cb39cf7d666` |
|경로와 탐색|기본 원정 D, 혼합 1211122, 정책 d-3, search, 예산 10, 동점은 먼저 평가한 쪽|
|V27|27판, 10/13/4, independent-v27, legacy|
|A32|28판, 10/19/3, A32, chamber-only-v28|
|C32|28판, 10/19/3, C32, chamber-only-v28, attachment-bag-v1|

등급 순서는 일반·고급·희귀다. 판본 28에서는 구매 자격과 현재 덱과의 연계를 따로 검사한다. 회송 그립만 약실 이월 특성이 필요하다. 호환성·보유 여부는 항상 검사한다. 공통 규칙 해시에는 콘텐츠·기본 해금·수치·가중치·탐색 설정·전투 및 자격 판정 소스를 넣었다. 실제 실행 코드와 시드 배정은 별도 해시로 검사한다. 각 행의 sampler는 규칙 해시에서 분리했다.

[계획](manifest.json)의 두 시드 목록, 프로필, 실험군을 곱한 것이 전체 실행 목록이다. 개발은 D-chamber-1~100, 독립 검증은 ZS-P1-holdout-0001~0100이다. 실험 전에 작업 ID를 분할-시드순번-프로필-군 형식으로 만들고 설정을 고정한다. 첫 개발 시드로 후보와 재생을 점검한 뒤 본 평가를 시작했다. 기존 저장 검증과 개편한 정책의 판본 27 성적은 따로 본다. 재생은 원래 명령을 실행하고, 전략 비교는 장비 효과가 같은 표현을 썼더라도 당시 판본으로 판정한다.

## 명령

저장소 루트에서 Node 24와 잠금 파일의 의존성을 사용한다. 기준 판본 검증에는 위 커밋의 Git 객체가 필요하다. 압축된 결과만 검증하려면 설치 후 verify.mjs를 실행한다. 저장한 원장에 대한 중복·누락·통계 검사, 상점·최종 저장 재생, 상점부터 다시 결정한 행동 비교와 혼합 전략 재실행을 포함한다.

```sh
npm ci
node tools/phase1/verify-v27.mjs
node tools/phase1/verify.mjs
```

전체 재생성은 다음 순서로 실행한다. 모든 계산은 이 저장소의 판정기에서 수행한다. 24개 개별 장비 대조와 기능군, 고정 덱, 합성 진열, 실제 상점을 거치는 자연 작전은 별개의 관측이다.

```sh
node tools/expedition-phase1-control.mjs
node tools/phase1/offers.mjs
node tools/phase1/distribution.mjs
node tools/phase1/study.mjs manifest
node tools/phase1/study.mjs dev 4
node tools/phase1/study.mjs repeat 1
node tools/phase1/study.mjs holdout 4
node tools/phase1/report.mjs
node tools/phase1/tables.mjs
node tools/phase1/verify.mjs
node tools/phase1/retention.mjs
node tools/phase1/variant.mjs
```

기본 작업 폴더는 `simulation/phase1.local`이다. 별도 실행은 첫 명령부터 `P1_OUT=simulation/second.local`을 환경 변수로 지정한다. manifest 명령이 jobs.jsonl을 기록하고 첫 실행이 lock.json을 고정한다. 각 작업은 runs 아래 개별 파일로 저장하며 완성한 파일만 이름을 바꾼다. 중단 시 같은 경로에서 dev 또는 holdout 명령을 반복하면 미완료 ID만 처리한다. 다른 버전의 체크포인트는 재사용하지 않는다. 오류는 작업별 error.json에 남고 5개에서 중단한다. report 명령은 미완료 목록을 pending.jsonl에 남기고 누락이 있으면 전체 결과를 발행하지 않는다. repeat는 혼합·약실·소진의 첫 개발 시드 9건을 역순 단일 작업자로 재계산해 원래 네 작업자의 압축 결과와 바이트 단위로 대조한다.

예산은 [정책 선택 검사](../../../src/simulation/ExpeditionProfiles.test.ts)로 후보가 선택되는 것을 확인한 후 고정했다. 한 후보에서 같은 표적을 향한 기본 장전과 이월 변형을 함께 평가할 수 있다. 한 턴의 손실과 생존·처치·결전 점수 등을 사용한다. 미래 뽑기 순서와 미공개 진열은 사용하지 않는다. 원정 정책에는 장비 획득 선호가 있고 사람의 플레이를 대표하지 않는다. 매 교전마다 실전 finishFight가 명령을 처음부터 확인하며, 각 분할의 1번 시드는 모든 프로필·군에서 replayFight와 중간 상점 및 최종 저장까지 다시 대조한다.

## 파일 해석

- [작전 원장](runs.jsonl.gz)은 UTF-8 JSONL의 gzip 파일이다. id, seed, split, build, arm, edition, sampler, pool, tiers, eligibility, rules, buildHash를 행마다 기록한다. win은 완주 1, 사망 0이고 depth와 death는 마지막 교전과 사망 원인이다. hp는 종료 체력, deck은 최종 덱 구성, ammo는 발사·사용 수, damage는 피해 채널별 합계다. early와 final은 각각 1~18전과 19~21전 합계다. stages의 각 배열은 교전 번호, 진입 체력, 종료 체력, 턴, 피격, 투척 횟수 순이다.
- decisions는 진열별 배열이다. 교전 번호, 갱신 차수(최초 0), 장비 ID, 진열 직후 잔액, 가격, 당시 사용 가능, 구매, 주기(최초 0), 회송 자격, 진열 자격 비트마스크, 실제 구매 직전 잔액, 응급처치 직후 잔액 순이다. 해당 없는 값은 null이다. 비트 i는 해당 판본 attachmentOrder의 i번째 ID가 미보유·진열 가능함을 뜻한다. 이 값은 추첨 대기 순서를 나타내지 않는다.
- [진열·선택 차이](divergences.jsonl.gz)는 A32와 C32의 공통 진열 수(visits), 첫 진열 차이(depth, i, a, c), 첫 행동 차이의 0 기반 순번(decision)과 두 행동(selected), 각자의 전체 및 공통 진열에서 본 종류를 담는다. 전투 입력은 명령 묶음의 해시로 축약했다. 같은 교전의 경로·적·변이·투척물 공급과 공통 진열의 탄약을 검사한다. 구매 후 빈 투척물 칸은 이미 소진한 상품일 수 있다. 주소가 달라지면 같은 난수를 요구하지 않는다.
- missed는 같은 공통 주소에서 양쪽 모두 특정 장비를 처음 봤고 양쪽 모두 돈이 부족했던 경우 중 하나를 기록한다. 이후 같은 주소에서 A가 실제로 사고 C에도 살 돈이 있었지만 C에서는 끝까지 그 장비를 살 수 있는 재진열이 없고, 공통 주소에서 본 종류는 C가 더 많아야 한다. 한 쌍당 첫 일치 한 건만 저장한다. 이미 다른 결정이 있었을 수 있어 승패의 원인을 이 한 품목에 귀속하지 않는다.
- [짝별 집계](pairs.csv), [단계별 집계](stages.csv), [부착물별 집계](items.csv), [프로필별 부착물 집계](build-items.json.gz), [단기·장기 슬롯 경쟁](slots.csv), [전략 사용](paths.csv), [전체 합계](summary.json)를 제공한다. 전체 행의 시드 단위 부트스트랩은 동일 시드의 22개 프로필 차이를 평균내고 그 평균을 100개씩 10,000회 복원 추출한다. 추출 배열의 250·9,750번째 순서 통계량을 사용한다. 재현용 난수 키는 phase1-bootstrap-v1/분할/프로필/비교다.
- [대표 원장](traces.jsonl.gz)은 개발·검증 각 1번 혼합·약실·소진의 세 군에서 추출한 18개 중간 상점과 최종 저장이다. [통제 전투](control.json), [상점 고정 실험](distribution.json), [개발 수치 변형](variant.jsonl.gz)은 자연 원정 표본에 합산하지 않는다.

슬롯 표에서 short는 실제 3턴 이하, long은 4턴 이상이다. 장비와 전투 시간은 선택과 결과의 영향을 함께 받는다. 효과별 인과 대조는 통제 전투를 우선한다. rapid는 속사 실탄의 교전별 보유량 합이다. 발동 합은 피해 증가량이 아니다. 레드닷은 첫 직격 보정이 집계되며 직격 없는 기폭 처치로 인한 추가 뽑기는 해당 발동 수에 잡히지 않는다. 회송은 반환 자격을 얻은 시점과 실제 다음 손이 지급된 시점을 구별한다.

### 사용 단서

한 작전에서 아래 단서를 한 번 이상 관찰하면 achieved에 1을 기록한다. 여러 조건은 한 교전에서 관찰해야 하지만 반드시 같은 발사에서 성립한 것은 아니다. signature는 세 선호 부품을 같은 교전에 장착한 작전, focalActive는 첫 선호 부품이 한 번 이상 발동한 작전이다. 장비가 존재하지 않는 판본에서는 그 장비에 의존하는 판정이 성립할 수 없다.

|프로필|사용 단서|
|---|---|
|mixed · standard|제약 없음 · 시작 덱 13발의 탄종과 수량을 매 교전 대조|
|retain · resonance · diverse|표준탄 3발 이상에 제식 발동 · 동조 사용과 동일 탄종 2발 이상 사용 · 혼합 사용 또는 맞춤형 발동|
|direct · solo · partial|강화탄과 후속탄 사용 · 중량 발동과 지원 단발 계획 · 부분 장전과 28판 집광 발동 또는 전술적 재장전 보유|
|multi · wound · fracture|분열·맥동 사용 또는 정밀 발동 · 상처 공급탄 사용과 상처 피해 · 파쇄 발동|
|blast · lure · push|폭발치 공급탄 사용과 기폭 · 유인탄 사용과 이동 및 기폭 · 저지 이동 또는 폭압 사용|
|fast · scale · heat|충격 계열 사용과 급속 발동 · 맥동 사용과 코일 발동 · 과열·축열·방열 중 하나 사용|
|vulnerability · chain|5mW 발동 · 경량 총열 또는 고광량 손전등 발동|
|exhaust · chamber · throw|실탄 소진 · 이전 약실 실탄 사용 · 투척물 사용|

## 화면과 회귀 검사

```sh
npm test
npm run check:ammo-spec
npm run verify:report -- src/run/fixtures/v21-furnace-report.json
npm run lint
npm run build
npm install --prefix simulation/browser.local --no-save --ignore-scripts playwright-core@1.66.1
export PLAYWRIGHT_MODULE="$PWD/simulation/browser.local/node_modules/playwright-core"
export CHROMIUM_PATH="$(command -v chromium || command -v google-chrome)"
node tools/phase1/screens.mjs
node tools/validate-phase1-shop.mjs
```

첫 화면 도구는 로컬 연습 전투에 한해 장비와 실탄을 고정한다. 두 번째는 정상 원정에서 상점에 진입해 실제 UI로 조작하고, 전량 보유 상태는 별도로 구성한다. 결과 이미지는 simulation/phase1.local 아래 screens와 shop에 저장한다. 측정 도구·원장·화면 자료는 배포 클라이언트에서 불러오지 않는다.

## 특정 작전만 다시 실행하기

개발군에서 고급 장비의 두 번째 구매 기회와 결전 결과가 달랐던 한 쌍을 골랐다. 저장한 [V27](D-chamber-100-scale-V27.json) · [A32](D-chamber-100-scale-A32.json) · [C32](D-chamber-100-scale-C32.json)는 다음과 같이 재생한다. 기존 원정 CLI로 새로 결정한 경우도 각 군의 전체 교전 기록이 작업별 원본과 일치했다.

```sh
for arm in V27 A32 C32; do
  node tools/expedition.mjs --arm "$arm" --replay "simulation/expedition/phase1/D-chamber-100-scale-$arm.json"
  node tools/expedition.mjs --arm "$arm" --route mixed --build scale --policy search --budget 10 --seed D-chamber-100 --workers 1 --trace --out "simulation/phase1.local/check-$arm"
done
```

`--seed`에 다른 시드를 주거나 `--build`를 바꾸면 출력 폴더도 바꾼다. 다른 설정의 실행 결과를 이어 쓰지 않는다. [개발 변형 설정과 집계](variant.json)는 연사 그립 기본값만 메모리에서 2에서 3으로 바꿨다. `variant.mjs`는 개발군의 원본 작업 파일이 있어야 하며 독립 검증 시드를 읽지 않는다.
