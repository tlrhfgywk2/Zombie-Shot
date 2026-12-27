import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { dTuning } from '../src/run/dTuning';
import { simulateLoadout, SUPPLY_VERSION } from '../src/simulation/ExpeditionLoadout';
import { BUDGET, POLICY, routes } from '../src/simulation/ExpeditionPolicy';
import { loadoutReport } from './expedition-loadout-report.mjs';

it('탄창 구매 이전의 진열과 원장, 판정 코드, 같은 시드의 대조군을 검증한다', () => {
  const root = mkdtempSync(join(tmpdir(),'expedition-loadout-'));
  try {
    const plan = { edition:26, build:'mixed', route:'mixed', policy:'search', budget:BUDGET };
    const id = 'mixed-mixed-search', prefix = 'D-kit-pre-', n = 3;
    const descriptor = { list:[{ id,plan }], config:dTuning, version:POLICY, supplyVersion:SUPPLY_VERSION,
      routes, prefix, start:n, count:1, hash:'동일한 판정 코드' };
    function write(mode, row, changes={}) {
      const dir = join(root,'mixed-'+mode);
      mkdirSync(dir,{ recursive:true });
      writeFileSync(join(dir,'experiment.json'), JSON.stringify({ descriptor:{ ...descriptor, supply:mode, ...changes } }));
      writeFileSync(join(dir,'runs.ndjson'), JSON.stringify({ id,n,...row })+'\n');
    }
    const store = simulateLoadout(prefix+n,plan,'store').record;
    const light = simulateLoadout(prefix+n,plan,'light').record;
    write('store',store);
    write('light',light);
    const report = loadoutReport(root);
    expect(report.results['mixed-store'].owners.encounters[18].n).toBe(1);
    expect(report.comparisons['mixed-store→mixed-light'].buyers.n).toBe(1);
    write('light',light,{ hash:'다른 코드' });
    expect(()=>loadoutReport(root)).toThrow(/불일치/);
    write('light',light,{ count:2 });
    expect(()=>loadoutReport(root)).toThrow(/시드 누락/);
    write('light',{ ...light, status:'engine' });
    expect(()=>loadoutReport(root)).toThrow(/실행 오류/);
    write('light',light);
    store.supply.shops[0].credits++;
    write('store',store);
    expect(()=>loadoutReport(root)).toThrow(/구매 이전/);
    store.supply.pairs.pop();
    write('store',store);
    expect(()=>loadoutReport(root)).toThrow(/대조군 누락/);
  } finally {
    rmSync(root,{ recursive:true, force:true });
  }
},30000);
