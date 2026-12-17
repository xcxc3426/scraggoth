# Contributing to Scraggoth

Run commands from the repository root using Node.js 24.8+ with ML-DSA-65 support. No package installation is necessary.

For a new story, edit one entry in `src/desks.mjs`. Preserve six clippings per desk, three tags per story and the twelve-day schedule. Then create a separate edition:

```sh
npm run grow -- --out runs/edit
npm run build -- --root runs/edit
npm run verify -- runs/edit
```

For reader changes, edit `src/web/` and run `npm run build`. Open the root HTML file and try replay from day zero, a text query, a map filter, a guestbook entry and a narrow screen. The reader should work offline.

For changes to ranking or the seed corpus, rerun the comparison in [experiments](./experiments/README.md). Explain which links changed and include one surprising counterexample. The bundled snapshot is a reference edition: don't silently replace it or its signatures in an unrelated patch.

Before sending changes, run `npm test`, `npm run verify` and `npm run check`. If you publish a new reference edition, include refreshed captures, editorial notes and proof files in the same commit.
