// Read-only audit of the existing published destination pages. No CMS writes.
const base=new URL(process.env.INDUS_LOCAL_AUDIT_URL||'http://localhost:3000');
if(!['localhost','127.0.0.1','[::1]'].includes(base.hostname))throw Error('Local server only');
const request=path=>fetch(new URL(path,base),{redirect:'manual',signal:AbortSignal.timeout(90000),headers:{'User-Agent':'Googlebot'}});
(async()=>{
 const sitemap=await request('/sitemap.xml');if(!sitemap.ok)throw Error('Sitemap HTTP '+sitemap.status);
 const paths=[...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1].replace(/&amp;/g,'&')).pathname).filter(p=>/^\/destinations\/[^/]+\/[^/]+$/.test(p));
 if(!paths.length)throw Error('No published primary destination URLs; verify server.');
 let passed=0;
 for(const path of paths){
  const issues=[];
  try{let r=await request(path);if(r.status>=500){await r.text();r=await request(path);}const html=await r.text();
   // Remove scripts: evidence must be in rendered HTML, not hydration data.
   const body=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
   if(r.status!==200)issues.push('HTTP '+r.status);
   if((body.match(/<h1\b/gi)||[]).length!==1)issues.push('expected one H1');
   if(!/\bid=["']itinerary["']/i.test(body))issues.push('missing itinerary section');
   if(!/How long is the [\s\S]{1,300}? itinerary\?/i.test(body))issues.push('missing itinerary duration FAQ');
   if(!/Where can I review the [\s\S]{1,300}? route and preparation\?/i.test(body))issues.push('missing itinerary navigation FAQ');
   if(!/href=["']#itinerary["']/i.test(body))issues.push('missing section link');
   if(!/href=["']\/travel-essentials\/(fitness-altitude-preparation|getting-here-around)["']/i.test(body))issues.push('missing contextual travel guide link');
  }catch(e){issues.push(e.message);}
  if(!issues.length)passed++;
  console.log(`${issues.length?'CHECK':'PASS'} ${path}${issues.length?' | '+issues.join('; '):''}`);
 }
 console.log(`Content structure audit: ${passed}/${paths.length} destinations passed. Editorial accuracy and browser interactions require review.`);
 if(passed!==paths.length)process.exitCode=1;
})().catch(e=>{console.error(e.message);process.exitCode=1;});
