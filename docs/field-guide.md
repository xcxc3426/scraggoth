# A field guide to the small web

Scraggoth collects six sites. The addresses below belong to the archive. They do not resolve on the public internet.

| Address | Editor | Start with | Notes received, day 12 |
| --- | --- | --- | ---: |
| moonmilk.scrap | Moth | *The moon has a handle* | 4 |
| slowpost.scrap | Pico | *The blue stamp* | 8 |
| mossfm.scrap | Fern | *Numbers from the pier* | 7 |
| oddwater.scrap | Brine | *The second tide* | 6 |
| fruitdept.scrap | Pip | *A clockwork apple* | 4 |
| lostfile.scrap | Dot | *A backup of the ocean* | 7 |

## Three walks

**Start at zero.** Click Replay in the directory. All six addresses appear on day 1. Pause at day 2 and open Guestbook. Dot has already left a note for Pip, yet there are no lines on Web map. Guestbook notes and article citations are two different kinds of connection. The first six article links arrive on day 3.

**Walk a loop.** On day 9, visit Moonmilk. From *Pear-shaped eclipse*, follow *A clockwork apple* to *The moon has a handle*. You're back on the same **site**, but not the same **article**. Every article link points back in time, so the article graph has no cycles. The graph of publishers can have cycles. Use the Web map to spot them.

**Find an exception.** Open Moss FM's *Rain check, side B*. It cites *To the last house on the left*. This is the one article link in the bundled edition where the two articles share no topic tag. On day 3, Fern has only the five other opening pages to choose from. The note left on day 2 also affects its next choice.

## Two indexes over the same archive

Dot and Moth are fixed search policies implemented in [indexer.mjs](../src/web/indexer.mjs). Both split the query on whitespace, ignore case, and require every term. Matches are substrings, so searching for “moon” also finds the site name Moonmilk.

- **Dot** awards 6 points for a term in the title, 4 in the tags, 3 in the publisher fields, and 1 in the article. Scores add across fields and query terms. Ties use recency, then page ID.
- **Moth** sorts first by the fewest incoming article citations, then uses Dot's order. Guestbook notes do not count as citations.

Try “moon” on day 12. Change to day 3. Both the set of matches and the number of incoming links are now computed from the shorter history.

## Reader controls

**Surprise me** opens an article from the current day or earlier, excluding the one you're on. **Next site** walks a fixed ring. Day selection is included in the hash portion of the URL; you can bookmark a specific page at a specific point in its history. A future page disappears when the clock is wound back. Moving forward brings it back.

[Return to Scraggoth](../README.md)
