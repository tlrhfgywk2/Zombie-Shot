# 원정 D 실전 측정 도구

Node 24에서 저장소 루트의 `npm ci` 후 실행한다. 전투·경로·경제는 배포 코드와 공유한다. 정책, 탐색, 덱 표본, 통계와 재생 파일은 개발 도구에서만 불러온다. 결전 정보가 포함돼 있다.

## 부착물 1차

기본값은 28판 `C32`와 정책 `d-3`이다. `--arm A32`는 동일한 32종을 독립 추첨하며, `--arm V27`은 원래 27판의 진열 조건·장비·전투에 동일한 개선 정책을 적용한다. 판본이나 추첨 방식이 요청과 다르면 중단한다. [부착물 실험 재현](phase1/README.md), [경로별 선호와 대안](phase1/profiles.md) 및 [실험 시드](phase1/manifest.json)를 확인할 수 있다.

```sh
for arm in V27 A32 C32; do
  node tools/expedition.mjs --arm "$arm" --build chamber --route mixed --budget 10 --seed D-chamber-1 --trace --out "simulation/$arm.local"
  node tools/expedition.mjs --replay "simulation/$arm.local/mixed-chamber-search-1.json"
done
node tools/expedition.mjs --summarize --out simulation/C32.local --compare simulation/A32.local
```

한 시드의 추적은 개별 진단이다. 22개 프로필과 개발·검증 전체 짝비교는 `tools/phase1/study.mjs`에서 실행한다. 같은 프로필을 서로 다른 군에서 실행할 때는 결과 폴더를 나눈다. 28판에서 과거의 고정 덱에 은퇴한 장비가 들어 있으면 중단된다. 이 경우 `--arm C32 --out simulation/current.local --capture simulation/current.local/decks.json`으로 새 표본을 만들고 고정 교전 양쪽에 `--bank simulation/current.local/decks.json`을 지정한다. 결과물은 `*.local` 디렉터리에 둔다.

## 약실·투척 비교

기존 결과의 27판 정책은 `d-2`였다. 27판에서 새 정책으로 재실험하려면 `--edition 27`을 지정한다. [비교 결과와 집계 기준](../../docs/expedition-chamber-balance.md)에 26판 재현과 고정 교전·자연 진행을 분리했다. 26판의 기본 설정을 재현할 때는 `--edition 26 --config default`를 쓴다. `--config baseline`은 장전 개편 전의 배포 설정과도 다른 초기 설계값이다.

```sh
npm run simulate:expedition -- --edition 27 --seed D-chamber-1 --trace --out simulation/turn.local
npm run simulate:expedition -- --replay simulation/turn.local/mixed-mixed-search-1.json
npm run simulate:expedition -- --edition 27 --depth 15 --build blast --kit lure --prefix D-fixed- --count 100 --out simulation/lure.local
node tools/expedition-chamber-report.mjs --run --workers 6 --out simulation/chamber.local > simulation/chamber-summary.local
```

- 마지막 명령은 조건별 100개 시드, 총 3,300개 기록을 생성하고 짝비교한다. 동일 경로에서 `--run`을 빼면 기존 원장을 다시 집계한다. 판정기 번들, 시드, 덱 표본, 조건, 오류·미완료 여부를 검사한다.
- 자연 진행은 `--no-flash`로 시작 섬광탄을 빼거나 `--price 1|2|3`으로 보급권 단가를 바꿀 수 있다. `--no-buy`는 투척 구매만 금지한다. `--overcharge`는 개조 후보를 추가하고 `--corrosion`은 각 교전의 두 번째 손에 한 차례 부식을 부여한다. 둘 다 기본값은 꺼짐이다.
- 단일 교전 `--depth`의 `--kit plain`은 고정 표본에 투척물이 없는 조건이다. `chamber`는 이월 교범, `flash|sticky|pressure|frag|decoy`는 해당 품목 하나만 추가한다. `stop|lure`는 첫 무개조 표준탄 한 발을 같은 ID의 시험탄으로 대체한다. `overcharge`는 첫 무개조 강화탄에 과충전, `corrosion`은 부식 1회를 적용한다. 이 설정은 고정 교전 측정에만 쓴다.
- `--supply`와 `--lean`은 선택한 판본에서 실행한다. `--flight`는 26판 전용이다. 아래의 과거 행렬과 고정 시나리오 결과를 재현할 때도 `--edition 26`을 지정한다. 과거 재생 파일은 저장된 판본으로 자동 실행된다.

