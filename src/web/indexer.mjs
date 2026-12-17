export function snapshot(web, day) {
  const events = web.events.filter(e=>e.day<=day);
  const pages = events.filter(e=>e.kind==='page');
  const notes = events.filter(e=>e.kind==='note').reverse();
  const sites = web.sites.filter(s=>pages.some(p=>p.by===s.id));
  const articles = Object.fromEntries(pages.map(e=>[e.id,e]));
  const sitesById = Object.fromEntries(sites.map(s=>[s.id,s]));
  const links = pages.filter(e=>e.target);
  const references = id=>links.filter(p=>p.target===id);
  return {day,events,pages,notes,sites,articles,sitesById,links,references};
}
export function lookup(ctx, input, mode='dot') {
  const words = input.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return ctx.pages.map(p=>{
    const s = ctx.sitesById[p.by];
    const fields = [p.title,p.tags.join(' '),s.name+' '+s.by+' '+s.host,p.body].map(v=>v.toLowerCase());
    const weights = [6,4,3,1];
    let score = 0;
    for(const word of words) {
      const match = fields.reduce((n,f,i)=>n+(f.includes(word)?weights[i]:0),0);
      if (!match) return null;
      score+=match;
    }
    return {p,score,mentions:ctx.references(p.id).length};
  }).filter(Boolean).sort((a,b)=>
    (mode==='moth' ? a.mentions-b.mentions : 0) || b.score-a.score || b.p.day-a.p.day || a.p.id.localeCompare(b.p.id)
  );
}
