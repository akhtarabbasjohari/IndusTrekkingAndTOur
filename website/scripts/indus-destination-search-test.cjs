const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module'),ts=require('typescript');
const root=path.resolve(__dirname,'..'),resolve=Module._resolveFilename;
Module._resolveFilename=function(n,...a){return resolve.call(this,n.startsWith('@/')?path.join(root,'src',n.slice(2)):n,...a)};
require.extensions['.ts']=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText,f);
const {adventures}=require('../src/content/indus-adventures.ts');
const {buildCatalogue}=require('../src/lib/cms/adventure-catalog-model.ts');
const {destinationSearchContent,destinationSearchSchema}=require('../src/lib/cms/destination-search-content.ts');
const {destinationSeoPolicy}=require('../src/lib/cms/destination-seo-policy.ts');
const entries=buildCatalogue(Object.fromEntries(adventures.map(t=>[`/${t.kind}/${t.slug}`,{}])),adventures,()=>undefined),origin=new URL('https://example.com');
for(const e of entries){const before=JSON.stringify(e),c=destinationSearchContent(e),p=destinationSeoPolicy(e,{},origin),g=destinationSearchSchema(origin,e,p,c)['@graph'];assert.ok(c.metadata.title&&c.metadata.description);assert.ok(c.answers.every(a=>a.question&&a.answer));const page=g.find(n=>n['@type']==='WebPage'),trip=g.find(n=>n['@type']==='TouristTrip');assert.equal(page.description,e.trip.subtitle);assert.equal(trip.mainEntityOfPage['@id'],page['@id']);assert.equal(destinationSearchSchema(origin,e,{...p,index:false},c),undefined);assert.equal(destinationSearchSchema(origin,e,{...p,canonical:'/other'},c),undefined);assert.equal(JSON.stringify(e),before);}
const e=entries.find(e=>e.trip.slug==='k2-base-camp-trek');const invalid=destinationSearchContent({...e,fields:{...e.fields,itinerary:'invalid'}});assert.equal(invalid.itinerary,undefined);assert.match(invalid.answers[0].answer,/not currently available/);
console.log(`PASS: ${entries.length} fixture projections, identity, canonical restrictions, invalid itinerary and no mutation`);
