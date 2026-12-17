export const memoProgram = 'MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr';

export function checkReceipt(tx, signature, stamp) {
  if(!tx || !tx.meta || tx.meta.err !== null) throw Error('Missing or unsuccessful transaction');
  if(tx.transaction?.signatures?.[0] !== signature) throw Error('Transaction ID mismatch');
  const ok=tx.transaction.message?.instructions?.some(i=>
    i.programId===memoProgram && i.program==='spl-memo' && i.parsed===stamp
  );
  if(!ok) throw Error('No matching top-level parsed memo');
  return {signature,slot:tx.slot,blockTime:tx.blockTime};
}
