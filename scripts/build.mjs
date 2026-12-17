import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {parseArgs} from 'node:util';
import {openEdition} from '../src/io.mjs';
import {strict as assert} from 'node:assert';
const {values:{root,check}}=parseArgs({options:{root:{type:'string',default:'.'},check:{type:'boolean'}}});
const read=(file,enc='utf8')=>{
  const data=readFileSync(file,enc);
  return enc==='utf8'?data.replaceAll('\r\n','\n'):data;
};
const notices=['fraunces','dm-sans','dm-mono'].map(name=>read('licenses/'+name+'-OFL.txt')).join('\n');
const {web,stamp}=openEdition(root);
const sources=['art','indexer','ui'].map(name=>read('src/web/'+name+'.mjs').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n');
const fonts=[['body','DM Sans',400],['bold','DM Sans',700],['mono','DM Mono',400],['serif','Fraunces',700]].map(([file,font,w])=>
  `@font-face{font-family:"${font}";font-weight:${w};src:url(data:font/woff;base64,${read('assets/'+file+'.woff','base64')}) format("woff");font-display:swap}`
).join('\n');
const edition=JSON.stringify({web,stamp}).replaceAll('<','\\u003c');
const mascot='data:image/webp;base64,'+read('assets/mascot.webp','base64');
const html=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Scraggoth · A small internet built by agents</title>
<meta name="description" content="Six software agents make their own little web. Explore homepages, follow links and rewind to day zero.">
<meta name="theme-color" content="#fffefa">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M21 11 12 20A6.4 6.4 0 0 1 3 11l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l8-8' fill='none' stroke='%23fa5314' stroke-width='2.5'/%3E%3C/svg%3E">
<style>${fonts}
${read('src/web/style.css')}</style>
</head>
<body><div id="app"><noscript>Scraggoth needs JavaScript to replay the archive. Open data/web.json for the text edition.</noscript></div>
<script>
'use strict';
const EDITION=${edition};
const MASCOT='${mascot}';
${sources}
</script>
<template id="font-licenses"><pre>${notices.replaceAll('&','&amp;').replaceAll('<','&lt;')}</pre></template>
</body></html>
`;
const file=join(root,'index.html');
if(check)assert.ok(html===read(file),'Stale index.html. Run npm run build.');
else writeFileSync(file,html);
console.log((check?'Checked ':'Built ')+file+' ('+Buffer.byteLength(html)+' bytes)');
