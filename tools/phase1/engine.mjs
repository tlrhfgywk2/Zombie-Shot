import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync, renameSync } from 'node:fs';
import assert from 'node:assert/strict';

export const hash = data => createHash('sha256').update(typeof data === 'string' ? data : JSON.stringify(data)).digest('hex');
export const json = x => JSON.stringify(x) + '\n';
export const save = (path, data) => {
  writeFileSync(path + '.part', data);
  renameSync(path + '.part', path);
};
export function freeze(path,data) {
  if (existsSync(path)) assert.equal(readFileSync(path,'utf8') === data,true,'동결된 설정 불일치 ' + path);
  else save(path,data);
}
export const root = 'simulation/expedition/phase1';
export const out = process.env.P1_OUT || 'simulation/phase1.local';
export const arms = ['V27','A32','C32'];
export const settings = {policy:'search',route:'mixed',budget:10};
export const load = code => import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));

export async function engine() {
  const entries = ['simulation/ExpeditionRunner','simulation/ExpeditionPolicy','simulation/ExpeditionProfiles',
    'run/operation','run/campaign','run/save','run/saveLog','run/inventory','run/economy','run/dPlan','run/dTuning',
    'data/attachmentDefinitions','prototype/ammoCatalog','prototype/labEncounter','exploration/ExplorationRun'];
  const result = await build({stdin:{contents:entries.map(p=>"export * from './src/"+p+"';").join('\n'),
    resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,platform:'node',format:'esm'});
  const code=result.outputFiles[0].text;
  const api=await load(code);
  const config={};
  for(const arm of arms) {
    const r=arm==='V27'?api.createV27Operation('probe'):api.createOperation('probe',undefined,'probe','deck',undefined,arm);
    const era=api.runEra(r);
    const ids=api.attachmentOrder(era);
    const tiers=['common','advanced','rare'].map(t=>ids.filter(id=>api.attachmentDefinition(id,era).rarity===t).length);
    assert.equal(r.version,arm==='V27'?27:28);
    assert.equal(r.sampler??'V27',arm);
    assert.equal(ids.length,arm==='V27'?27:32);
    if(arm!=='V27') assert.deepEqual(tiers,[10,19,3]);
    const eligible=ids.filter(id=>api.eligibleRunAttachment(r,id,era));
    if(arm!=='V27') assert.deepEqual(eligible,ids.filter(id=>id!=='returnGrip'));
    const eligibility=arm==='V27'?'legacy':'chamber-only-v28';
    const rules=hash({era,eligibility,eligible,gear:ids.map(id=>api.attachmentDefinition(id,era,true)),
      tuning:api.dTuning,weights:api.ATTACHMENT_REWARD_WEIGHTS,settings,
      sources:['prototype/rules','prototype/attachmentEffects','prototype/shotImpact','prototype/ammoDeck',
        'prototype/labEncounter','run/inventory'].map(p=>hash(readFileSync('src/'+p+'.ts','utf8')))});
    config[arm]={edition:r.version,sampler:r.sampler??'independent-v27',pool:ids.length,tiers,eligibility,rules};
  }
  assert.equal(config.A32.rules,config.C32.rules);
  return {code,api,config};
}
