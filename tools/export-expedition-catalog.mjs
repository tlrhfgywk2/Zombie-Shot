// 원정 D 판본 27 전용. 새 작전의 실탄 덱과 교범, 개조 및 투척 보급 규칙을 그대로 조회한다.
import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const { values: { check } } = parseArgs({ options: { check: { type: 'boolean' } } });
const output = new URL('../docs/validation/chamber/catalog.json', import.meta.url);
const { outputFiles } = await build({
  stdin: {
    resolveDir: fileURLToPath(new URL('../src/', import.meta.url)),
    contents: `
      export { createV27Operation, isD, runEra, encounterDeckSeed, remainingPerks, canModifyCopy,
        throwableSupply, buyThrowable } from './run/campaign';
      export { dShops } from './run/dPlan';
      export { deckRounds, operationAmmo, deckPreserve } from './prototype/ammoCatalog';
      export { startDeck, countRounds, exhausts, applyCorrosion } from './prototype/ammoDeck';
      export { THROWABLES, MAX_TILE } from './prototype/throwables';
      export { PERKS, MODS, modIds } from './prototype/tactics';`,
  },
  bundle: true, write: false, platform: 'node', format: 'esm',
});
const game = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));
const operation = options => game.createV27Operation('원정 도감', 'LOCAL', '도감', 'deck', options);
const run = operation();
assert.ok(game.isD(run) && run.version === 27);
const rounds = game.deckRounds(game.runEra(run), run.version);
const deck = game.startDeck(run.ownedAmmo, game.encounterDeckSeed(run));
const families = { HEALTH: '직격', WOUND: '상처', EXPLOSION: '폭발', SHOCK: '충격', SUPPORT: '지원' };
const labels = {
  hits: '타격 횟수', previousRatio: '직전 직격 피해 계승 비율(%)', lastBonus: '끝 발 피해 증가율(%)',
  threshold: '처형 체력 기준(%)', bonus: '처형 피해 증가율(%)', perRound: '최다 탄종 한 발당 추가 피해',
  perType: '탄종당 추가 피해', distinctThreshold: '추가 보너스 최소 탄종 수', distinctBonus: '추가 보너스',
  percent: '취약 피해 증가율(%)', turns: '취약 지속 턴', bonusFactor: '취약 추가 피해율 배수',
  vulnerableBaseBonus: '취약 표적 첫 직격 추가 피해', wound: '상처', stack: '폭발치',
  adjacentStack: '같은 칸과 앞뒤 한 칸의 다른 적에게 부여하는 폭발치',
  scope: '효과 대상', summary: '요약', detail: '설명', immediateHeat: '즉시 얻는 열',
  charge: '회당 충격', chargeCount: '충전 횟수', lastCharge: '끝 발 충격',
};

function cartridge(id) {
  const { name, role, family, base, heat, ...special } = id === 'preserve_round' ? game.deckPreserve : game.operationAmmo[id];
  const data = {
    식별자: id, 이름: name, 유형: role === 'attack' ? '공격탄' : '지원탄', 계열: families[family],
    '기본 피해': base, 발열: heat, 소진: game.exhausts(deck, { round: id, id: run.nextId }),
  };
  assert.ok(data.계열, '알 수 없는 탄약 계열 ' + family);
  for (const [field, value] of Object.entries(special)) {
    assert.ok(Object.hasOwn(labels, field), '번역이 필요한 능력치 ' + field);
    data[labels[field]] = ['previousRatio', 'lastBonus', 'bonus'].includes(field) ? value * 100 : value;
  }
  if (id === 'copy') data.설명 = '같은 사격에서 직전 원본 공격탄의 효과를 복제합니다. 원본이 없으면 효과가 없고 방출 예약과 원본의 소진은 복제하지 않습니다.';
  return data;
}

// 순환 가능한 다른 직격 실탄이 있는 시작 덱에서 각 탄종의 개조 자격을 확인한다.
function compatible(state, mod) {
  return rounds.filter(round => game.canModifyCopy(state, mod, { id: state.nextId, round }))
    .map(round => game.operationAmmo[round].name);
}
const experimental = operation({ overcharge: true });
const mods = game.modIds.map(id => {
  const { name, detail } = game.MODS[id];
  const available = compatible(run, id);
  const targets = available.length ? available : compatible(experimental, id);
  assert.ok(targets.length > 0, '호환 탄종 없음 ' + name);
  return { 식별자: id, 이름: name, 설명: detail, '기본 활성': available.length > 0, '호환 탄약': targets };
});

