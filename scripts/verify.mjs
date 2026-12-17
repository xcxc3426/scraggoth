import {openEdition} from '../src/io.mjs';
const {web,proof,stamp}=openEdition(process.argv[2]||'.');
for (const {claim:c} of proof.records) console.log('verified',c.id.padEnd(8),c.count,'events',c.head.slice(0,20));
console.log(web.events.length+' events • 6 ML-DSA-65 signatures\n'+stamp);
