# December 2: Egg Heist workflow and EXP triage

## Baseline and scope

Started on clean main 3de8d1a. Fresh origin fetch showed 0 local / 2 remote
commits; fast-forwarded to b2070ea before substantive work. Existing December 2
probability/Pigment updates were preserved. Pre-publication fresh fetch remained
b2070ea, 0/0. Standing user authorization covers commit, push and deployment.

Improve two existing guides in English, Simplified Chinese and Traditional
Chinese. No new routes. Visitor tasks: select and complete an Egg Heist run;
identify which progress system is blocked before spending more resources.

## Changes and evidence

- Egg Heist now follows mode, target, preparation, settlement/rewards and
  troubleshooting. Current facts reuse dated source blocks; older fixes and
  developer notes live in native, initially collapsed details. Historical IDs
  remain; the main outline links to the archive instead of listing every patch.
- EXP triage separates character level, individual Aniimo/Ascension, story/title,
  Companion Handbook and individual Affinity. Title and lead match this scope.
- Official https://www.aniimo.com/newslist/detail/100244 (October 27) reread
  through the browser December 2: Handbook has no weekly EXP cap; each quest
  completes once. Level60+ assessment contact and Trailblazer II/III gates.
- Official https://www.aniimo.com/newslist/detail/100298 (November 9 notice for
  November 12) reread through the browser December 2: each Aniimo has daily and
  weekly Affinity gain limits; exact amounts/reset hours are not supplied.
- Discovery query: Google, site:aniimo.com "Affinity" "weekly". Research used
  the background in-app browser. No gameplay test or private account claim.
- Only the two substantively edited articles receive December 2 modified dates.
  Original publication dates and other article dates remain unchanged.

## Validation

- Final npm run build passed: 498 generated routes, lint/types, integrated image
  checks (93 records; 306 Dex), image sitemap (111 URLs), December content checks.
- Season transition, Part Two, November patch, content quality, consolidation,
  offline advertising checks and SEO audit passed. SEO audit: 489 pages,
  214 sitemap URLs. New checks exercise rendered five-step order, initially
  collapsed historical content, unique IDs/working outline anchors and EXP facts
  across all three locales. git diff --check passed.
- Browser actual viewports 390x900 and 1365x900, both guides x3 locales: no
  document horizontal overflow. Mobile tables scroll within their region with
  a visible hint. Archive opens by summary and closes with keyboard Space.
- local.json records initial-fold states. A below-fold lazy image initially
  undecoded is expected: local-images-after-scroll.json confirms all six EXP
  figure cases decode at 640x640 after scrolling into view. Egg figures also
  decode at 640x640. Saved local phone/desktop screenshots.
- Shared tool, Dex and additional guide cases tested at both widths/all locales;
  no document overflow. Initial offscreen/remote image states in
  local-representative.json are observations, not blanket load assertions.
  All-locales no-image guide co-dev-contest retains zero figures and no OG image.
- Exported 404 HTML retains noindex (build checker). The local browser rendered
  an empty framework 404 view; its DOM is not used as proof of the robots tag.

## Images and remaining gaps

Reused existing localized editorial diagrams without asset changes. Their
recorded provenance, 640x640 dimensions, captions and body-only preview policy
remain intact. They explain mode/growth decisions, not gameplay. No invented
screenshots, stock purchases, or new preferred-preview claims. Genuine licensed
game screenshots remain unavailable; seek official permission or a contributor
if a later task needs one. Owner cannot provide gameplay captures.

December 4 Glamour theme/reward details and S2 item-by-item carryover still need
explicit official rules or a trustworthy actual panel. Numeric collectible
rates, cross-rank scoring, universal daily character EXP caps and fastest farms
remain unknown. Do not turn the workflow into claims of tested mechanics.

## Production

Pending push and formal-host verification; record actual results below.
