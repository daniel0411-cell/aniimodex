# Checkpoint 2026-12-31 — Spam Update & Core Update Content Quality Overhaul

## Scope
Executed the approved 5-pillar site-wide quality and architectural overhaul following the December 25–31 GSC impression drop diagnosis (confirmed via GSC Manual Actions check = 0 issues and Google Trends Worldwide `aniimo` demand parity):

1. **Index & Multilingual Purification (`lib/index-policy.ts`, `app/sitemap.ts`)**:
   - Reduced indexable URLs from **508** to **206** with **100% parity** between `index: true` pages and `out/sitemap.xml` (`206 == 206`), and **0 `hreflang -> noindex` conflicts**.
   - Set untranslated Chinese Dex detail pages (`/zh-Hans/dex/[number]/` and `/zh-Hant/dex/[number]/`, where descriptions/traits/skills remain raw English), archived historical Wiki records (`archived: true`), incomplete English Dex stubs, `/elements/*` filter lists, `/privacy/`, `/terms/`, `/guide/how-we-verify/`, and 8 expired/overlapping guides to `noindex, follow` without removing routes or breaking internal links.
2. **Programmatic Information Gain on Dex & Tools (`lib/dex-insights.ts`, `components/dex/DexInsightsPanel.tsx`)**:
   - Added computed Base Stat Total (BST), dataset rank/percentile across 94 verified Basic Form records, per-stat comparison bars against role averages, community matchup weaknesses/resistances/offensive advantages, and detected kit mechanic tags to Dex detail pages.
   - Added tactical 3-locale `dexReadingNotes` for `083` (`Besauce`), `wiki-1000-10006` (`Hypnyto`), `wiki-300301-111` (`Ekrim`), and `wiki-1000-10004` (`Hoptail`).
   - Added SSR data-driven benchmark and multi-mobility reference tables to `/tools/team-builder/` and `/tools/twine/`.
3. **Core Guide De-Stitching & S2 Single-Truth Refactoring**:
   - Rewrote `aniimo-platforms`, `aniimo-egg-heist`, `aniimo-launch-checklist-known-issues`, and `aniimo-forms-explained` so current Season 2 (v1.2) rules lead cleanly and historical Season 1 patch layers collapse into `<details id="patch-history">`.
   - Active visible H2 headings dropped from `33 -> 6` (`known-issues`), `15 -> 6` (`platforms`), and `49 -> 18` (`forms-explained`).
4. **Boilerplate & Schema Cleanup**:
   - Trimmed repetitive `SnapshotNotice` disclaimer blocks, removed raw `source.evidence` developer dumps from `how-we-verify` (`51,470 -> 11,220` chars), and removed deprecated `FAQPage` JSON-LD across guides, `/evolutions/`, and `/locations/`.
   - Fixed homepage SSR `91 -> 94` entry count mismatch and `EventDeadlines` compact SSR anchor so expired early-December deadlines no longer render on the homepage static export.

## Evidence & Validation
- `npm run build` (`next build` 516/516 static pages, `sitemap:images` 87 URLs, `images:check` 93 records / 315 Dex pages, `content:december` + `check-season-lookup.cjs`): **PASS**.
- `npm run seo:audit`: **PASS** (`507 built pages, 206 indexable pages == 206 sitemap URLs, 0 hreflang->noindex conflicts, 0 FAQPage JSON-LD`).
- `npm run data:audit`, `check-content-quality.cjs`, `check-dex-reading-notes.cjs`, `check-guide-consolidation.cjs`, `check-advertising.cjs`, `git diff --check`: **PASS**.

## Remaining Gaps & Next Cycle Rules
- Non-English Dex detail pages remain `noindex, follow` until creature descriptions, traits, and skill texts receive complete human-grade Chinese localization (can then be whitelisted per entry in `LOCALIZED_DEX_WHITELIST`).
- Maintain a calm, high-signal publishing cadence: avoid mass `updatedAt` bumps or creating thin URLs; wait 2–4 weeks for Google recrawl and quality classifier re-evaluation.
