import {openEdition} from '../src/io.mjs';
import {checkReceipt} from '../src/receipt.mjs';
const [signature,cluster='devnet',root='.']=process.argv.slice(2);
const {stamp}=openEdition(root);
if(!signature) {
  console.log(stamp);
} else {
  if(!/^[1-9A-HJ-NP-Za-km-z]{64,88}$/.test(signature)) throw Error('Expected base58 transaction signature');
  if(!['devnet','mainnet-beta'].includes(cluster)) throw Error('Use devnet or mainnet-beta');
  const res=await fetch('https://api.'+cluster+'.solana.com/',{
    method:'POST',headers:{'content-type':'application/json'},signal:AbortSignal.timeout(15000),redirect:'error',
    body:JSON.stringify({jsonrpc:'2.0',id:1,method:'getTransaction',params:[signature,{
      encoding:'jsonParsed',commitment:'finalized',maxSupportedTransactionVersion:0
    }]})
  });
  if(!res.ok) throw Error('RPC returned HTTP '+res.status);
  const {result,error}=await res.json();
  if(error) throw Error(error.message);
  console.log({cluster,...checkReceipt(result,signature,stamp)});
}
