import { strFromU8, strToU8, unzlibSync, zlibSync } from 'fflate';
import type { RunState } from './campaign';
import { isEndlessVersion } from './content';

type Log = RunState['log'];
const blockSize = 256;
const encoded = new WeakMap<Log[number], { actions: Log; value: string }>();

// 완료된 행동은 이후 거래와 공유한다. 중첩 탄창·정산까지 고정해야 참조로 캐시를 확인할 수 있다.
function sealAction(value: unknown) {
  if (!value || typeof value !== 'object') return;
  for (const child of Object.values(value)) sealAction(child);
  Object.freeze(value);
}

// 완료 구간만 압축한다. 기존 원장의 모든 필드를 보존하고 한 저장 키에 원자적으로 교체한다.
export function serializeRun(run: RunState) {
  if (!isEndlessVersion(run.version) || run.log.length < blockSize) return JSON.stringify(run);
  const blocksV1: string[] = [];
  let offset = 0;
  while (offset + blockSize <= run.log.length) {
    const end = offset + blockSize;
    const last = run.log[end - 1]!;
    let block = encoded.get(last);
    if (!block || !block.actions.every((action, i) => action === run.log[offset + i])) {
      const actions = run.log.slice(offset, end);
      actions.forEach(sealAction);
      const bytes = zlibSync(strToU8(JSON.stringify(actions)), { level: 3 });
      block = { actions, value: btoa(strFromU8(bytes, true)) };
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
  if (!isEndlessVersion(data.version) || !Array.isArray(data.blocksV1) || !Array.isArray(data.log)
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
