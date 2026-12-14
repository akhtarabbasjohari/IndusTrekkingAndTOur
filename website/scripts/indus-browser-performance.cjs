/* Local lab measurements only. Uses a fresh Chrome/Edge profile, no credentials or packages. */
'use strict';
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawn,spawnSync}=require('node:child_process');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const median=values=>{const a=values.filter(Number.isFinite).sort((x,y)=>x-y);return a.length?Math.round((a[Math.floor((a.length-1)/2)]+a[Math.ceil((a.length-1)/2)])/2):null;};
const rounded=x=>Number.isFinite(x)?Math.round(x):null;
function browserPath(){
 const locations=[process.env.INDUS_BROWSER_PATH];
 if(process.platform==='win32'){
  for(const dir of [process.env.ProgramFiles,process.env['ProgramFiles(x86)'],process.env.LOCALAPPDATA])if(dir)locations.push(path.join(dir,'Google','Chrome','Application','chrome.exe'),path.join(dir,'Microsoft','Edge','Application','msedge.exe'));
 }else if(process.platform==='darwin')locations.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge');
 else locations.push('/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/google-chrome','/usr/bin/microsoft-edge');
 return locations.find(p=>p&&fs.existsSync(p));
}
async function until(fn,ms=15000){const end=Date.now()+ms;let last;do{try{const value=await fn();if(value)return value;}catch(e){last=e;}await sleep(150);}while(Date.now()<end);throw Error('Timed out'+(last?': '+last.message:''));}
async function connect(url){
 const ws=new WebSocket(url);await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Browser connection timed out')),10000);ws.addEventListener('open',()=>{clearTimeout(timer);resolve();},{once:true});ws.addEventListener('error',()=>{clearTimeout(timer);reject(Error('Browser connection failed'));},{once:true});});
 let id=0;const pending=new Map(),listeners=new Map();
 ws.addEventListener('message',e=>{try{const m=JSON.parse(String(e.data));if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);clearTimeout(p.timer);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}}else for(const fn of listeners.get(m.method)||[])fn(m.params||{});}catch{}});
 ws.addEventListener('close',()=>{for(const p of pending.values()){clearTimeout(p.timer);p.reject(Error('Browser connection closed'));}pending.clear();});
 const on=(event,fn)=>{let set=listeners.get(event);if(!set){set=new Set();listeners.set(event,set);}set.add(fn);return()=>set.delete(fn);};
 const send=(method,params={})=>new Promise((resolve,reject)=>{const key=++id;const timer=setTimeout(()=>{pending.delete(key);reject(Error('Browser command timed out: '+method));},25000);pending.set(key,{resolve,reject,timer});try{ws.send(JSON.stringify({id:key,method,params}));}catch(e){clearTimeout(timer);pending.delete(key);reject(e);}});
 return {send,on,close:()=>ws.close()};
}
const setup=`(()=>{
 performance.setResourceTimingBufferSize(2000);
 const m=window.__indusLab={lcp:null,cls:0,longTasks:0,blocking:0,interactions:{},fcp:null};
 const observe=(type,fn,options={})=>{try{new PerformanceObserver(list=>{for(const entry of list.getEntries())fn(entry);}).observe({type,buffered:true,...options});}catch{}};
 observe('largest-contentful-paint',e=>{m.lcp=e.startTime;});
 let windowStart=0,lastShift=0,cluster=0;
 observe('layout-shift',e=>{if(e.hadRecentInput)return;if(cluster&&e.startTime-lastShift<1000&&e.startTime-windowStart<5000)cluster+=e.value;else{windowStart=e.startTime;cluster=e.value;}lastShift=e.startTime;m.cls=Math.max(m.cls,cluster);});
 observe('longtask',e=>{m.longTasks++;m.blocking+=Math.max(0,e.duration-50);});
 observe('event',e=>{if(e.interactionId)m.interactions[e.interactionId]=Math.max(m.interactions[e.interactionId]||0,e.duration);},{durationThreshold:16});
 observe('paint',e=>{if(e.name==='first-contentful-paint')m.fcp=e.startTime;});
})();`;
const metrics=`(()=>{
 const n=performance.getEntriesByType('navigation')[0],m=window.__indusLab||{};
 const resources=performance.getEntriesByType('resource');
 const images=resources.flatMap(r=>{try{const u=new URL(r.name);const image=r.initiatorType==='img'||/\\.(?:webp|png|jpe?g|avif|svg)$/i.test(u.pathname)||u.pathname==='/api/public-media'||u.pathname==='/_next/image';if(!image)return[];return [{path:u.pathname==='/api/public-media'?u.pathname+(u.searchParams.has('w')?'?w='+u.searchParams.get('w'):'?original'):u.pathname,supabase:u.pathname==='/api/public-media',ms:r.duration,ttfb:r.responseStart>0?Math.max(0,r.responseStart-r.startTime):null,bytes:r.transferSize||0,body:r.encodedBodySize||0}];}catch{return[];}});
 return {url:location.href,ready:document.readyState,ttfb:n?.responseStart??null,dom:n?.domContentLoadedEventEnd??null,load:n?.loadEventEnd??null,lcp:m.lcp??null,cls:m.cls??null,fcp:m.fcp??null,longTasks:m.longTasks??0,blocking:m.blocking??0,jsRequests:resources.filter(x=>x.initiatorType==='script'||/\\.js(?:\\?|$)/.test(x.name)).length,fontRequests:resources.filter(x=>/\\.(?:woff2?|ttf|otf)(?:\\?|$)/i.test(x.name)).length,images};
})()`;
async function evaluate(cdp,expression){const result=await cdp.send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw Error('Browser evaluation failed');return result.result.value;}
async function loaded(cdp,method,params){
 let remove=()=>{},timer;
 const event=new Promise(resolve=>{remove=cdp.on('Page.loadEventFired',()=>resolve(true));timer=setTimeout(()=>resolve(false),20000);});
 try{const result=await cdp.send(method,params);if(result.errorText)throw Error(result.errorText);const completed=await event;return completed;}finally{clearTimeout(timer);remove();}
}
async function run(){
 if(typeof WebSocket!=='function')throw Error('Node.js 22+ is needed for browser measurement. No project changes were made.');
 const args=process.argv.slice(2),baseArg=args.find(x=>x.startsWith('--base=')),base=new URL(baseArg?baseArg.slice(7):'http://localhost:3000');
 if(!['localhost','127.0.0.1','[::1]'].includes(base.hostname)||!['http:','https:'].includes(base.protocol)||base.username||base.password||base.search||base.hash)throw Error('Only a local website URL is allowed for this lab test.');
 const routes=args.includes('--quick')?['/']:['/','/destinations'];
 const executable=browserPath();if(!executable)throw Error('Chrome/Edge not found. Set INDUS_BROWSER_PATH to the installed browser executable.');
 try{const health=await fetch(new URL('/',base),{signal:AbortSignal.timeout(25000)});if(!health.ok)throw Error('HTTP '+health.status);await health.body?.cancel();}catch(e){throw Error('Start the local website first: '+e.message);}
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'indus-browser-lab-'));
 const browserArgs=['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-extensions','--remote-debugging-port=0',`--user-data-dir=${profile}`,'about:blank'];
 if(process.platform==='linux'&&process.getuid?.()===0)browserArgs.unshift('--no-sandbox');
 let browser,cdp,removeListeners=[];const results=[];
 try{
  browser=spawn(executable,browserArgs,{stdio:'ignore',windowsHide:true});let startError;browser.on('error',e=>{startError=e;});
  const port=await until(()=>{if(startError)throw startError;const file=path.join(profile,'DevToolsActivePort');return fs.existsSync(file)?Number(fs.readFileSync(file,'utf8').split(/\r?\n/)[0]):0;});
  const tab=await until(async()=>{const r=await fetch(`http://127.0.0.1:${port}/json/list`,{signal:AbortSignal.timeout(3000)});const tabs=await r.json();return tabs.find(t=>t.type==='page'&&t.webSocketDebuggerUrl);});
  cdp=await connect(tab.webSocketDebuggerUrl);await cdp.send('Page.enable');await cdp.send('Runtime.enable');await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:false});await cdp.send('Page.addScriptToEvaluateOnNewDocument',{source:setup});
  let network=null;
  removeListeners.push(cdp.on('Network.requestWillBeSent',p=>{if(network)network.requests.add(p.requestId);}),cdp.on('Network.requestServedFromCache',p=>{if(network)network.cached.add(p.requestId);}),cdp.on('Network.responseReceived',p=>{if(network&&(p.response.fromDiskCache||p.response.fromPrefetchCache||p.response.fromServiceWorker))network.cached.add(p.requestId);}),cdp.on('Network.loadingFinished',p=>{if(network)network.bytes+=p.encodedDataLength||0;}),cdp.on('Network.loadingFailed',p=>{if(network&&!p.canceled)network.failed++;}));
  for(const device of [{name:'Desktop',width:1440,height:900,dpr:1,mobile:false},{name:'Mobile viewport',width:390,height:844,dpr:2,mobile:true}]){
   await cdp.send('Emulation.setDeviceMetricsOverride',{width:device.width,height:device.height,deviceScaleFactor:device.dpr,mobile:device.mobile,screenWidth:device.width,screenHeight:device.height});
   await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:device.mobile});
   for(const route of routes){
    await cdp.send('Network.clearBrowserCache');
    for(const cache of ['Browser-cold','Repeat']){
     network={requests:new Set(),cached:new Set(),bytes:0,failed:0};
     const target=new URL(route,base).href;
     const completed=await loaded(cdp,cache==='Repeat'?'Page.reload':'Page.navigate',cache==='Repeat'?{ignoreCache:false}:{url:target});
     await sleep(2200);
     const r=await evaluate(cdp,metrics);if(!r||new URL(r.url).pathname!==route)throw Error('Unexpected navigation: '+route);
     const imageStats=r.images.filter(i=>i.supabase);const visibleImages=await evaluate(cdp,`(()=>[...document.images].filter(i=>{const b=i.getBoundingClientRect();return b.width&&b.height&&b.top<innerHeight&&b.bottom>0}).map(i=>({loaded:i.complete&&i.naturalWidth>0,priority:i.fetchPriority||'auto'})))()`);
     const result={device:device.name,route,cache,loadEvent:completed,TTFB_ms:rounded(r.ttfb),FCP_ms:rounded(r.fcp),LCP_ms:rounded(r.lcp),CLS:r.cls===null?null:Number(r.cls.toFixed(3)),load_ms:rounded(r.load),longTasks:r.longTasks,blocking_ms:rounded(r.blocking),requests:network.requests.size,cached:network.cached.size,transfer_KB:Math.round(network.bytes/1000),failed:network.failed,jsRequests:r.jsRequests,fontRequests:r.fontRequests,visibleImages:`${visibleImages.filter(i=>i.loaded).length}/${visibleImages.length}`,supabaseImages:imageStats.length,supabaseTTFB_median_ms:median(imageStats.map(i=>i.ttfb)),slowImages:r.images.sort((a,b)=>b.ms-a.ms).slice(0,5).map(i=>({path:i.path,ms:rounded(i.ms),TTFB_ms:rounded(i.ttfb),KB:Math.round(i.body/1000)}))};
     // Collect a separate local, non-submitting interaction timing after the page-load snapshot.
     if(route==='/'&&device.mobile&&cache==='Repeat'){
      const point=await evaluate(cdp,`(()=>{const b=document.querySelector('button[aria-controls="indus-mobile-navigation"]');if(!b||b.getAttribute('aria-expanded')==='true')return null;const r=b.getBoundingClientRect();return r.width>0&&r.height>0?{x:r.left+r.width/2,y:r.top+r.height/2}:null;})()`);
      if(point){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...point,id:0}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(500);const interaction=await evaluate(cdp,`(()=>{const v=Object.values(window.__indusLab?.interactions||{});return v.length?Math.max(...v):null;})()`);result.sampleInteraction_ms=rounded(interaction);await cdp.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});await cdp.send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});}
     }
     results.push(result);network=null;
     console.log(`${device.name} ${route} ${cache}: TTFB ${result.TTFB_ms??'N/A'} ms | LCP ${result.LCP_ms??'N/A'} ms | CLS ${result.CLS??'N/A'} | ${result.transfer_KB} KB | visible images ${result.visibleImages}`);
    }
   }
  }
  const reportDir=path.join(os.tmpdir(),'IndusBrowserReports');fs.mkdirSync(reportDir,{recursive:true});const reportPath=path.join(reportDir,`performance-${new Date().toISOString().replace(/[:.]/g,'-')}.json`);
  fs.writeFileSync(reportPath,JSON.stringify({measuredAt:new Date().toISOString(),base:base.origin,notes:['Local lab, not field Core Web Vitals. Browser-cold clears browser cache, but server process/media cache may be warm. No network or CPU throttling; mobile is viewport emulation.','LCP and CLS are observation-window values. Blocking time is an approximation, not standardized TBT. Sample interaction is one local navigation-menu action, not field INP. Dev compilation can dominate results.'],results},null,2));
  console.table(results.map(({slowImages,...r})=>r));console.log('Report: '+reportPath);console.log('LOCAL BROWSER LAB COMPLETED (not production or field INP).');
 }finally{
  for(const remove of removeListeners)remove();if(cdp){try{await cdp.send('Browser.close');}catch{}try{cdp.close();}catch{}}
  if(browser&&browser.exitCode===null){if(process.platform==='win32'&&browser.pid)spawnSync('taskkill',['/PID',String(browser.pid),'/T','/F'],{stdio:'ignore',windowsHide:true});else browser.kill();}
  for(let i=0;i<4;i++){try{fs.rmSync(profile,{recursive:true,force:true});break;}catch{await sleep(300);}}
 }
}
run().catch(error=>{console.error(error.message);process.exitCode=1;});
