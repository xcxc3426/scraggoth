import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {check,seal} from './seal.mjs';
const read = file=>readFileSync(file, 'utf8');
export function openEdition(root='.') {
  const web = JSON.parse(read(join(root,'data/web.json')));
  const proof = JSON.parse(read(join(root,'proofs/edition.json')));
  const stamp = read(join(root,'proofs/memo.txt')).trim();
  check(web,proof,stamp);
  return {web, proof, stamp};
}

export function saveEdition(web,root) {
  const {proof,stamp} = seal(web);
  check(web,proof,stamp);
  for (const dir of ['data','proofs']) mkdirSync(join(root,dir),{recursive:true});
  for (const [name,content] of [['data/web.json',web],['proofs/edition.json',proof],['proofs/memo.txt',stamp]]) {
    writeFileSync(join(root,name), (typeof content==='string'?content:JSON.stringify(content,null,2))+'\n');
  }
}
