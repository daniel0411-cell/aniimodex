const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const state = {exports:{}};
new Function('module','exports',ts.transpileModule(fs.readFileSync('data/season-transition.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText)(state,state.exports);
const {seasonTwoInstants,seasonTwoClock,getSeasonTransitionBlocks,applySeasonTransition} = state.exports;
// Global instants must not be treated as three independent server resets.
const expected = {
 registrationEnds:['2026-12-10 14:00','2026-12-10 06:00','2026-12-10 02:00'],
 distributionStarts:['2026-12-10 19:00','2026-12-10 11:00','2026-12-10 07:00'],
 distributionEnds:['2027-01-21 14:00','2027-01-21 06:00','2027-01-21 02:00']
};
for(const [key,times] of Object.entries(expected)) assert.deepEqual([8,0,-4].map(offset=>seasonTwoClock(seasonTwoInstants[key],offset)),times);
assert(Date.parse(seasonTwoInstants.registrationEnds)<Date.parse(seasonTwoInstants.distributionStarts));
const slugs=['aniimo-pre-registration','aniimo-dev-dispatch-roadmap','aniimo-prismana-event-tracker','aniimo-egg-heist','aniimo-rv-homeland-guide','aniimo-harvest-gathering-farm-guide','official-aniimo-dex-status','is-aniimo-free-to-play','aniimo-launch-checklist-known-issues'];
for(const locale of ['en','zh-Hans','zh-Hant']) {
 for(const slug of slugs) {
  const html = fs.readFileSync(`out/${locale}/guide/${slug}/index.html`,'utf8');
  const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(m=>{const value=JSON.parse(m[1]);return value['@graph']||[value];}).find(o=>o['@type']==='Article');
  assert(schema,`${locale}/${slug}: Article missing`);
  assert.equal(schema.dateModified,slug==='aniimo-prismana-event-tracker'?'2026-12-02':slug==='aniimo-egg-heist'?'2026-12-01':'2026-11-30');
  assert(schema.datePublished<'2026-11-30',`${slug}: original publication date lost`);
  assert(html.includes('https://www.aniimo.com/en/version-reservation?activity_entry_source=official'));
  const plain = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
  for(const match of plain.matchAll(/href="(\/[^"?#]+)"/g)) {
   const route=match[1];
   if(route.startsWith(`/${locale}/guide/`)) assert(fs.existsSync(`out${route.replace(/\/$/,'')}/index.html`),`Broken guide link: ${route}`);
  }
 }
 const read=slug=>fs.readFileSync(`out/${locale}/guide/${slug}/index.html`,'utf8');
 const registration=read(slugs[0]);
 for(const values of Object.values(expected)) for(const time of values) assert(registration.includes(time),`${locale}: missing converted deadline ${time}`);
 assert(registration.includes(`task-pre-registration-${locale}-diagram.webp`));
 const guide=applySeasonTransition(locale,slugs[0],{body:[]});
 assert(guide.title.includes('S2'));
 const texts=JSON.stringify(getSeasonTransitionBlocks(locale,'aniimo-egg-heist'));
 assert(texts.includes('200')&&texts.includes('100%'));
 const home=fs.readFileSync(`out/${locale}/index.html`,'utf8');
 assert(home.includes(`/${locale}/guide/aniimo-pre-registration/`));
 assert(home.includes('14:00 UTC+8'));
}
console.log('PASS: S2 global clock conversions, 27 rendered articles, original publication dates, internal routes, localized diagram and homepage registration links.');
