import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { setTimeout } from 'node:timers/promises';

// D의 v004-6과 구판의 v004-1은 왼쪽 4발씩 장전하면 세 번째 턴 두 번째 발에 끝난다.
async function verifyDeck(page, historical = false) {
  const loc = selector => page.locator(selector);
  const click = selector => loc(selector).click();
  assert.match(await loc('.cover-brief').innerText(), historical ? /6층 작전/ : /동굴 심부 탐사/);
  for (const [guide, selector, count] of [['ammo', '[data-guide-round]', historical ? 25 : 27], ['gear', '[data-guide-item]', historical ? 27 : 32]]) {
    await click('[data-guide="' + guide + '"]');
    assert.equal(await loc(selector).count(), count);
    if (guide === 'gear') {
      assert.equal(await loc('[data-guide-item=returnGrip]').count(), historical ? 0 : 1);
      assert.equal(await loc('[data-guide-item=heavyGrip]').count(), historical ? 1 : 0);
    }
    await click('[data-close-guide]');
  }
  if (historical) await click('[data-continue]');
  else {
    await click('[data-new]');
    await click('[data-confirm-new]');
  }
  await click('[data-enter]');
  if (!historical) {
    const { version, sampler, attachmentBags } = await page.evaluate(() => JSON.parse(localStorage.getItem('zombie-shot.expedition-d.v28')));
    assert.equal(version, 28);
    assert.equal(sampler, 'C32');
    assert.deepEqual(['common', 'advanced', 'rare'].map(t => attachmentBags[t].remaining.length), [10, 19, 3]);
  }
  const cards = loc('.lab-choices [data-copy]');
  assert.match(await loc('.run-hud').innerText(), historical ? /1\/6층\s*·\s*1\s*\/\s*4/ : /01교전 · 진입로 · 정비 통로 · 18m/);
  assert.equal(await loc('[data-count]').count(), 0);
  assert.equal(await cards.first().locator('[data-ammo-stat="heat"] b').innerText(), '+10');
  for (let turn = 0; turn < 3; turn++) {
    await loc('.run-content[data-phase="planning"] [data-copy]').first().waitFor();
    assert.equal(await cards.count(), 6);
    assert.equal(await loc('[data-fill]').innerText(), '0/4');
    const piles = turn === 1 ? ['1', '6'] : ['7', '0'];
    if (!historical) piles.push('0');
    assert.deepEqual(await loc('[data-pile] summary b').allInnerTexts(), piles);
    assert.equal(await loc('[data-kind="flash"]').count(), historical ? 0 : 1);
    assert.equal(await loc('[data-chamber]').count(), 0);
    if (turn === 2) assert.match(await loc('.deal-note').innerText(), /12발 섞음/);
    for (let i = 0; i < 4; i++) await cards.nth(i).click();
    assert.equal(await loc('[data-fill]').innerText(), '4/4');
    if (turn === 2) assert.equal(await loc('[data-unfired]').count(), 2);
    await click('[data-fire]');
  }
  await loc('[data-results]').waitFor();
  assert.equal(await loc('[data-stat="shots"]').innerText(), '10');
  await click('[data-results]');
  await loc('[data-shop-tab="buy"]').waitFor();
  assert.equal(await loc('[data-offer-kind="ammo"]').count(), 3);
  assert.equal(await loc('[data-shop-tab="duplicate"],[data-offer-kind="catalyst"]').count(), 0);
  assert.match(await loc('.shop-toolbar').innerText(), /전체 13발/);
  await click('[data-shop-tab="remove"]');
  await loc('[data-open-remove="standard"]').first().click();
  await click('[data-confirm-ammo]');
  await loc('[data-credits]').filter({ hasText: /^0장$/ }).waitFor();
  assert.match(await loc('.shop-toolbar').innerText(), /전체 12발/);
  assert.equal(await loc('[data-open-remove="reinforced"]').count(), 0);
  await click('[data-advance]');
  await loc('[data-route]').first().waitFor();
  assert.equal(await loc('[data-route]').count(), 2);
  await loc('[data-route]').nth(1).click();
  await loc('[data-enter]').waitFor();
  await page.reload();
  await click('[data-continue]');
  await loc('[data-enter]').waitFor();
  assert.match(await loc('.run-content').innerText(), /위험 교전/);
  assert.doesNotMatch(await loc('.entry-credits').innerText(), /체력/);
  assert.match(await loc('.entry-roster').innerText(), /체력/);
  if (!historical) {
    assert.match(await loc('.run-hud').innerText(), /02교전 · 진입로 · 배수조 · 42m/);
    assert.match(await loc('.entry-roster').innerText(), /도약수[\s\S]*잔존자/);
    assert.doesNotMatch(await loc('.run-content').innerText(), /돌연변이|고치체|심연/);
    await click('[data-enter]');
    await loc('.lab-targets [data-target]').first().waitFor();
    assert.equal(await loc('.lab-targets [data-target]').count(), 2);
    console.log('심부 탐사 · v004-6 · 3턴 10발 · 상점 · 02 위험 분기 재개 확인');
    return;
  }
  assert.match(await loc('.entry-roster').innerText(), /고치체/);
  await click('[data-enter]');
  await click('[data-form-picker]');
  await click('[data-form="skydancer"]');
  for (const turn of [1, 2, 3]) {
    assert.equal(await loc('[data-fire]').innerText(), '턴 넘기기');
    await click('[data-fire]');
    await loc('.run-content[data-phase="planning"] [data-turns]').filter({ hasText: new RegExp('^' + turn + '$') }).waitFor();
  }
  assert.match(await loc('.lab-targets').innerText(), /비상체/);
  assert.equal(await loc('[data-form-picker]').count(), 0);
  console.log('산란장 · 비상체 지정 및 3턴 변태 확인');
  console.log('6층 작전 · v004-1 · 매 턴 6발 · 12발 섞음 · 3턴 10발 사용 · 상점 3종과 표준탄 제거, 분기 재개 확인');
}

