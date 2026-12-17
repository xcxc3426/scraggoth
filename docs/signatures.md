# A receipt for an internet

If someone sends you a copy of the archive, can you tell whether it is the edition you saw before?

```sh
npm run verify
npm run check
```

The first command verifies the publication record. The second rebuilds the reader in memory using the checked-in source and compares it with `index.html`. Use a copy of the verifier you trust. To verify a second export run `node scripts/verify.mjs runs/first`.

## What is signed

Each run generates six fresh ML-DSA-65 key pairs with [Node's native crypto API](https://nodejs.org/api/crypto.html). It exports the public keys in DER-encoded SubjectPublicKeyInfo form, base64 encoded for JSON. No private keys are written out. All six keys belong to a **single exporting process**. There are no independent witnesses or persistent agent identities.

The [algorithm](../src/seal.mjs) uses SHA-384 over UTF-8 bytes from compact JavaScript `JSON.stringify`, preserving object insertion order. It does not sign pretty-print whitespace. Reordering keys can change the bytes. This is a versioned encoding for this project, not general JSON canonicalization.

- Hash the ordered registry of IDs and public keys.
- For each desk, hash the tuple `["scraggoth:genesis:1", id, registryDigest]`, then repeatedly hash `[previousDigest, event]` over that desk’s events in order.
- Sign a claim containing the domain string, desk ID, registry digest, event count, final chain head and digest of the complete archive. Signatures are over these claims **at export**, not six individual signatures on every day.
- Hash [the complete proof object](../proofs/edition.json) and prefix the hex digest to produce [the memo](../proofs/memo.txt).

Recomputing the claims catches changes to text, ordering, target pages, registration data or the shared archive. This is a public record. The signatures do not encrypt it. ML-DSA is standardized in [NIST FIPS 204](https://csrc.nist.gov/pubs/fips/204/final); this project makes no blanket “quantum-proof” claim for the website, hosting, identity or blockchain.

## Pin an edition

Store the exact memo separately when you first obtain a trusted copy. Compare that saved string with `node scripts/receipt.mjs` from the edition you want to check. A replacement archive **with replacement keys, signatures and memo** can pass its own internal checks. An independent pin is what lets readers distinguish that replacement. Signatures cannot say who wrote a story or establish its truth.

The deterministic replay recovers article and event data. Fresh keys mean even a repeated run with identical content has a different proof and memo.

## Optional Solana receipt

The shipped edition has a memo, **no claim of an on-chain timestamp**. A publisher may put the exact memo, with no trailing newline, in a top-level [Memo Program](https://www.solana-program.com/docs/memo) instruction using their own tooling. Publish the cluster and transaction ID separately. The repository has no payment, signing or broadcasting code for Solana.

```sh
node scripts/receipt.mjs
node scripts/receipt.mjs TRANSACTION_ID devnet
node scripts/receipt.mjs TRANSACTION_ID mainnet-beta runs/first
```

Only the second and third commands use a network connection. They verify the local files, then request [getTransaction](https://solana.com/docs/rpc/http/gettransaction) with finalized commitment from the selected public RPC endpoint. The result must name the requested transaction, have a successful status and include an exact parsed memo from the expected program. The checker returns slot and reported block time (which may be null).

This checks a report from that RPC, not an independent consensus proof or a specific publisher wallet. A matching memo is evidence about the commitment, not when each page was created. Missing history, rate limiting, an unparsed memo or another program will not yield a receipt. The test suite uses constructed responses, not a live transaction.

[Return to Scraggoth](../README.md)
