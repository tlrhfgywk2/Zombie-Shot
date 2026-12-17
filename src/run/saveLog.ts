import { strFromU8, strToU8, unzlibSync, zlibSync } from 'fflate';
import type { RunState } from './campaign';
import { RUN_VERSION } from './content';

type Log = RunState['log'];
const blockSize = 256;
const encoded = new WeakMap<Log[number], { raw: string; value: string }>();

// 완료 구간만 압축한다. 기존 원장의 모든 필드를 보존하고 한 저장 키에 원자적으로 교체한다.
export function serializeRun(run: RunState) {
  if (run.version !== RUN_VERSION || run.log.length < blockSize) return JSON.stringify(run);
  const blocksV1: string[] = [];
  let offset = 0;
  while (offset + blockSize <= run.log.length) {
    const end = offset + blockSize;
    const last = run.log[end - 1]!;
    const raw = JSON.stringify(run.log.slice(offset, end));
    let block = encoded.get(last);
    if (block?.raw !== raw) {
      const bytes = zlibSync(strToU8(raw), { level: 3 });
      block = { raw, value: btoa(strFromU8(bytes, true)) };
      encoded.set(last, block);
    }
    blocksV1.push(block.value);
    offset = end;
  }
  return JSON.stringify({ ...run, log: run.log.slice(offset), blocksV1 });
}

export function parseRun(raw: string) {
  const data = JSON.parse(raw);
  if (data?.blocksV1 === undefined) return data;
  if (data.version !== RUN_VERSION || !Array.isArray(data.blocksV1) || !Array.isArray(data.log)
    || data.log.length >= blockSize || data.blocksV1.length * blockSize + data.log.length !== data.revision) return null;
  const log: Log = [];
  for (const value of data.blocksV1) {
    if (typeof value !== 'string') return null;
    const bytes = strToU8(atob(value), true);
    const block = JSON.parse(strFromU8(unzlibSync(bytes)));
    if (!Array.isArray(block) || block.length !== blockSize) return null;
    log.push(...block);
  }
  data.log = log.concat(data.log);
  return data;
}
