import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const file=join(process.argv[2]||'.','index.html');
const page=readFileSync(file);
createServer((req,res)=>{
  if(!['GET','HEAD'].includes(req.method) || !['/','/index.html'].includes(req.url.split('?')[0])) {
    res.writeHead(404);res.end('Not found');return;
  }
  res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});
  res.end(req.method==='HEAD'?undefined:page);
}).listen(8080,'127.0.0.1',()=>console.log('Scraggoth is at http://127.0.0.1:8080/ · Ctrl+C to stop'));