const offer = game.throwableSupply(run.seed, game.dShops[0]);
const shop = { ...run, phase: 'shop', credits: 10, throwableOffer: offer };
const bought = game.buyThrowable(shop, offer.id, shop.revision);
const price = shop.credits - bought.credits;
const corrosion = game.applyCorrosion(structuredClone(deck)).length;
const catalog = {
  작전: '원정 D', 판본: run.version,
  '시작 덱': Object.entries(game.countRounds(run.copies)).map(([round, count]) => ({
    탄약: game.operationAmmo[round].name, 수량: count,
  })),
  '기본 뽑기': deck.drawPerTurn,
  '발사 순서': '기존 약실부터 정규 장전 순으로 셉니다. 빈칸과 새 이월탄은 제외합니다. 첫 발과 끝 발은 이 순서로 결정합니다.',
  소진: '발사한 실탄만 이번 교전에서 제외됩니다. 보존탄의 추가 피해는 적용되지만 보존탄이나 확인 사살로 손에 돌아오지 않습니다.',
  탄약: rounds.map(cartridge),
  '장전 특성': game.remainingPerks(run).map(id => ({ 식별자: id, 이름: game.PERKS[id].name, 설명: game.PERKS[id].detail })),
  개조: mods,
  '투척 보급': {
    소지칸: run.throwables.length, '시작 지급': run.throwables.filter(Boolean).map(t => game.THROWABLES[t.kind].name),
    '기본 가격(보급권)': price, '상점 교전 번호': game.dShops, '최대 거리(칸)': game.MAX_TILE,
  },
  투척물: Object.entries(game.THROWABLES).map(([id, { name, radius, summary }]) => ({
    식별자: id, 이름: name, 조준: id === 'flash' ? '감염체 한 기' : '칸', '반경(칸)': radius, 설명: summary,
  })),
  '선택 기능': {
    과충전: { '기본 활성': !!run.experiments?.overcharge, 설명: game.MODS.overcharge.detail,
      조건: '기존 개조를 교체합니다. 계속 순환할 수 있는 직격 실탄을 최소 한 발 남겨야 합니다.' },
    부식: { '기본 활성': !!run.experiments?.corrosion, '최대 대상 수': corrosion,
      설명: '다음 손패가 완성되면 약실과 소진탄을 제외하고 무작위 실탄에 소진을 부여합니다. 기존 개조는 유지하며 교전 종료까지 교환·보존·이월 후에도 표식이 남습니다. 계속 순환할 수 있는 직격 실탄을 최소 한 발 남깁니다.' },
  },
};
assert.equal(rounds.length, 27);
assert.equal(new Set(rounds).size, 27);
assert.deepEqual(game.countRounds(run.copies), { standard: 10, reinforced: 2, vulnerability: 1 });
assert.equal(catalog.탄약.find(r => r.식별자 === 'standard').발열, 10);
assert.equal(catalog.탄약.find(r => r.식별자 === 'preserve_round')['효과 대상'], '다음 특수 공격탄');
assert.deepEqual(catalog.탄약.filter(r => r.소진).map(r => r.식별자), ['stop']);
assert.deepEqual([catalog.투척물.length, catalog['장전 특성'].length, mods.length, price, corrosion], [5, 5, 7, 2, 2]);
assert.deepEqual(mods.filter(m => !m['기본 활성']).map(m => m.식별자), ['overcharge']);
const json = JSON.stringify(catalog, null, 2) + '\n';
if (check) {
  assert.ok((await readFile(output, 'utf8')).replaceAll('\r\n', '\n') === json,
    '원정 도감이 현재 판정과 다릅니다. node tools/export-expedition-catalog.mjs 로 갱신하세요.');
} else {
  await mkdir(new URL('.', output), { recursive: true });
  await writeFile(output, json);
}
console.log('원정 D 판본 27 도감 ' + (check ? '검증' : '생성') + ' 완료');
