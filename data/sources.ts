export interface SourceReference {
  id: string;
  url: string;
  title: string;
  accessedAt: string;
  evidence: string;
  /**
   * 来源性质：官方一手来源（默认，省略即视为 official）或社区整理。
   * 社区来源只用于支撑 status='community' 的核验记录，不得当作官方结论。
   */
  kind?: 'official' | 'community';
}

export const sources: SourceReference[] = [
  {
    id: 'aniimo-patch-1-2-4263658-2026-12-29',
    url: 'https://www.aniimo.com/newslist/detail/100275',
    title: 'Known Issues & Fixes / Patch Notes-v1.2.4263658 — December 29, 2026',
    accessedAt: '2026-12-30',
    evidence: 'Official Known Issues & Fixes notice (aniimo.com/newslist/detail/100275) and matching Steam Patch Notes-v1.2.4263658 (app 4126040) dated December 29, 2026 and read December 30. Lists 2 active Known Issues under investigation: smaller-than-intended text in some interfaces, and an issue temporarily preventing players from participating in Pathfinder Duel as usual. Lists 13 December 29 Bug Fixes (Profile Style Points 4-digit truncation, Snowfield Form Dewlop Aniilog image, team Quick Ping keybind, Egg Heist Quick Ping auto-tracking, Tempestra Ebbing Ballad Ultimate texture, missing Breezy Plains Teleport button from Whisperwake Isles map sidebar, Home blueprint application and Aniimo placement failures, Held Item Vanguard’s Whistle Gamma Stage Final Damage, Frostbound Reaches & Icewind Coast Prismatic Badge unlock, Elite Training progress after Part I of "To the Future" Journey Quest—re-logging updates progress, rare HP bar buff icon display, PS5 controller Aniimo sorting stutter/selection) and 1 optimization (moved mobile Quick Ping button). Notice scope only; no independent live-client reproduction performed.',
  },
  {
    id: 'aniimo-official-wiki-trends-breakout-2026-12-26',
    url: 'https://wiki.aniimo.com/',
    title: 'Official Aniimo Wiki — Hypnyto, Ekrim & Hoptail Basic Form Records',
    accessedAt: '2026-12-26',
    evidence: 'Official English Wiki detail pages read December 26, 2026: Hypnyto (NO.10006, Wind, DPS, 520 total, Gust mobility, Refracted Feather Array, 6 skills, habitats unlisted); Ekrim (NO.111, Dark, BREAK, 542 total, Cloudreach Falls habitat, Heart Spike, 6 skills, mobility unlisted); Hoptail (NO.10004, Wind/Lightning, DPS, 505 total, High Jump mobility, Elastic Potential, 5 skills, habitats unlisted). Each main image measured at 512x840. Also verified "Lightweave" is absent from all 658 Wiki sitemap URLs and all 7 Light-element Aniimo pages.',
  },
  {
    id: 'aniimo-known-issues-2026-12-23',
    url: 'https://www.aniimo.com/newslist/detail/100275',
    title: 'Known Issues & Fixes — December 23, 2026',
    accessedAt: '2026-12-26',
    evidence: 'Official Known Issues & Fixes page dated 2026-12-23 and read in full December 26. Expands December 18 [Bug Fixes] items 3–8: wrong map marker when activating a Bloom after Captain Bug Tito Pathfinder Challenge prerequisite, Frostwingel Iceburst projectile failing to deal damage, inaccessible Crystal Cavern Sanctum areas in Egg Heist, Court of Swirling Snow open-world placement failure, Baleetle losing HP during Tempestra time-stop effect, and special-character text color change. Also retains December 15 Sunset Shoals "To the Future" clue ("A Fossil Beneath the Vein Coral") and simplified Vein Coral awakening.',
  },
  {
    id: 'aniimo-s2-dec24-update-2026-12-21',
    url: 'https://www.aniimo.com/newslist/detail/100411',
    title: 'Season 2: Echoes of the Singing Sea, Part I — December 24 Update Notes',
    accessedAt: '2026-12-21',
    evidence: 'Official December 21, 2026 update notice read in full December 21. Confirms Dec 24 server maintenance (Europe 06:00–11:00 UTC+0, Americas 02:00–07:00 UTC-4, Apac 14:00–19:00 UTC+8; Glimmer × 500 compensation for users registered before S3 update). Announces Guess That Aniimo (after update–Jan 2, 2027 23:59 per server, Student I, daily 18:00–23:59 at Astra Central Plaza - Big Screen) and Starfrost Invitation (after update–Jan 21 07:59 UTC+8 / Jan 20 23:59 UTC+0 / Jan 20 19:59 UTC-4, Student I, 9 stages Common & Advanced for Starfrost Festival Profile). Egg Heist Starfrost event: Snowfield Bouldus Alpha (Gold-Plated Conches, Mystery Egg Boxes, Collector’s Edition: Bubbles of Reverie - Joy), Lucky Pouchwisp (offer Legendary Ancient Relics for chest blessing), Nightmare+ Co-op extraction challenge, Crystal Cavern increased Legendary chests and reduced crystal wall movement impedance. Combat/system/Homeland updates: Malevsera skill/Ultimate BREAK multiplier fix, Erlath Bubbles REGEN fix, Streap Thermal Pressure swap fix, Prismana Stromp Paralysis/model fixes, MiMo missed-call app (no NPC calls during Sim/Interlink/Egg Heist/Pathfinder Challenge), Photo Studio Home Aniimo, Appearance Rename/Retake Cover, Catch 30 Aniimo quest no longer requires reporting, lowered Home Hauling priority, standard Frostpine placement and Home Season quest/reward fixes. Announcement scope only; checked prior to Dec 24 maintenance.',
  },
  {
    id: 'aniimo-egg-heist-ama-2026-12-18',
    url: 'https://www.aniimo.com/newslist/detail/100407',
    title: 'Aniimo AMA: Egg Heist Review (December 18, 2026)',
    accessedAt: '2026-12-19',
    evidence: 'Official AMA review published December 18, 2026 and read in full December 19. Confirms planned Egg Heist adjustments: removing crystal walls and adding chests in new Sanctums while keeping second-half Sanctums smaller; three anti-loss features in development (Weekly Rescue, Teammate Rescue returning lost gear without keeping it, Quick Appeals for bug failures); team-shared boss drops and high-value chests; Luck stat drop-rate breakdown in Talents; stronger bad luck protection and targeted Collectible events starting with Starfrost Festival; future Collectible Aniimo Cards with Display Case; overlay map and Sanctum exit hotkey under consideration plus extending auto-guide to Egg Boat; newcomer icon on team screen; and upcoming fixes for Frostwingel core skill going underground and large Aniimo spike navigation. Announcement scope only; no exact release dates or drop-rate numbers supplied.',
  },
  {
    id: 'aniimo-known-issues-2026-12-18',
    url: 'https://www.aniimo.com/newslist/detail/100275',
    title: 'Known Issues & Fixes — December 18, 2026',
    accessedAt: '2026-12-19',
    evidence: 'Official Known Issues & Fixes page dated 2026-12-18 and read in full December 19. Adds Android Dimensity 7025-Ultra loading-screen hang (cause identified, urgent compatibility support in progress), retains Prawn Punch Hat, left-side quest tracker, Egg Heist Season Recap rank mismatch, and Companion Mode slot 1 sliding feet. Lists Dec 18 fixes: mobile Egg Heist Jump/Dash buttons missing after turning into Eggs, and Jarley Treasure Hunt mobile dig sites temporarily unavailable for interaction.',
  },
  {
    id: 'aniimo-dev-feedback-2026-12-17',
    url: 'https://steamcommunity.com/games/4126040/announcements/detail/1852363463735034',
    title: 'Aniimo Dev Feedback | Dec 17',
    accessedAt: '2026-12-18',
    evidence: 'Official Steam Dev Feedback published December 18, 2026 and read in full December 18. Confirms Star-Crossed Tea Party Potential rules (2% chance per interaction to raise lowest Innate Potential by 1 up to 10; 5 attempts/day; max +1/day and +4 cumulative shared with Tracing the Trail; 10 Voxel Coins per 15s interaction up to 50/day; attempts still consumed at cap); plans to raise Malevsera Break Efficiency (currently 100%); Lita Pathfinder Challenge lowered Dec 10 and non-blocking for story/title/map unlocks; Royalby Home ability restored; Quick Twine temporary party fix live Dec 10; future Prismana research topic coverage for S1 exclusives and rerun plans; future Stellar Tier 6 Gold Crown cost reduction to 1 Phenomena Crystal with rollback; mobile 60 FPS unlock across all tiers, Xiaomi Mi 9 45 FPS, Android 9/Huawei/HarmonyOS fixes, and 25 GB (30 GB recommended) storage troubleshooting.',
  },
  {
    id: 'aniimo-patch-1-2-4192295-2026-12-17',
    url: 'https://steamcommunity.com/games/4126040/announcements/detail/1852363463728553',
    title: 'Aniimo Patch Notes-v1.2.4192295 (Dec 14–16 fixes)',
    accessedAt: '2026-12-18',
    evidence: 'Official Steam patch notes published December 17, 2026 and read in full December 18. Lists four active known issues (Prawn Punch Hat Curio Corner unlock, rare left-side quest tracker glitch, Egg Heist Season Recap mismatched rank, Companion Mode Slot 1 sliding feet) and fixes from Dec 14–16: Egg Heist chest/water displays, Tempestra floating projectile, hatching egg model, Frostwingel/Malevsera collision reduction, HarmonyOS OS-update black screen/freezes, abnormal GPU performance drops, Iris Highland/Forest mobile display, Slumbering Treasure extra NPCs, Face screen missing buttons, Title Promotion map markers, and To the Future quest flow.',
  },
  {
    id: 'aniimo-patch-1-2-4168523-2026-12-12',
    url: 'https://steamcommunity.com/games/4126040/announcements/detail/1851729137122040',
    title: 'Aniimo Patch Notes-v1.2.4168523 (Dec 12 fixes)',
    accessedAt: '2026-12-18',
    evidence: 'Official Steam patch notes published December 12, 2026 and read in full December 18. Fixes Starfrost Tree visual offset, Moondew Radish icon, Slumbering Treasure Jarley dialogue loop, Egg Heist chest-close cursor lock, Holo-Battle Sim difficulty unlock, Malevsera damage immunity, iOS first-time shader optimization, Frostbound Reaches path smoothness, and significantly increased Ocean Resonance collectible value.',
  },
  {
    id: 'aniimo-known-issues-2026-12-10',
    url: 'https://www.aniimo.com/newslist/detail/100275',
    title: 'Known Issues & Fixes — December 10, 2026',
    accessedAt: '2026-12-13',
    evidence: 'Official Known Issues & Fixes page dated 2026-12-10 and read in full December 13, 2026. Lists three active issues: Prawn Punch Hat failing to unlock after Curio Corner Shop purchase (Polaris Institute will mail later), left-side quest tracker sticking or disappearing in rare cases, and low frame rate on ground-level wind effects in high-wind areas of Icewind Coast and Frostbound Reaches on Android and PC. Lists PC rare stutter fix (try restarting client). Announcement scope only; no hardware benchmark or compensation delivery date supplied.',
  },
  {
    id: 'aniimo-s2-fixes-2026-12-08',
    url: 'https://www.aniimo.com/newslist/detail/100398',
    title: 'Season 2: Echoes of the Singing Sea, Part I – December 10 Update Notice — Known Issues & Fixes',
    accessedAt: '2026-12-13',
    evidence: 'Official December 8, 2026 update notes read December 13, 2026. Documents Aniipod Ultra rework (Before: guaranteed catch + at least Elite Potential; After: guaranteed catch + at least 7 Innate Potential in recommended attributes, plus higher Perfect Potential catch/hatch chance); Ekrim and Hypnyto Prismana Forms Lv. 3 flight; Gachapus Bubble Barrage and Jeburst Jet Flight temporary interruption resistance; quick-switch back to main Aniimo after support skill in Holo-Battle Interlink and Egg Heist; auto-favorite for limited-edition Aniimo; unlockable battle roster slots via Credits; BINI #9 rare alert improvements; Quick Twine temporary Party rules; Friendship Sparks permanent feature (1/7/30/60-day styles, 7-day grace period); Curio Corner Shop refresh; native macOS Steam support, Steam Deck compatibility verification, PS5 DualSense motion flight (Steering Wheel / Flight Mode), QSSR/PSSR/FSR 4.1, iPhone Duo & foldable support, Thai keyboard display, and mobile/console/Aniimo bug fixes.',
  },
  {
    id: 'aniimo-official-wiki-s2-spotlight-2026-12-13',
    url: 'https://wiki.aniimo.com/',
    title: 'Official Aniimo Wiki — S2 Index & Spotlight Records (Frostwingel, Malevsera, Conchkid, Tempestra)',
    accessedAt: '2026-12-13',
    evidence: 'Official English Wiki index and 4 detail pages read December 13, 2026: index shows 149 card links across 137 unique NO. numbers and Whisperwake Isles region filter. Frostwingel (NO.10008, Ice, DPS, 521 total, Fly Lv.2, Glacial Ward, habitats unlisted); Malevsera (NO.113, Ice, BREAK, 546 total, Tidehaze Isle, Vicious Streak, mobility unlisted); Conchkid (NO.10009, Ice, Support, 523 total, Swim Lv.2, Victory Cry / Rallying Call, habitats unlisted); Tempestra (NO.10010 Prismana Form, Water, DPS, 540 total, Swim Lv.3, Tidal Rhythm / Hold the Note Break-pause, habitats & evolution unlisted).',
  },
  {
    id: 'aniimo-s2-dec10-update-2026-12-09',
    url: 'https://steamcommunity.com/games/4126040/announcements/detail/1851095567591655',
    title: 'Season 2: Echoes of the Singing Sea, Part I – December 10 Update Notice',
    accessedAt: '2026-12-09',
    evidence: 'Official Steam update notice published December 8, 2026 and read in full December 9. Confirms server maintenance windows (Apac Dec 10 07:00-15:00 UTC+8; Europe Dec 9 23:00-Dec 10 07:00 UTC+0; Americas Dec 9 19:00-Dec 10 03:00 UTC-4) and 500 Glimmer compensation; Tempestra event (Dec 18 10:00-Mar 4, 2027 07:59 per server, Student I) and Legendary Aniipod: Echoes of the Singing Sea; 69 new Aniimo additions and four Whisperwake Isles areas; Vein Abundance (Dec 11 04:00-Jan 18 03:59, Student II) and weekly Monday 04:00 Prismana rotations; Field Research: Investigate the Anomaly; Companion Handbook Frostwingel (Perfect Potential in Advanced Edition, max Lv. 1000, Season 4 Home return); Egg Heist Crystal Mine Cavern receding tide, new Umbral guards, S2 gear core attributes, three Chip categories and inventory Ruins egg sale; Starfrost Ode Home Season (to Jan 20/21, 2027), RV Lv. 23-25, facility locking and Plot Codes; Aniipod Ultra rework (7+ recommended Innate Potential); native macOS Steam support, Steam Deck compatibility verification, PS5 DualSense motion flight, and PS5/PS5 Pro/Xbox super resolution. Announcement scope only; checked prior to December 10 maintenance completion.',
  },
  {
    id: 'aniimo-s2-illustrated-2026-12-05',
    url: 'https://www.aniimo.com/newslist/detail/100372',
    title: 'December 3 illustrated S2 preview — factual panels read December 5',
    accessedAt: '2026-12-05',
    evidence: 'Original image panels read in browser: three dated Year-End Gift mails; exact gift quantities; named four ecosystem Prismana; dated Vein Abundance region pairs; Tempestra and returning Legendary Dec18–Mar3; Frostwingel Handbook and Malevsera Achievement Dec10–Jan20; Conchkid Starfrost Wishes Dec18–Jan20; Home Starfrost Ode Dec10–Jan20, base/mutated crop labels and activity sequence; Egg Heist five maps/seven Collectibles. Date ranges lack timezone/hours, no exact cutoffs inferred. December11–13 row has no clearly named exclusive; no species assigned. No live S2 tests, full choice-egg pool, Handbook edition, recipes, rates, prices or access gates established. Research scope in docs/checkpoint-2026-12-05-social-audit.md.',
  },
  {
    id: 'aniimo-season-wrapup-2026-12-04',
    url: 'https://www.aniimo.com/newslist/detail/100359',
    title: 'Season 1 wrap-up — December 3, read December 4',
    accessedAt: '2026-12-04',
    evidence: 'Complete public text read December 4. Egg Heist closes/settles at December 10 06:30 UTC+8; S1 ends07:00. Named asset, old egg/box pool, rank/talent, Home conversion/order and claimed/unclaimed reward rules. Sim rewards lost; Interlink prior-period rewards mailed; qualified Handbook/Achievement/rank rewards mailed; some existing S1 mail expires. Regional energy and spawned uncaught Prismana retained. Exact extracts in docs/qa/2026-12-04/official-wrapup.txt. No actual account settlement or S2 client access tested; unspecified conversion rates, future exchange dates and unnamed item rules stay unknown.',
  },
  {
    id: 'aniimo-december-fixes-2026-12-04',
    url: 'https://www.aniimo.com/newslist/detail/100275',
    title: 'Known Issues & Fixes — December 2 page, November 27 / December 1 body',
    accessedAt: '2026-12-04',
    evidence: 'Public current text read December 4, retained in docs/qa/2026-12-04/official-fixes.txt. Fewer Sanctum relic guards, shorter Nighttime Gathering turn-in cooldown; Jack/Song of Memory and Dragon’s Vision fixes. November27 Return to Idyll ticket/daily refresh, Agave mutation and survey claim fixes. Announcement scope only, not gameplay tests, exact counts/timers, mutation rates or universal compensation.',
  },
  {
    id: 'aniimo-exp-gates-2026-12-02',
    url: 'https://www.aniimo.com/newslist/detail/100244',
    title: 'October 27 growth and Handbook rules — reread December 2',
    accessedAt: '2026-12-02',
    evidence: 'Browser reread: no weekly Companion Handbook EXP cap; each quest once; weekly quests Monday04:00, season prerequisites and Institute Guide Daily Activity. Dr. Lewis contacts level60+ for assessments; Trailblazer II unlocks Aniimo60–65, III character/Aniimo65–70. No universal daily character EXP cap, fastest farm or guaranteed completion date inferred.',
  },
  {
    id: 'aniimo-affinity-limits-2026-12-02',
    url: 'https://www.aniimo.com/newslist/detail/100298',
    title: 'November 12 update notice, published November 9 — Affinity limits reread December 2',
    accessedAt: '2026-12-02',
    evidence: 'Browser reread confirms each Aniimo has daily and weekly Affinity gain limits, and Party/Home placement as a gain route. Exact caps and reset hours absent from this notice; not Handbook EXP or character EXP limits. No live-client testing.',
  },
  {
    id: 'aniimo-probability-2026-12-02',
    url: 'https://www.aniimo.com/formula-multipliers',
    title: 'Official Pigment, Nurture and lucky probability disclosure — observed December 2',
    accessedAt: '2026-12-02',
    evidence: 'Current public HTML read December 2, no publication/revision date shown. Pigment tables separate current ordinary/Dazzling/Shadow styles and exclude the current style, not all previously unlocked hues. Values rounded by source. Vein Essence direct Flow 3%; eligible successful-capture lucky checks, weekly trigger counts and distinct guarantee thresholds; batch checks stop after lucky/superlucky. Adjacent 480/10500 English labels are not used to infer a universal action count. Full dated extracts in checkpoint-2026-12-02-probability-update.md. Not client tests or a newly dated patch.',
  },
  {
    id: 'aniimo-phase-closeout-2026-12-02',
    url: 'https://www.aniimo.com/newslist/detail/100244',
    title: 'Photo/ecology closeout and Glamour phase 3 — October 27 notice rechecked December 2',
    accessedAt: '2026-12-02',
    evidence: 'Focused reread December 2: photo/ecology phase 3 ends December 4 03:59 per server, Glamour phase 3 begins December 4 04:00 and ends December 11 03:59, Student II. Actual theme/score targets require the panel; no winning outfit or exact threshold invented. Existing event clock handling retained.',
  },
  {
    id: 'aniimo-cube-choice-2026-12-01',
    url: 'https://www.aniimo.com/formula-multipliers',
    title: 'World capture guarantees and Sparkling style disclosure',
    accessedAt: '2026-12-01',
    evidence: 'Rendered official tables read December 1; no publication date displayed. Ultra and Sparkling Cube Guaranteed Success, with a separate scripted-story caveat. World Cube column: Type I–X 9.9% each, Dazzling 1%, Shadow 0%. Egg Heist egg column differs. No selected-style or improved-Potential guarantee inferred. October 27 notice separately rechecked for November 30–December 7 Royalby regions.',
  },
  {
    id: 'aniimo-collectible-scope-2026-12-01',
    url: 'https://www.aniimo.com/newslist/detail/100312',
    title: 'November 23 notice — collectible rate-up and Dark Iris scope',
    accessedAt: '2026-12-01',
    evidence: 'Rendered notice read December 1. Team Mode all difficulties common/prized chest/Umbral collectible rates +100% through December 9 23:59 each server; Dark Iris explicitly added to Team Mode Chaos. No individual probabilities, fixed rooms or complete variant pool supplied. Selection/shop statements retain their existing separately cited developer-feedback evidence.',
  },
  {
    id: 'aniimo-prismana-world-2026-12-01',
    url: 'https://www.aniimo.com/newslist/detail/100244',
    title: 'October 27 update — own-world Prismatic Energy and Prismana Flow',
    accessedAt: '2026-12-01',
    evidence: 'Rendered primary spawning paragraph read December 1. Lucky/superLucky in another world adds own-world energy; after Prismana Flow triggers there via full energy or surge, return to own world and see spawned Prismana on its map. No fixed Nurture count, 6% claim, refresh timer, guaranteed catch or live test inferred from community discussion.',
  },
  {
    id: 'aniimo-co-dev-rules-2026-12-01',
    url: 'https://www.aniimo.com/newslist/detail/100323',
    title: 'An Aniimo Is Born — November 26 Co-Dev contest rules',
    accessedAt: '2026-12-01',
    evidence: 'Read full rendered rules December 1: deadline February14 2027 23:59 UTC+8; template, Facebook/X/Instagram post with two hashtags and Google Form all required. PNG/JPG <=10MB, full body/name/concept, at least two distinct creation-stage records, preserve originals. Eight listed types, originality and no AI/other IP, prior-publication restriction, license and selected-winner consent. Regional eligibility deferred to full terms. No entry submission, design reuse or acceptance test.',
  },
  {
    id: 'aniimo-co-dev-faq-2026-12-01',
    url: 'https://www.aniimo.com/newslist/detail/100322',
    title: 'November 26 Co-Dev FAQ — entries, corrections and traditional art',
    accessedAt: '2026-12-01',
    evidence: 'Rendered FAQ read December 1: no AI or other IP, multiple entries but one award per participant, earlier highly similar design favored, no editing but another submission allowed, photographed/scanned traditional art accepted; required template may have extra art. Eligibility refers to campaign terms; no global eligibility inferred.',
  },
  {
    id: 'aniimo-s2-preview-2026-11-30',
    url: 'https://www.aniimo.com/newslist/detail/100342',
    title: 'S2 Echoes of the Singing Sea — November 27 announcement and linked preview',
    accessedAt: '2026-11-30',
    evidence: 'Read announcement and all five linked reservation-page tabs in background browser November 30. December 10 S2 date; preview names 69 new Aniimo, Tempestra, event-limited Frostwingel/Conchkid/Prismana Malevsera, four regions and three story chapters, new Egg Heist maps/collectibles/challenges, Starfrost Wishes and Starfrost Carols. Promotional present tense is not November 30 live availability. No full roster, skill data, unlock gates, carryover table, event dates or crop formulas established; named rewards are not all registration grants.',
  },
  {
    id: 'aniimo-s2-registration-2026-11-30',
    url: 'https://www.aniimo.com/en/version-reservation?activity_entry_source=official',
    title: 'Official S2 reservation — Event Rules observed November 30',
    accessedAt: '2026-11-30',
    evidence: 'Opened Event Rules in browser. Register November 27 through December 10 14:00 UTC+8; rewards to chosen character after update; individual mail expires after 7 days. No-character users must create and claim by January 21 2027 UTC+8; distribution December 10 19:00 through January 21 14:00 UTC+8, may be delayed. These are global instants, not local server reset times. No account registration or delivery test, precise maintenance end, character transfer rule or item list inferred from separate Second Beta Rewards artwork.',
  },
  {
    id: 'aniimo-s1-closeout-2026-11-30',
    url: 'https://www.aniimo.com/newslist/detail/100312',
    title: 'November 26 update — S1 closeout deadlines rechecked November 30',
    accessedAt: '2026-11-30',
    evidence: 'Reread rendered November 23 notice in browser. Carnival December 1 12:00, Home exchange December 2 03:59, Team Mode specified collectible rates +100% until December 9 23:59 on each server. Gracewing deadline is one global instant December 10 20:00 UTC0 / 16:00 UTC-4 / December 11 04:00 UTC+8. Fantasy Resonance separately ends December 17 03:59 server-local. Source remains announcement, not live-client verification; no prices, stock or guaranteed missing item.',
  },
  {
    id: 'aniimo-part-two-closeout-2026-11-30',
    url: 'https://www.aniimo.com/newslist/detail/100244',
    title: 'Part 2 — final rotation, photo phases and Handbook closeout',
    accessedAt: '2026-11-30',
    evidence: 'Read Vein Abundance and subsequent sections in browser November 30. Four-form November 30 04:00–December 7 03:59 return to respective regions; no explicit replay of every concentrated spawn or repeated weekend counter. Photo/ecology end December 4 03:59 per server; Glamour Star phase3 December 4 04:00–December 11 03:59 per server, StudentII, themes announced on opening, repeated entries but each reward once. Tidal Treasures 14-day cumulative login ends December10 03:59 server-local, no catch-up mechanic established. Companion Handbook December9 23:59 UTC0 /19:59 UTC-4 /December10 07:59 UTC+8 is one global instant; distinguish free/paid editions. No new targets, carryover or current client panels verified.',
  },

  {
    id: 'aniimo-november-27-event-timing',
    url: 'https://www.aniimo.com/newslist/detail/100312',
    title: 'Carnival and Home Shop timing — November 23 notice, rechecked November 27',
    accessedAt: '2026-11-27',
    evidence: 'Read official server-rendered announcement November 27. Carnival and Starlight Echoes start November 27 14:00 and end December 1 12:00 separately on UTC+8/UTC+0/UTC-4 servers, correcting the site’s earlier 10:00. Student I; event-page daily claims are separate from the free Shop > Pack gift and cumulative spending tiers. Home Shop exchange November 27 04:00–December 2 03:59. Dated excerpts retained in checkpoint-2026-11-27-content-maintenance.md; no client access, prices, shop stock or daily gift refresh verified.',
  },
  {
    id: 'aniimo-november-27-photo-ecology',
    url: 'https://www.aniimo.com/newslist/detail/100244',
    title: 'Who’s That Aniimo and ecological phase 3 — October 27 notice, rechecked November 27',
    accessedAt: '2026-11-27',
    evidence: 'Read official server-rendered phase sections November 27. Who’s That Aniimo and Idyll Ecological Investigation phase 3 run November 27 04:00–December 4 03:59 on all three announced fixed server offsets. Photo gate Student II, ecology Student I; existing qualifying album submissions, Sim/Sanctum exclusions and first-only survey points remain in the source. This is a different activity calendar from Prismana Snapshots. No actual phase-3 target roster or in-game entry verified.',
  },
  {
    id: 'aniimo-november-26-announcement-2026-11-25',
    url: 'https://www.aniimo.com/newslist/detail/100312',
    title: 'November 26 Update Notice (published November 23)',
    accessedAt: '2026-11-25',
    evidence: 'Complete rendered announcement read November 25. Planned maintenance, progression/title handoff, starting region/boss levels, Fantasy Resonance, Carnival, Renewal Pigment, Gracewing reset, Dash weeklies, Return to Idyll, Home changes and Team Mode collectible rate-up. Exact scope and separate server/global deadlines recorded in checkpoint-2026-11-25-content-directions.md. Announced changes, not live-client verification; no invented prices, task sequences, routes or catch bonus formula.',
  },
  {
    id: 'aniimo-dev-feedback-2026-11-25',
    url: 'https://x.com/Aniimo_EN/status/2125409675294494977',
    title: 'Official Dev Feedback — November 25',
    accessedAt: '2026-11-25',
    evidence: 'Nine-question article read November 25. Fair PVP retains standardized Held Items with active core/advanced effects while disabling core skill enhancements. Home Comfort converts to Contribution at 3x; solo personal reward track and four-week window. Missing-collectible selection versus random shop box, later reruns do not establish carryover. Park orders expected 1.1.2; Prismana Hypnyto/Ekrim flight level 3 and report Credits 1200 to 1600 are future plans without exact effective version. No client tests.',
  },
  {
    id: 'aniimo-weekly-planning-2026-11-23',
    url: 'https://www.aniimo.com/newslist/detail/100244',
    title: 'Part 2 Holo rewards and late-November event scope — October 27',
    accessedAt: '2026-11-23',
    evidence: 'Reread official October 27 notice through browser November 23. Holo Sim adds Dark/Earth/Lightning stages, Trial first-clear and weekly rewards, and Training Index. Interlink paths keep independent highest stars, manual phase claims, Thursday 04:00 to Monday 03:59 without an explicit timezone in that paragraph. Confirms November 27 photo Student II versus ecology Student I gates, form-matched once-only ecology points and double first-survey points for unrecorded Index targets. Confirms November 30–December 7 four-form return and original regions, not concentrated-spawn replay or repeated first-three-Nurture bonuses. Used for editorial task checklists, not a tested optimal route, automatic lower-tier claims, current Alpha lineup or exact reward quantities.',
  },
  {
    id: 'aniimo-event-planning-2026-11-21',
    url: 'https://www.aniimo.com/newslist/detail/100244',
    title: 'S1 Part 2 announcement — November 23 rotation and November 27 investigation phases',
    accessedAt: '2026-11-21',
    evidence: 'Rendered official announcement read November 21; research recorded in the content-directions checkpoint. Glameep November 23–30 at Crescent Bay/Echoback Landing; four-species rotation November 30–December 7. Photo and ecological phase 3 November 27 04:00–December 4 03:59 per server. Matching forms, existing album photos allowed, own/other/wild accepted, Sim/Sanctum excluded; first ecological target only, double points for first Index unlock. Separate from Snapshots targets. Fantasy Resonance complete quests reward offering recipe, no full quest sequence or ingredients verified.',
  },
  {
    id: 'aniimo-snapshots-dash-2026-11-21',
    url: 'https://www.aniimo.com/newslist/detail/100298',
    title: 'November 12 update notice — Snapshots phase 3 and Redrock schedule',
    accessedAt: '2026-11-21',
    evidence: 'Rendered notice read November 21, published November 9. Snapshots phase 3 November 23 04:00–November 30 03:59 per server; five different regular Sparkling types, Dazzling/Shadow separate. Redrock after November 26 update with no exact hour; multiplayer special track events unavailable. No phase-3 target list, tested routes or optimal team established.',
  },
  {
    id: 'aniimo-late-november-fixes-2026-11-23',
    url: 'https://www.aniimo.com/newslist/detail/100275',
    title: 'Known Issues & Fixes — November 13 and 17 entries (October 29 article)',
    accessedAt: '2026-11-23',
    evidence: 'Rendered rolling log read November 23. Latest dated section November 17: Egg Emperor 200-star seasonal collectible choice reward; weekly-limited shop blind box at Egg Emperor, no price or quantity; Giga-Egg jumping restricted and slight attack knockback, object interference remains a future plan. November 13 Home turn-in/refresh/points and furniture fixes, reissue promised later, no proof of delivery. Thundercloud movement fix differs from still-listed failed transformation and disappearing Party. Known issues include Interlink timers, controller markers, cooldown display, Lunara effects and Astra visibility; Astra also appears in the November 12 fixes, so status is not unambiguous. No live-client tests.',
  },
  {
    id: 'aniimo-november-12-update-2026-11-12',
    url: 'https://www.aniimo.com/newslist/detail/100298',
    title: 'Departure with the Wind: Part 2 - November 12 Update Notice (published November 9)',
    accessedAt: '2026-11-12',
    evidence: 'Rendered official notice read November 12. Maintenance shares one instant across three offsets. Aniimo Dash replaces the earlier Go preview: track dates November 12/19/26, solo all day, multiplayer 18:00-24:00 up to eight (timezone not explicit in that paragraph), shared end instant. Prismana Snapshots begins after the update, separates five regular types from Dazzling/Shadow rewards. Whirlbite limited reset November 12 04:00-November 27 04:00 per server, pre-balance Basic/Prismana eligibility and progression removal. Mobile margins, iOS storage, console and Egg Heist changes are announcements, not client tests. Compensation eligibility wording refers to Season 2 and is not reinterpreted here.',
  },
  {
    id: 'aniimo-official-wiki-jaguaraun-2026-11-09',
    url: 'https://wiki.aniimo.com/item/10007/basic-form/1000',
    title: 'Official Aniimo Wiki - Jaguaraun Basic Form',
    accessedAt: '2026-11-09',
    evidence: 'Basic Info, Combat Skills and Innate Skills read November 9. Lightning, Nova, Break; six attributes, Thunderstorm/Overcharge trait and five skills. No published habitat or mobility values captured; full evolution family unresolved. No acquisition route or gameplay testing inferred.',
  },
  {
    id: 'aniimo-november-2-fixes-2026-11-09',
    url: 'https://www.aniimo.com/newslist/detail/100275',
    title: 'Aniimo S1 Part 2 issue updates - November 2 fixes',
    accessedAt: '2026-11-09',
    evidence: 'October 29 article with dated updates through November 4. November 2 entries cover Whirlbite Prismana collection Topic, High-Speed Cut/Marching Flask distance, distribution, Omega Jeburst interaction range and five Egg Heist issues. Whirlbite Training Reset is promised after a future weekly update, not confirmed delivered. Fix announcements do not prove every current-client reproduction is resolved.',
  },
  {
    id: 'aniimo-mobile-qa-2026-11-08',
    url: 'https://www.aniimo.com/newslist/detail/100230',
    title: 'Aniimo Dev Feedback - Mobile Experience Optimization Special Q&A',
    accessedAt: '2026-11-08',
    evidence: 'October 27 mobile Q&A rendered and read November 8. Separates Part 2 download/verification, named device and scene fixes, target-lock Settings option and Egg physics sampling compensation from future hair, vegetation, face lighting, performance and control-margin plans. Swift Egg talent independently affects movement. No benchmarks, universal storage allowance, deeper menu path or guarantee of current-client resolution.',
  },
  {
    id: 'aniimo-console-qa-2026-11-08',
    url: 'https://www.aniimo.com/newslist/detail/100252',
    title: 'Aniimo Dev Feedback - Console Check-in: What Is Fixed and What Is Next',
    accessedAt: '2026-11-08',
    evidence: 'October 27 console Q&A rendered and read November 8. Names specific stability, loading, menu and controller improvements; Xbox PC DX12 is not a console option. Centered shortcut layout date remains unconfirmed. Wwise vibration, adaptive triggers, PS5 Pro VRS/PSSR and Season 2 account unlink are plans with details pending, not proof of delivery. No measured FPS or console self-unlink procedure verified.',
  },
  {
    id: 'aniimo-prismana-calendar-2026-11-08',
    url: 'https://www.aniimo.com/newslist/detail/100244',
    title: 'Aniimo S1 Part 2 announcement - Prismana rotation',
    accessedAt: '2026-11-08',
    evidence: 'October 27 announcement read November 8. November 2-December 7 Prismana windows name Pouchwisp, Royalby, Jeburst and Glameep and their event areas; Student II. Aniimo Go runs November 12 10:00-December 10 07:59 at each server clock, character level 40, solo/multiplayer racing, three tracks with a new track every two weeks, Avatar Frame and raising resources. Per-track dates are not listed. Fantasy Resonance runs November 20 04:00-December 10 03:59, Student I, Jaguaraun photo/skill/catching quests and exclusive offering recipe after all quests. Separate UTC+8, UTC+0 and UTC-4 offsets. No recipe ingredients, full objective sequence, race route, Basic Form attributes, spawn coordinates or encounter probabilities supplied.',
  },
  ...([['022', 'Royalby'], ['008', 'Pouchwisp'], ['028', 'Jeburst'], ['010', 'Glameep']] as const).map(([number, name]) => ({
    id: `aniimo-official-wiki-${name.toLowerCase()}-2026-11-08`,
    url: `https://wiki.aniimo.com/item/${number}/basic-form/300301`,
    title: `Official Aniimo Wiki - ${name} Basic Form`,
    accessedAt: '2026-11-08',
    evidence: 'Rendered English Basic Form page: identity, artwork, elements, role, six attributes, habitat, visible Pathfinding/Mobility, traits and both Combat/Innate skill tabs. Nova stage matched by artwork in the evolution chart. Family image identities remain unresolved and are excluded from family comparisons. Separate /300301 route namespace; number alone is not an identity. Alternate-form values, precise encounters, growth formulas and live-client behavior are not verified. Glameep healing text omits a time unit after "over 6"; no duration or healing-per-second calculation is inferred.',
  })),
  {
    id: 'aniimo-patch-1-1-3880756-2026-11-05',
    url: 'https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848664643339992',
    title: 'Aniimo Official Patch v1.1.3880756.0 - November 5 fixes and adjustments',
    accessedAt: '2026-11-06',
    evidence: 'Official Steam news API full body read November 6. Published November 5 at 06:24:15 UTC. Lists specific fixes for Giga-Egg wind interaction, PS5 invitations, Storage Box selection after teleport, evolution buttons, Holo Training Ace, Windchaser Stamps, Gravity Pull, controller mail and emote controls, furniture and Nimbi display. Fixes an unintended climbable water column in The Challenge of Fighting Upstream!, not a universal quest route. Adds Steam/Epic self-unlink under Settings > Account Settings and Season Recipes for level 1 facilities. Does not establish cross-save, console self-unlink, purchase transfer, retroactive rewards, recipe yields or live-client reproduction.',
  },
  {
    id: 'aniimo-jaguaraun-delay-2026-11-16',
    url: 'https://x.com/Aniimo_EN/status/2122102376811090146',
    title: 'Official Aniimo November 16 Resonance Fantasia postponement',
    accessedAt: '2026-11-23',
    evidence: 'Official @Aniimo_EN post directly read through browser November 23; displayed November 16 publication date. Explicitly postpones November 20 event to after November 26 update through December 17 03:59 local server time. Raising items promised with details in later in-game mail, not proof of delivery or quantities. Supersedes October 27 event window. Does not provide full quest chain, recipe ingredients or exact opening hour.',
  },
  {
    id: 'aniimo-handbook-orb-2026-11-23',
    url: 'https://www.aniimo.com/newslist/detail/100244',
    title: 'Part 2 Companion Handbook and Prismana Orb rules — October 27',
    accessedAt: '2026-11-23',
    evidence: 'Official webpage read through browser November 23. Focused scope: Standard/Advanced/Collector handbook rewards, Monday 04:00 weekly reset, no weekly EXP cap, season-series prerequisites, Daily Activity EXP, server-specific handbook deadlines and this handbook egg returning through Home in S3. Adjusted existing Orb explicitly requires unlocked Prismana Form and retains Acquired Potential/Mutation/Personality. Separate regional/global item descriptions do not document every unlock condition. No prices, reward-level EXP curve, full egg pools, other species rerun dates or live-client tests established.',
  },
  {
    id: 'aniimo-s1-part-two-2026-10-27',
    url: 'https://steamcommunity.com/games/4126040/announcements/detail/687520329382238609',
    title: 'Aniimo S1 Departure with the Wind Part 2 - October 29 update',
    accessedAt: '2026-11-06',
    evidence: 'Official Steam news API body published October 27 schedules the October 29 update. It names the four Whisperwake areas, 51 new Aniimo, Vein Abundance Student II requirement and November 2-December 7 Prismana rotation for Pouchwisp, Royalby, Jeburst and Glameep. Each server has its own stated fixed UTC offset. Photo rules distinguish form, location and distinct Sparkling Types; no spawn coordinates or precise encounter probability are established. Sparkling Hue and Growth System sections rechecked November 3: individual-specific unlocks, Credits for Hue Swap, duplicate reroll returns 2 Sigil, Legendary Aniipod replacement preserves Acquired Potential and excludes Irisalis/Helion/Lunara, and the adjusted Prismana Orb retains Acquired Potential/Mutation/Personality. This is announcement evidence, not a live-client test.',
  },
  {
    id: 'aniimo-patch-1-1-3857679-2026-10-30',
    url: 'https://steamcommunity.com/games/4126040/announcements/detail/686395063661496366',
    title: 'Aniimo Official Patch v1.1.3857679.0 - October 30 fixes',
    accessedAt: '2026-11-01',
    evidence: 'Official Steam news API lists specific fixes for Waterfall Climb, Touch the mysterious mechanism, Dewple Waterfall Form progression, Gachapus photo recognition, mobile chests, form models, hue switching and Xbox PC settings, plus cutscene audio improvements. It does not establish a universal performance fix or independently verified gameplay behavior.',
  },
  {
    id: 'aniimo-s1-part-two-known-issues-2026-11-01',
    url: 'https://steamcommunity.com/app/4126040/discussions/0/562546073917327130/',
    title: 'Aniimo official S1 Part 2 known issues and fixes - November 1 observation',
    accessedAt: '2026-11-01',
    evidence: 'Developer-pinned thread includes loading hotfix and specific freeze, black-screen, invisible-character and other fixes, alongside retained older Known Issues text. It requests device, region and reproduction evidence through official private support, including aniimo_support@aniimo.com. Duplicate old/new entries do not establish universal resolution or continuing failure. Player comments are not treated as official facts.',
  },
  {
    id: 'aniimo-official-wiki-basic-2026-10-23',
    url: 'https://wiki.aniimo.com/',
    title: 'Official Aniimo Wiki - 86 Basic Form records',
    accessedAt: '2026-10-23',
    evidence: 'Rendered English Basic Form pages checked for all 86 directory entries: identity, artwork, elements, roles, six attributes, skills and their Type/Cost/Power parameters, traits, published habitats and mobility. Alternate forms are linked, not imported. Evolution image identities are resolved only against indexed artwork; six unresolved trees are excluded from family comparisons. Existing local routes are preserved by exact English name, never by changed official number.',
  },
  {
    id: 'aniimo-access-routes-2026-10-23',
    url: 'https://www.aniimo.com/',
    title: 'Aniimo official download routes - October 23 observation',
    accessedAt: '2026-10-23',
    evidence: 'English official website visibly links PC Launcher, Steam 4126040, PS5 concept 10018491, Xbox 9pk8phlcqdf6, Epic aniimo-759396, App Store 6759098797 and Google Play com.x.aniimos. Steam visibly offers the free base game and lists September 15, Windows 10 minimum and 40 GB storage. The international App Store link redirected to the China store home page in this browser; it did not verify app availability. PlayStation navigation timed out. No installation, server uptime, universal regional availability or cross-save test was performed. The older source records retain their original check dates.',
  },
  {
    id: 'aniimo-steam-patch-1-0-3732728-2026-10-15',
    url: 'https://steamcommunity.com/games/4126040/announcements/detail/1846651706678228',
    title: 'Aniimo Official Steam Patch Notes - v1.0.3732728.0',
    accessedAt: '2026-10-16',
    evidence:
      'The official no-downtime resource update introduces a limited Home Season bonus, publishes the third Harvest Gathering schedule and regional Batlock Holmes outfit availability, and fixes documented Egg Heist, Home, controller, interface, loading and console issues. It announces 100 Glimmers for accounts registered before version 1.1 and instructs players to restart the client; the notice does not prove that similar symptoms on every device are resolved.',
  },
  {
    id: 'aniimo-steam-dev-feedback-2026-10-13',
    url: 'https://steamcommunity.com/games/4126040/announcements/detail/1846018067943039',
    title: 'Aniimo Dev Feedback | Oct 13',
    accessedAt: '2026-10-13',
    evidence: 'Developer explanation of Sanctum spawning and non-DPS damage safeguards; spawning, disengagement and aggro reports remain under investigation. Rescue improvements, collectible returns, Chaos changes and the version 1.1 damage refinement are plans, not delivered fixes. Seasonal and fortnightly updates describe intended cadence, not guaranteed release dates.',
  },
  {
    id: 'aniimo-official-wiki-index-2026-08-30',
    url: 'https://wiki.aniimo.com/',
    title: 'Official Aniimo Wiki - Complete Aniimo Index',
    accessedAt: '2026-08-30',
    evidence:
      'The official Aniimo Wiki index payload lists Aniimo numbers, English names, official artwork, descriptions, elements, roles and stages. AniimoDex imports only these explicitly published fields.',
  },
  {
    id: 'aniimo-official-home-2026-08-28',
    url: 'https://www.aniimo.com/',
    title: 'Aniimo Official Website - Global Launch Announced!',
    accessedAt: '2026-09-26',
    evidence:
      'The official website shows a PC launcher download alongside links to PS5, Xbox, Steam, iOS, Google Play and Epic Games Store. It also publishes a live global pre-registration counter (40,135,279 when checked) with four milestone rewards, all of which were already unlocked, plus listed launch benefits. The benefits include four free outfits through story missions, home gameplay and cumulative sign-in. The page does not publish a universal Android release date, a cross-progression statement, or current eligibility and claim deadlines for every launch benefit.',
  },
  {
    id: 'aniimo-steam-4126040',
    url: 'https://store.steampowered.com/app/4126040/Aniimo/',
    title: 'Aniimo on Steam',
    accessedAt: '2026-09-16',
    evidence:
      'Steam lists Aniimo as released, free-to-play and Windows-only, developed and published by Pawprint Studio, with Sep 15, 2026 shown for the US store region checked.',
  },
  {
    id: 'aniimo-steam-update-1-1-2026-09-23',
    url: 'https://store.steampowered.com/news/app/4126040/view/703279756977636272',
    title: 'Aniimo Official Steam Announcement - Version 1.1 Update and Server Maintenance',
    accessedAt: '2026-10-11',
    evidence:
      'The official Steam announcement says September 23 maintenance was followed by a five-minute delayed opening and that servers are live. It lists 500 Glimmers for maintenance, 500 Glimmers for the delayed opening and one Sparkling Cube for known issues, to be sent by in-game mail. It documents reward-claim, Android quest and PC-to-mobile switching issues with workarounds; mobile launch; Irisalis; Holo-Battle Interlink; Egg Heist Chaos Mode; and dated event schedules.',
  },
  {
    id: 'aniimo-steam-launch-faq-2026-09-16',
    url: 'https://steamcommunity.com/app/4126040/discussions/0/563668168527106976/',
    title: 'Aniimo Support - Steam Launch FAQ & Bug Reports',
    accessedAt: '2026-10-11',
    evidence:
      'Developer-pinned FAQ, last edited September 19. It documents Menu > Support / F10 reporting; disabling Steam Input for controller issues; graphics troubleshooting; update prompts; log filenames; beta email-linking conflicts; error107 fixed in 1.0.3551601.0; and a November Steam Deck compatibility plan. The Proton 10.0.0-4 workaround is community-origin advice republished by the developer, not a tested compatibility guarantee. Reading this historical FAQ does not verify live server status or completion of planned fixes.',
  },
  {
    id: 'aniimo-official-support-center',
    url: 'https://fpcs-web.aniimo.com?fpx_app_id=worldx.global.prod&im_entry_source=web_outside',
    title: 'Aniimo Support Center - linked from the official Steam FAQ',
    accessedAt: '2026-10-11',
    evidence:
      'The developer-pinned Steam FAQ links this support destination and aniimo_support@aniimo.com. The URL was checked in the official FAQ; no ticket submission, response time or recovery outcome was tested.',
  },
  {
    id: 'aniimo-steam-patch-1-0-3535596-2026-09-17',
    url: 'https://store.steampowered.com/news/app/4126040/view/515546702262393606',
    title: 'Aniimo Official Steam Patch Notes - v1.0.3535596.0',
    accessedAt: '2026-09-28',
    evidence:
      'The official patch note acknowledges frequent disconnects and reconnections, first-entry Astra visual effects, and lists black-screen troubleshooting: update the graphics driver, switch between DX11 and DX12, and disable DLSS and Frame Generation on the login screen. It also says the closed-beta Bonded Promise Sealed Egg claim entry was temporarily closed until its Innate Potential data issue is fixed.',
  },
  {
    id: 'aniimo-steam-patch-1-0-3544783-2026-09-18',
    url: 'https://store.steampowered.com/news/app/4126040/view/515546702262280489',
    title: 'Aniimo Official Steam Patch Notes - v1.0.3544783.0',
    accessedAt: '2026-09-28',
    evidence:
      'The official patch note lists red-screen and certain graphics-card eye-display fixes, plus a temporary red-screen workaround of switching graphics quality to Performance mode. It repeats the black-screen steps: update graphics drivers, switch between DX11 and DX12, and disable DLSS and Frame Generation on the login screen.',
  },
  {
    id: 'aniimo-steam-patch-1-0-3616231-2026-09-29',
    url: 'https://store.steampowered.com/news/app/4126040/view/707783993093785982',
    title: 'Aniimo Official Steam Patch Notes - v1.0.3616231.0',
    accessedAt: '2026-09-30',
    evidence:
      'The official patch note fixes blurry Irisalis model textures after Transmogging to selected styles from the Super Operation: Egg Heist and updates the Legendary Aniipod: Irisalis acquisition notification icon plus the Windchaser\'s Departure showcase video and image to match in-game effects.',
  },
  {
    id: 'aniimo-steam-patch-1-0-3629693-2026-09-30',
    url: 'https://store.steampowered.com/news/app/4126040/view/667252228600365112',
    title: 'Aniimo Official Steam Patch Notes - v1.0.3629693.0',
    accessedAt: '2026-10-04',
    evidence:
      'The official resource update gives 100 Glimmers to eligible pre-1.1 accounts, improves login and scene-switching performance, controller reward claims and Irisalis presets, and fixes documented Aniimo, Egg Heist, quest, Home, interface and console issues. It also adds Erlath to Egg Heist, raises Stellarys Starine drops on Chaos difficulty and reduces Harvest Moon Point requirements.',
  },
  {
    id: 'aniimo-steam-dev-dispatch-1-2026-10-01',
    url: 'https://store.steampowered.com/news/app/4126040/view/667252228600365155',
    title: 'Aniimo Dev Dispatch Vol. 1',
    accessedAt: '2026-10-04',
    evidence:
      'The official developer Q&A addresses Sparkling Hue rerolls and restoring the original Prismana Hue, fixed future Irisalis Potential values and compensation, applying Legendary Aniipods to existing Sparkling Aniimo, mobile lag and overheating work, support response times, and the official Steam/PSN/Xbox relink support-ticket path and required account identifiers.',
  },
  {
    id: 'aniimo-steam-lost-progress-solution-2026-09-18',
    url: 'https://steamcommunity.com/app/4126040/discussions/0/563668239243168357/',
    title: 'Aniimo Support - Solution for the Lost Progress Issue',
    accessedAt: '2026-10-04',
    evidence:
      'The official developer-pinned support post attributes affected account bindings to a data-sync error during a website entity and domain migration. It separates players who created a new character, those who did not, and cases caused by selecting another server region; it states a 72-hour survey-processing target and requests UID, login email, log file and server region when recovery is still needed.',
  },
  {
    id: 'aniimo-playstation-10018491',
    url: 'https://store.playstation.com/concept/10018491',
    title: 'Aniimo on PlayStation Store',
    accessedAt: '2026-09-14',
    evidence:
      'The PlayStation Store states that Aniimo launches as a free-to-play title on September 16, 2026 at 10:00 UTC+8 and describes catching, Twine, open-world exploration and real-time challenges.',
  },
  {
    id: 'aniimo-xbox-9pk8phlcqdf6',
    url: 'https://www.xbox.com/en-US/games/store/aniimo/9pk8phlcqdf6',
    title: 'Aniimo on Xbox',
    accessedAt: '2026-09-16',
    evidence:
      'The Xbox product page lists the free base game at zero price for PC and Xbox Series X|S, with purchase and fulfillment actions available.',
  },
  {
    id: 'aniimo-app-store-6759098797',
    url: 'https://apps.apple.com/us/app/aniimo/id6759098797',
    title: 'Aniimo on the Apple App Store',
    accessedAt: '2026-09-15',
    evidence:
      'The official Aniimo App Store listing shows September 23, 2026 for iPhone and iPad in the storefronts checked. This date does not confirm the Android release date.',
  },
  {
    id: 'aniimo-app-store-cn-6768584375',
    url: 'https://apps.apple.com/cn/app/%E4%BC%8A%E8%8E%AB/id6768584375',
    title: '伊莫 on the China App Store',
    accessedAt: '2026-09-26',
    evidence:
      'The China App Store lists 伊莫 as a free iPhone and iPad app with in-app purchases, version 1.0.4, a 3.7 GB listing size, and iOS 15.0 or later. This confirms China storefront availability only and does not establish availability in every country.',
  },
  {
    id: 'aniimo-epic-759396',
    url: 'https://store.epicgames.com/p/aniimo-759396',
    title: 'Aniimo on the Epic Games Store',
    accessedAt: '2026-09-16',
    evidence:
      'The Epic Games Store publishes the Windows minimum and recommended CPU, memory, GPU, DirectX and storage requirements for Aniimo.',
  },
  {
    id: 'aniimo-google-play',
    url: 'https://play.google.com/store/apps/details?id=com.x.aniimos',
    title: 'Aniimo on Google Play',
    accessedAt: '2026-09-26',
    evidence:
      'The official US Google Play listing for Aniimo (package com.x.aniimos) showed an Install action when checked on September 22, 2026, after listing an update dated September 21. It is published by Pawprint Studio as a role-playing game with in-app purchases. Availability can still vary by country, account and compatible device, so this check does not establish a simultaneous worldwide Android release.',
  },
  {
    id: 'aniimo-official-probabilities-2026-09-16',
    url: 'https://www.aniimo.com/zh-tw/formula-multipliers',
    title: 'Aniimo Official Probability Disclosure - historical September snapshot',
    accessedAt: '2026-09-18',
    evidence:
      'The official disclosure publishes the three catch scenarios (outside battle, in battle and defeated target), the region-stage base rate table for evolution stages 1-3, the level-difference, cube, HP, backstrike and special-status coefficients, the min/max status stacking rule, the two-square-root resolution for a standard cube on a normal target, and additional drop and sparkling-style tables. It also states that the base rate is decided by each Aniimo template and is not derived from level, which means per-species template rates are not published.',
  },
  {
    id: 'aniimo-official-catch-disclosure-2026-10-27',
    url: 'https://www.aniimo.com/zh-tw/formula-multipliers',
    title: 'Aniimo Official Probability Disclosure - October 27 observation',
    accessedAt: '2026-10-27',
    evidence:
      'The rendered disclosure separates outside-battle, in-battle and boss formulas. Bosses use 6% times cube coefficient. It lists five region rows, nine cube entries, level and discrete HP factors, and backstrike at 1.5 excluding the big white ball. It describes minimum/maximum status selection but does not list individual status numbers. Scripted encounters may force success or failure. This is an observation date, not a published revision date; the September snapshot is retained separately.',
  },
  {
    id: 'aniimo-official-sparkling-disclosure-2026-10-27',
    url: 'https://www.aniimo.com/zh-tw/formula-multipliers',
    title: 'Aniimo Official Sparkling Style Disclosure - October 27 observation',
    accessedAt: '2026-10-27',
    evidence:
      'The current rendered Sparkling table lists types I-X at 9.9% each (99% combined). For a Sparkling Cube on an Egg Heist egg, Dazzling is 0% and Shadow is 1%; for a world target or a non-Egg-Heist egg, Dazzling is 1% and Shadow is 0%. These are item-and-method-specific style outcomes, not species, hatch or stat probabilities. Observation date, not a publication date.',
  },
  {
    id: 'aniimo-type-chart-community-2026-09',
    url: 'https://aniimobook.app/type-chart/',
    title: 'Aniimo Type Chart (community-compiled) - The Aniimo Book',
    kind: 'community',
    accessedAt: '2026-09-18',
    evidence:
      'A community-compiled 9x9 element matchup chart using 1.6x super effective, 1x neutral and 0.625x resisted values, with no immunities and same-type resisted except Dark versus Dark. Cross-checked on 2026-09-18 against aniimotools.dev and games.gg: the multiplier values and most matchups agree, but a small number of cells (for example Ice versus Wind) still differ between community sources.',
  },
];

export const sourceById = new Map(sources.map((source) => [source.id, source]));
