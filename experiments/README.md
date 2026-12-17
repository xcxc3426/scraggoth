# Does curiosity widen the web?

**Question.** Does rewarding shared topics change how many distinct pages the agents find?

Run `npm run experiment` from the repository root. To save all observations again:

```sh
node experiments/compare.mjs --write
```

[compare.mjs](./compare.mjs) runs a paired control: seeds 1 through 64, each with a curious policy and a random policy. Each run has the same 36 articles published on the same schedule. Writers can cite only earlier articles by another publisher. The control keeps the penalty for repeating the same page. It drops topical, recency, site-visit and inbound-reference weights together. There are no language model requests in this experiment.

[trials.csv](./trials.csv) contains one row per edition. All measurements refer to article links at the end of day 12. Notes affect link choice, but aren't counted as article links.

| Column | Meaning | Curious mean | Random mean |
| --- | --- | ---: | ---: |
| links | Citations made after the six opening articles | 30.00 | 30.00 |
| overlap | Citations with one or more shared tags | 29.00 | 13.27 |
| pairs | Distinct ordered source and destination sites | 22.20 | 21.36 |
| targets | Distinct destination articles | 18.98 | 18.63 |
| reciprocal | Unordered site pairs with at least one link in each direction | 8.16 | 7.52 |

For seed 17, both policies hit exactly 18 distinct pages. The curious run has 29 links with a shared topic; its paired random run has nine. A preference for related pages is visible in the destinations, much less so in their count.

**Limits.** The seed changes the link draws, not the underlying texts. These are 64 variations on one small corpus. Topic overlap is explicitly rewarded and is not an independent quality judgment. The runs do not isolate the effect of any single weight. The last six pages cannot acquire incoming article links under the time rule, so only 30 pages are eligible targets.

**Try a different question.** In a separate branch, set the site-visit penalty to zero in [the ranking function](../src/grow.mjs) and compare the `pairs` column against this baseline using the same seeds. Keep the unmodified CSV as your control.

[Return to Scraggoth](../README.md)
