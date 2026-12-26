'use strict';
const {pageInfo,decode}=require('./indus-seo-completion-audit.cjs');
const origin='https://industrekking.com';
const base=new URL(process.argv[2]||origin);
if(![origin,'http://localhost:3010','http://127.0.0.1:3010','http://localhost:3013','http://127.0.0.1:3013'].includes(base.origin))throw Error('Use production or local port 3010/3013');
const get=async p=>fetch(new URL(p,base),{redirect:'manual',signal:AbortSignal.timeout(60000),headers:{'User-Agent':'Mozilla/5.0'}});
(async()=>{
 const res=await get('/sitemap.xml');if(!res.ok)throw Error('Sitemap HTTP '+res.status);
 const urls=[...(await res.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(decode(m[1])));
 if(urls.some(u=>u.origin!==origin||u.hash||u.search)||new Set(urls.map(u=>u.pathname)).size!==urls.length)throw Error('Invalid or duplicate sitemap URLs');
 const paths=new Set(urls.map(u=>u.pathname));
 const dests=urls.map(u=>u.pathname).filter(p=>/^\/destinations\/(trekking|expeditions|climbing|journeys)\/[a-z0-9-]+$/.test(p));
 const commercial=dests.map(p=>p.slice('/destinations'.length));
 for(const p of paths)if(/^\/(trekking|expeditions|climbing|journeys)\/[a-z0-9-]+$/.test(p)&&p!='/journeys/custom'&&!commercial.includes(p))throw Error('Commercial sitemap entry lacks destination counterpart: '+p);
 let eligible=0,review=0,failed=0;
 for(let i=0;i<commercial.length;i+=3)await Promise.all(commercial.slice(i,i+3).map(async p=>{
   try{
    const r=await get(p);const m=pageInfo({html:await r.text()});
    const indexable=!/\bnoindex\b/i.test(m.robots||'');
    const canonical=m.canonical&&new URL(m.canonical,origin).href===origin+p;
    if(r.status!==200||!canonical||!m.title||!m.description||indexable!==paths.has(p))throw Error('HTTP, canonical, metadata or sitemap mismatch');
    if(indexable){eligible++;console.log('INDEXABLE',p);}else{review++;console.log('REVIEW CONTENT',p);}
   }catch(e){failed++;console.log('FAIL',p,e.message);}
 }));
 console.log(JSON.stringify({destinationCount:dests.length,eligibleCommercial:eligible,needsContentReview:review,failed,sitemapUrls:urls.length},null,2));
 if(failed)process.exitCode=1;
})().catch(e=>{console.error(e.message);process.exitCode=1;});
