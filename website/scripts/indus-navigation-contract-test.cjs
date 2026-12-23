'use strict';
// Read-only source-level checks for navigation only; no build, CMS or network.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const test=(name,fn)=>{fn();console.log('PASS '+name)};
const publicRoot='src/app/(public)';
function loadPolicy(){const output=ts.transpileModule(read('src/lib/indus-performance-policy.ts'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;const mod={exports:{}};new Function('module','exports',output)(mod,mod.exports);return mod.exports;}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
test('shared header and footer mounted only in public layout',()=>{
 const layout=read(publicRoot+'/layout.tsx');assert.match(layout,/<Header\s*\/>/);assert.match(layout,/<SiteFooter\s*\/>/);assert.match(layout,/\{children\}/);
 for(const p of walk(path.join(root,publicRoot)).filter(p=>p.endsWith('page.tsx')))assert(!/<(?:Header|SiteFooter)\s*\/>/.test(fs.readFileSync(p,'utf8')),p);
 for(const p of ['src/components/inside/InsidePages.tsx','src/components/adventure-detail/CommercialAdventurePage.tsx','src/components/journal/ImmersiveArticle.tsx'])assert(!/<(?:Header|SiteFooter)\s*\/>/.test(read(p)),p);
 for(const p of ['src/app/newsletter/page.tsx','src/app/sitemap/page.tsx','src/app/destinations/compare/page.tsx','src/app/blogs/preview/[slug]/page.tsx'])assert(fs.existsSync(path.join(root,p)),p);
});
test('native Next Link navigation and retained Suspense boundaries',()=>{
 const link=read('src/components/performance/NavigationLink.tsx');
 assert.match(link,/import NextLink from ["']next\/link["']/);assert.match(link,/<NextLink \{\.\.\.props\}/);assert.match(link,/prefetch=\{false\}/);assert.match(link,/data-indus-navigation-link="true"/);assert(!/router\.push\(|preventDefault\(|history\./.test(link));
 const viewport=read('src/components/performance/ViewportResources.tsx');assert.match(viewport,/\[data-indus-navigation-link\]/);assert.match(read('src/app/layout.tsx'),/<ViewportResources\s*\/>/);
 for(const route of ['trekking/[slug]','expeditions/[slug]','climbing/[slug]','journeys/[slug]','destinations/[kind]/[slug]','[...slug]'])assert.match(read(publicRoot+'/'+route+'/page.tsx'),/<(?:Suspense|IndusRouteSuspense)\s+fallback=\{null\}>/);
});
test('prefetch stays bounded, public-only and off on constrained networks',()=>{
 const p=loadPolicy(),base='https://industrekking.com/';
 for(const good of ['/trekking','/destinations/trekking/k2-base-camp-trek','/guest-reviews','/destinations/compare','/saved-adventures'])assert.equal(p.navigationCandidate(good,base),good);
 for(const bad of ['/admin','/api/enquiry','/journeys/custom','/journeys/custom?trip=K2','/newsletter','/blogs/preview/story','/trekking?x=1','/trekking#route','https://other.example/trekking','/'])assert.equal(p.navigationCandidate(bad,base),null);
 assert(!p.allowSpeculation({saveData:true}));assert(!p.allowSpeculation({effectiveType:'3g'}));assert(p.allowSpeculation({effectiveType:'4g'}));
 const reserve=p.createPrefetchBudget();assert(reserve('/a',0));assert(!reserve('/a',1));assert(reserve('/b',2));assert(reserve('/c',3));assert(reserve('/d',4));assert(!reserve('/e',5));assert(reserve('/e',30005));assert(!reserve('/a',30006));assert(reserve('/a',60001));
 const v=read('src/components/performance/ViewportResources.tsx');assert.match(v,/process\.env\.NODE_ENV === 'production'/);assert.match(v,/budget\(path, Date\.now\(\)\)|budget\(path,Date\.now\(\)\)/);assert.match(v,/stopWarm/);assert.match(v,/removeEventListener\('pointerdown'/);
});
test('category and destination fetches are parallel; publishing retains existing tags',()=>{
 for(const k of ['trekking','expeditions','climbing','journeys']){
  const s=read(publicRoot+'/'+k+'/page.tsx');assert.match(s,/Promise\.all\(\[editablePage/);assert.ok(s.includes('categoryHero("'+k+'-hero")'));assert.ok(s.includes('categoryHero("'+k+'-hero"),getPublishedCards("'+k+'")])'));assert.match(s,/catalog=\{catalog\}/);
 }
 assert.match(read(publicRoot+'/destinations/page.tsx'),/Promise\.all\(\[readPublished\('destinations'\),editablePage/);
 assert.match(read('src/lib/cms/content.ts'),/revalidate:60,tags:/);
 const webhook=read('src/app/api/revalidate-home/route.ts');assert.match(webhook,/revalidateTag\('indus-public-content',\{expire:0\}\)/);assert.match(webhook,/revalidatePath\('\/', 'layout'\)/);
});
test('moved pages preserve local CSS targets and itinerary routes',()=>{
 for(const file of walk(path.join(root,'src')).filter(f=>/\.tsx?$/.test(f))) {
  const source=fs.readFileSync(file,'utf8');
  for(const m of source.matchAll(/from\s+['"](@\/app\/[^'"]+\.css)['"]/g))assert(fs.existsSync(path.join(root,'src',m[1].slice(2))),file+' '+m[1]);
 }
 for(const k of ['trekking','expeditions','climbing','journeys','destinations/[kind]']){
  const s=read(publicRoot+'/'+k+'/[slug]/itinerary/route.ts');assert.match(s,/redirectItinerary/);
 }
});
console.log('5 NAVIGATION CONTRACT CHECKS PASSED');
