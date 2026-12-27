// 자연 진행의 조달 정책과 보유자에게만 허용한 동일 입구 재시험을 섞지 않는다.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { paired } from './expedition-report.mjs';

const modes = ['original', 'lean', 'limit', 'neutral', 'adaptive', 'store', 'light', 'switch'];
const isProbe = mode => ['store','light','switch'].includes(mode);
const zones = ['cold', 'hot', 'toxic', 'fog'];
const depths = Array.from({ length: 21 }, (_, i) => i + 1);
const keyed = (keys, value) => Object.fromEntries(keys.map(key => [key, value(key)]));
const count = (rows, test) => rows.filter(test).length;
const sum = (rows, value) => rows.reduce((n, row) => n + value(row), 0);
const total = data => sum(Object.values(data ?? {}), n => n);
const ratio = (n, d) => d ? Math.round(1e4 * n/d) / 1e4 : null;
const mean = (rows, value) => ratio(sum(rows, value), rows.length);
const encounter = (r, d) => r.fights[d - 1];
const magazine = f => f.gear.magazine ?? 'basic';
const frequency = values => {
  const result = {};
  for (const v of values) result[v] = (result[v] ?? 0) + 1;
  return result;
};

function readCondition(root, name) {
  const read = file => readFileSync(join(root, name, file), 'utf8');
  const { base, descriptor: d } = JSON.parse(read('experiment.json'));
  const [{ id, plan, checkpoint }] = d.list;
  if (d.list.length !== 1 || checkpoint || name !== plan.build + '-' + d.supply ||
      !Number.isSafeInteger(d.count) || d.count < 1 || !Number.isSafeInteger(d.start) || d.start < 1 ||
      !Number.isSafeInteger(plan.budget) || plan.budget < 1 || !d.config || !d.supplyVersion || !d.hash || typeof d.prefix !== 'string')
    throw Error('자연 진행 조건 불일치 · ' + name);
  const runs = read('runs.ndjson').trim().split('\n').filter(Boolean).map(line => JSON.parse(line)).sort((a,b) => a.n-b.n);
  if (runs.length !== d.count || new Set(runs.map(r => r.seed)).size !== d.count)
    throw Error('시드 누락 또는 중복 · ' + name);
  for (const [i, r] of runs.entries()) {
    const key = name + ' · ' + r.seed;
    if (r.id !== id || r.n !== d.start + i || r.seed !== (d.seed ?? d.prefix + r.n))
      throw Error('시드 범위 또는 조건 오류 · ' + key);
    if (r.error || !['victory','death'].includes(r.status) || r.supply?.mode !== d.supply)
      throw Error('미완료 또는 실행 오류 · ' + key + ' · ' + (r.error ?? r.status));
    if (d.arm!==undefined && (r.arm!==d.arm || r.edition!==d.edition)) throw Error('판본·추첨기 불일치 · '+key);
    const { fights, supply } = r;
    if (!fights.length || fights.length > 21 || (r.status === 'victory' && fights.length !== 21) ||
        fights.some((f,j) => f.d !== j+1 || f.win !== (j+1 < fights.length || r.status === 'victory') ||
          (f.d === 18 && !zones.includes(f.zone)) || (f.cap === 3 && !supply.owned.includes(f.d))))
      throw Error('교전 이력 오류 · ' + key);
    if (new Set(supply.shops.map(s => s.d + '/' + s.reroll)).size !== supply.shops.length ||
        supply.shops.some(s => (s.auto && !s.bought) || (s.bought && !s.affordable) || (s.affordable && !s.light)) ||
        sum(fights,f => f.spent) !== total(supply.purchases))
      throw Error('조달 이력 오류 · ' + key);
    const purchase = supply.shops.find(s => s.bought);
    const owned = purchase ? fights.slice(purchase.d).map(f => f.d) : [];
    const checkpoints = d.supply==='store' ? owned.filter(n => n===11 || n>=15) : [];
    if (count(supply.shops, s => s.bought)>1 || !isDeepStrictEqual(owned,supply.owned) ||
        !isDeepStrictEqual(checkpoints,supply.pairs.map(p => p.d)))
      throw Error('경량 보유 시점 또는 대조군 누락 · ' + key);
    if (new Set(supply.pairs.map(p => p.d)).size !== supply.pairs.length ||
        supply.pairs.some(p => !supply.owned.includes(p.d) || p.zone !== encounter(r,p.d)?.zone ||
          !isDeepStrictEqual(p.basic,encounter(r,p.d)) || p.light.d !== p.d || p.zone !== p.light.zone ||
          p.basic.in !== p.light.in || !isDeepStrictEqual(p.basic.deck,p.light.deck) ||
          magazine(p.basic) !== 'basic' || magazine(p.light) !== 'lightweightMagazine'))
      throw Error('동일 입구 대조 오류 · ' + key);
  }
  const { version, supplyVersion, prefix, start, seed, config, routes, bank } = d;
  const { budget, route, policy } = plan;
  return { runs, base, build:plan.build, mode:d.supply,
    common:{ hash:d.hash, version, edition:d.edition??26, arm:d.arm, supplyVersion, prefix, start, ...(seed !== undefined && { seed }), config, routes, bank, budget, route, policy } };
}

