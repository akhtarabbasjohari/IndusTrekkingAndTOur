'use strict';
const fs=require('node:fs'),path=require('node:path');
const {pageInfo,decode}=require('./indus-seo-completion-audit.cjs');
const root=path.resolve(__dirname,'../..');
const baseline=JSON.parse(fs.readFileSync(path.join(root,'validation-reports/final/local-seo-audit.json'),'utf8'));
const base='http://127.0.0.1:3000',origin='https://industrekking.com';
function attribute(tag,key){const m=tag.match(new RegExp('(?:^|\\s)'+key+'\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27)','i'));return m?decode(m[1]??m[2]):'';}
const request=p=>fetch(base+p,{redirect:'manual',signal:AbortSignal.timeout(90000),headers:{'User-Agent':'Googlebot'}});
async function main(){
 if(baseline.sitemapCount!==89||baseline.pages?.length!==89||baseline.failures?.length!==0)throw Error('Expected the passing 89-page final SEO audit');
 const sm=await request('/sitemap.xml');if(!sm.ok)throw Error('Sitemap HTTP '+sm.status);
 const urls=[...(await sm.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(decode(m[1])));
 const paths=new Set(baseline.pages.map(p=>p.path));
 if(urls.length!==89||paths.size!==89||new Set(urls.map(u=>u.pathname)).size!==89||urls.some(u=>u.origin!==origin||u.hash||u.search||!paths.has(u.pathname)))throw Error('Sitemap changed since final audit');
 const results=[],issues=[];
 for(let i=0;i<baseline.pages.length;i+=2)await Promise.all(baseline.pages.slice(i,i+2).map(async old=>{
  const p=old.path;
  if(!/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(p))throw Error('Invalid path');
  try{
   const r=await request(p),html=await r.text(),m=pageInfo({html});
   if(r.status!==200||!m.title||!m.description||!m.canonical||new URL(m.canonical).origin!==origin||new URL(m.canonical).pathname!==p||m.title!==old.title||m.description!==old.description||m.canonical!==old.canonical||m.robots!==old.robots)throw Error('HTTP, canonical or metadata differs from verified final audit');
   const body=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
   const tags=body.match(/<meta\b[^>]*>/gi)||[];
   const og=key=>tags.filter(t=>attribute(t,'property')===key).map(t=>attribute(t,'content')).filter(Boolean);
   const imgs=body.match(/<img\b[^>]*>/gi)||[];
   results.push({path:p,status:r.status,title:m.title,description:m.description,canonical:m.canonical,robots:m.robots,ogTitle:og('og:title')[0]||'',ogDescription:og('og:description')[0]||'',ogImages:og('og:image'),missingAlt:imgs.filter(t=>!/\salt\s*=/i.test(t)).length,emptyAlt:imgs.filter(t=>/\salt\s*=/i.test(t)&&!attribute(t,'alt')).length});
   console.log('PASS',p);
  }catch(e){issues.push({path:p,error:e.message});console.log('CHECK',p,e.message);}
 }));
 if(issues.length||results.length!==89)throw Error('Inventory incomplete; no completion file written');
 const out=path.join(root,'validation-reports/final/seo-field-inventory.json');
 fs.writeFileSync(out,JSON.stringify({version:1,origin,createdAt:new Date().toISOString(),pages:results.sort((a,b)=>a.path.localeCompare(b.path))},null,2));
 console.log('PASS: 89 page metadata inventory with exact baseline parity');
 console.log('Report:',out);
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
