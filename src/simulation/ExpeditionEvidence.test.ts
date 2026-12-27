import { expect, it } from 'vitest';
import direct from '../../simulation/expedition/replays/direct.json';
import toxic from '../../simulation/expedition/replays/toxic.json';
import crush from '../../simulation/expedition/replays/crush.json';
import victory from '../../simulation/expedition/replays/victory.json';
import { currentEncounter, enterEncounter, finishFight } from '../run/campaign';
import { dTuning } from '../run/dTuning';
import { readRun } from '../run/save';
import { parseRun, serializeRun } from '../run/saveLog';
import { atCheckpoint, type Fixture } from './ExpeditionRunner';

it('자연 진행의 두 실패와 신경핵 파괴 원장을 다시 실행한다',()=>{
  for (const trace of [direct,crush,victory]) {
    const raw = JSON.stringify(trace.save);
    expect(trace.config).toEqual(dTuning);
    const result = readRun({getItem:()=>raw},true,'deck',26);
    expect(result?.phase).toBe(trace===victory?'victory':'death');
    expect(serializeRun(result!)).toBe(raw);
  }
},30000);

it('독성 고정 진입에서는 원래의 판정값과 이미 선택한 실탄 순서로 재생한다',()=>{
  const initial = {...dTuning};
  try {
    Object.assign(dTuning,toxic.config);
    const entry = atCheckpoint(toxic.seed,{...toxic.fixture as Fixture,edition:26});
    const id = currentEncounter(entry).id;
    const active = enterEncounter(entry,id,0,entry.revision);
    const raw = JSON.stringify(toxic.save);
    const result = finishFight(active,id,parseRun(raw).log.at(-1).volleys,active.revision);
    expect(result.phase).toBe('death');
    expect(serializeRun(result)).toBe(raw);
  } finally { Object.assign(dTuning,initial); }
});
