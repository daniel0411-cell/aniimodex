const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const state = { exports: {} };
new Function(
  'module',
  'exports',
  ts.transpileModule(fs.readFileSync('data/season-lookup.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText
)(state, state.exports);
const { seasonLookup, seasonLookupRecords, seasonLookupText } = state.exports;
// Published rank tier boundaries, including top tier and absent/unrecognized values.
for (const [id, target] of [
  ['Rookie Egg Hunter-1', 'Rookie Egg Hunter III'],
  ['Pro Egg Snatcher-4', 'Rookie Egg Hunter III'],
  ['Elite Egg Seeker-1', 'Rising Egg Scout III'],
  ['Expert Egg Raider-5', 'Rising Egg Scout III'],
  ['Egg Heist Master-1', 'Pro Egg Snatcher IV'],
  ['Egg Emperor', 'Pro Egg Snatcher IV'],
])
  assert.equal(seasonLookup('rank', id).result[0], target);
assert.equal(seasonLookupRecords.rank.length, 25);
for (const id of [
  '',
  'unknown',
  'Pro Egg Snatcher-5',
  'Egg Heist Master-6',
  'Rookie Egg Hunter-0',
  'egg-0',
])
  assert.equal(seasonLookup('rank', id), undefined);
for (const kind of ['egg', 'rank', 'home']) {
  assert.equal(seasonLookup(kind, ''), undefined);
  assert.equal(seasonLookup(kind, 'unknown'), undefined);
  const ids = seasonLookupRecords[kind].map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const r of seasonLookupRecords[kind])
    for (const locale of ['en', 'zh-Hans', 'zh-Hant'])
      assert(seasonLookupText(r.label, locale) && seasonLookupText(r.result, locale));
}
// Eggs can gain the named cross-season pool; collectible boxes explicitly cannot.
assert.match(seasonLookup('egg', 'egg-0').result[0], /excluding season exclusives/);
assert.match(seasonLookup('egg', 'box-0').result[0], /does not gain S2 collectibles/);
assert.notEqual(seasonLookup('home', 'seeds').result[0], seasonLookup('home', 'crops').result[0]);
assert.match(seasonLookup('home', 'seeds').result[0], /unspecified rate/);
assert.match(seasonLookup('home', 'production').result[0], /current cycle/);
console.log(
  'PASS: 25 rank choices, tier boundaries, invalid/unknown input, distinct egg/box pools and Home material categories.'
);

// Verify new answers are actually exported in every language, not only in data.
for (const locale of ['en', 'zh-Hans', 'zh-Hant']) {
  const expected = {
    'is-aniimo-free-to-play': ['S1 Exclusive Custom Prismana Egg', 'Vein Essence ×10', 'Sparkling Pigment ×2'],
    'aniimo-prismana-event-tracker': ['Prismana Frostwingel', 'Prismana Malevsera', '2027-03-03'],
    'aniimo-forms-explained': ['Scrubbit', 'Jarfillary', 'Rosy Mirelands', '2027-01-03'],
    'aniimo-catching-guide': ['Tempestra', 'A Legendary Reunion', 'Field Research: Investigate the Anomaly'],
    'aniimo-egg-heist': ['season-lookup-egg', 'season-lookup-rank', 'Mineral Cavern'],
    'aniimo-rv-homeland-guide': ['season-lookup-home', 'Starfrost Trimming'],
    'aniimo-harvest-gathering-farm-guide': ['Frostpine', 'Baby Ginger', 'Candied Ginger'],
    'aniimo-dev-dispatch-roadmap': ['Icewind Coast', 'Flames on the Icy Summit'],
  };
  for (const [slug, terms] of Object.entries(expected)) {
    const html = fs.readFileSync(`out/${locale}/guide/${slug}/index.html`, 'utf8');
    const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
    for (const term of terms) assert(body.includes(term), `${locale}/${slug}: missing ${term}`);
    assert(html.includes(slug === 'is-aniimo-free-to-play' ? '"dateModified":"2026-12-05"' : slug === 'aniimo-catching-guide' ? '"dateModified":"2026-12-13"' : ['aniimo-prismana-event-tracker', 'aniimo-rv-homeland-guide'].includes(slug) ? '"dateModified":"2026-12-21"' : ['aniimo-egg-heist', 'aniimo-forms-explained'].includes(slug) ? '"dateModified":"2026-12-31"' : '"dateModified":"2026-12-09"'), `${locale}/${slug}: modification date`);
    assert(body.includes('100372'), `${locale}/${slug}: preview citation`);
  }
}
console.log('PASS: all eight updated answers rendered in three locales with source and substantive modification date.');
