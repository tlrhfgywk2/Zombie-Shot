import { readFileSync, writeFileSync } from 'node:fs';
import { add } from './runs.mjs';

export const load = dir => Object.fromEntries(['catalog','controls','runs'].map(name =>
  [name, JSON.parse(readFileSync(dir + '/' + name + '.json','utf8'))]));
export const group = (rows,key,reduce) => Object.fromEntries(Object.entries(Object.groupBy(rows,key)).map(([k,v]) => [k, reduce(v,k)]));
export const sum = (rows, key) => rows.reduce((n,r) => n + (r[key] ?? 0),0);
export const avg = (rows, key) => sum(rows,key) / rows.length;
export const round = n => Math.round(1000*n)/1000;
export const average = rows => ({ n: rows.length,...Object.fromEntries(Object.entries(rows.reduce(add,{}))
  .map(([k,v]) => [k,round(v/rows.length)])) });
export const quantiles = (rows, key) => {
  const sorted = rows.map(r => r[key]).sort((a,b) => a-b);
  return [.1,.5,.9].map(q => sorted[Math.floor((sorted.length-1)*q)]);
};
const pick = (rows,keys) => group(rows,r=>r[keys[0]],rs=>keys.length === 1 ? average(rs) : pick(rs,keys.slice(1)));
export function summary({runs, controls, catalog}) {
  const primary = runs.filter(r=>r.goal === 'adaptive');
  const subset = kind => controls.filter(c=>c.kind === kind);
  const itemRuns = primary.flatMap(r=>Object.entries(r.items).map(([id,stats])=>({id, policy:r.policy,...stats})));
  const measures = rows => {
    const data = rows.map(r=>r.metrics);
    return { ...average(data), hpRange: quantiles(data,'hp'), heatRange: quantiles(data,'peakHeat'), turnRange: quantiles(data,'turns'),
      winHp: round(avg(data.filter(m=>m.win),'hp')), stage: pick(rows.flatMap(r=>r.entries),['depth']) };
  };
  const hot = subset('item').filter(c=>c.size === 4);
  return { source: catalog.source, hash: catalog.hash, set: catalog.set, first: catalog.first, count: catalog.count,
    policy: group(primary,r=>r.policy,measures),
    goals: group(runs.filter(r=>r.goal !== 'adaptive'),r=>r.goal,measures),
    stage: pick(primary.flatMap(r=>r.entries),['stage']),
    shop: group(itemRuns,r=>r.id,rs=>rs.reduce(add,{})),
    shopByPolicy: group(itemRuns,r=>r.policy,ps=>group(ps,r=>r.id,rs=>rs.reduce(add,{}))),
    item: pick(hot,['id','variant']),
    capacity: pick(subset('item').filter(c=>['item','standard'].includes(c.variant)),['id','size','variant']),
    reserve: pick(subset('reserve'),['id','variant']),
    gear: pick(subset('gear'),['id']),
    gearBuilds: pick(subset('gear'),['id','variant']),
    builds: pick(subset('build'),['id','variant']),
    order: pick(subset('order'),['id']),
    mutation: pick(subset('mutation'),['variant']),
  };
}
export function paired(a,b) {
  const index = new Map(a.runs.map(r=>[[r.policy,r.goal,r.seed].join('/'),r.metrics]));
  return group(b.runs.filter(r=>r.goal === 'adaptive'),r=>r.policy,rows=>{
    const changes = rows.map(r=>{
      const prev = index.get([r.policy,r.goal,r.seed].join('/'));
      if (!prev) throw Error('짝이 없는 시드 ' + r.seed);
      return Object.fromEntries(['win','hp','turns','damageTaken','harmful','depth','ammo','attachments'].map(k=>[k,(r.metrics[k]??0)-(prev[k]??0)]));
    });
    return Object.fromEntries(Object.keys(changes[0]).map(key=>{
      const mean = avg(changes,key);
      const half = 1.96*Math.sqrt(changes.reduce((s,c)=>s+(c[key]-mean)**2,0)/(changes.length*(changes.length-1)));
      return [key,{ n:changes.length, mean:round(mean), interval:[round(mean-half),round(mean+half)],
        range:quantiles(changes,key), up:changes.filter(r=>r[key]>0).length, down:changes.filter(r=>r[key]<0).length }];
    }));
  });
}

if (process.argv[1]?.replaceAll('\\','/').endsWith('/balance/summary.mjs')) {
  const [dir,prev] = process.argv.slice(2);
  const data = load(dir);
  const s = summary(data);
  writeFileSync(dir+'/summary.json',JSON.stringify(s));
  if (prev) writeFileSync(dir+'/paired.json',JSON.stringify(paired(load(prev),data), null, 2));
  const {item,gear,policy,shop,catalog} = {...s,catalog:data.catalog};
  for (const [p,v] of Object.entries(policy)) console.log(p,v.n,v.win,v.hp,v.turns,v.depth,v.ammo,v.attachments);
  for (const [id,v] of Object.entries(item)) {
    const delta = (k,alt='standard',main='item') => round(v[main][k]-v[alt][k]);
    console.log(catalog.ammo[id].name,delta('first'),delta('first','empty','plain'),delta('turns'),delta('hp'),
      v.attack ? [delta('first','attack'),delta('turns','attack'),delta('hp','attack')].join('/') : '-', shop[id]?.bought??0,shop[id]?.fired??0);
  }
  for (const [id,v] of Object.entries(gear)) {
    const delta = k => round(v[k]-gear.none[k]);
    console.log(catalog.attachments[id]?.name??id,delta('first'),delta('turns'),delta('hp'),shop[id]?.offered??0,shop[id]?.bought??0);
  }
}