// 매 시도마다 독립된 브라우저 저장소에서 실제 공개 화면을 조작한다.
async function verifyMutationEntry(page) {
  const loc = selector => page.locator(selector);
  const click = selector => loc(selector).click();
  // d98caea에서 생성한 재고 모드 입구다. 새 작전은 v28 덱으로만 시작한다.
  const saved = await readFile(new URL('../src/run/fixtures/v19-stock-entry.json', import.meta.url), 'utf8');
  await page.evaluate(raw => localStorage.setItem('zombie-shot.extraction.linear.v19', raw), saved);
  await page.reload();
  await click('[data-continue]');
  await loc('main[data-run-phase="entry"]').waitFor();
  assert.match(await loc('.run-hud').innerText(), /1층\s*·\s*1\s*\/\s*8/);
  assert.match(await loc('.run-hud').innerText(), /체력\s*5\s*\/\s*5/);
  assert.equal(await loc('[data-hp-bar]').evaluate(meter => meter.value / meter.max), 1);
  const manage = loc('.kit-dock [data-manage]');
  assert.ok(await manage.isEnabled());
  assert.ok(await loc('[data-count]').isDisabled());
  await click('[data-enter]');
  await loc('main[data-run-phase="combat"]').waitFor();
  assert.ok(await manage.isDisabled());
  const ammoCards = loc('.lab-choices [data-round]');
  assert.deepEqual(await ammoCards.evaluateAll(cards => cards.map(card => card.dataset.round)), ['standard', 'reinforced']);
  const standard = loc('.lab-choices [data-round="standard"]');
  const reinforced = loc('.lab-choices [data-round="reinforced"]');
  assert.equal(await standard.locator('[data-stock]').innerText(), '∞');
  assert.equal(await reinforced.locator('[data-stock]').innerText(), '2');
  for (const [card, damage] of [[standard, '6'], [reinforced, '16']]) {
    assert.equal(await card.locator('[data-ammo-stat="damage"] b').innerText(), damage);
  }
  await page.getByRole('button', { name: '표준탄 채우기', exact: true }).click();
  await click('[data-fire]');
  await loc('.run-content[data-phase="planning"] [data-fire]:enabled').waitFor();
  await click('[data-fire]');
  await loc('.run-content[data-phase="planning"] [data-fire]:enabled').waitFor();
  await click('[data-fire]');
  await loc('main[data-run-phase="results"]').waitFor();
  // 사망 파열은 플레이어 피해이므로 이번 작전의 감염체 피해 분류에서 제외한다.
  assert.deepEqual(await loc('[data-channel]').evaluateAll(rows => rows.map(row => row.dataset.channel)),
    ['direct', 'wound', 'explosion']);
  assert.ok(Number(await loc('[data-stat="total"]').innerText()) > 0);
  assert.ok(await manage.isEnabled());
  await click('[data-results]');
  assert.equal(await loc('.settlement-total dd').innerText(), '+2');
  await click('[data-advance]');
  const catalyst = loc('[data-offer-kind="catalyst"] [data-offer]');
  assert.ok(await catalyst.isDisabled());
  await click('[data-shop-tab="sell"]');
  await click('[data-open-sell="reinforced"]');
  await click('[data-confirm-ammo]');
  await loc('[data-credits]').filter({ hasText: '3장' }).waitFor();
  await click('[data-shop-tab="buy"]');
  await catalyst.click();
  await catalyst.filter({ hasText: '구매 완료' }).waitFor();
  await click('[data-advance]');
  await loc('[data-count]').selectOption('1');
  assert.equal(await loc('.mutation-strip').count(), 0);
  await click('[data-enter]');
  const rules = loc('.mutation-strip summary');
  const revealed = await rules.innerText();
  assert.match(revealed, /변이 1 · .+/);
  await page.reload();
  await click('[data-continue]');
  assert.equal(await rules.innerText(), revealed);
  console.log('무한 작전 · 장비 잠금 · 교전 결과 · 첫 승리 +2장 · 특수탄 판매 · 촉진제 구매 · 재개 확인 · ' + revealed);
}

