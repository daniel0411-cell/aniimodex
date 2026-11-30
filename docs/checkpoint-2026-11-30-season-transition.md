# November 30 — S1 closeout and S2 preparation

## Baseline and editorial task

Fresh fetch compared clean main 8cc02f9 with origin/main: 0 local-only,
0 remote-only. Formal English registration article was also inspected: its
September launch history and November 2 update did not answer the new S2 campaign.

Visitor tasks: complete the correct reservation, avoid losing expiring claims,
choose remaining collection work and distinguish announced S2 content from live
mechanics. Improve existing URLs rather than create overlapping event articles.

## Primary research — observed November 30, 2026

Public research used background in-app browser: Google discovery, official news
list, then rendered primary notices and all five reservation preview tabs plus
Event Rules. No account registration, personal reward verification or live game
play was performed.

- https://www.aniimo.com/newslist/detail/100342 — published November 27.
  S2 **Echoes of the Singing Sea**, December 10. Registration ends December 10,
  14:00 UTC+8. Links the official version reservation below.
- https://www.aniimo.com/en/version-reservation?activity_entry_source=official
  — Event Rules: login/register, chosen character's mailbox after update; each
  mail expires after **7 days**. No-character players must create and claim by
  January 21, 2027 UTC+8. Distribution December 10 19:00 to January 21 14:00
  UTC+8; volume may delay mail. Distribution start is not a maintenance-end
  promise. Separate Second Beta Rewards artwork is not an S2 item/eligibility list.
  Five preview tabs name 69 new Aniimo, Legendary Tempestra, event-limited
  Frostwingel / Conchkid / Prismana Malevsera; Sunset Shoals / Tidehaze Isle /
  Icewind Coast / Rimefrost Reach; A Joyful Gathering Place / An Ethereal Ode /
  Flames on the Icy Summit; Egg Heist maps, collectibles, challenges;
  Starfrost Wishes (Starfrost - Shining Conchkid Egg, Sparkling Cube, avatars,
  profiles among event rewards); Starfrost Carols Home (Frostpine, Gingerkin,
  Starfrost Tree with Park neighbors, furniture, vehicles).
  Promotional present tense does not establish November 30 availability.
- https://www.aniimo.com/newslist/detail/100312 — published November 23 for
  November 26 update. Carnival/Starlight Echoes November 27 14:00–December 1
  12:00 each server, Student I. Daily event-page rewards separate from free
  Shop > Pack gift (collectible blindbox 1, Sugar Crystal 100, Vein Essence 5).
  No daily shop-gift refresh or guaranteed missing collectible established.
  Home Resource Exchange ends December 2 03:59 each server. Team Mode all
  difficulties: common/prized collectibles from chest/Umbral rates +100% through
  December 9 23:59 each server; not all loot or a guaranteed missing item.
  Gracewing reset one global instant: December 10 20:00 UTC0 / 16:00 UTC−4 /
  December 11 04:00 UTC+8. Jaguaraun ends December 17 03:59 each server.
- https://www.aniimo.com/newslist/detail/100244 — published October 27,
  focused reread November 30. Four-form return November 30 04:00–December 7
  03:59 each server in the respective previously announced regions. No explicit
  replay of every concentrated spawn/weekend counter. Photo/ecology phase 3
  ends December 4 03:59 each server, Student II / I. Glamour Star phase 3
  December 4 04:00–December 11 03:59 each server, Student II, theme on opening,
  repeat entries but each reward once. Tidal Treasures: Student I, 14 cumulative
  login days, end December 10 03:59 each server; no catch-up established.
  Companion Handbook ends December 9 23:59 UTC0 / 19:59 UTC−4 / December 10
  07:59 UTC+8, one global instant. Standard free versus separately activated
  Advanced and Collector. Listed edition rewards do not establish current-level
  entitlement; registration is not a Handbook upgrade.
- https://www.aniimo.com/newslist/detail/100275 — rolling known issues, last
  visible dated entry November 17. No newer definitive fixes established for
  early Interlink end/countdown/right-stick symptoms; no new fix claims added.

Community scope was limited: https://www.reddit.com/r/Aniimo/new/ showed recent
crab, Jaguaraun and Aniimo gallery discussion. Only titles/gallery states of
/comments/1y8x0b2/i_love_that_we_are_getting_more_crabs/,
/comments/1y8wvtj/jaguaraun/ and /comments/1y8wv4h/aniimos/ were observed.
No representative demand estimate or deep comment analysis. Google video results
surfaced November 26 patch coverage; no unverified transcript claims used.
No fresh GSC/Bing data collected; this is not a measured traffic attribution audit.

