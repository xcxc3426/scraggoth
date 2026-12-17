import { createHash, createPublicKey, generateKeyPairSync, sign, verify } from 'node:crypto';
import assert from 'node:assert/strict';

const enc = x => Buffer.from(JSON.stringify(x), 'utf8');
const hash = x => createHash('sha384').update(enc(x)).digest('hex');
const memo = proof => 'scraggoth:v1:sha384:' + hash(proof);

export function validate(web) {
  assert.equal(web.format, 'scraggoth/1');
  const ids = new Set(web.sites.map(s => s.id));
  assert.equal(ids.size, 6);
  assert.equal(web.sites.length,6);
  assert.equal(new Set(web.sites.map(s=>s.host)).size,6);
  assert.ok(Number.isInteger(web.days) && web.days>=1 && web.days<=12);
  assert.equal(web.events.length, ids.size*web.days);
  const pages = new Map();
  for (const [i,e] of web.events.entries()) {
    assert.equal(e.day, 1 + Math.floor(i / ids.size));
    assert.equal(e.by, web.sites[i % ids.size].id);
    assert.equal(e.id, e.by+'-'+e.day);
    assert.equal(e.kind, e.day % 2 ? 'page' : 'note');
    assert.ok(typeof e.body === 'string' && e.body.trim() && e.body.length<=700);
    if (e.day === 1) assert.equal(e.target, null);
    else {
      const t = pages.get(e.target);
      assert.ok(t && t.day<e.day && t.by!==e.by, 'Link is not an earlier page on a different site');
    }
    if (e.kind==='page') {
      assert.ok(e.title && e.tags?.length);
      pages.set(e.id,e);
    }
  }
}

function statement(web, id, registry) {
  const events = web.events.filter(e=>e.by===id);
  let head = hash(['scraggoth:genesis:1', id, registry]);
  for (const e of events) head = hash([head,e]);
  return {domain:'scraggoth:edition:1', id, registry, count:events.length, head, archive:hash(web)};
}

// Each desk signs a separate history and the entire edition. Ephemeral
// private keys are deliberately not serialized or used in the browser.
export function seal(web) {
  validate(web);
  const keys = web.sites.map(()=>generateKeyPairSync('ml-dsa-65'));
  const registry = web.sites.map(({id},i)=>({
    id, spki:keys[i].publicKey.export({format:'der',type:'spki'}).toString('base64')
  }));
  const records = registry.map(({id}, i)=>{
    const claim = statement(web, id, hash(registry));
    return {claim, signature:sign(null,enc(claim),keys[i].privateKey).toString('base64')};
  });
  const proof = {algorithm:'ML-DSA-65', registry, records};
  return {proof, stamp:memo(proof)};
}

export function check(web,proof,stamp) {
  validate(web);
  assert.equal(proof.algorithm,'ML-DSA-65');
  assert.equal(proof.registry.length,6);
  assert.equal(proof.records.length,6);
  assert.equal(new Set(proof.registry.map(r=>r.spki)).size,6);
  for (const [i,site] of web.sites.entries()) {
    const row = proof.registry[i];
    assert.equal(row.id,site.id);
    const key = createPublicKey({key:Buffer.from(row.spki,'base64'),type:'spki',format:'der'});
    assert.equal(key.asymmetricKeyType,'ml-dsa-65');
    const claim = statement(web,site.id,hash(proof.registry));
    const record = proof.records[i];
    assert.deepEqual(record.claim,claim,'Changed archive or claim for '+site.id);
    assert.ok(verify(null,enc(claim),key,Buffer.from(record.signature,'base64')),'Bad signature for '+site.id);
  }
  assert.equal(memo(proof),stamp.trim(),'Edition does not match pinned memo');
  return true;
}
