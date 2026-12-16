/* global document, innerWidth */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { loadGame, playRun } from '../playtest-linear-run.mjs';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const dir = process.argv[2] ?? 'audit.local/browser';
await mkdir(dir, { recursive: true });
const server = await createServer({ logLevel: 'error', server: { host: '127.0.0.1', port: 0 } });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
try {
  await server.listen();
  const url = 'http://127.0.0.1:' + server.httpServer.address().port + '/Zombie-Shot/';
  const g = await loadGame(server);
  const { labTestSetup } = await server.ssrLoadModule('/src/prototype/labTestSetup.ts');
  let shop;
  for (let i=0; i<1000; i++) {
    const seed = '화면-' + i;
    const run = g.createRun(seed);
    const offers = g.shopOffers(seed, g.currentEncounter(run).id, 0, run);
    if (offers.some(o => o.effect.round === 'amplify_round') && offers[2].name.length >= 5) {
      shop = playRun(g,seed).entries[0].shop;
      break;
    }
  }
  assert.ok(shop);
  for (const [width, height] of [[1440,900],[390,844]]) {
    const page = await browser.newPage({ viewport:{ width,height }, hasTouch:width===390 });
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const loc = selector => page.locator(selector);
    const click = s => width===390 ? loc(s).tap() : loc(s).click();
    const capture = async (name, focus) => {
      if (focus) await loc(focus).evaluate(e => e.scrollIntoView({block:'center'}));
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(250);
      await page.screenshot({ path:dir+'/'+width+'-'+name+'.jpg',quality:89 });
      const bad = await page.evaluate(() => [...document.querySelectorAll('.lab-slots button,.lab-planner,.offer-card,.lab-loadout-grid,.ammo-stat-tooltip')]
        .filter(e => e.clientWidth && (e.scrollWidth > e.clientWidth+2 || e.getBoundingClientRect().right > innerWidth+1)).map(e=>e.className));
      assert.deepEqual(bad,[],name);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      console.log(width, name);
    };
    const inspect = async slot => {
      if (width === 390) {
        await slot.scrollIntoViewIfNeeded();
        const box = await slot.boundingBox();
        const session = await page.context().newCDPSession(page);
        await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+12,y:box.y+12}]});
        await loc('#ammo-stat-tooltip:visible').waitFor();
        await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        await session.detach();
      } else await slot.hover();
      await loc('#ammo-stat-tooltip:visible').waitFor();
    };
    const badges = () => loc('[data-grip-bonus]').evaluateAll(items => items.map(e => Number(e.dataset.slot)));
    for (const [name, hp, magazine, attachments] of [
      ['gap',800,['standard','reinforced','split_round','standard'],{grip:'secondRoundGrip'}],
      ['distinct',800,['lead_round','standard','split_round','reinforced'],{grip:'customGrip'}],
      ['full',800,['lead_round','split_round','amplify_round','transmute_round','dispersal'],
        { magazine:'enhancedExtendedMagazine', rail:'highIntensityFlashlight', muzzle:'muzzleBrake',grip:'tacticalGrip' }],
      ['short',800,['reinforced','follow_up','copy'],{magazine:'lightweightMagazine', muzzle:'linearCompensator',grip:'lastRoundGrip'}],
      ['unused',8,['preserve_round','reinforced','overheat_round','insulate_round','highExplosive'],{magazine:'extendedMagazine'}],
    ]) {
      await page.goto(url+'?lab=1');
      await click('[data-nav="editor"]');
      const setup = labTestSetup({ hp, ownedAmmo:Object.fromEntries(magazine.filter(r=>r!=='standard').map(r=>[r,12])), magazine, attachments });
      await loc('[data-import]').setInputFiles({name:'setup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(setup))});
      await loc('.editor-message').filter({hasText:'가져왔습니다'}).waitFor();
      await click('[data-start-custom]');
      await loc('[data-slot="0"]').waitFor();
      assert.equal(await loc('[data-slot]').count(),magazine.length);
      for (const part of ['.round-mark',':scope > b',':scope > span']) {
        const y = await loc('[data-slot]').evaluateAll((slots,sel)=>slots.map(s=>s.querySelector(sel).getBoundingClientRect().top),part);
        assert.ok(Math.max(...y)-Math.min(...y)<=1,'슬롯 정렬 '+part);
      }
      await capture(name,'.lab-slots');
      if (name==='gap') {
        for (const i of [3,1]) {
          await click('[data-slot="'+i+'"]');
          await click('[data-clear]');
        }
        assert.deepEqual(await badges(),[2]);
        await inspect(loc('[data-slot="2"]'));
        assert.match(await loc('#ammo-stat-tooltip').innerText(),/3번 칸 · 두 번째 발[\s\S]*1타 8 · 2타 3 · 3타 3/);
        await capture('second');
        await page.keyboard.press('Escape');
        const round = '.lab-choices [data-round="reinforced"]';
        await inspect(loc(round));
        assert.match(await loc('#ammo-stat-tooltip').innerText(),/2번 칸 획득 · 3번 칸 해제/);
        assert.equal(await loc('[data-slot="1"]').getAttribute('data-round-id'),'');
        await capture('candidate');
        await page.keyboard.press('Escape');
        assert.equal(await loc('[data-trial],[data-link],[data-change]').count(),0);
        await click(round);
        assert.deepEqual(await badges(),[1]);
        await capture('moved','.lab-slots');
        await click('[data-slot="1"]');
        await click('[data-clear]');
        assert.deepEqual(await badges(),[2]);
      } else if (name==='distinct') {
        assert.deepEqual(await badges(),[1,2,3]);
        await click('[data-slot="3"]');
        await click('.lab-choices [data-round="standard"]');
        await inspect(loc('[data-slot="2"]'));
        assert.deepEqual(await badges(),[]);
        assert.equal(await loc('[data-link="duplicate"]').count(),2);
        await capture('blocked');
        await page.keyboard.press('Escape');
        await click('[data-slot="3"]');
        await click('.lab-choices [data-round="reinforced"]');
        assert.deepEqual(await badges(),[1,2,3]);
      } else if (name==='full') {
        assert.deepEqual(await badges(),[1,3]);
        await inspect(loc('[data-slot="1"]'));
        await loc('#ammo-stat-tooltip:visible').filter({hasText:'첫 타격 +5'}).waitFor();
        await capture('tooltip');
        await page.keyboard.press('Escape');
        if (width === 1440) {
          await loc('[data-slot="1"]').focus();
          await page.keyboard.press('Tab');
          await page.keyboard.press('Enter');
          await capture('focus');
          assert.ok(await loc('[data-slot="2"]:focus').count());
          assert.match(await loc('#ammo-stat-tooltip:visible').innerText(),/3번 칸 · 세 번째 발/);
          await page.keyboard.press('Escape');
        }
        await click('details:has(.lab-loadout-grid) > summary');
        await capture('gear','.lab-loadout-grid');
      } else if (name==='short') {
        for (let i=0;i<3;i++) {
          await click('[data-slot="'+i+'"]');
          await click('[data-clear]');
        }
        assert.equal(await loc('[data-slot][data-round-id=""]').count(),3);
        await capture('empty','.lab-slots');
      } else {
        assert.equal(await loc('[data-slot]').filter({hasText:'미발사 예상'}).count(),3);
        await click('[data-fire]');
        await loc('main[data-phase="victory"]').waitFor();
        assert.equal(await loc('[data-slot]').filter({hasText:'미발사'}).count(),3);
      }
    }
    await page.evaluate(([key,save])=>localStorage.setItem(key,JSON.stringify(save)),[g.RUN_SAVE_KEY,shop]);
    await page.goto(url);
    await click('[data-continue]');
    await loc('main[data-run-phase="shop"]').waitFor();
    await capture('shop');
    assert.deepEqual(errors,[]);
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