## Implemented scope

Nine existing guide themes × three locales = **27 materially updated articles**:

1. S2 pre-registration: three deadlines, UTC conversions, chosen character,
   7-day mail expiry, no-character and missing-mail checks; dated launch history.
2. Developer roadmap: S2 preview, five topic groups, preparation versus unknowns.
3. Event tracker: S1 closeout task/gate/deadline table; four-form return,
   photo/ecology, Glamour, Tidal Treasures and Handbook distinctions.
4. Egg Heist: 200-star selection versus random drops, missing-item decisions,
   S2 carryover evidence boundary.
5. Home/RV: current exchange cutoff versus Starfrost Home preview.
6. Farming: new winter crops and planting checks, no imported old event formulas.
7. Official Dex status: preview count versus individually verified database rows.
8. Free-to-play: separate free campaigns, Handbook editions and reward conditions.
9. Known issues: expired Whirlbite versus Gracewing versus reservation clocks.

Three homepages: current reservation, preview and Handbook entries replace expired
Whirlbite/old Glameep and lower-priority Redrock cards. Substantive home date changed.
Original article publication dates preserved; only nine modified guide dates changed.
No new speculative Dex records, guessed stats, crop ratios or carryover guarantees.

Original owned registration sequence diagram updated in en / Simplified /
Traditional, with source/manifest/registry together. Real 640×640 WebP assets,
body-only: no preferred OG/search preview claim and no fabricated game capture.
Reviewed all three rendered diagrams for wording, connectors and clipping.
No new licensed gameplay imagery available; genuine gameplay imagery remains a
future licensed-source/contributor task, not a request for the owner to play.

## Validation before publication

- Final `npm run build`: passed, 495 static outputs, type/lint checks, image checks.
- `npm run seo:audit`: passed, 486 pages / 211 sitemap URLs.
- Content quality, consolidation, advertising, November patch, Part 2 and event
  Dex checks: passed. Date assertions updated only for materially changed guides.
- New `check-season-transition.cjs`: global UTC conversions including January
  rollover, 27 rendered Article dates, original publication dates, guide links,
  localized diagram and homepage reservation entry.
- Browser: 54 article layout cases (27 pages × desktop **1365×900** and phone
  **390×900**), no document horizontal overflow. Evidence JSON in verification/.
  Browser-created tab initially used 1280×720 despite precreation override;
  re-applied override after creation and recorded actual dimensions, never
  counted the initial state as 1365×900.
- Desktop registration answer/time table and three localized diagrams visually
  reviewed; local screenshot retained. Wide tables retain contained scrolling.

## Release / follow-up

Pre-push fresh fetch remained 0/0 at 8cc02f9; content commit **e161d44** was
pushed to main and the existing Git-integrated deployment completed.

Formal verification on aniimodex.com passed for 27 guide pages and 3 homepages.
Every guide's title, Article dates and complete main HTML matched the final local
export. Three updated WebP files returned HTTP 200 with image MIME, exact SHA-256
matches and decoded 640×640 dimensions. Formal sitemap exactly matched the local
211-URL export; robots allowed crawling and a missing page retained 404/noindex.
See verification/2026-11-30-season-transition-live.json.

Production browser inspected English registration at **1365×900**, Simplified
registration at **390×900**, English roadmap at **1365×900**, and Traditional
roadmap at **390×900**. No document overflow in the inspected states. Registration
image decoded at 640×640. Formal desktop/mobile JPEGs are saved in verification/.
They are content crops from those actual viewports (desktop 1350×730, phone
375×590), to exclude advertising from the evidence. Existing Auto ads produced an
overlay during phone inspection; no advertising settings or ad creatives were
clicked/changed. This content release does not audit or resolve ad density.
A navigation wait timed out once, but the subsequent DOM read confirmed the
correct formal page; no unavailable check is counted as passed.

Revisit when full S2 patch notes / carryover table / live event task rules arrive.
Then verify individual new Aniimo entries, event acquisition routes, winter seed
costs/timers and reward gates. Until then names/previews stay separate from tools.
No search-thumbnail, CTR, traffic or revenue outcome is promised.
