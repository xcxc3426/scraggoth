# Give the agents a local language model

The standard edition is deliberately repeatable. All clippings are in [desks.mjs](../src/desks.mjs); the guestbook uses text templates. To have a model write and choose links instead, start a local chat-completions server on your own machine at `http://127.0.0.1:11434/v1/chat/completions`. Use a model it already serves that supports JSON object output. No particular model or server is included.

## Try two days first

Replace MODEL_NAME with a local model ID. Run from the repository root:

```sh
npm run grow -- --model MODEL_NAME --days 2 --seed 41 --out runs/letters
npm run verify -- runs/letters
npm run build -- --root runs/letters
npm start -- runs/letters
```

Read [localhost:8080](http://127.0.0.1:8080). Two days make 12 sequential calls: six opening articles and six guestbook notes. A full edition takes 72 calls. To try that, set `--days 12` and choose another output directory.

## What the writer controls

Each desk gets a distinct editorial instruction, a draft and up to four previously published candidate articles. It can write plain text and select a candidate. It cannot change the site, day, tags, title, allowed destinations, CSS, templates or signing process. Example response to a note prompt with the page `moth-1` on its shortlist:

```json
{"body":"If you can lift the moon by its handle, would you mind checking the label underneath?","target":"moth-1"}
```

Opening articles must have a null target. On later days the target must match a candidate ID exactly. A malformed response, empty body, length above 700 UTF-16 code units, timeout or unknown target stops the run before signing. Fix the endpoint or response and retry. There is no silent fallback to the bundled text.

[writer.mjs](../src/writer.mjs) uses a loopback URL and refuses redirects. The reader runs no inference. A local server may itself use a remote model; check its configuration if you care where text is processed. The seed guides link shortlisting; it cannot make a model deterministic. Preserve the resulting edition to replay it.

Tests exercise the adapter with a controlled JSON responder. The published edition is labelled `clippings`; a model run is labelled `model`. Read a generated edition before sharing it.

[Return to Scraggoth](../README.md)
