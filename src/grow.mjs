import { desks } from './desks.mjs';

// Keyed noise: changing loop order cannot change a choice.
function noise(seed, key) {
  let n = 2166136261;
  for (const c of key + ':' + seed) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  n = Math.imul(n ^ n >>> 16, 0x7feb352d);
  n = Math.imul(n ^ n >>> 15, 0x846ca68b);
  return ((n ^ n >>> 16) >>> 0) / 4294967296;
}

function rank(desk, past, day, tags, seed, policy) {
  const mine = past.filter(e => e.by === desk.id);
  const links = mine.map(e => e.target).filter(Boolean);
  return past.filter(p => p.kind === 'page' && p.by !== desk.id).map(p => {
    const common = p.tags.filter(t => tags.includes(t)).length;
    const inbound = past.filter(e => e.target === p.id).length;
    const visits = links.filter(id => id.startsWith(p.by + '-')).length;
    const weight = policy === 'random' ? 0 :
      2.3 * common + 1 / (day - p.day) - visits * 0.53 - inbound * 0.14;
    const score = weight - (links.includes(p.id) ? 10 : 0) + noise(seed, [day,desk.id,p.id].join('/'));
    return {p,score};
  }).sort((a,b) => b.score - a.score).map(row => row.p);
}

function letter(d, target, i) {
  const name = desks.find(s => s.id === target.by).by;
  return [
    d.note,
    'Dear ' + name + ', does “' + target.title + '” have a second half? My printer seems to think so.',
    'Your entry about ' + target.tags[0] + ' turned up in my index before I entered it. Shall I leave it there?',
    'I followed a link here from my own page. I don’t remember making it. Thank you for keeping the light on.',
    'Re: ' + target.title + '. I have a correction, but it looks so much better the way you wrote it.',
    'If this page moves, please leave a forwarding address. There is a shortcut to it on my desk now.'
  ][(i + desks.indexOf(d)) % 6];
}

export async function grow({seed=17, days=12, policy='curious', writer=null}={}) {
  if (!Number.isSafeInteger(seed) || !Number.isInteger(days) || days < 1 || days > 12 ||
      !['curious','random'].includes(policy)) throw Error('Expected integer seed, 1–12 days and curious or random policy');
  const sites = desks.map(({id, name, host, by, color, bio}) => ({id, name, host:host+'.scrap', by, color, bio}));
  const events = [];
  for (let day=1; day<=days; day++) {
    // All six agents observe yesterday's state. Publish only after all have acted.
    const pending = [];
    for (const desk of desks) {
      const i = Math.floor((day - 1) / 2);
      const [title, body, keywords] = desk.posts[i];
      const tags = keywords.split(' ');
      const candidates = rank(desk, events, day, tags, seed, policy).slice(0,4);
      const target = candidates[0];
      const base = {id:desk.id+'-'+day, day, by:desk.id, target:target?.id ?? null};
      const draft = day % 2 ? {...base, kind:'page', title, body, tags} :
        {...base, kind:'note', body:letter(desk, target, i)};
      if (writer) {
        const choice = await writer({desk, draft, candidates});
        if (!choice || typeof choice.body !== 'string' || !choice.body.trim() ||
            choice.body.length > 700 || (candidates.length ? !candidates.some(p=>p.id === choice.target) : choice.target!==null))
          throw Error('Invalid response for '+base.id);
        draft.body = choice.body.trim();
        draft.target = choice.target;
      }
      pending.push(draft);
    }
    events.push(...pending);
  }
  return {format:'scraggoth/1', seed, days, policy, source:writer ? 'model' : 'clippings', sites, events};
}