const [address, revision] = process.argv.slice(2);
assert.ok(address && revision, '게시 주소와 소스 리비전이 필요합니다.');
const expected = 'BUILD ' + revision.slice(0, 7);
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
try {
  for (let attempt = 1; attempt <= 6; attempt++) {
    const page = await browser.newPage();
    try {
      const url = new URL(address);
      url.searchParams.set('build', revision);
      url.searchParams.set('seed', 'v004-6');
      url.searchParams.set('check', String(attempt));
      const response = await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 20000 });
      assert.ok(response?.ok(), '게시 페이지 응답 ' + response?.status());
      const marker = page.locator('.mission-mast .build-id');
      await marker.waitFor({ state: 'visible', timeout: 10000 });
      assert.equal(await marker.innerText(), expected);
      await verifyDeck(page);
      assert.equal(await marker.innerText(), expected);
      // 판본 27에서 구매한 퇴역 장비가 마지막 행동 영수증과 상점에 남아 있다.
      const shop = await readFile(new URL('../src/run/fixtures/v27-heavyGrip.json', import.meta.url), 'utf8');
      await page.evaluate(raw => localStorage.setItem('zombie-shot.expedition-d.v27', raw), shop);
      url.searchParams.set('rules', 'v27');
      await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await page.locator('[data-guide="gear"]').click();
      assert.equal(await page.locator('[data-guide-item]').count(), 27);
      await page.locator('[data-close-guide]').click();
      await page.locator('[data-continue]').click();
      assert.match(await page.locator('.gear-receipt').innerText(), /중량 그립 장착/);
      assert.equal(await marker.innerText(), expected);
      console.log('원정 27판 · 중량 그립 구매 직후 이어하기 확인');
      // 변경 전 원정 도중의 26판 저장을 그대로 이어간다.
      const { flight } = JSON.parse(await readFile(new URL('../src/run/fixtures/v26-before-chamber.json', import.meta.url), 'utf8'));
      await page.evaluate(run => localStorage.setItem('zombie-shot.expedition-d.v26', JSON.stringify(run)), flight);
      url.searchParams.set('rules', 'v26');
      await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await page.locator('[data-guide="ammo"]').click();
      assert.equal(await page.locator('[data-guide-round]').count(), 25);
      await page.locator('[data-close-guide]').click();
      await page.locator('[data-continue]').click();
      await page.locator('.run-content[data-phase="planning"] [data-copy]').first().waitFor();
      assert.equal(await page.locator('[data-pile="exhausted"],[data-kind="flash"],[data-chamber]').count(), 0);
      assert.equal(await marker.innerText(), expected);
      console.log('원정 26판 · 기존 사격 이후 이어하기 확인');
      // 동결된 구판의 입구를 독립 키에 복원하여 변태 기능도 계속 확인한다.
      const saved = await readFile(new URL('../src/run/fixtures/v25-pages.json', import.meta.url), 'utf8');
      await page.evaluate(raw => localStorage.setItem('zombie-shot.extraction.v25.six', raw), saved);
      url.searchParams.set('rules', 'v25');
      await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await verifyDeck(page, true);
      assert.equal(await marker.innerText(), expected);
      url.searchParams.delete('rules');
      url.searchParams.set('ammoMode', 'legacy');
      url.searchParams.set('seed', '동굴-15');
      await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await verifyMutationEntry(page);
      assert.equal(await marker.innerText(), expected);
      console.log('공개 게임 확인 완료 · ' + expected + ' · ' + revision + ' · ' + address);
      break;
    } catch (error) {
      if (attempt === 6) throw error;
      console.log('게시 내용 전파 대기 · ' + attempt + '회 · ' + error.message);
    } finally {
      await page.close();
    }
    await setTimeout(10000);
  }
} finally { await browser.close(); }
