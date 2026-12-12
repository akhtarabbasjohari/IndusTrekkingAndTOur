// Read-only rendered metadata audit; only the existing local sitemap is requested.
const base=new URL(process.env.INDUS_LOCAL_AUDIT_URL||'http://localhost:3000');
if(!['localhost','127.0.0.1','[::1]'].includes(base.hostname))throw Error('Local server only');
const request=path=>fetch(new URL(path,base),{redirect:'manual',signal:AbortSignal.timeout(90000),headers:{'User-Agent':'Googlebot'}});
const attr=(tag,name)=>tag?.match(new RegExp('(?:^|\\s)'+name+'=["\\\']([^"\\\']*)["\\\']','i'))?.[1];
const tag=(html,name,key,value)=>(html.match(new RegExp('<'+name+'\\b[^>]*>','gi'))||[]).find(t=>attr(t,key)?.toLowerCase()===value);
const clean=s=>s.replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').trim();
(async()=>{
 const sitemap=await request('/sitemap.xml');if(!sitemap.ok)throw Error('Sitemap HTTP '+sitemap.status);
 const urls=[...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(clean(m[1])));
 if(!urls.length||urls.some(u=>u.hash||u.pathname.endsWith('/itinerary')||/^\/(trekking|climbing|expeditions|journeys)\/[^/]+$/.test(u.pathname)))throw Error('Unexpected sitemap architecture; verify correct server.');
 if(new Set(urls.map(u=>u.href)).size!==urls.length)throw Error('Duplicate sitemap URLs');
 const results=[];
 console.log(`Checking metadata on ${urls.length} existing sitemap pages (no separate itinerary pages).`);
 for(let i=0;i<urls.length;i+=3){
  const batch=await Promise.all(urls.slice(i,i+3).map(async u=>{
   const path=u.pathname;const issues=[];let title='',description='';
   try{const r=await request(path);const html=await r.text();
    title=clean(html.match(/<title>([^<]*)<\/title>/i)?.[1]||'');description=clean(attr(tag(html,'meta','name','description'),'content')||'');
    const canonical=attr(tag(html,'link','rel','canonical'),'href');const robots=attr(tag(html,'meta','name','robots'),'content')||'';
    if(r.status!==200)issues.push('HTTP '+r.status);if(!title)issues.push('missing title');if(!description)issues.push('missing description');
    if(!canonical||new URL(canonical,u).href!==u.href)issues.push('canonical differs from sitemap');if(/noindex/i.test(robots))issues.push('page meta noindex');
    if(/^\/destinations\/[^/]+\/[^/]+$/.test(path)&&! /\bid=["']itinerary["']/i.test(html))issues.push('missing itinerary anchor');
   }catch(e){issues.push(e.message);}
   return {path,title,description,issues};
  }));results.push(...batch);for(const r of batch)console.log(`${r.issues.length?'CHECK':'PASS'} ${r.path} | ${r.title}${r.issues.length?' | '+r.issues.join('; '):''}`);
 }
 for(const field of ['title','description']){const seen=new Map();for(const r of results){const value=r[field];if(!value)continue;const key=value.toLowerCase().replace(/\s+/g,' ');if(seen.has(key)){r.issues.push('duplicate '+field);console.log(`CHECK duplicate ${field}: ${seen.get(key)} and ${r.path}`);}else seen.set(key,r.path);}}
 const failures=results.filter(r=>r.issues.length);console.log(`Metadata audit: ${results.length-failures.length}/${results.length} pages passed; ${failures.length} require review.`);
 if(failures.length)process.exitCode=1;
})().catch(e=>{console.error(e.message);process.exitCode=1;});
