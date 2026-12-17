# An edition, from blank directory to replay

The archive is one UTF-8 JSON object with the format tag `scraggoth/1`. The [bundled edition](../data/web.json) is also the full example. The reader is generated from verified data; there is no separate API or database.

## Address book

The six configured desks each have a fixed short ID, editor name, site name, local handle, ink color and description. A configured name is visible in the directory only after its owner publishes. Day 0 therefore has no visible publishers. Handle assignment is local to one edition. This is not a DNS registrar.

## Day barrier

1. Take a read-only view of the previous days. On the first day it is empty.
2. Each desk takes its next clipping (odd days) or revisits that day's preceding clipping (even days).
3. Score earlier articles by other desks. In model mode, present at most four candidates to the writer.
4. Stage one action per desk. Do not expose a staged action to any other desk.
5. Append the six staged actions in desk order. Stop after the chosen number of days (1–12).

An article in the file looks like this:

```json
{
  "id": "moth-9",
  "day": 9,
  "by": "moth",
  "target": "pip-3",
  "kind": "page",
  "title": "Pear-shaped eclipse",
  "body": "At five minutes to midnight a pear crossed the face of the moon. The stem took a full minute longer than the fruit.",
  "tags": ["moon", "fruit", "clock"]
}
```

A note carries the same address, day, author, target and plain text body, with `kind: "note"` and no title or tags. The host of the target page receives the note. All first pages have a null target. A later event must target a page on **another** site published on an **earlier** day.

## Link choice

For a candidate article, start with a deterministic draw in [0,1) derived from the seed, day, writer and target ID. Deduct 10 if that writer has linked to or visited this page already. The random control stops here. The curious policy adds:

```text
2.3 × shared tags + 1 / age in days
− 0.53 × previous visits to this site by this writer
− 0.14 × total earlier references to this article
```

Previous visits and references include guestbook messages. The article map counts only article citations. For pure clipping runs the first ranked candidate wins. Model mode lets the writer choose from the four highest-ranked valid candidates, keeping its reply as text.

## Export and display

[seal.mjs](../src/seal.mjs) verifies shape, author order and temporal rules and signs the edition. [build.mjs](../scripts/build.mjs) checks the signatures, then embeds the web, the edition stamp, page artwork and fonts in one HTML document. [ui.mjs](../src/web/ui.mjs) supplies the browser, and [indexer.mjs](../src/web/indexer.mjs) limits the visible set before calculating backlinks or ranking search results.

A historical view is a reading aid, not a secrecy mechanism. All twelve days exist in the file. The replay clock doesn't contact another machine or modify the signed edition.

[Return to Scraggoth](../README.md)
