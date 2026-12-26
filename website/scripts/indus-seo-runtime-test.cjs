// Read-only check against the running local Next.js server. No database writes.
// Run after restarting the development server: node --env-file=.env.local scripts/indus-seo-runtime-test.cjs
const base=new URL(process.env.INDUS_LOCAL_AUDIT_URL||'http://localhost:3000');
if(!['localhost','127.0.0.1','[::1]'].includes(base.hostname))throw new Error('This diagnostic only accepts a local server.');
const guideSlugs=['pakistan-visa-entry-guide','best-time-to-visit-pakistan','permits-trekking-regulations','fitness-altitude-preparation','getting-here-around','packing-equipment-guide','travel-safety-faqs'];
const paths=['/','/about','/about-us','/trekking/k2-base-camp-trek','/destinations/trekking/k2-base-camp-trek','/trekking/k2-base-camp-trek/itinerary','/trekking/snow-lake-hispar-la-trek','/trekking/snow-lake-hispar-la-trek/itinerary','/climbing/nameless-tower','/climbing/trango-nameless-tower','/climbing/changi-tower','/climbing/latok-ogre-peaks','/expeditions/k2-expedition','/expeditions/k2-expedition/itinerary','/journeys/hunza-valley-tour','/journeys/hunza-valley-tour/itinerary','/climbing/changi-tower/itinerary','/climbing/latok-ogre-peaks/itinerary',...guideSlugs.map(s=>'/travel-essentials/'+s)];
const request=path=>fetch(new URL(path,base),{redirect:'manual',signal:AbortSignal.timeout(90000)});
const attr=(tag,name)=>tag?.match(new RegExp('(?:^|\\s)'+name+'=["\\\']([^"\\\']*)["\\\']','i'))?.[1];
const findTag=(html,tag,key,value)=>(html.match(new RegExp('<'+tag+'\\b[^>]*>','gi'))||[]).find(t=>attr(t,key)?.toLowerCase()===value);
async function publicSnowLake(){
 const url=process.env.INDUS_SUPABASE_URL,key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key){console.log('Snow Lake CMS: environment not loaded; check the admin publication record.');return;}
 const headers={apikey:key};if(key.split('.').length===3)headers.Authorization='Bearer '+key;
 const endpoint=new URL('/rest/v1/indus_published',url);endpoint.searchParams.set('kind','eq.adventure');endpoint.searchParams.set('select','content_key,payload');endpoint.searchParams.set('order','content_key.asc');endpoint.searchParams.set('limit','500');
 const records=[];for(let offset=0;offset<10000;offset+=500){endpoint.searchParams.set('offset',String(offset));const response=await fetch(endpoint,{headers,signal:AbortSignal.timeout(15000),redirect:'error'});if(!response.ok){console.log('Snow Lake CMS: published view returned HTTP '+response.status);return;}const rows=await response.json();if(!Array.isArray(rows))return;records.push(...rows.filter(r=>[r.content_key,r.payload?.urlSlug,r.payload?.slug,r.payload?.slugHistory].flat().some(v=>typeof v==='string'&&v.includes('snow-lake-hispar-la-trek'))));if(rows.length<500)break;}
 console.log('\nSnow Lake published CMS records (SEO flags only):');
 if(!records.length){console.log('No matching record visible in the public CMS view. Check its draft/published status in the existing admin panel.');return;}
 for(const r of records){const p=r.payload||{};console.log(JSON.stringify({contentKey:r.content_key,visible:p.visible??'default',index:p.index??'default',sitemap:p.sitemap??'default',canonicalAuto:p.canonicalAuto??'default',canonical:p.canonical??null,urlSlug:p.urlSlug??null,hasItinerary:!!p.itinerary}));}
}
(async()=>{
 const robots=await request('/robots.txt');const robotsText=await robots.text();console.log('ROBOTS HTTP',robots.status,'\n'+robotsText);
 if(!robots.ok||!/^Disallow:\s*\/\s*$/m.test(robotsText))throw new Error('Local crawling protection not verified.');
 const sitemap=await request('/sitemap.xml');const xml=await sitemap.text();if(sitemap.status!==200)throw new Error('Sitemap returned HTTP '+sitemap.status);
 const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1].replace(/&amp;/g,'&'));
 const sitemapPaths=new Set(urls.map(u=>new URL(u).pathname));
 console.log('\nSITEMAP:',urls.length,'URLs;',urls.filter(u=>new URL(u).pathname.endsWith('/itinerary')).length,'itinerary URLs;',urls.length-new Set(urls).size,'duplicate URLs');
 const sampled=[...paths,...paths.filter(p=>/^\/(trekking|climbing|expeditions|journeys)\/[^/]+$/.test(p)).map(p=>'/destinations'+p)];
 const targets=[...new Set(process.argv.includes('--all')?[...sampled,...sitemapPaths]:sampled)];
 const results=[];
 for(let i=0;i<targets.length;i+=3){const batch=await Promise.all(targets.slice(i,i+3).map(async path=>{try{const r=await request(path);const html=await r.text();const title=html.match(/<title>([^<]*)<\/title>/i)?.[1]||'';const canonical=attr(findTag(html,'link','rel','canonical'),'href')||'';const directive=attr(findTag(html,'meta','name','robots'),'content')||'';return {path,status:r.status,inSitemap:sitemapPaths.has(path),canonical,robots:directive,title,itineraryAnchor:/\bid=["']itinerary["']/i.test(html),location:r.headers.get('location')||''};}catch(e){return {path,status:'ERROR',inSitemap:sitemapPaths.has(path),canonical:'',robots:'',title:'',location:'',error:e.message};}}));results.push(...batch);}
 for(const x of results)console.log(JSON.stringify(x));
 const listedFailures=results.filter(r=>r.inSitemap&&(r.status!==200||!r.title||!r.canonical||new URL(r.canonical||'/',base).pathname!==r.path||/noindex/i.test(r.robots)));
 console.log('\nTested sitemap URL problems:',listedFailures.length);for(const r of listedFailures)console.log('CHECK:',r.path);
 if(![301,308].includes(results.find(r=>r.path==='/about')?.status))console.log('CHECK: expected permanent About redirect.');
 await publicSnowLake().catch(()=>console.log('Snow Lake CMS diagnostic could not be completed; check the existing admin panel.'));
 const childUrls=urls.filter(u=>new URL(u).hash||new URL(u).pathname.endsWith('/itinerary'));
 const anchorFailures=results.filter(r=>r.status===200&&/^\/destinations\/(trekking|climbing|expeditions|journeys)\/[^/]+$/.test(r.path)&&!r.itineraryAnchor);
 const redirectFailures=results.filter(r=>r.path.endsWith('/itinerary')&&sitemapPaths.has('/destinations'+r.path.slice(0,-10))&&(r.status!==308||new URL(r.location||'/',base).pathname!=='/destinations'+r.path.slice(0,-10)||!r.location.endsWith('#itinerary')));
 console.log('Unwanted sitemap fragments/itinerary URLs:',childUrls.length,'Missing itinerary anchors:',anchorFailures.length,'Bad itinerary redirects:',redirectFailures.length);
 const legacyFailures=results.filter(r=>/^\/(trekking|climbing|expeditions|journeys)\/[^/]+$/.test(r.path)&&sitemapPaths.has('/destinations'+r.path)&&(r.status!==200||r.itineraryAnchor||(/noindex/i.test(r.robots)===sitemapPaths.has(r.path))||new URL(r.canonical||'/',base).pathname!==r.path));
 console.log('Bad commercial adventure pages:',legacyFailures.length);for(const r of legacyFailures)console.log('CHECK:',r.path);
 const legacyUrls=urls.filter(u=>/^\/(trekking|climbing|expeditions|journeys)\/[^/]+$/.test(new URL(u).pathname));console.log('Commercial URLs unexpectedly in sitemap:',legacyUrls.length);
 if(listedFailures.length||childUrls.length||anchorFailures.length||redirectFailures.length||legacyUrls.length||legacyFailures.length)process.exitCode=1;
})().catch(e=>{console.error('SEO runtime audit:',e.message);process.exitCode=1;});
