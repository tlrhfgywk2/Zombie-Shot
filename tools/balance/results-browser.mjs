/* global document, window, KeyboardEvent, innerWidth */
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import { loadGame, playFight } from '../playtest-linear-run.mjs';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const dir = process.argv[2] ?? 'audit.local/results-browser';
await mkdir(dir, { recursive:true });
const server = await createServer({ logLevel:'error', server:{ host:'127.0.0.1', port:0, hmr:false } });
const browser = await chromium.launch({ executablePath:process.env.CHROMIUM_PATH, args:['--enable-unsafe-swiftshader'] });
const desktop = { width:1440, height:900 };
const portrait = { width:390, height:844 };
const errors = [];
try {
  await server.listen();
  const g = await loadGame(server);
  const page = await browser.newPage({ viewport:desktop, hasTouch:true });
  page.setDefaultTimeout(45000);
  page.on('pageerror', e => errors.push(e.message));
  const q = s => page.locator(s);
  const click = s => q(s).evaluate(b => b.click());
  const phase = s => q('main[data-run-phase="' + s + '"]').waitFor();
  const saved = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)),g.RUN_SAVE_KEY);
  const resume = async p => { await page.reload(); await click('[data-continue]'); await phase(p); };
  async function capture(name) {
    await page.evaluate(() => document.fonts.ready);
    const bad = await page.evaluate(() => [...document.querySelectorAll('.outcome,.outcome *,.kit-dock>button')]
      .filter(e => e.clientWidth && (e.scrollWidth > e.clientWidth+2 || e.getBoundingClientRect().right > innerWidth+1))
      .map(e => e.outerHTML.slice(0,120)));
    assert.deepEqual(bad,[],name);
    assert.doesNotMatch(await q('.outcome').innerText(),/NaN|Infinity/);
    await page.screenshot({path:dir+'/'+page.viewportSize().width+'-'+name+'.png'});
  }
  async function checkResult(fight, expected) {
    const { stats } = fight;
    const run = await saved();
    assert.deepEqual(run.log.at(-1), expected.log.at(-1));
    assert.equal(run.credits,expected.credits);
    assert.deepEqual(g.readRun({ getItem:() => JSON.stringify(run) },true),run);
    const total = Object.values(stats.damage).reduce((a,b) => a+b,0);
    assert.equal(total,stats.hpRemoved+stats.absorbed+stats.overkill);
    const {hpRemoved,absorbed,overkill,damageTaken,hits,kills} = stats;
    assert.deepEqual(await q('[data-stat]').evaluateAll(els => Object.fromEntries(els.map(e =>
      [e.dataset.stat,Number(e.textContent.replaceAll(',',''))]))),
    { total,hpRemoved,absorbed,overkill,damageTaken,hits,kills,hp:fight.hp,turns:fight.turns,shots:fight.shots });
    const channels = await q('[data-channel]').evaluateAll(els => els.map(e => [
      e.dataset.channel, Number(e.querySelector('b').textContent.replaceAll(',','')),
      e.querySelector('.damage-share').textContent, parseFloat(e.querySelector('i i').style.width)]));
    assert.deepEqual(channels.map(c => c[0]),Object.keys(stats.damage).filter(k => !['echo','impact','shock', ...(['current', 'v18', 'v17', 'v16'].includes(g.runEra(run)) ? ['burst'] : [])].includes(k) || stats.damage[k]));
    for (const [key,n,share,width] of channels) {
      assert.equal(n,stats.damage[key]);
      const ratio = total ? 100*n/total : 0;
      assert.ok(Math.abs(width-ratio)<.001);
      assert.equal(share,Number(ratio.toFixed(1))+'%');
    }
    assert.equal(await q('.kit-dock [data-manage]').isEnabled(),true);
    console.log(expected.depth,expected.phase,g.currentEncounter(run).stage.name,stats.damage,run.hp);
  }
  async function play(fight) {
    for (const [i,turn] of fight.volleys.entries()) {
      await page.evaluate(({targetId,magazine}) => {
        function press(s) {
          const b = document.querySelector(s);
          if (!b || b.disabled) throw Error('입력 불가 '+s);
          b.click();
        }
        press('[data-target="'+targetId+'"]');
        press('[data-slot="0"]');
        window.dispatchEvent(new KeyboardEvent('keydown',{key:' ',code:'Space',bubbles:true,cancelable:true}));
        for (const r of magazine) press('.lab-choices [data-round="'+r+'"]');
        press('[data-fire]');
      }, turn);
      await page.waitForFunction(n => document.querySelector('main').dataset.runPhase !== 'combat' ||
        document.querySelector('.run-content').dataset.phase === 'planning' &&
        Number(document.querySelector('[data-turns]').textContent) === n,i+1,{polling:100});
    }
  }
  const seed = '결과-2';
  await page.goto('http://127.0.0.1:'+server.httpServer.address().port+'/Zombie-Shot/?seed='+encodeURIComponent(seed));
  await click('[data-new]');
  await click('[data-confirm-new]');
  await phase('entry');
  let run = await saved();
  assert.equal(run.schedule.length,12);
  let sample;
  for (let d=1;d<=12;d++) {
    const {id,kind} = g.currentEncounter(run);
    assert.equal(kind,d===12 ? 'boss' : [6,10].includes(d) ? 'danger' : 'normal');
    assert.equal((await saved()).depth,d);
    assert.ok(await q('[data-manage]').isEnabled());
    if (run.ownedAttachments.length && !sample) {
      sample = run;
      const [slot,item] = Object.entries(run.attachments)[0];
      await click('[data-manage]');
      await click('[data-equipment-slot="'+slot+'"]');
      for (const next of [null,item]) {
        run = g.setEquipment(run,run.revision,slot,next);
        await click('[data-item="'+item+'"]');
        await page.waitForFunction(rev => Number(document.querySelector('.entry-screen').dataset.inventoryRevision) === rev,run.revision);
        assert.deepEqual((await saved()).attachments,run.attachments);
      }
      await click('.run-equipment [data-close]');
    }
    await click('[data-enter]');
    await phase('combat');
    assert.ok(await q('[data-manage]').isDisabled());
    run = g.enterEncounter(run,id,0,run.revision);
    const fight = playFight(g,run);
    await play(fight);
    run = g.finishFight(run,id,fight.volleys,run.revision);
    await phase(d===12?'victory':'results');
    await checkResult(fight,run);
    if ([1,6,10,12].includes(d)) {
      await capture('depth-'+d);
      await page.setViewportSize(portrait);
      if (d===12) {
        await page.reload();
        await phase('victory');
        await checkResult(fight,run);
        assert.equal(await q('.mission-summary').getAttribute('open'),null);
      }
      await capture('depth-'+d);
      await page.setViewportSize(desktop);
    }
    if (d===12) break;
    if (d===6) {
      await resume('results');
      await checkResult(fight,run);
    }
    await q('[data-results]').evaluate(b=>{ b.click(); b.click(); });
    await phase('reward');
    run = g.acknowledgeResults(run,run.revision);
    if (d===6) await resume('reward');
    assert.deepEqual((await saved()).progression,run.progression);
    assert.equal((await saved()).revision,run.revision);
    const score = o => +!run.ownedAmmo[o.effect.round] + 3*['transmute_round','wounding_round','amplify_round','serrated_round',
      'highExplosive','explosive','split_round','dispersal'].includes(o.effect.round);
    const best = g.ammoOptions(run).sort((a,b)=>score(b)-score(a))[0];
    await click(d<11 ? '[data-offer="'+best.id+'"]' : '[data-advance]');
    await phase('shop');
    run = d<11 ? g.takeOffer(run,best.id,run.revision) : g.advanceRun(run,run.revision);
    const gear = run.offers[2];
    if (!run.ownedAttachments.length && !g.offerPreview(run,gear).disabled) {
      await click('[data-offer="'+gear.id+'"]');
      await q('.gear-receipt').waitFor();
      run = g.takeOffer(run,gear.id,run.revision);
    }
    await click('[data-advance]');
    await phase('entry');
    run = g.advanceRun(run,run.revision);
  }
  assert.ok(sample);
  await page.reload();
  await phase('victory');
  assert.equal(await q('[data-results]').count(),0);
  await page.setViewportSize(portrait);
  await q('[data-new]').tap();
  await q('[data-confirm-new]').tap();
  await phase('entry');
  const entry = await saved();
  const id = g.currentEncounter(entry).id;
  const active = g.enterEncounter(entry,id,0,entry.revision);
  await q('[data-enter]').tap();
  await phase('combat');
  const lost = playFight(g,active,Array.from({length:20},()=>['standard']));
  await play(lost);
  await phase('death');
  await checkResult(lost,g.finishFight(active,id,lost.volleys,active.revision));
  assert.equal((await saved()).credits,0);
  await capture('death');
  await page.reload();
  await phase('death');
  const old = await readFile('src/run/fixtures/v11-seven-pending.json','utf8');
  await page.evaluate(([current,key,raw]) => {
    localStorage.removeItem(current);
    localStorage.setItem(key,raw);
  },[g.RUN_SAVE_KEY,g.V11_SAVE_KEY,old]);
  await page.reload();
  await q('.save-alert').filter({ hasText:'기존 기록은 보관됩니다' }).waitFor();
  assert.equal(await page.evaluate(k => localStorage.getItem(k),g.V11_SAVE_KEY),old);
  assert.equal(await saved(),null);
  assert.equal(g.readV11Record(old).schedule.length,7);
  console.log('보류 탄약이 있는 7전 교환 원장 보존 확인');
  // 실제 정산 비교가 끝난 뒤에만 표시 한계를 별도로 시험한다. 저장소에는 쓰지 않는다.
  const { summaryScreen } = await server.ssrLoadModule('/src/run/RunScreens.ts');
  for (const viewport of [desktop,portrait]) {
    await page.setViewportSize(viewport);
    for (const n of [0,999999999]) {
      const fixture = structuredClone(run);
      g.currentEncounter(fixture).stage.name = '장거리 중계기 통로와 방폭 격벽의 비상 탈출 수문'.repeat(3);
      const details = fixture.log.at(-1).result.details;
      details.damage = { direct:n,echo:+!!n,wound:0,impact:0,explosion:0,burst:0 };
      details.hpRemoved = n;
      details.absorbed = +!!n;
      details.overkill = 0;
      await q('.run-content').evaluate((e,html) => { e.innerHTML = html; },summaryScreen(fixture,viewport===portrait));
      await q('main').evaluate(e => { e.scrollTop = 0; });
      await capture('edge-'+n);
      const echo = q('[data-channel="echo"] .damage-share');
      if (n) assert.equal(await echo.textContent(),'<0.1%');
      else assert.equal(await echo.count(),0);
      await q('.outcome [data-new]').scrollIntoViewIfNeeded();
      assert.ok(await q('.outcome [data-new]').isEnabled());
    }
  }
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
  await server.close();
}