// 19 진입 장착 수와 보유 장비의 전체 강화 수는 별개다. 피해 채널은 초과 피해를 포함한다.
function build19(rows) {
  const copies = sum(rows, f => f.deck.follow_up ?? 0);
  const fired = sum(rows, f => f.ammo.follow_up ?? 0);
  const attacks = sum(rows, f => f.metrics.attacks ?? 0);
  return {
    n:rows.length, deck:mean(rows, f => total(f.deck)), standard:mean(rows, f => f.deck.standard ?? 0),
    gear:mean(rows, f => Object.keys(f.gear).length), upgrades:mean(rows, f => total(f.levels)),
    equippedUpgrades:mean(rows, f => sum(Object.values(f.gear), id => f.levels?.[id] ?? 0)),
    equipped:frequency(rows.flatMap(f => Object.values(f.gear))),
    // 후속탄은 실발한 공격탄 중 비율이다. 피해 원장은 개별 탄종 대신 전체 채널을 집계한다.
    followUp:{ copies, fired, attacks, meanCopies:ratio(copies,rows.length), meanFired:ratio(fired,rows.length),
      attackShare:ratio(fired,attacks), usedShare:ratio(fired,sum(rows, f => total(f.ammo))) },
    directShare:ratio(sum(rows, f => f.damage.direct), sum(rows, f => total(f.damage))),
  };
}

// 진열 수와 한 번이라도 기회를 본 작전 수를 구분한다. 18 직후의 구매는 18에 쓸 수 없다.
function exposure(runs) {
  const shops = runs.flatMap(r => r.supply.shops);
  const flags = ['light','affordable','bought','auto'];
  const seen = before => keyed(flags, k => count(runs, r => r.supply.shops.some(s => s.d < before && s[k])));
  return {
    displays:{ n:shops.length, ...keyed(flags, k => count(shops, s => s[k])) },
    runs:seen(Infinity), before18:seen(18),
    owners:count(runs, r => r.supply.owned.length), entered:count(runs, r => r.fights.some(f => f.cap === 3)),
    switches:frequency(runs.flatMap(r => r.supply.switches.map(s => s.from + '→' + s.to))),
  };
}

function outcome(rows) {
  const wins = count(rows, f => f.win);
  return { n:rows.length, wins, deaths:rows.length-wins, rate:ratio(wins, rows.length) };
}
function combat(rows) {
  // 턴·피격·실제 제거 체력은 진입당 평균, 행동은 발생 횟수 합계다.
  return { ...outcome(rows), turns:mean(rows, f => f.turns), loss:mean(rows, f => f.in-f.out),
    removed:mean(rows, f => f.removed), ...keyed(['cool','attacks','pass','over','slams','roots','interrupt'],
      key => sum(rows, f => f.metrics[key] ?? 0)) };
}

// 짝마다 한 표본만 만든다. 여러 교전에 같은 시드가 반복된 자료를 합쳐 독립 표본처럼 세지 않는다.
function delta(before, after) {
  if (!before.length && !after.length) return { n:0, diff:null, ci:null };
  const result = paired(before, after);
  if (!result || result.n !== before.length || result.n !== after.length) throw Error('대응 시드 누락');
  const { n, lossToWin, winToLoss, diff, ci } = result;
  return { n, diff, ci, lossToWin:lossToWin.length, winToLoss:winToLoss.length,
    examples:{ lossToWin:lossToWin.slice(0,3), winToLoss:winToLoss.slice(0,3) } };
}
const trial = (r, f) => ({ n:r.n, seed:r.seed, status:f.win ? 'clear' : 'death' });
function ownerPairs(rows) {
  if (!rows.length) return { n:0 };
  const arm = key => rows.map(r => trial(r, r[key]));
  return { ...delta(arm('basic'),arm('light')), basic:combat(rows.map(r => r.basic)), light:combat(rows.map(r => r.light)) };
}
const byZone = (rows, fn) => keyed(zones, zone => fn(rows.filter(f => f.zone === zone)));
function condition(runs) {
  const at = d => runs.map(r => encounter(r,d)).filter(Boolean);
  const pairs = runs.flatMap(r => r.supply.pairs.map(p => ({ n:r.n, seed:r.seed, ...p })));
  const wins = count(runs, r => r.status === 'victory');
  return {
    n:runs.length, wins, rate:ratio(wins,runs.length), verified:count(runs, r => r.verify),
    finale:keyed([19,20,21], d => {
      const rows = at(d), losses = rows.filter(f => !f.win);
      return { ...combat(rows), fatalTurns:frequency(losses.map(f => f.turns)), causes:frequency(losses.map(f => f.cause)),
        ...keyed(['armChecks','armStops','beats','beatSuccess'], key => sum(rows, f => f.metrics[key] ?? 0)) };
    }), at19:build19(at(19)),
    spending:keyed(['ammo','gear','upgrade','remove','reroll','heal','throwable'], key => mean(runs, r => r.supply.purchases[key] ?? 0)),
    light:exposure(runs),
    magazines:keyed(depths, d => ({ n:at(d).length, owned:count(runs, r => r.supply.owned.includes(d)), ...frequency(at(d).map(magazine)) })),
    at18:{ ...combat(at(18)), zones:byZone(at(18),combat) },
    ...(pairs.length && { owners:{ encounters:keyed(depths, d => ownerPairs(pairs.filter(p => p.d === d))),
      zones:byZone(pairs.filter(p => p.d === 18), ownerPairs) } }),
  };
}

