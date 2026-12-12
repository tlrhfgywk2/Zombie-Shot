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
    if (offers.some(o => o.effect.round === 'terminal_round') && offers[2].name.length >= 5) {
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
    for (const [name, hp, magazine, attachments] of [
      ['full',800,['terminal_round','finisher','conduct_round','split_round','stickyCharge'],
        { magazine:'enhancedExtendedMagazine', rail:'laserLightModule', muzzle:'muzzleBrake',grip:'slimGrip' }],
      ['short',800,['reinforced','follow_up','copy'],{magazine:'lightweightMagazine', muzzle:'linearCompensator',grip:'ergonomicGrip'}],
      ['unused',8,['preserve_round','reinforced','overheat_round','heat_charge_round','stickyCharge'],{magazine:'extendedMagazine'}],
    ]) {
      await page.goto(url+'?lab=1');
      await click('[data-nav="editor"]');
      const setup = labTestSetup({ hp, ownedAmmo:Object.fromEntries(magazine.map(r=>[r,12])), magazine, attachments });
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
      if (name==='full') {
        const slot = loc('[data-slot="0"]');
        if (width===390) {
          const box = await slot.boundingBox();
          const session = await page.context().newCDPSession(page);
          await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+12,y:box.y+12}]});
          await loc('#ammo-stat-tooltip:visible').waitFor();
          await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        } else await slot.hover();
        await loc('#ammo-stat-tooltip:visible').filter({hasText:'첫 타격 +5'}).waitFor();
        await capture('tooltip');
        await page.keyboard.press('Escape');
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
