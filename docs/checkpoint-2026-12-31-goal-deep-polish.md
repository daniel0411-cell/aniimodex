# Checkpoint 2026-12-31 — `/goal` Full-Site Deep Content Polish

## Scope
Completed the follow-up `/goal` deep polish across all remaining core indexable guides, top Nova/Gamma Dex entries, and collection/tool hubs:

1. **Remaining 10 Core Guides Refactored (`app/[locale]/guide/[slug]/page.tsx`)**:
   - Unified S2-first layout with collapsed `<details id="patch-history">` S1 historical archive across `aniimo-prismana-event-tracker` (27 -> 7 active H2), `aniimo-rv-homeland-guide` (16 -> 11 H2), `is-aniimo-free-to-play` (18 -> 5 H2), `aniimo-version-1-1-update` (12 -> 5 H2), `aniimo-holo-battle-interlink` (10 -> 5 H2), `aniimo-catching-guide` (14 -> 7 H2), `aniimo-mobile` (11 -> 7 H2), `aniimo-team-composition` (11 -> 5 H2), and `getting-started` (12 -> 5 H2, 0 stale month mentions), preserving every `taskVisuals` `afterHeading` binding and verification anchor.
2. **16 New Verified 3-Locale Dex Tactical Reading Notes (`data/dex-reading-notes.ts`)**:
   - Expanded custom skill/trait synergy notes from 15 to **31** verified Aniimo entries (`+16` high-BST Nova & Gamma standouts: `010` Tubster, `053` Panpanta, `067` Helgon, `075` Minespine, `017` Leafy, `052` Piopiota, `080` Luminelle, `047` Glynsera, `003` Scorchhowl, `009` Cornet, `068` Infergon, `025` Shrubclaw, `026` Geoclaw, `wiki-048` Squashel, `022` Witchin, `082` Erlath), all grounded strictly in published `current-wiki-details.json` parameters.
3. **Hub & Tool Boilerplate Cleanup (`messages/en.json`, `messages/zh-Hans.json`, `messages/zh-Hant.json`)**:
   - Replaced stale October 23 / 86-record batch boilerplate across `/locations/`, `/evolutions/`, `/abilities/`, and `/tools/catch/` with concise, accurate 94-entry provenance copy in all 3 locales.

## Validation
- `npx tsc --noEmit`: **PASS** (0 errors).
- `npm run build` (`516/516` static pages, `sitemap:images` 87 URLs, `images:check`, `content:december`, `check-season-lookup.cjs`): **PASS**.
- `npm run seo:audit`: **PASS** (`507 built pages, 206 indexable pages == 206 sitemap URLs, 0 hreflang->noindex conflicts`).
- `npm run data:audit`, `check-content-quality.cjs`, `check-dex-reading-notes.cjs` (31 entries × 3 locales), `check-guide-consolidation.cjs`, `check-advertising.cjs`, `git diff --check`: **ALL PASS**.

## Remaining Gaps
- Untranslated Chinese Dex detail pages remain `noindex, follow` until full Chinese skill/trait localization is completed and whitelisted in `lib/index-policy.ts` (`LOCALIZED_DEX_WHITELIST`).
