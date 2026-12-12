// Read-only audit of the single-language global website; no external API calls or writes.
const base=new URL(process.env.INDUS_LOCAL_AUDIT_URL||'http://localhost:3000');
if(!['localhost','127.0.0.1','[::1]'].includes(base.hostname))throw Error('Local server only');
const request=path=>fetch(new URL(path,base),{redirect:'manual',signal:AbortSignal.timeout(90000),headers:{'User-Agent':'Googlebot'}});
const attr=(tag,name)=>tag.match(new RegExp('\\b'+name+'=["\']([^"\']*)["\']','i'))?.[1];
(async()=>{
 const r=await request('/sitemap.xml');if(!r.ok)throw Error('Sitemap HTTP '+r.status);
 const urls=[...(await r.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1].replace(/&amp;/g,'&')));
 if(!urls.some(u=>/^\/destinations\/[^/]+\/[^/]+$/.test(u.pathname)))throw Error('No primary destinations: verify correct server');
 let passed=0;
 for(const u of urls){const issues=[];try{
  let page=await request(u.pathname);if(page.status>=500){await page.text();page=await request(u.pathname);}
  const html=(await page.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  if(page.status!==200)issues.push('HTTP '+page.status);
  if(attr(html.match(/<html\b[^>]*>/i)?.[0]||'','lang')!=='en')issues.push('expected global English language');
  const links=html.match(/<link\b[^>]*>/gi)||[];
  const canonical=links.find(t=>attr(t,'rel')==='canonical');
  if(!canonical||new URL(attr(canonical,'href')||'/',u.origin).href!==u.href)issues.push('canonical mismatch');
  if(links.some(t=>attr(t,'hreflang')))issues.push('unexpected alternate language URL');
  if(/^\/destinations\/[^/]+\/[^/]+$/.test(u.pathname)&&!u.pathname.endsWith('/snow-lake-hispar-la-trek')){
   if(!/What should international travellers check before the /i.test(html))issues.push('missing international preparation FAQ');
   if(!/How can overseas visitors plan and request a quotation for the /i.test(html))issues.push('missing quotation FAQ');
   for(const p of ['/travel-essentials/pakistan-visa-entry-guide','/travel-essentials/permits-trekking-regulations','/travel-essentials/getting-here-around','/contact'])if(!html.includes('href="'+p+'"'))issues.push('missing link '+p);
  }
 }catch(e){issues.push(e.message);}
 if(!issues.length)passed++;
 console.log(`${issues.length?'CHECK':'PASS'} ${u.pathname}${issues.length?' | '+issues.join('; '):''}`);
 }
 console.log(`International SEO audit: ${passed}/${urls.length} pages passed. Business details and country demand require external verification.`);
 if(passed!==urls.length)process.exitCode=1;
})().catch(e=>{console.error(e.message);process.exitCode=1;});
