// Read-only tests using the exact checked-in source data and synthetic CMS records.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const ts=require('typescript');
const root=path.resolve(__dirname,'..');
const resolve=Module._resolveFilename;
Module._resolveFilename=function(name,...args){return resolve.call(this,name.startsWith('@/')?path.join(root,'src',name.slice(2)):name,...args);};
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText,file);
const {adventures}=require('../src/content/indus-adventures.ts');
const {buildCatalogue,historicalAdventurePath}=require('../src/lib/cms/adventure-catalog-model.ts');
const {itineraryContent,adventureItineraryMetadata,adventurePath,itineraryAnchor}=require('../src/lib/cms/itinerary-seo-model.ts');
const {destinationSeoPolicy}=require('../src/lib/cms/destination-seo-policy.ts');
const {destinationPath,destinationLink}=require('../src/lib/cms/destination-path.ts');
const {adventureKeywords,fixedKeywordMetadata}=require('../src/lib/cms/keyword-seo.ts');
const {staticSitemapPaths}=require('../src/lib/cms/sitemap-registry.ts');
const {crawlingAllowed}=require('../src/lib/cms/indexing-policy.ts');
const {publishedItineraries}=require('../src/content/indus-itineraries.ts');
const origin=new URL('https://example.com');
const rows=Object.fromEntries(adventures.map(t=>[`/${t.kind}/${t.slug}`,{}]));
const catalogue=(r)=>buildCatalogue(r,adventures,()=>undefined);
const entries=catalogue(rows);
let passed=0;function test(name,fn){fn();passed++;console.log('PASS:',name);}
const get=(slug)=>entries.find(e=>e.trip.slug===slug);
const k2=get('k2-base-camp-trek'),snow=get('snow-lake-hispar-la-trek');
test('45 original records, 44 unique fixture entries',()=>{assert.equal(adventures.length,45);assert.equal(entries.length,44);});
test('Nameless legacy examples are identical',()=>assert.deepEqual(publishedItineraries['nameless-tower'],publishedItineraries['trango-nameless-tower']));
test('Duplicate alias removed from public fixture catalogue',()=>assert.equal(get('trango-nameless-tower'),undefined));
test('Historical alias points to preferred published page',()=>assert.equal(historicalAdventurePath(entries,'climbing','trango-nameless-tower'),'/climbing/nameless-tower'));
test('Keep alias when preferred destination is not published',()=>assert.ok(catalogue({...rows,'/climbing/nameless-tower':{visible:false}}).some(e=>e.trip.slug==='trango-nameless-tower')));
test('Keep separate CMS-specific itinerary until merge is reviewed',()=>assert.ok(catalogue({...rows,'/climbing/trango-nameless-tower':{duration:'Custom schedule'}}).some(e=>e.trip.slug==='trango-nameless-tower')));
test('All 44 unique fixture adventures have itinerary content',()=>assert.equal(entries.filter(itineraryContent).length,44));
test('42 fixture itineraries qualify for itinerary-focused metadata',()=>assert.equal(entries.filter(e=>itineraryContent(e)?.ready).length,42));
test('K2 detailed example contains 21 daily stages and altitude data',()=>{assert.equal(itineraryContent(k2).days.length,21);assert.ok(itineraryContent(k2).elevation.points.length);assert.ok(itineraryContent(k2)?.ready);});
test('Snow Lake qualifies when published; never create missing CMS records',()=>{assert.ok(itineraryContent(snow)?.ready);const copy={...rows};delete copy[adventurePath(snow)];assert.ok(!catalogue(copy).some(e=>e.trip.slug===snow.trip.slug));});
test('Changi Tower and Latok/Ogre have conditional research stages without itinerary-focused metadata',()=>{for(const slug of ['changi-tower','latok-ogre-peaks']){const e=get(slug);assert.ok(itineraryContent(e).stageOnly);assert.equal(itineraryContent(e)?.ready,false);}});
test('CMS itinerary override takes precedence',()=>{const days=itineraryContent(k2).days;const e={...k2,fields:{itinerary:days,duration:'21 days'}};assert.deepEqual(itineraryContent(e).days,days);assert.ok(itineraryContent(e)?.ready);});
test('Invalid CMS itinerary does not silently revive an archived example',()=>assert.equal(itineraryContent({...k2,fields:{itinerary:'unparsed'}}),undefined));
test('Do not promote explicitly rejected itinerary metadata',()=>assert.equal(itineraryContent({...k2,fields:{itinerarySeoApproved:false}})?.ready,false));
test('One parent metadata title targets itinerary search; canonical anchor is navigation only',()=>{assert.match(adventureItineraryMetadata(k2).title,/K2 Base Camp.*Itinerary/);assert.equal(itineraryAnchor(k2),'/destinations'+adventurePath(k2)+'#itinerary');assert.doesNotMatch(adventureItineraryMetadata(get('changi-tower')).title,/Itinerary/);});
test('Sitemap path uniqueness and seven guide URLs',()=>{assert.equal(staticSitemapPaths.length,25);assert.ok(staticSitemapPaths.includes('/guest-reviews'));assert.equal(staticSitemapPaths.filter(p=>p.startsWith('/travel-essentials/')).length,7);const paths=[...staticSitemapPaths,...entries.map(e=>destinationPath(e.trip.kind,e.trip.slug))];assert.equal(new Set(paths).size,paths.length);assert.equal(paths.length,69);assert.ok(paths.every(p=>!p.includes('#')&&!p.endsWith('/itinerary')));});
test('Local and unapproved production crawling remain blocked',()=>{assert.equal(crawlingAllowed('http://localhost:3000','http://localhost:3000',true),false);assert.equal(crawlingAllowed(origin.href,origin.href,false),false);assert.equal(crawlingAllowed(origin.href,origin.href,true),true);});
test('Destination policy migrates old self-canonical and preserves restrictions',()=>{const p=destinationSeoPolicy(k2,{['seo/page'+adventurePath(k2)]:{canonicalAuto:false,canonical:adventurePath(k2)}},origin);assert.equal(p.canonical,'/destinations/trekking/k2-base-camp-trek');assert.ok(p.sitemap);assert.equal(destinationSeoPolicy(k2,{['seo/page'+adventurePath(k2)]:{index:false}},origin).index,false);assert.equal(destinationSeoPolicy(k2,{['seo/page'+p.path]:{sitemap:false}},origin).sitemap,false);assert.equal(destinationSeoPolicy(k2,{['seo/page'+p.path]:{canonicalAuto:false,canonical:'/trekking'}},origin).sitemap,false);assert.equal(destinationLink('/journeys/custom'),'/journeys/custom');assert.equal(destinationLink(adventurePath(k2)),p.path);});
test('Keyword map covers all 43 currently listed destination fixtures, leaving Snow Lake unchanged',()=>{const active=entries.filter(e=>e.trip.slug!=='snow-lake-hispar-la-trek');assert.equal(active.length,43);assert.equal(Object.keys(adventureKeywords).length,43);assert.ok(active.every(e=>adventureKeywords[e.key]));assert.ok(!adventureKeywords[snow.key]);});
test('Destination keyword metadata is distinct and avoids unapproved itinerary claims',()=>{const metas=entries.map(adventureItineraryMetadata);assert.equal(new Set(metas.map(m=>m.title)).size,entries.length);assert.equal(new Set(metas.map(m=>m.description)).size,entries.length);assert.ok(metas.every(m=>m.description.length>50));assert.doesNotMatch(adventureItineraryMetadata({...k2,fields:{itinerarySeoApproved:false}}).title,/Itinerary/);});
test('Changed CMS adventure title is respected instead of applying obsolete legacy keywords',()=>{const edited={...k2,trip:{...k2.trip,title:'Custom Baltoro Trek'},fields:{title:'Custom Baltoro Trek'}};assert.match(adventureItineraryMetadata(edited).title,/Custom Baltoro Trek/);});
const travelGuidePaths=['/travel-guides','/travel-guides/trekking-adventure','/travel-guides/destination-seasonal','/travel-guides/travel-essentials','/travel-guides/safety-preparation'];

