import test from 'node:test';
import assert from 'node:assert/strict';
import {openEdition} from '../src/io.mjs';
import {check,seal} from '../src/seal.mjs';
import {checkReceipt,memoProgram} from '../src/receipt.mjs';
const {web, proof, stamp}=openEdition();

test('a changed note or retargeted article fails verification',()=>{
  const altered=structuredClone(web);
  altered.events[7].body+='!';
  assert.throws(()=>check(altered,proof,stamp),/Changed archive/);
  const linked=structuredClone(web);
  linked.events[12].target='pip-1';
  assert.throws(()=>check(linked,proof,stamp),/Changed archive/);
});

test('wrong signature, missing desk and another edition with identical text all fail',()=>{
  const changed=structuredClone(proof);
  const bytes=Buffer.from(changed.records[3].signature,'base64');
  bytes[10]^=1;
  changed.records[3].signature=bytes.toString('base64');
  assert.throws(()=>check(web,changed,stamp),/Bad signature/);
  assert.throws(()=>check(web,{...proof,records:proof.records.slice(1)},stamp));
  const other=seal(web);
  assert.equal(check(web,other.proof,other.stamp),true);
  assert.throws(()=>check(web,other.proof,stamp),/pinned memo/);
});

test('receipt needs a successful transaction, exact program, content and signature',()=>{
  const instr={program:'spl-memo',programId:memoProgram,parsed:stamp};
  const tx={slot:101,blockTime:null,meta:{err:null},
    transaction:{signatures:['example'],message:{instructions:[instr]}}};
  assert.equal(checkReceipt(tx,'example',stamp).slot,101);
  assert.throws(()=>checkReceipt(tx,'other',stamp));
  assert.throws(()=>checkReceipt(tx,'example',stamp+'x'));
  assert.throws(()=>checkReceipt({...tx,meta:{err:'failed'}},'example',stamp));
  instr.programId='different-program';
  assert.throws(()=>checkReceipt(tx,'example',stamp));
});
