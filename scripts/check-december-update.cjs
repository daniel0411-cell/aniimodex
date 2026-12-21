const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
const state={exports:{}};
new Function('module','exports',ts.transpileModule(fs.readFileSync('data/event-deadlines.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText)(state,state.exports);
const {eventDeadlines:items,deadlineEnd,deadlineStatus,deadlineClock,orderedDeadlines}=state.exports;
const get=id=>items.find(e=>e.id===id);
// Server noon is a different instant on each server. A global cutoff is not.
assert.equal(deadlineEnd(get('carnival'),8),Date.parse('2026-12-01T04:00Z'));
assert.equal(deadlineEnd(get('carnival'),0),Date.parse('2026-12-01T12:00Z'));
assert.equal(deadlineEnd(get('carnival'),-4),Date.parse('2026-12-01T16:00Z'));
for(const offset of [8,0,-4]) {
 for(const id of ['egg','sim','handbook','registration','gracewing']) assert.equal(deadlineEnd(get(id),offset),deadlineEnd(get(id),8));
 for(const item of items) {
  const end=deadlineEnd(item,offset);
  assert.equal(deadlineStatus(item,offset,end),'ended');
  assert.notEqual(deadlineStatus(item,offset,end-1),'ended');
  assert.equal(deadlineStatus(item,offset,NaN),'unknown');
 }
 assert.equal(deadlineStatus(get('glamour'),offset,Date.parse('2026-12-01T00:00Z')),'upcoming');
}
assert.equal(deadlineEnd(get('home'),8),Date.parse('2026-12-01T20:00Z'));
assert.equal(deadlineClock(get('registration'),-4),'2026-12-10 02:00');
assert.equal(deadlineClock(get('handbook'),0),'2026-12-09 23:00');
assert.equal(deadlineClock(get('egg'),8),'2026-12-10 06:30');
assert.equal(deadlineClock(get('egg'),-4),'2026-12-09 18:30');
assert.equal(deadlineEnd(get('sim'),8),deadlineEnd(get('handbook'),8));
assert.equal(deadlineEnd(get('handbook'),8)-deadlineEnd(get('egg'),8),30*60*1000);
assert.equal(deadlineClock(get('gracewing'),-4),'2026-12-10 16:00');
const during=Date.parse('2026-12-01T06:00Z');
assert.equal(deadlineStatus(get('carnival'),8,during),'ended');
assert.equal(deadlineStatus(get('carnival'),0,during),'before-end');
assert.equal(orderedDeadlines(8,during)[0].id,'home');
assert(orderedDeadlines(8,during).at(-1).id==='carnival');
assert(items.every(e=>deadlineStatus(e,8,Date.parse('2027-04-01T00:00Z'))==='ended'));
assert.equal(deadlineStatus(get('vein-abundance'),8,Date.parse('2026-12-12T00:00Z')),'before-end');
assert.equal(deadlineStatus(get('tempestra'),8,Date.parse('2026-12-12T00:00Z')),'upcoming');
assert.equal(deadlineStatus(get('tempestra'),8,Date.parse('2026-12-18T03:00Z')),'before-end');
assert.equal(deadlineStatus(get('guess-that-aniimo'),8,Date.parse('2026-12-24T12:00Z')),'before-end');
assert.equal(deadlineClock(get('starfrost-invitation'),0),'2027-01-20 23:59');
assert.equal(deadlineClock(get('starfrost-invitation'),-4),'2027-01-20 19:59');
// Accept useful content only when all three localized exported routes exist.
for(const locale of ['en','zh-Hans','zh-Hant']) {
 const read=slug=>fs.readFileSync(`out/${locale}/${slug?`guide/${slug}/`:''}index.html`,'utf8');
 for(const slug of ['aniimo-forms-explained','aniimo-prismana-event-tracker','aniimo-co-dev-contest']) {
  const html=read(slug);
  const plain=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
  assert(html.includes(slug === 'aniimo-co-dev-contest' ? '"dateModified":"2026-12-01"' : slug === 'aniimo-prismana-event-tracker' ? '"dateModified":"2026-12-21"' : '"dateModified":"2026-12-09"'));
  for(const m of plain.matchAll(/href="(\/[^"]+)"/g)) {
   const [path,hash]=m[1].split('#');
   if(!path.startsWith(`/${locale}/guide/`)||path.includes('?')) continue;
   const target=fs.readFileSync(`out${path.replace(/\/$/,'')}/index.html`,'utf8');
   if(hash) assert(target.includes(`id="${hash}"`),`Broken anchor ${m[1]}`);
  }
 }
 const pigment=read('aniimo-prismana-potential-breeding-guide');
 const egg=read('aniimo-egg-heist').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
 const archive=egg.match(/<details id="patch-history"[^>]*>([\s\S]*?)<\/details>/);
 assert(archive,`${locale}: dated history needs a native disclosure`);
 assert(!archive[0].match(/^<details[^>]*\bopen(?:\s|=|>)/),`${locale}: history should start collapsed`);
 assert(archive[1].includes('Erlath')&&archive[1].includes('100298'),`${locale}: historical evidence lost`);
 const headings=[...egg.slice(0,egg.indexOf('<details id="patch-history"')).matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m=>m[1]);
 for(let i=1;i<=5;i++) assert(headings[i-1]?.startsWith(`${i}.`),`${locale}: Egg Heist task order ${i}`);
 assert(egg.includes('href="#patch-history"'),`${locale}: archive navigation missing`);
 for(const term of ['100359','2026-12-10 06:30','Rookie Egg Hunter III','Rising Egg Scout III','Pro Egg Snatcher IV','Honeyglow Starine']) assert(egg.includes(term),`${locale}: missing carryover ${term}`);
 const budget=read('is-aniimo-free-to-play').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
 assert(budget.includes('2026-12-10 07:00')&&!budget.includes('2026-12-10 07:59'),`${locale}: conflicting Handbook closure`);
 assert(budget.includes('1:2000')&&budget.includes('100359'));
 const holo=read('aniimo-holo-battle-interlink').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
 assert(holo.includes(locale==='en'?'no longer':'不再')&&holo.includes(locale==='en'?'mailed':'邮件')||locale==='zh-Hant'&&holo.includes('郵件'));
 const growth=read('aniimo-version-1-1-update').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
 for(const term of ['Handbook','Affinity','Trailblazer II','Trailblazer III','100244','100298']) assert(growth.includes(term));
 for(const [slug,html] of [['aniimo-egg-heist',egg],['aniimo-version-1-1-update',growth]]) {
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,`${locale}/${slug}: duplicate anchor`);
  for(const m of html.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(m[1]),`${locale}/${slug}: broken outline anchor`);
 }
 for(const value of ['10.99%', '9.95%', '0.55%', '0.50%', '0.00%', 'Renewal Pigment']) assert(pigment.includes(value));
 const forms=read('aniimo-forms-explained');
 for(const value of ['3%', '0.20%', '0.10%', '0.05%', '1,000', '3,000']) assert(forms.includes(value));
 assert(forms.includes('id="prismana-troubleshooting"')&&forms.includes('Prismana Flow'));
 const contest=read('aniimo-co-dev-contest');
 for(const term of ['#AnAniimoIsBorn','10 MB','2027-02-14 23:59','2027-02-14 15:59','2027-02-14 11:59','100323','100322']) assert(contest.includes(term),`${locale}: missing ${term}`);
 assert(!contest.includes('property="og:image"'),'Do not use unrelated art for a new guide');
 const tracker=read('aniimo-prismana-event-tracker');
 for(const item of items) assert(tracker.includes(`data-deadline="${item.id}"`));
 assert(read('').includes('id="home-deadlines"'));
 assert(read('').includes(`/${locale}/guide/aniimo-co-dev-contest/`));
 const hub=fs.readFileSync(`out/${locale}/guide/index.html`,'utf8');
 assert(hub.includes(`/${locale}/guide/aniimo-co-dev-contest/`));
}
console.log('PASS: local/global clock boundaries, inclusive final minute, next deadline, expiry, and 3-locale content/routes/anchors.');