test('Fixed keyword map covers original fixed routes; knowledge-centre routes have separate metadata',()=>{
 assert.deepEqual(staticSitemapPaths.filter(p=>p==='/travel-guides'||p.startsWith('/travel-guides/')).sort(),travelGuidePaths.slice().sort());
 for(const path of staticSitemapPaths.filter(p=>p!=='/sitemap'&&!travelGuidePaths.includes(p))){
  const m=fixedKeywordMetadata('seo/page/'+path.slice(1));
  assert.ok(m?.title&&m?.description,path);
 }
 assert.equal(fixedKeywordMetadata('seo/page/journeys/custom'),undefined);
 assert.equal(fixedKeywordMetadata('seo/page/privacy-policy'),undefined);
});
const {homepageSchema,adventureSchema,articleSchema,schemaEligible,serializeSchema,schemaImage}=require('../src/lib/cms/structured-data.ts');
test('Homepage organization and WebSite share stable identity and public logo',()=>{const graph=homepageSchema(origin,'/images/indus-trekking-logo-header.png')['@graph'];assert.equal(graph[1].publisher['@id'],graph[0]['@id']);assert.equal(graph[0].logo.url,'https://example.com/images/indus-trekking-logo-header.png');assert.equal(schemaImage(origin,'https://external.example/logo.png'),undefined);});
test('All published fixture adventure graphs use canonical destination paths and matching breadcrumbs',()=>{for(const e of entries){const policy=destinationSeoPolicy(e,{},origin),graph=adventureSchema(origin,e,policy,itineraryContent(e))['@graph'];const trip=graph.find(n=>n['@type']==='TouristTrip');assert.equal(trip.url,new URL(policy.path,origin).href);assert.equal(graph.find(n=>n['@type']==='BreadcrumbList').itemListElement.at(-1).item,trip.url);assert.equal(trip.provider['@id'],graph[0]['@id']);assert.ok(!('offers' in trip));assert.ok(!('aggregateRating' in trip));}});
test('K2 itinerary graph references existing section and never advertises example as confirmed trip',()=>{const graph=adventureSchema(origin,k2,destinationSeoPolicy(k2,{},origin),itineraryContent(k2))['@graph'];const section=graph.find(n=>n['@type']==='WebPageElement');assert.equal(section['@id'],new URL(itineraryAnchor(k2),origin).href);assert.equal(section.mainEntity.itemListElement.length,21);assert.match(section.mainEntity.name,/Illustrative/);assert.ok(!('itinerary' in graph.find(n=>n['@type']==='TouristTrip')));});
test('Do not promote unapproved itinerary stages or noncanonical/noindex destination schema',()=>{for(const slug of ['changi-tower','latok-ogre-peaks']){const e=get(slug);assert.ok(!adventureSchema(origin,e,destinationSeoPolicy(e,{},origin),itineraryContent(e))['@graph'].some(n=>n['@type']==='WebPageElement'));}const policy=destinationSeoPolicy(k2,{},origin);assert.equal(adventureSchema(origin,k2,{...policy,index:false}),undefined);assert.equal(adventureSchema(origin,k2,{...policy,canonical:'/trekking'}),undefined);assert.equal(schemaEligible({robots:{index:false},alternates:{canonical:'/'}},'/',origin),false);});
test('Published blog graph keeps real byline, dates, absolute image and publisher; drafts excluded',()=>{const story={slug:'test-guide',status:'published',author:'Example Author',publishedAt:'2026-01-01',updatedAt:'invalid',title:'Example guide',excerpt:'Fixture',cover:'/images/indus-trekking-logo.png'};const graph=articleSchema(origin,story)['@graph'];const a=graph.find(n=>n['@type']==='BlogPosting');assert.equal(a.author.name,story.author);assert.equal(a.dateModified,story.publishedAt);assert.equal(a.image[0],'https://example.com/images/indus-trekking-logo.png');assert.equal(a.publisher['@id'],graph[0]['@id']);assert.equal(articleSchema(origin,{...story,status:'draft'}),undefined);});
test('Public page schema is restricted to canonical indexable pages and includes verified organization logo',()=>{const {publicPageSchema}=require('../src/lib/cms/structured-data.ts');const m={title:'Contact Indus',description:'Contact the team',alternates:{canonical:'/contact'}};const g=publicPageSchema(origin,m,'/contact','ContactPage')['@graph'];assert.equal(g[0].logo.url,'https://example.com/images/indus-trekking-logo-header.png');assert.equal(g[1]['@type'],'ContactPage');assert.equal(publicPageSchema(origin,{...m,robots:{index:false}},'/contact'),undefined);assert.equal(publicPageSchema(origin,m,'/faq'),undefined);});
test('JSON-LD serialization safely escapes script closing text',()=>{const value={name:'</script><script>test</script>'};const encoded=serializeSchema(value);assert.ok(!encoded.includes('<'));assert.deepEqual(JSON.parse(encoded),value);});
const {itineraryQuestions,journalAdventureLink}=require('../src/lib/cms/content-seo-model.ts');
const {getAdventureIntelligence}=require('../src/content/indus-adventure-intelligence.ts');
test('All currently scoped fixture destinations have specific itinerary FAQ questions and a contextual guide',()=>{for(const e of entries.filter(e=>e!==snow)){const q=itineraryQuestions(e.trip,itineraryContent(e));assert.ok(q[0].question.includes(e.trip.title));assert.equal(q[1].href,'#itinerary');assert.match(q[1].guide,/^\/travel-essentials\//);}});
test('K2 example and conditional stages do not claim confirmed trip durations',()=>{assert.match(itineraryQuestions(k2.trip,itineraryContent(k2))[0].answer,/illustrative planning example contains 21 listed stages/i);for(const slug of ['changi-tower','latok-ogre-peaks']){const e=get(slug);assert.match(itineraryQuestions(e.trip,itineraryContent(e))[0].answer,/not a fixed trip duration/);}assert.match(itineraryQuestions(k2.trip,undefined)[0].answer,/not currently available/);});
test('Journal links resolve only to published catalogue records and never resurrect Snow Lake',()=>{assert.equal(journalAdventureLink('k2-base-camp-journey-guide',entries).href,'/destinations/trekking/k2-base-camp-trek');assert.equal(journalAdventureLink('k2-base-camp-journey-guide',[]),undefined);assert.equal(journalAdventureLink('unknown-draft',entries),undefined);});
test('International planning guidance covers all 43 scoped adventures without changing Snow Lake',()=>{for(const e of entries.filter(e=>e!==snow)){const q=itineraryQuestions(e.trip,itineraryContent(e));assert.equal(q.length,4);assert.equal(q[2].href,'/travel-essentials/pakistan-visa-entry-guide');assert.equal(q[2].guide,'/travel-essentials/permits-trekking-regulations');assert.equal(q[3].guide,'/contact');assert.match(q[3].answer,/currency/);assert.match(adventureItineraryMetadata(e).description,/Pakistan/);}assert.equal(itineraryQuestions(snow.trip,itineraryContent(snow)).length,2);});
const {regionalAdventureLink,geographicContext}=require('../src/lib/cms/regional-seo.ts');
const {retiredStaticTitle}=require('../src/lib/cms/keyword-seo.ts');
test('Regional map links target only existing published canonical adventures; missing trips use category fallback',()=>{const all=entries.filter(e=>e!==snow).map(e=>e.trip);assert.equal(regionalAdventureLink('baltoro',all,'/trekking/k2-base-camp-trek'),'/destinations/trekking/k2-base-camp-trek');assert.equal(regionalAdventureLink('ghizer',all,'/journeys'),'/destinations/journeys/ghizer-phander-tour');assert.equal(regionalAdventureLink('nagar',[],'/trekking/rakaposhi-base-camp-trek'),'/trekking');assert.ok(!regionalAdventureLink('unknown',[], '/trekking/snow-lake-hispar-la-trek').includes('snow-lake'));});
test('Geographic context reuses actual adventure regions and leaves deferred Snow Lake unmapped',()=>{assert.equal(geographicContext(k2.trip),'Baltoro, Central Karakoram');assert.match(adventureItineraryMetadata(k2).description,/Central Karakoram, Pakistan/);assert.ok(!adventureKeywords[snow.key]);});
test('Retire exact observed static boilerplate titles only',()=>{assert.ok(retiredStaticTitle('seo/page/','Indus Trekking & Tour | Explore Pakistan'));assert.ok(!retiredStaticTitle('seo/page/','Editorial title'));assert.ok(!retiredStaticTitle('seo/page/about-us','Indus Trekking & Tour | Explore Pakistan'));assert.ok(!retiredStaticTitle(k2.key,'About Us | Indus Trekking & Tour'));});
const {links,pageInfo}=require('./indus-seo-completion-audit.cjs');
test('Rendered link audit ignores script markup, external links, private APIs and includes published Snow Lake',()=>{const html=`<a href="/destinations/trekking/k2-base-camp-trek#itinerary">Route</a><a href="/api/example">Private</a><a href="https://other.example/">External</a><script>const hidden='<a href="/bad">fake</a>';</script><a href="/trekking/snow-lake-hispar-la-trek">Snow Lake</a><a href="/#trust-section-title">Trust</a>`;assert.deepEqual(links(html,'/','http://localhost:3000'),[{path:'/destinations/trekking/k2-base-camp-trek',hash:'#itinerary'},{path:'/trekking/snow-lake-hispar-la-trek',hash:''},{path:'/',hash:'#trust-section-title'}]);const m=pageInfo({html:'<title>A &amp; B</title><meta name="description" content="Example"><link href="http://localhost:3000/" rel="canonical"><h1>Title</h1><section id="itinerary">Day 1</section>'});assert.equal(m.title,'A & B');assert.equal(m.headings,1);assert.ok(m.ids.has('itinerary'));});
const scoped=entries.filter(e=>e!==snow);console.log('CONTENT INVENTORY (fixtures, not live CMS): '+scoped.length+' destinations; '+scoped.filter(e=>getAdventureIntelligence(e.trip.slug)?.overview).length+' existing research overviews; '+scoped.filter(e=>itineraryContent(e)?.ready).length+' itinerary metadata eligible');
console.log(`ALL ${passed} MODEL TESTS PASSED`);

async function integration(){
 const load=Module._load;
 Module._load=function(name,...args){if(name==='server-only')return {};if(name==='next/server')return {connection:async()=>{}};if(name==='react')return {cache:fn=>fn};return load.call(this,name,...args);};
 const originalFetch=global.fetch;
 const originalEnv={...process.env};
 try{
  process.env.INDUS_SITE_URL='https://example.com';process.env.INDUS_INDEXING_ORIGIN='https://example.com';process.env.INDUS_SUPABASE_URL='https://cms.example.com';process.env.INDUS_SUPABASE_PUBLISHABLE_KEY='fixture-only';
  const baseRows=Object.entries(rows).map(([content_key,payload])=>({content_key,kind:'adventure',payload,published_at:'2026-01-01T00:00:00Z'}));
  let activeRows=[...baseRows,{content_key:'seo/page/',kind:'seo',payload:{allowSiteCrawling:true},published_at:'2026-01-01T00:00:00Z'}];
  let unavailable=false;
  global.fetch=async(input)=>{
   if(unavailable)return new Response('',{status:503});
   const url=new URL(input);const key=url.searchParams.get('content_key');
   let result=activeRows;
   if(key?.startsWith('eq.'))result=result.filter(r=>r.content_key===key.slice(3));
   if(key?.startsWith('in.('))result=result.filter(r=>key.slice(4,-1).split(',').includes(r.content_key));
   if(url.searchParams.get('kind')==='eq.adventure')result=result.filter(r=>r.kind==='adventure');
   return Response.json(result);
  };
  const sitemap=require('../src/app/sitemap.xml/route.ts');const robots=require('../src/app/robots.txt/route.ts').GET;
  const getDestinationSeo=require('../src/lib/cms/destination-seo.ts').getDestinationSeo;
  const redirectDestination=require('../src/lib/cms/destination-redirect.ts').redirectDestination;
  const redirectItinerary=require('../src/lib/cms/itinerary-redirect.ts').redirectItinerary;
  const {publishedMetadata}=require('../src/lib/indus-published.ts');
  const homepage=await publishedMetadata('seo/page/',{},{});
  const custom=await publishedMetadata('seo/page/',{}, {metaTitle:'Editorial title',metaDescription:'Editorial description',index:false});
  const customTrip=await publishedMetadata(k2.key,adventureItineraryMetadata(k2),{metaTitle:'Approved trip title',metaDescription:'Approved trip description'});
  test('Actual metadata resolver applies keyword defaults and preserves CMS overrides and noindex',()=>{assert.match(homepage.title,/Pakistan Trekking/);assert.equal(custom.title,'Editorial title');assert.equal(custom.description,'Editorial description');assert.equal(custom.robots.index,false);assert.equal(customTrip.title,'Approved trip title');assert.equal(customTrip.description,'Approved trip description');});
  const migrated=await publishedMetadata('seo/page/',{}, {metaTitle:'Indus Trekking & Tour | Explore Pakistan',ogTitle:'Indus Trekking & Tour | Explore Pakistan',metaDescription:'Editorial description',index:false});
  test('Published homepage metadata remains authoritative after migration',()=>{
 assert.equal(migrated.title,'Indus Trekking & Tour | Explore Pakistan');
 assert.equal(migrated.openGraph.title,migrated.title);
 assert.equal(migrated.description,'Editorial description');
 assert.equal(migrated.robots.index,false);
 });

 const guideDefaults=require('../src/lib/cms/knowledge-defaults.json');

 const guideFixtures=[
 {path:'/travel-guides',title:'Travel Knowledge Centre | Indus Trekking & Tour',description:'Practical Pakistan travel guides and preparation resources.'},
 ...guideDefaults.map(g=>({path:'/travel-guides/'+g.slug.replace(/^knowledge-/,''),title:g.defaults.metaTitle,description:g.defaults.metaDescription}))
 ];

 const guideMetadata=await Promise.all(guideFixtures.map(g=>publishedMetadata('seo/page'+g.path,{title:g.title,description:g.description,alternates:{canonical:g.path}},{})));

 test('Knowledge-centre metadata preserves titles, descriptions and canonicals',()=>{
 assert.deepEqual(guideFixtures.map(g=>g.path).sort(),travelGuidePaths.slice().sort());
 for(let i=0;i<guideFixtures.length;i++){
 const g=guideFixtures[i],m=guideMetadata[i];
 assert.equal(m.title,g.title);
 assert.equal(m.description,g.description);
 assert.equal(m.alternates.canonical,g.path);
 assert.equal(m.openGraph.title,g.title);
 assert.equal(m.openGraph.description,g.description);
 }
 });
  let response=await sitemap.GET();assert.equal(response.status,200);let xml=await response.text();
  test('Actual sitemap handler contains exactly 69 canonical fixture URLs',()=>{
 const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 const expected=[...staticSitemapPaths,...entries.map(e=>destinationPath(e.trip.kind,e.trip.slug))].map(p=>new URL(p,origin).href);
 assert.equal(urls.length,69);
 assert.equal(new Set(urls).size,69);
 assert.deepEqual(urls.slice().sort(),expected.sort());
 assert.ok(!urls.includes(origin.origin+adventurePath(k2)));
 assert.ok(urls.every(u=>!u.includes('#')&&!u.endsWith('/itinerary')));
 assert.ok(!urls.some(u=>u.includes('trango-nameless-tower')));
 });
  const robotsValue=await robots();const robotsBody=await robotsValue.text();test('Actual robots handler: production public media allowed, other APIs restricted',()=>{assert.equal(robotsValue.status,200);assert.match(robotsBody,/Allow: \/api\/public-media\?path=/);assert.match(robotsBody,/Disallow: \/api\//);});
  const legacy=await redirectDestination('trekking','k2-base-camp-trek');const legacyAlias=await redirectDestination('climbing','trango-nameless-tower');const legacyMissing=await redirectDestination('trekking','nonexistent-trip');
  test('Legacy adventure HTTP redirect: current and historical URLs, missing returns 404',()=>{assert.equal(legacy.status,308);assert.equal(legacy.headers.get('location'),'/destinations/trekking/k2-base-camp-trek');assert.equal(legacyAlias.headers.get('location'),'/destinations/climbing/nameless-tower');assert.equal(legacyMissing.status,404);});
  const k2Redirect=await redirectItinerary('trekking','k2-base-camp-trek');const aliasRedirect=await redirectItinerary('climbing','trango-nameless-tower');const missing=await redirectItinerary('trekking','nonexistent-trip');
  test('Old itinerary URLs redirect to the existing section; missing adventures return 404',()=>{assert.equal(k2Redirect.status,308);assert.equal(k2Redirect.headers.get('location'),'/destinations/trekking/k2-base-camp-trek#itinerary');assert.equal(aliasRedirect.headers.get('location'),'/destinations/climbing/nameless-tower#itinerary');assert.equal(missing.status,404);});
  activeRows=[...activeRows,{content_key:'seo/page'+adventurePath(k2),kind:'seo',payload:{index:false}}];
  response=await sitemap.GET();xml=await response.text();const blocked=await getDestinationSeo(k2);
  test('Parent noindex excludes the entire adventure URL',()=>{assert.ok(!xml.includes('<loc>'+origin.origin+destinationPath(k2.trip.kind,k2.trip.slug)+'</loc>'));assert.equal(blocked.index,false);});
  const approvalRow=activeRows.find(r=>r.content_key==='seo/page/');
  approvalRow.payload.allowSiteCrawling=false;
  let robotResponse=await robots();assert.equal(robotResponse.status,200);assert.match(await robotResponse.text(),/Disallow: \/\n/);
  approvalRow.payload.allowSiteCrawling=true;
  process.env.INDUS_INDEXING_ORIGIN='https://unapproved.example';
  robotResponse=await robots();assert.equal(robotResponse.status,200);assert.match(await robotResponse.text(),/Disallow: \/\n/);
  process.env.INDUS_INDEXING_ORIGIN='https://example.com';
  test('Explicit revocation and unapproved origin remain blocked',()=>{});
  const stableFetch=global.fetch;let attempts=0;
  global.fetch=async(...args)=>++attempts===1?new Response('',{status:503}):stableFetch(...args);
  robotResponse=await robots();assert.equal(robotResponse.status,200);assert.equal(attempts,2);
  global.fetch=stableFetch;
  test('Transient published CMS failure retries once',()=>{});
  unavailable=true;
  robotResponse=await robots();assert.equal(robotResponse.status,503);assert.doesNotMatch(await robotResponse.text(),/Disallow:/);
  await assert.rejects(()=>getDestinationSeo(k2),/temporarily unavailable/);
  test('CMS outage cannot emit a successful robots disallow or fabricated adventure noindex',()=>{});
  response=await sitemap.GET();const unavailableRedirect=await redirectItinerary('trekking','k2-base-camp-trek');const unavailableLegacy=await redirectDestination('trekking','k2-base-camp-trek');
  test('CMS failures do not return a successful partial sitemap or invalid redirect',()=>{assert.equal(response.status,503);assert.equal(unavailableRedirect.status,503);assert.equal(unavailableLegacy.status,503);});
 }finally{Module._load=load;global.fetch=originalFetch;for(const k of Object.keys(process.env))if(!(k in originalEnv))delete process.env[k];Object.assign(process.env,originalEnv);}
 console.log(`ALL ${passed} MODEL AND HANDLER TESTS PASSED`);
}
integration().catch(e=>{console.error(e);process.exitCode=1;});
