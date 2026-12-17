import {grow} from '../src/grow.mjs';
import {snapshot} from '../src/web/indexer.mjs';
import {writeFileSync} from 'node:fs';
const rows=[];
for(let seed=1;seed<=64;seed++){
  for(const policy of ['curious','random']){
    const web=await grow({seed,policy});
    const {articles,links}=snapshot(web,web.days);
    const overlap=links.filter(p=>p.tags.some(t=>articles[p.target].tags.includes(t))).length;
    const pairs=new Set(links.map(p=>p.by+':'+articles[p.target].by));
    const targets=new Set(links.map(p=>p.target));
    const reciprocal=[...pairs].filter(p=>pairs.has(p.split(':').reverse().join(':'))).length / 2;
    rows.push({seed,policy,links:links.length,overlap,pairs:pairs.size,targets:targets.size,reciprocal});
  }
}
const header=Object.keys(rows[0]);
const csv=header.join(',')+'\n'+rows.map(r=>Object.values(r).join(',')).join('\n')+'\n';
if(process.argv.includes('--write'))writeFileSync('experiments/trials.csv',csv);
for(const policy of ['curious','random']){
  const runs=rows.filter(r=>r.policy===policy);
  console.log(policy, 'mean per run across '+runs.length+' seeds');
  for(const key of header.slice(2)){
    console.log(key.padEnd(12),(runs.reduce((sum,r)=>sum+r[key],0)/runs.length).toFixed(2));
  }
}
console.table(rows.filter(r=>r.seed===17));
