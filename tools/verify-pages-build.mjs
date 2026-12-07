import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { setTimeout } from 'node:timers/promises';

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
      url.searchParams.set('check', String(attempt));
      const response = await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 20000 });
      assert.ok(response?.ok(), '게시 페이지 응답 ' + response?.status());
      const marker = page.locator('.mission-mast .build-id');
      await marker.waitFor({ state: 'visible', timeout: 10000 });
      assert.equal(await marker.innerText(), expected);
      await page.locator('[data-new]').waitFor({ state: 'visible', timeout: 10000 });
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
