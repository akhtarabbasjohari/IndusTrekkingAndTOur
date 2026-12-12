// Local-only read-only rendered schema audit; sitemap remains the source of URLs.
const assert=require('node:assert/strict');
const base=new URL(process.env.INDUS_LOCAL_AUDIT_URL||'http://localhost:3000');
if(!['localhost','127.0.0.1','[::1]'].includes(base.hostname))throw Error('Local server only');
const request=path=>fetch(new URL(path,base),{redirect:'manual',signal:AbortSignal.timeout(90000),headers:{'User-Agent':'Googlebot'}});
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'");
async function main(){
 const r=await request('/sitemap.xml');assert.equal(r.status,200);
 const urls=[...(await r.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(decode(m[1])));
 assert.ok(urls.length,'Empty sitemap');
 const selected=urls.filter(u=>u.pathname==='/'||/^\/destinations\/[^/]+\/[^/]+$/.test(u.pathname)||/^\/(blogs|travel-essentials)\/[^/]+$/.test(u.pathname));
 assert.ok(selected.some(u=>u.pathname.startsWith('/destinations/')),'Wrong server or no published adventures');
 let failures=0;
 for(const u of selected){try{
  const r=await request(u.pathname);assert.equal(r.status,200);const html=await r.text();
  const scripts=[...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const nodes=scripts.flatMap(m=>{const value=JSON.parse(m[1]);return value['@graph']??[value];});
  const required=u.pathname==='/'?['Organization','WebSite']:u.pathname.startsWith('/destinations/')?['Organization','WebPage','TouristTrip','BreadcrumbList']:u.pathname.startsWith('/blogs/')?['BlogPosting','BreadcrumbList']:['BreadcrumbList'];
  for(const type of required)assert.equal(nodes.filter(n=>n['@type']===type).length,1,'Missing or duplicate '+type);
  const trip=nodes.find(n=>n['@type']==='TouristTrip');if(trip)assert.equal(trip.url,u.href);
  const crumb=nodes.find(n=>n['@type']==='BreadcrumbList');if(crumb){assert.equal(crumb.itemListElement.at(-1).item,u.href);crumb.itemListElement.forEach((n,i)=>assert.equal(n.position,i+1));}
  const section=nodes.find(n=>n['@type']==='WebPageElement');if(section){assert.equal(section['@id'],u.href+'#itinerary');assert.match(html,/\bid=["']itinerary["']/i);assert.ok(section.mainEntity.itemListElement.length>=3);}
  console.log('PASS',u.pathname,required.join(', '));
 }catch(e){failures++;console.log('CHECK',u.pathname,e.message);}}
 console.log(`Schema audit: ${selected.length-failures}/${selected.length} pages passed; ${failures} require review.`);if(failures)process.exitCode=1;
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