## 자연 진행

```sh
npm run simulate:expedition -- --help
npm run simulate:expedition -- --edition 26 --matrix --count 100 --prefix D-cal- --config baseline --workers 4 --out simulation/base.local
npm run simulate:expedition -- --edition 26 --matrix --count 100 --prefix D-cal- --config default --workers 4 --out simulation/selected.local --compare simulation/base.local
npm run simulate:expedition -- --edition 26 --matrix --count 100 --prefix D-val- --config baseline --workers 4 --out simulation/hold-base.local
npm run simulate:expedition -- --edition 26 --matrix --count 100 --prefix D-val- --config default --workers 4 --out simulation/hold-selected.local --compare simulation/hold-base.local
```

`--start 1 --count 100`은 접두어 뒤에 1부터 100까지 붙인다. `--seed`로 문자열 하나를 정확히 지정할 수도 있다. `--config baseline`은 설계 1.0, `default`는 배포 설정이다. 예를 들어 `--config '{"tightPair":4}'`는 기준선에서 청음수의 최종 감산을 적용하기 시작하는 쌍만 4번째로 바꾼다. 각 작업 스레드가 자체 설정을 사용한다.

경로는 02·03·06·07·10·13·14 순이다. 첫 번째 가지는 02·06·13에서 일반, 나머지에서 위험이다. 두 번째는 각각 위험과 이상이다.

| 경로 ID | 분기 | 위험 추가 | 교범 |
| --- | --- | ---: | ---: |
| safe | 1111111 | 0 | 0 |
| danger | 2121121 | 3 | 0 |
| mixed | 1211122 | 1 | 2 |
| both | 2222222 | 3 | 4 |
| manual | 1212212 | 0 | 4 |

26판 `--matrix`는 혼합 빌드의 위 다섯 경로와, 혼합 경로의 직접(direct)·상처(wound)·폭발(blast)·충격(shock) 네 선호를 실행한다. 두 진단 조건은 혼합 경로의 표준탄 중심(standard)과 혼합 조건의 단순 사격(simple)이다. 표준탄 중심은 초기 특수탄과 실제 장비를 쓰되 추가 탄약을 고르거나 표준탄을 제거하지 않는다. 한 조건만 고르려면 `--route manual --build wound --policy search --budget 10`처럼 지정한다. 무기·덱·실탄·개조·특성은 작전 도중 합법적으로 얻은 것만 쓴다.

## 조달과 탄창 교체 비교

개선한 기본 조달로 한 작전을 실행하려면 `npm run simulate:loadout -- --build direct --seed D-kit-test-1 --trace --out simulation/new.local`을 사용한다. 과거 조달 실험은 `--edition 26`을 추가한다.

[후속 실험 보고서](../../docs/expedition-d-loadout.md)와 [축약 결과](loadout/)를 함께 본다. 아래 Bash 명령은 새 실험 경로에서 실행하거나 동일 구성으로 재개할 수 있다. Node 24.22.1에서 검증했다. 마지막 두 명령은 한 묶음의 모든 조건이 끝난 뒤 실행한다.

```bash
set -eu
for batch in cal test; do
  root="simulation/kit-$batch.local"
  for cond in direct-original direct-limit direct-lean direct-neutral direct-adaptive mixed-original mixed-adaptive mixed-store mixed-light mixed-switch direct-store direct-light direct-switch; do
    n=100
    if [[ $batch = test && $cond =~ -(store|light|switch)$ ]]; then n=300; fi
    node tools/expedition.mjs --edition 26 --supply "${cond#*-}" --build "${cond%-*}" --count "$n" \
      --prefix "D-kit-$batch-" --out "$root/$cond" --workers 4
  done
  node tools/expedition-loadout-report.mjs "$root" > "$root/report.json"
  node tools/expedition-order-audit.mjs "$root" > "$root/order.json"
done
```