function comparison(a, b, probes) {
  // 양쪽에서 완료한 공통 시작 구간 전체를 비교한다. 18 조건부 분석만 양쪽 도달을 요구한다.
  const n = Math.min(a.length,b.length);
  const before = a.slice(0,n), after = b.slice(0,n);
  const wins = rows => count(rows, r => r.status === 'victory' || r.status === 'clear');
  const compare = (x,y) => ({ ...delta(x,y), before:wins(x), after:wins(y) });
  // 3개 장착 실험은 경량을 처음 구입할 때까지 같은 결정을 내려야 한다.
  let buyers;
  if (probes) {
    for (const [i,r] of before.entries()) {
      const y = after[i];
      if (!isDeepStrictEqual(r.untilPurchase,y.untilPurchase) || (!r.bought && r.status!==y.status))
        throw Error('탄창 구매 이전 경로 불일치 · ' + r.seed);
    }
    buyers = compare(before.filter(r => r.bought), after.filter(r => r.bought));
  }
  const both = before.flatMap((r,i) => {
    const x = r.at18, y = after[i].at18;
    if (!x || !y) return [];
    if (x.zone !== y.zone) throw Error('청음실 지대 불일치 · ' + r.seed);
    return [{ zone:x.zone, x:trial(r,x), y:trial(after[i],y) }];
  });
  const boss = rows => compare(rows.map(p => p.x),rows.map(p => p.y));
  return { ...compare(before,after), ...(probes && {buyers}), at18:{ ...boss(both), zones:byZone(both,boss) } };
}

export function loadoutReport(root) {
  const names = readdirSync(root, { withFileTypes:true })
    .filter(d => d.isDirectory() && /^[a-z]+-[a-z]+$/.test(d.name) && modes.includes(d.name.split('-')[1]))
    .map(d => d.name).sort((a,b) => modes.indexOf(a.split('-')[1])-modes.indexOf(b.split('-')[1]) || a.localeCompare(b));
  if (!names.length) throw Error('조달 실험 조건이 없습니다');
  const results = {}, comparisons = {}, groups = {};
  let meta;
  for (const name of names) {
    const { runs, base, build, mode, common } = readCondition(root,name);
    meta ??= common;
    if (!isDeepStrictEqual(common,meta)) throw Error('시드·판정 설정·정책·예산 불일치 · ' + name);
    results[name] = { base, ...condition(runs) };
    // 짝 비교에 필요한 관측만 남기고 나머지 전투 원장은 조건별로 해제한다.
    groups[name] = { build, mode, runs:runs.map(({ n,seed,status,fights,supply }) => {
      const first = supply.shops.findIndex(s => s.bought);
      const untilPurchase = isProbe(mode) ? supply.shops.slice(0,first<0 ? undefined : first+1) : undefined;
      return { n,seed,status,at18:fights[17],bought:first>=0,untilPurchase };
    }) };
  }
  for (const [i,name] of names.entries()) for (const next of names.slice(i+1)) {
    const a = groups[name], b = groups[next];
    if (a.build === b.build || (a.build === 'direct' && b.build === 'mixed' &&
        a.mode === b.mode && ['original','adaptive'].includes(a.mode)))
      comparisons[name+'→'+next] = comparison(a.runs,b.runs,isProbe(a.mode) && isProbe(b.mode));
  }
  return { meta, results, comparisons };
}

if (import.meta.main) console.log(JSON.stringify(loadoutReport(process.argv[2])));
