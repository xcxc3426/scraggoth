import {parseArgs} from 'node:util';
import {existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {grow} from '../src/grow.mjs';
import {localWriter} from '../src/writer.mjs';
import {saveEdition} from '../src/io.mjs';
const {values:v}=parseArgs({options:{
  seed:{type:'string',default:'17'},days:{type:'string',default:'12'},
  policy:{type:'string',default:'curious'},model:{type:'string'},
  out:{type:'string',default:'runs/my-web'},replace:{type:'boolean'}
}});
const root=resolve(v.out);
if(existsSync(root) && !v.replace) throw Error('Choose a new --out path, or pass --replace explicitly.');
const web=await grow({seed:Number(v.seed),days:Number(v.days),policy:v.policy,writer:v.model?localWriter(v.model):null});
saveEdition(web,root);
console.log('Signed '+web.events.length+' events at '+root+'\nNext: node scripts/build.mjs --root "' +root+'"');