- `--supply`는 혼합·직접 선호의 단일 자연 작전에만 쓴다. 26판에서 생략하면 과거 `d-1` 실험이 유지된다. `original`은 그 결정을 기록하고 `limit`은 16발부터 상점의 유료 탄약만 제외한다. `lean`은 과거 장비 우선 진단이다.
- `adaptive`는 강화가 반영된 현재 장비와의 차이, 탄종 중복, 발열, 잔액을 고려한다. `neutral`은 직접 빌드의 후속탄 구매 가중치만 강화탄과 같게 둔다. 상세 수치와 분기는 [조달 정책](../../src/simulation/ExpeditionLoadout.ts)에 있다.
- `store`·`light`·`switch`는 경량 탄창을 살 수 있는 첫 진열에서 구입하고 다른 탄창은 사지 않는다. 각각 기본 유지, 경량 유지, 고온과 18·19에서만 기본으로 교체한다. 장비를 지급하지 않는다. 미구매도 모두 완주율 분모에 남긴다.
- `supply.shops`는 진열당 최초 잔액·경량 노출·당시 구매 가능 여부·실구매·자동 장착을, `purchases`는 비용을, `owned`는 보유한 채 진입한 교전 번호를 기록한다. `pairs`는 보관군의 11·15~21에서만 생성한다. 입장 직전에 보유한 경량을 장착한 별도 전투를 실행하고 본 작전은 기본 탄창으로 계속한다.
- `report.json`의 `comparisons`는 공통 시작 구간의 시드 쌍 전체를 사용한다. `buyers`는 탄창 실험 세 조건에서 구매 시점까지 진열과 잔액이 같음을 검증한 뒤 구매자끼리 비교한다. `owners`는 한 전투의 동일 입구 대조다. `order.json`은 두 빌드의 개선군 패배 전체와 상시 착용군 중 3칸 패배에 한해 마지막 탄창의 실탄 순서만 바꾼 진단이다. 대체 입력의 생존에는 전투 승리가 포함된다.
- 개별 원장은 `node tools/expedition.mjs --edition 26 --build direct --supply adaptive --seed D-kit-test-1 --trace --out simulation/replay.local`로 생성하고 `node tools/expedition.mjs --replay simulation/replay.local/mixed-direct-search-1.json`으로 검증한다.

## 정책과 검증

- 고정 정책 `d-1`의 기준 파일은 develop `e56bec7`의 `src/simulation/ExpeditionPolicy.ts`다. SHA-256은 `e952910046d64860e429af31619542fa3e9ae54367066cd0ee858dc9fd3841a9`다. 후속 조달 실험에서 상점의 유료 탄약만 제외할 수 있는 선택 인수를 추가했다. 기본값은 기존대로 허용한다. 표적별 후보를 교대로 검사하고 한 턴 최대 10개까지 평가한다. 벽시계 제한은 없다.
- 교환을 결정한 뒤에만 실제 덱에서 교환한다. 후보 평가용 덱은 키와 뽑기·버림 순서를 가린다. 현재 턴의 적 행동, 현재 손패, 장비, 체력, 열, 충격, 상태 효과를 사용한다. 정산 전의 다음 손패나 새 손에서 얻는 열은 평가에 포함하지 않는다.
- 공개된 손에서 취약·상처·폭발 누적, 다단 타격, 복제, 마지막 탄, 방출과 빈칸의 위치에 따라 순서를 바꾼다. 감응체·청음수의 반격, 강제 냉각, 개방 기한, 문지기 다리 차단, 심장 두 칸과 심연 공명을 현재 턴의 실제 판정으로 평가한다. 단순 정책은 기존 `physicalVolley`의 가득 채우기 성향과 결전 규칙을 쓴다. 경로와 상점 정책은 같다.
- 사격 후보와 실제 진행은 `resolveLabVolley`의 임시 프레임을 매번 즉시 소비한다. 매 전투의 전체 명령을 `finishFight`에 전달해 공개 프레임 생성과 입력 검증을 다시 수행한다. 모든 전투의 종료 체력·누적 실손·턴 수·승패·피격 합계를 대조한다. 각 조건 첫 시드와 `--trace`에서 모든 전투의 최종 상태 전체를 대조하고 자연 진행 종료 원장을 저장·재생한다.
- 특수탄 구매 선호와 실제 구성은 다를 수 있다. `deck`은 진입 시 보유 실탄 수, `ammo`는 사용 수다. 상점의 약점은 아래 추가 진단으로 분리했다. 장기 최적화나 사람 승률의 추정에는 한계가 있다.

