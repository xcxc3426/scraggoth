import test from 'node:test';
import assert from 'node:assert/strict';
import {localWriter} from '../src/writer.mjs';
import {grow} from '../src/grow.mjs';
import {saveEdition} from '../src/io.mjs';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';

test('local model adapter sends only the bounded shortlist and honors the selected article',async()=>{
  let calls=0;
  let latest='';
  const writer=localWriter('local-test',async (url,options)=>{
    calls++;
    assert.ok(url.startsWith('http://127.0.0.1:11434/'));
    const req=JSON.parse(options.body);
    assert.equal(req.model,'local-test');
    const {candidates,draft}=JSON.parse(req.messages[1].content);
    assert.ok(candidates.length<=4);
    assert.ok(candidates.every(c=>c.id!==draft.id));
    latest=candidates.at(-1)?.id??null;
    const content=JSON.stringify({body:'An invented response.',target:latest});
    return {ok:true,json:async()=>({choices:[{message:{content}}]})};
  });
  const result=await grow({writer,days:2});
  assert.equal(calls,12);
  assert.equal(result.events.at(-1).target,latest);
  assert.equal(result.source,'model');
  await assert.rejects(grow({days:1,writer:async()=>({body:'test',target:'made-up'})}),/Invalid response/);
});

test('article content cannot terminate the inline script in a new build',async()=>{
  const root=mkdtempSync(join(tmpdir(),'scraggoth-test-'));
  try{
    const body='</script><img src=x onerror=alert(1)>';
    saveEdition(await grow({days:1,writer:async()=>({body,target:null})}),root);
    execFileSync(process.execPath,['scripts/build.mjs','--root',root]);
    const html=readFileSync(join(root,'index.html'),'utf8');
    assert.equal(html.includes(body),false);
    assert.equal(html.split('</script>').length,2);
  }finally{rmSync(root,{recursive:true,force:true});}
});
