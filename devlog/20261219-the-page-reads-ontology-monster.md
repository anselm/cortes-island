# The page reads ontology.monster and collects nothing

19 December 2026 (20 December UTC). Anselm, in the inhaler room: "goal being to have cortes and saltspring not do any
aggregation themselves. this should finalize all parties relying on ontology.monster - and make ontology.monster the
sole aggregator in our fleet." The work was done by Claude (Fable 5.2) in the inhaler room's session on canada1; the
service side is in `anselm/ontology-scraper`, devlog `20261219-the-islands-read-from-here.md`. The same change was made
to the Salt Spring fork (`anselm/saltspring`) the same evening.

## What was found first

The page's own collecting had been failing quietly. The model pass that placed, categorised and scored news logged
`401 invalid x-api-key` on every round. Tideline's feed, 509 of the items and most of the island's events, has answered
404 since 25 November. Cortes Currents answers 403 to the VM, Reddit 403, Wikipedia 429. Of 2,741 items, 1,841 were
iNaturalist sightings, which arrive with their own point and picture and were fine, and 231 sat at a random point.

## What changed

- `server/`: the scheduler, the twelve source adapters, the enrichment, the de-duplication, the store and the bus are
  removed, with Mongo, the Anthropic SDK and socket.io. The server serves the page, `/api/config`, `/api/tides` and
  `/api/curated`: the 7 cultural anchors and about 170 almanac, lore and spot entries in `data/`, which are this
  island's own and stay here.
- `client/src/net.js` asks ontology.monster for the place's facts, media and issues and turns them into the cards'
  item shape, every fifteen minutes. `client/src/issues.js` is a new sheet, "issues", listing what the island is
  dealing with and the claims behind each.
- `docker-compose.yml` has one service. The old Mongo container is stopped by `--remove-orphans`; its volume is left.

## What is different on the page

- News cards are facts: one thing one source said, with the sentence it rests on, where the old card was an article's
  headline. A fact is drawn only when the text names a mapped place (21 of 119 on the first evening). Nothing is put at
  a made-up point any more. The rest are reached through the issues sheet (9 issues).
- The 509 Tideline postings and the other old news cards are not carried across: the page held only their titles and
  first lines, most were events now past, and the feed is gone. The 1,937 sightings, photographs, landmarks and posts
  were carried across to the service.
- Cortes is thinly covered. Its own paper refuses the service's address and its community board has no feed, so the
  news is what the regional papers and Google News headlines say of it. Getting Cortes Currents read is the open task.

## Checked

Built, the server started and `/api/curated` counted locally; then deployed and the live page opened by screenshot.
