const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
(async()=>{
 const guides=JSON.parse(read('website/src/content/indus-essential-guides.json'));
 const {featureRegistry}=await import(pathToFileURL(path.join(root,'admin/lib/feature-registry.js')).href);
 const sitemap=read('website/src/lib/cms/sitemap-registry.ts');
 const registry=read('website/src/lib/indus-page-data.ts');
 const renderer=read('website/src/components/inside/InsidePages.tsx');
 const editor=read('admin/lib/workspace-engine.js');
 const expected=['pakistan-visa-entry-guide','best-time-to-visit-pakistan','permits-trekking-regulations','fitness-altitude-preparation','packing-equipment-guide','getting-here-around','travel-safety-faqs'];
 assert.deepEqual(guides.map(g=>g.slug).sort(),expected.sort());
 assert.equal(new Set(guides.map(g=>g.defaults.heading)).size,7);
 assert.equal(new Set(guides.map(g=>g.defaults.description)).size,7);
 const ids=new Set();
 for(const g of guides){
  const f=featureRegistry.find(f=>f.slug===g.featureSlug);
  assert(f&&f.pageContent&&f.group==='Travel Information');
  assert.deepEqual(f.defaults,g.defaults);
  const m=editor.match(new RegExp('"'+g.featureSlug+'":"([a-f0-9-]{36})"'));
  assert(m,'Missing singleton ID: '+g.featureSlug);
  assert(!ids.has(m[1]));ids.add(m[1]);
  assert(sitemap.includes("'/travel-essentials/"+g.slug+"'"));
  assert(registry.includes('"/travel-essentials/'+g.slug+'"'));
  assert(g.sections>=5&&g.faqs>=3);
  for(let i=1;i<=g.sections;i++){
   assert(g.defaults['section'+i+'Heading'].length>8);
   assert(g.defaults['section'+i+'Body'].split(/\s+/).length>=30);
  }
  for(let i=1;i<=g.faqs;i++){
   assert(g.defaults['faq'+i+'Question'].endsWith('?'));
   assert(g.defaults['faq'+i+'Answer'].length>30);
  }
  assert(g.references.length>=3&&new Set(g.references.map(r=>r.url)).size===g.references.length);
  for(const r of g.references)assert(new URL(r.url).protocol==='https:');
  for(const r of g.related){
   assert(r.path.startsWith('/')&&!r.path.startsWith('//'));
   assert(r.path!=='/travel-essentials/'+g.slug);
   assert(sitemap.includes("'"+r.path+"'")||registry.includes('"'+r.path+'"')||r.path==='/destinations/trekking/k2-base-camp-trek');
  }
  console.log('PASS: '+g.slug+' | '+g.sections+' sections, '+g.faqs+' FAQs and matched editable CMS defaults');
 }
 assert(renderer.includes('await editablePage(guide.featureSlug'));
 assert(renderer.includes('if(essentialGuide)return <EssentialGuide'));
 assert(renderer.includes('aria-label="On this page"'));
 assert(renderer.includes('href="/travel-essentials"'));
 console.log('ALL 7 ESSENTIAL GUIDE CONTENT AND CMS CONTRACT TESTS PASSED');
})().catch(e=>{console.error(e);process.exitCode=1;});
