import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
try {
  if (!process.argv[2]) throw Error('사용법 · npm run verify:report -- 기록.json');
  const { verifyFailure } = await server.ssrLoadModule('/src/run/debug/verify.ts');
  const report = JSON.parse((await readFile(process.argv[2], 'utf8')).replace(/^\uFEFF/, ''));
  console.log(verifyFailure(report));
} catch (error) {
  console.error('검증 실패 · ' + error.message);
  process.exitCode = 1;
} finally { await server.close(); }
