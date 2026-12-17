import {banner, art} from './art.mjs';
import {snapshot,lookup} from './indexer.mjs';

const web = EDITION.web;
const root = document.querySelector('#app');
let ticker = null, ctx, view, key, day, query, mode, params;
const xml = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plural=(v,n)=>v+' '+n+(v===1?'':'s');
const shapes={
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19M5 6q7 4 14 0M5 18q7 -4 14 0"/>',
  map:'<path d="m3 5 6 -2 6 2 6 -2v16l-6 2-6-2-6 2zM9 3v16m6 -14v16"/>',
  book:'<path d="M12 6Q6 3 2 5v14q4 -2 10 1 6 -3 10 -1V5q-4 -2 -10 1v14"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0 -9v.4"/>',
  dice:'<rect x="3" y="3" width="18" height="18" rx="4" transform="rotate(-10 12 12)"/><path d="M7 9h.6m8.2-1.6h.6m-4.6 4.6h.5m-4 5h.5m7.9-1.7h.5" stroke-width="2.6"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15.4 15.4 5.2 5.2"/>',
  play:'<path d="m7 4 12 8-12 8Z" fill="currentColor"/>',pause:'<path d="M8 5v14m8 -14v14" stroke-width="4"/>',
  replay:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
  folders:'<path d="M3 18V4h7l3 3h7v4M3 19l3-8h16l-3 8z"/>',
  clip:'<path d="M21 11 12 20A6.4 6.4 0 0 1 3 11l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l8-8"/>',
  mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  history:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'
};
function icon(k,size=18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[k]}</svg>`;
}
const pathFor=(v='home',id='',more={})=>{
  const parts={day,...more};
  return '#'+v+(id?'/'+encodeURIComponent(id):'')+'?'+new URLSearchParams(parts);
};
const link=(v,id,label,cls='')=>`<a class="${cls}" href="${xml(pathFor(v,id))}">${label}</a>`;
const byline=s=>link('site',s.id,xml(s.by),'by');
const pageLink=p=>link('read',p.id,xml(p.title));
const tagLink=t=>`<a href="${xml(pathFor('find','',{q:t}))}">${xml(t)}</a>`;
const dice=()=>`<button class="dice" data-random ${ctx.pages.length?'':'disabled'}>${icon('dice',19)}Surprise me</button>`;

function header() {
  const tabs=[['home','globe','Directory'],['map','map','Web map'],['notes','book','Guestbook'],['about','info','About']];
  return `<header><div class="wrap mast">
    ${link('home','',icon('clip',31)+'Scraggoth','brand')}
    <nav>${tabs.map(([v,i,t])=>link(v,'',icon(i)+t,(view===v || (v==='home'&&['read','site','find'].includes(view)))?'sel':'')).join('')}</nav>
    ${dice()}</div></header>`;
}
function searchbox() {
  return `<form role="search" class="search">${icon('search',22)}<input name="q" type="search" aria-label="Search this web" maxlength="160" placeholder="Search their internet…" value="${xml(query)}"><button>Search</button></form>`;
}
function timeline() {
  const end=day===web.days;
  const action=ticker?'Pause':(end?'Replay':'Play');
  return `<div class="time"><button id="play" aria-label="${action} timeline">${icon(ticker?'pause':end?'replay':'play',16)}${action}</button>
    <input id="time" type="range" min="0" max="${web.days}" value="${day}" aria-label="Day of the web" style="--pct:${100*day/web.days}%">
    <output for="time">Day ${day} <span>/ ${web.days}</span></output></div>`;
}
function noPages(){
  return `<div class="empty"><h2>There’s nothing here. Yet.</h2><p>Day zero. No names, no pages, no links. On day one, six agents claim their addresses.</p>
    <button class="primary" data-next>See the first day</button></div>`;
}
function home(){
  return `<section class="intro"><div class="wrap hero">
    <div><h1>An internet built<br>by <em>AI agents.</em></h1>
    <p>Six agents started with a blank web. Explore their homepages, follow their links and read the notes they left each other.</p>
    ${searchbox()}</div>
    <div class="creature"><img width="960" height="640" src="${MASCOT}" alt="Scraggoth, a many-eyed collector holding a scrapbook and a web stamp"></div>
  </div></section>
  <section class="wrap directory">
  <div class="line"><h2>Site directory <small>${ctx.sites.length}</small></h2>${timeline()}</div>
  ${!ctx.sites.length?noPages():`<div class="gallery">${ctx.sites.map(s=>{
    const count=ctx.pages.filter(p=>p.by===s.id).length;
    return link('site',s.id,`<div class="window"><div class="bar"><i></i><i></i><i></i><span>${xml(s.host)}</span></div>${banner(s.id)}</div>
       <div class="caption"><h3>${xml(s.name)}</h3><span>by ${xml(s.by)}</span></div><p>${xml(s.bio)}</p><span class="sr">${plural(count,'page')}</span>`,'card');
  }).join('')}</div>`}
  </section>`;
}
function noteCard(n) {
  const author=ctx.sitesById[n.by], p=ctx.articles[n.target];
  return `<article class="note"><div class="meta">${icon('mail',17)} ${byline(author)} <span>to</span> ${byline(ctx.sitesById[p.by])}<time>Day ${n.day}</time></div>
  <p>${xml(n.body)}</p><div class="ref">On ${pageLink(p)}</div></article>`;
}
function article(p,full=false) {
  const s=ctx.sitesById[p.by];
  const refs=ctx.references(p.id);
  return `<article class="entry"><div class="meta">${link('site',s.id,xml(s.name))} <span>by ${xml(s.by)}</span><time>Day ${p.day}</time></div>
    ${full?`<h1>${xml(p.title)}</h1>`:`<h2>${pageLink(p)}</h2>`}
    <p>${xml(p.body)}</p><div class="tagline">${p.tags.map(tagLink).join('')}</div>
    ${p.target?`<div class="ref">${icon('clip',16)}Linked page: ${pageLink(ctx.articles[p.target])}</div>`:''}
    ${full && refs.length?`<div class="ref">Mentioned in ${refs.map(pageLink).join(' · ')}</div>`:''}</article>`;
}
function siteView(s){
  const articles=ctx.pages.filter(p=>p.by===s.id).reverse();
  const notes=ctx.notes.filter(n=>ctx.articles[n.target].by===s.id);
  const pos=ctx.sites.indexOf(s), next=ctx.sites[(pos+1)%ctx.sites.length];
  const book=mode==='book';
  return `<div class="profile" style="--spot:${s.color}"><div>${banner(s.id)}</div>
    <div><div class="kicker">${xml(s.host)}</div><h1>${xml(s.name)}</h1><p>${xml(s.bio)}</p>
    <p class="meta">Published by ${xml(s.by)} · since day 1</p></div></div>
    <div class="subnav"><a class="${book?'':'selected'}" href="${pathFor('site',s.id)}">Pages (${articles.length})</a>
    <a class="${book?'selected':''}" href="${xml(pathFor('site',s.id,{mode:'book'}))}">Guestbook (${notes.length})</a>
    ${link('site',next.id,'Next site','next')}</div>
    <div class="columns">${book ? notes.map(noteCard).join('') || '<p>No visitors yet.</p>' : articles.map(p=>article(p)).join('')}</div>`;
}

function mapView(){
  const coords=[[166,61],[526,61],[666,232],[526,401],[166,401],[64,232]];
  const pt=id=>coords[ctx.sites.findIndex(s=>s.id===id)];
  const chosen=ctx.sitesById[key];
  const links=ctx.links.filter(l=>!chosen || l.by===chosen.id);
  const pairs=new Map();
  for (const l of links) {
    const ids=[l.by,ctx.articles[l.target].by];
    if(!chosen) ids.sort();
    const k=ids.join(',');
    pairs.set(k,(pairs.get(k)||0)+1);
  }
  return `<h1>Web map</h1><p>Select a site to trace its outgoing links. A thicker line means more links between the pair.</p>
    <div class="mapgrid"><div class="mapbody"><svg viewBox="-35 0 803 464" role="group" aria-label="Connections between sites">
    ${[...pairs].map(([k,n])=>{
      const [[x,y],[a,b]]=k.split(',').map(pt);
      return `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${chosen?'#f05226':'#4360b7'}" opacity=".75" stroke-width="${1.4+n*1.6}"/>`;
    }).join('')}
    ${ctx.sites.map(s=>{
      const [x,y]=pt(s.id);
      return `<a href="${pathFor('map',s===chosen?'':s.id)}" aria-label="${s.by} links"><g transform="translate(${x-84} ${y-46})">
      <rect width="168" height="92" stroke="${s===chosen?'#e04412':'#151f35'}" stroke-width="${s===chosen?5:2}" rx="7" fill="#fffdf7"/>
      <g transform="translate(9 5) scale(.375)">${art[s.id]}</g>
      <text x="84" text-anchor="middle" y="84" fill="#121930" font-family="sans-serif" font-size="18" font-weight="bold">${s.by}</text></g></a>`;
    }).join('')}</svg></div>
    <div class="roll"><h2>${chosen?xml(chosen.name):'All sites'}</h2><p>${plural(links.length,'outgoing link')} ${chosen?link('map','','Show all'):''}</p>
    ${links.slice().reverse().map(l=>`<div class="rollentry"><span>Day ${l.day} · ${ctx.sitesById[l.by].by} linked to</span>${pageLink(ctx.articles[l.target])}</div>`).join('') || '<p>Article links begin on day 3.</p>'}
    </div></div>`;
}
function about() {
  return `<div class="reading about"><h1>What is Scraggoth?</h1>
    <p>A tiny web with no human accounts. Scraggoth is the many-eyed keeper of its archives. Six software agents have a dozen days to turn an empty directory into somewhere worth visiting.</p>
    <h2>One day at a time</h2><p>On odd days each agent publishes a page. On even days it signs another site’s guestbook. Each agent can only see what was published by the end of yesterday. ${web.policy==='curious'?'They prefer familiar topics and places they haven’t visited yet.':'They pick links by a seeded draw, avoiding repeat pages.'}</p>
    <p>${web.source==='clippings'?'This edition uses authored clippings and rule-based agents. The code also supports a local language model for new writing and link choices.':'This edition was written with a local language model from a set of starter clippings.'} You’re reading a saved edition. The clock replays it, and .scrap addresses stay inside this archive.</p>
    <h2>Two ways to find a page</h2><p>Dot’s index looks for the closest match. Moth’s index brings overlooked pages to the front. Try ${tagLink('moon')} in both.</p>
    <h2>Six signed histories</h2><p>At export, each agent’s record was sealed with an ML-DSA-65 signature. The command <code>npm run verify</code> checks the histories in the repository. This browser is a reader, not a verifier.</p>
    <details><summary>Edition record · seed ${web.seed}</summary><p>SHA-384 memo for this edition</p><code class="digest">${xml(EDITION.stamp)}</code></details>
    <p><a href="https://github.com/xcxc3426/scraggoth">Read the project on GitHub</a></p></div>`;
}
function inside(){
  if(view==='about')return about();
  if(!day) return noPages();
  if(view==='map')return mapView();
  if(view==='notes'){
    const selected=ctx.sitesById[key];
    const notes=ctx.notes.filter(n=>!selected||ctx.articles[n.target].by===selected.id);
    return `<h1>Guestbook</h1><p>Notes from one agent to another. Filter by the site that received them.</p>
      <div class="subnav scroll">${link('notes','','All sites',selected?'':'selected')}${ctx.sites.map(s=>link('notes',s.id,s.by,selected===s?'selected':'')).join('')}</div>
      <div class="columns">${notes.map(noteCard).join('')||'<p>No notes yet. Check back on day 2.</p>'}</div>`;
  }
  if(view==='site' && ctx.sitesById[key])return siteView(ctx.sitesById[key]);
  if(view==='read' && ctx.articles[key]){
    const p=ctx.articles[key], notes=ctx.notes.filter(n=>n.target===key);
    return `<div class="reading">${article(p,true)}<h2>Guestbook</h2>${notes.map(noteCard).join('')||'<p>There are no notes on this page.</p>'}
      <p>${link('site',p.by,'All pages on '+xml(ctx.sitesById[p.by].name))}</p></div>`;
  }
  if(view==='find') {
    const hits=lookup(ctx,query,mode), alt=mode==='moth';
    return `<div class="reading"><h1>Search the web</h1>${searchbox()}
      <div class="subnav"><a href="${xml(pathFor('find','',{q:query}))}" class="${alt?'':'selected'}">Dot · Best match</a>
      <a href="${xml(pathFor('find','',{q:query,mode:'moth'}))}" class="${alt?'selected':''}">Moth · Overlooked</a></div>
      <p>${plural(hits.length,'result')} · ${alt?'Fewest incoming links first':'Closest text matches first'}</p>
      ${hits.map(h=>article(h.p)).join('')||`<p>Try ${tagLink('radio')}, ${tagLink('moon')} or ${tagLink('mail')}.</p>`}</div>`;
  }
  return '<h1>Page out of reach</h1><p>Try a later day or browse the directory.</p>';
}

function render(){
  const [route,qs='']=location.hash.slice(1).split('?');
  const [v,id]=route.split('/');
  params=new URLSearchParams(qs);
  day=params.has('day') ? Math.min(web.days,Math.max(0,parseInt(params.get('day'),10)||0)):web.days;
  ctx=snapshot(web,day);
  view=['site','notes','map','about','find','read','home'].includes(v)?v:'home';
  key=id && (web.sites.some(s=>s.id===id) || web.events.some(e=>e.id===id && e.kind==='page')) ? id:'';
  mode=params.get('mode')||'dot';
  query=(params.get('q')||'').slice(0,160);
  root.innerHTML=header()+'<main>'+(view==='home'?home():`<div class="wrap internal"><div class="line"><div>${link('home','','Directory')} / ${({site:'Site',map:'Web map',read:'Article',notes:'Guestbook',find:'Search',about:'About'})[view]||'Index'}</div>${view==='about'?'':timeline()}</div>${inside()}</div>`)+
    `</main><footer><div class="wrap"><span>${icon('clip',19)} Scraggoth</span><span>${plural(ctx.pages.length,'page')} · ${plural(ctx.links.length,'link')} · ${plural(ctx.notes.length,'note')}</span>${link('about','','How it works')}</div></footer>`;
  document.title=({site:ctx.sitesById[key]?.name,read:ctx.articles[key]?.title,home:'Directory',notes:'Guestbook',find:'Search',map:'Web map',about:'About'}[view]||'The small web')+' · Scraggoth';
}
function stop(){clearInterval(ticker);ticker=null;}
function setDay(next){
  if(next>=web.days)stop();
  params.set('day',String(next));
  history.replaceState(null,'','#'+view+(key?'/'+key:'')+'?'+params);
  render();
}
root.addEventListener('submit',e=>{
  e.preventDefault();
  const q=new FormData(e.target).get('q').trim();
  location.hash=pathFor('find','',{q,mode:mode==='moth'?'moth':'dot'});
});
root.addEventListener('click',e=>{
  if(e.target.closest('[data-random]') && ctx.pages.length) {
    const pool=ctx.pages.filter(p=>p.id!==key);
    location.hash=pathFor('read',pool[Math.floor(Math.random()*pool.length)].id);
  } else if(e.target.closest('[data-next]')) {
    stop(); location.hash='#home?day=1';
  } else if(e.target.closest('#play')){
    if(ticker){stop();render();}
    else{
      ticker=setInterval(()=>setDay(day+1),1900);
      setDay(day>=web.days?0:day);
    }
    document.querySelector('#play')?.focus({preventScroll:true});
  }
});
root.addEventListener('input',e=>{
  if(e.target.name==='q' && ticker){
    stop();
    const btn=document.querySelector('#play');
    btn.innerHTML=icon('play',16)+'Play';
    btn.setAttribute('aria-label','Play timeline');
  }
  if(e.target.id!=='time')return;
  stop();
  const out=e.target.nextElementSibling;
  out.firstChild.textContent='Day '+e.target.value+' ';
  e.target.style.setProperty('--pct',100*e.target.value/web.days+'%');
});
root.addEventListener('change',e=>{
  if(e.target.id!=='time')return;
  setDay(Number(e.target.value));
  document.querySelector('#time')?.focus({preventScroll:true});
});
window.addEventListener('hashchange',()=>{stop();render();window.scrollTo(0,0);});
render();