## 통제 진입과 부가 진단

```sh
npm run simulate:expedition -- --capture simulation/donor.local/decks.json --prefix D-donor- --count 5 --config baseline --out simulation/donor.local
npm run simulate:expedition -- --fixtures --prefix D-grid- --count 100 --config baseline --out simulation/grid.local
npm run simulate:expedition -- --fixtures --prefix D-grid- --count 100 --config default --out simulation/grid-selected.local --compare simulation/grid.local
npm run simulate:expedition -- --depth 18 --capacity 3 --zone toxic --hp 3 --prefix D-grid- --count 100 --config '{"subtraction":2}' --out simulation/sub.local --compare simulation/grid.local
npm run simulate:expedition -- --depth 8 --flight --prefix D-grid- --count 100 --config baseline --out simulation/flight.local --compare simulation/grid.local
npm run simulate:expedition -- --build direct --lean --prefix D-cal- --count 100 --config baseline --out simulation/lean.local --compare simulation/base.local
```

`decks.json`은 혼합 경로에서 D-donor-1~5의 자연 진행 중 해당 교전에 실제 도달한 덱, 실탄 ID, 개조, 특성, 장비, 강화, 체력과 잔액을 동결한 표본이다. 재추출한 파일은 `--bank 경로`로 지정한다. 표본당 다섯 덱을 순환하므로 100시드가 독립된 100빌드를 의미하지 않는다.

`--fixtures`는 08·16·17·19·20·21의 도달 표본, 11의 네 용량, 15의 단일·폭발 빌드별 체력 3·5, 18의 네 지대와 네 용량의 교차 및 독성 3칸 체력 3을 포함한 31조건이다. 새 시드로 실제 경로를 구성하고 `enterEncounter`에서 검증한다. 특정 지대를 지정하면 해당 지대가 나올 때까지 숫자 접미어를 더한다. 덱을 섞기 전에 지대만 검사한다. 지정한 체력과 탄창은 통제 변수이며, 3은 경량, 4는 기본, 5는 확장, 6은 초동 6→4다. 통제 진입의 승리는 해당 교전 클리어다.

`--flight`는 08 첫 조준만 비상체로 바꾼다. 첫 사격의 탄·순서·방출까지 고정하고 다음 턴부터 바뀐 상태에서 같은 정책으로 다시 판단한다. `--lean`은 직접 화력의 특수탄 과구매 가설을 시험하는 상점 대안이다. 장비와 강화를 우선하고, 16발 이상일 때 추가 구매를 억제한다. 보상 선택과 전투 결정은 동일하다. 두 옵션은 기본 행렬에서 비활성이다.

## 재개와 기록 해석

동일 명령과 출력 경로로 다시 실행하면 완료된 시드·조건 조합은 건너뛴다. 중단 시 마지막 미완성 줄만 제거한다. 설정·정책·실행 코드·고정 덱이 변경된 실험은 새 출력 경로가 필요하다. 전체 로그는 `*.local` 폴더에 두고 커밋하지 않는다.

