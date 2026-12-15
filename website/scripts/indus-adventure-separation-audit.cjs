'use strict';
const assert=require('node:assert/strict');
const base=new URL(process.env.INDUS_LOCAL_AUDIT_URL||'http://localhost:3000');
assert(['localhost','127.0.0.1','[::1]'].includes(base.hostname),'Local server only');
const dest=/^\/destinations\/(trekking|climbing|expeditions|journeys)\/[^/]+$/;
const get=async p=>{const r=await fetch(new URL(p,base),{redirect:'manual',signal:AbortSignal.timeout(90000)});return {status:r.status,location:r.headers.get('location'),html:await r.text()}};
const clean=h=>h.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
const anchor=(h,id)=>new RegExp('\\bid=["\']'+id+'["\']','i').test(clean(h));
const link=(h,p)=>clean(h).includes('href="'+p+'"')||clean(h).includes("href='"+p+"'");
const meta=h=>(clean(h).match(/<meta\b[^>]*name=["']robots["'][^>]*>/gi)||[]).join(' ');
const canonical=h=>{const t=(clean(h).match(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi)||[])[0];return t?.match(/\bhref=["']([^"']+)["']/i)?.[1];};
(async()=>{
 const sm=await get('/sitemap.xml');assert.equal(sm.status,200);
 const urls=[...sm.html.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
 const paths=urls.filter(p=>dest.test(p));assert(paths.length,'No destination sitemap entries');
 const htmlSitemap=await get('/sitemap');assert.equal(htmlSitemap.status,200);
 const home=await get('/');assert.equal(home.status,200);
 for(const kind of ['trekking','climbing','expeditions','journeys']){const group=paths.filter(p=>p.startsWith('/destinations/'+kind+'/'));if(!group.length)continue;const category=await get('/'+kind);assert.equal(category.status,200);assert(group.some(p=>link(category.html,p.slice('/destinations'.length))),'No offering links in '+kind+' category');console.log('PASS category '+kind);}
 const checks=[];for(let i=0;i<paths.length;i+=3){await Promise.all(paths.slice(i,i+3).map(async d=>{
  const c=d.slice('/destinations'.length);try{
   const [a,b,r]=await Promise.all([get(c),get(d),get(c+'/itinerary')]);
   assert.equal(a.status,200,'Commercial status');assert.equal(b.status,200,'Destination status');
   assert(!anchor(a.html,'itinerary')&&!anchor(a.html,'route'),'Research duplicated in commercial page');
   assert(anchor(b.html,'itinerary'),'Destination itinerary missing');
   assert(link(a.html,d+'#itinerary'),'Commercial-to-destination link missing');assert(link(b.html,c),'Destination-to-commercial link missing');
   assert(/noindex/i.test(meta(a.html)),'Commercial noindex protection missing');
   assert.equal(new URL(canonical(a.html)||'/',base).pathname,c,'Commercial canonical');assert.equal(new URL(canonical(b.html)||'/',base).pathname,d,'Destination canonical');assert(link(htmlSitemap.html,d),'HTML sitemap missing destination');
   assert(!urls.includes(c),'Commercial URL unexpectedly in sitemap');assert.equal(r.status,308,'Itinerary redirect status');
   const target=new URL(r.location||'/',base);assert.equal(target.pathname+target.hash,d+'#itinerary','Incorrect itinerary redirect');
   checks.push({path:c,status:'PASS'});console.log('PASS',c);
  }catch(e){checks.push({path:c,status:'FAIL'});console.log('FAIL',c,e.message)}
 }));}
 const failed=checks.filter(x=>x.status==='FAIL').length;console.log('Sitemap URLs:',urls.length,'Destination pairs:',checks.length,'Failures:',failed);if(failed)process.exitCode=1;
})().catch(e=>{console.error(e.message);process.exitCode=1});
