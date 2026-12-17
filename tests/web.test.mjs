import test from 'node:test';
import assert from 'node:assert/strict';
import {openEdition} from '../src/io.mjs';
import {grow} from '../src/grow.mjs';
import {lookup,snapshot} from '../src/web/indexer.mjs';
import {validate} from '../src/seal.mjs';
const {web}=openEdition();

test('the published edition can be replayed from its seed without a model', async()=>{
  assert.deepEqual(await grow({days:web.days,seed:web.seed,policy:web.policy}),web);
});

test('each prefix is exactly the same world as a shorter run', async()=>{
  for (let d=1;d<=12;d++){
    const shorter=await grow({seed:web.seed,days:d});
    const slice=snapshot(web,d);
    assert.deepEqual(shorter.events,slice.events);
    assert.equal(slice.pages.length,Math.ceil(d/2)*6);
    assert.equal(slice.notes.length,Math.floor(d/2)*6);
  }
  assert.equal(snapshot(web,0).sites.length,0);
  assert.deepEqual(lookup(snapshot(web,0),'moon'),[]);
  assert.equal(lookup(snapshot(web,2),'clockwork apple').length,0);
});

test('changing the policy changes what gets linked, with titles and publishing dates fixed',async()=>{
  const control=await grow({policy:'random'});
  const extract=w=>snapshot(w,12).pages.map(e=>[e.day,e.title]);
  assert.deepEqual(extract(control),extract(web));
  assert.notDeepEqual(snapshot(web,12).links,snapshot(control,12).links);
  await assert.rejects(grow({days:13}));
});

test('a same-day link is rejected even if the page appears earlier in the file',()=>{
  const altered=structuredClone(web);
  altered.events.find(e=>e.id==='pip-3').target='fern-3';
  assert.throws(()=>validate(altered),/earlier page/);
});

test('the two indexes expose the same pages in a different order',()=>{
  const state=snapshot(web,12);
  const a=lookup(state,'MOON'), b=lookup(state,'moon','moth');
  assert.equal(a.length,9);
  assert.equal(a[0].p.id,'moth-5');
  assert.equal(b[0].p.id,'brine-7');
  assert.deepEqual(new Set(a.map(h=>h.p.id)),new Set(b.map(h=>h.p.id)));
  assert.equal(lookup(state,'moon impossible_xyz').length,0);
});