- `experiment.json`에 실행 기준 커밋, 판정기 번들 해시, 조건과 설정을 남긴다. `runs.ndjson`은 시드별 경과다. `summary.json`은 조건별 요약이다. `--summarize --out 경로 [--compare 기준경로]`로 다시 집계한다.
- `expected`, `missing`, `status`는 각각 예정량, 누락량, 종료 사유별 건수다. 유효하지 않은 입력(invalid), 500명령 정체(stall), 60턴 초과(timeout), 엔진 예외(engine)를 별도로 남기며 오류나 누락이 있으면 0 이외의 상태 코드로 종료한다.
- `reach`는 시작 수 대비 도달 수, `clear`는 도달 대비 승리 수, `profiles`는 진입 시 탄창별 조건부 승률이다. `entry`, `beforeHeal`, `loss`는 진입 체력, 승자 회복 전 체력, 전투 중 실제 피격량이다. `received`는 행동별 피격이며 `poison`은 독성 피해다. `damage`는 초과 피해를 포함한 엔진 채널 집계, `removed`는 실제 깎은 HP다.
- `metrics.interrupt/roots`는 보스가 살아 있던 관통 판정 중 차단 횟수다. `opens`는 개방 턴 분포다. `hearing`의 키는 판정 턴/실제 발수/한도/판정 여부 순이다. `strike`는 피해가 0이어도 판정한 쌍, `cancel`은 전투 종료로 판정하지 않은 쌍이다. `over/slams`, `pass`, `pull`, `covered/blasts`는 각각 한도 초과 비율, 대기 횟수, 당김 횟수, 폭발당 타격 표적 수에 대응한다. 횟수 0인 키는 생략할 수 있다.
- 단일 비율의 `ci`는 Wilson 95% 구간이다. `comparison`은 양쪽의 조건과 시드가 같은 유효 종료만 짝지어 승패 전환 시드와 승률 차이를 계산한다. 95% 구간은 고정 난수 시작값 40121로 시드 쌍을 2,000회 복원 추출한다. 전환이 없으면 부트스트랩 구간이 0으로 수축하므로 효과 부재를 증명하지 않는다.

## 대표 재생

```sh
npm run simulate:expedition -- --trace --seed D-cal-1 --out simulation/example.local
for input in simulation/expedition/replays/*.json
do
  npm run simulate:expedition -- --replay "$input"
done
```

| 파일 | 규칙과 시드 | 결과 |
| --- | --- | --- |
| direct.json | 기본판 혼합 경로 직접 선호 D-cal-1 | 19의 11턴 폐문으로 패배 |
| toxic.json | 기준선 3칸·체력 3·독성, D-grid-7-6 | 18의 10턴, 보스 13 HP 잔존 |
| crush.json | 기본판 위험 경로 D-cal-3 | 21의 8턴 압착으로 패배 |
| paired-baseline.json | 기준선 3칸·체력 3·독성 D-fixed-val-12-2 | 10턴 강타 직전 처치 |
| paired-default.json | 선택판 동일 진입 D-fixed-val-12-2 | 10턴 보스 4 HP 잔존, 강타로 패배 |
| victory.json | 기본판 혼합 경로 D-cal-1 | 21의 9턴, 분열탄 실탄 19로 신경핵 파괴, 체력 2 |

자연 진행은 저장 검증기를 통과해야 한다. 통제 진입은 파일의 초기 조건으로 다시 진입해 기록된 사격 명령을 재생한다. 두 방식 모두 직렬화한 결과 전체를 대조한다.

`calibration.json`, `checkpoints.json`은 각각 기준선 자연 진행과 통제 진입이다. `flight.json`, `lean.json`은 위 부가 진단이고 `holdout-baseline.json`, `holdout-selected.json`은 독립 검증 시드의 자연 진행 결과다.

`calibration-tuned.json`과 `checkpoints-tuned.json`은 보정 시드의 선택판이다. `checkpoints-validation.json`과 `checkpoints-validation-tuned.json`은 별도 검증 시드의 통제 진입이다. `trials.json`은 08·11·18의 단일 변수 실험을 모았다. [판단 근거와 전후 표](../../docs/expedition-d.md)를 함께 본다.
