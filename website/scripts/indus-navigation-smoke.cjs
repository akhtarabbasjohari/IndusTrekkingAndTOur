'use strict';
// Focused, local, read-only browser check. No forms are submitted or records changed.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {performance}=require('node:perf_hooks');
const base=new URL(process.env.INDUS_NAV_URL||'http://localhost:3000');
if(base.protocol!=='http:'||!['localhost','127.0.0.1','[::1]'].includes(base.hostname)||base.username||base.password)throw Error('Use a local HTTP website only.');
const timings=[];
async function main(){
 const browser=await chromium.launch({headless:true});
 try {
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const response=await page.goto(new URL('/',base).href,{waitUntil:'domcontentloaded',timeout:90000});
  assert.equal(response?.status(),200,'Homepage response');
  await page.locator('.indus-header').waitFor({state:'visible',timeout:90000});
  await page.locator('#indus-site-footer').waitFor({state:'attached',timeout:90000});
  await page.locator('main h1').first().waitFor({state:'visible',timeout:90000});
  // A hard navigation or remount will lose these identity markers.
  await page.evaluate(()=>{window.__indusNavProbe={header:document.querySelector('.indus-header'),footer:document.querySelector('#indus-site-footer')};});
  const check=async(label,target,action)=>{
   const start=performance.now();
   const before=await page.locator('main h1').first().evaluate(el=>{window.__indusBeforeHeading=el;return el.textContent});
   await action();
   await page.waitForURL(u=>u.pathname===target,{timeout:90000});
   await page.waitForFunction(()=>{const heading=document.querySelector('main h1');return !!heading&&heading!==window.__indusBeforeHeading&&!document.querySelector('.indus-route-loading');},null,{timeout:90000});
   const state=await page.evaluate(()=>({sameHeader:window.__indusNavProbe?.header===document.querySelector('.indus-header'),sameFooter:window.__indusNavProbe?.footer===document.querySelector('#indus-site-footer'),headers:document.querySelectorAll('.indus-header').length,footers:document.querySelectorAll('#indus-site-footer').length,title:document.querySelector('main h1')?.textContent}));
   assert(state.sameHeader&&state.sameFooter&&state.headers===1&&state.footers===1,label+': shared layout remounted or duplicate chrome');
   const ms=Math.round(performance.now()-start);timings.push({label,ms});console.log('PASS '+label+' | '+ms+' ms | '+String(state.title||'').trim());
  };
  for(const target of ['/destinations','/blogs','/']){
   const link=page.locator('.indus-header a[href="'+target+'"]:visible').first();
   if(!await link.count()){console.log('SKIP '+target+' (custom header link is not visible)');continue;}
   if(new URL(page.url()).pathname===target)continue;
   await check(target,target,()=>link.click({timeout:15000}));
  }
  const trekkingMenu=page.locator('.indus-header [data-nav-menu] button:visible').filter({hasText:/Trekking/i}).first();
  if(await trekkingMenu.count()){
   await trekkingMenu.hover();
   const target='/trekking/k2-base-camp-trek',link=page.locator('.indus-header a[href="'+target+'"]:visible').first();
   if(await link.count())await check('Commercial adventure',target,()=>link.click({timeout:15000}));
   else console.log('SKIP commercial adventure (custom menu item is not visible)');
  }
  if(timings.length>=2){
   const current=new URL(page.url()).pathname;
   // Browser back/forward should remain client-side too; verify by marker.
   await page.goBack({waitUntil:'commit',timeout:90000});
   await page.waitForFunction(()=>!!document.querySelector('main h1')&&!document.querySelector('.indus-route-loading')&&window.__indusNavProbe?.header===document.querySelector('.indus-header'),null,{timeout:90000});
   await page.goForward({waitUntil:'commit',timeout:90000});await page.waitForURL(u=>u.pathname===current,{timeout:90000});
   assert(await page.evaluate(()=>window.__indusNavProbe?.header===document.querySelector('.indus-header')),'Back/forward replaced the header');
   console.log('PASS browser back/forward retained shared layout');
  }
  assert(timings.length>=1,'No testable public header links');
  assert.equal(errors.length,0,'Uncaught browser errors: '+errors.join('; '));
  console.log('Navigation sample passed. Times reflect this server (development compilation may affect results); not a production speed guarantee.');
 }finally{await browser.close();}
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
