/* One admin-only notification service. All authoritative counts come from the server. */
const REFRESH='indus:notifications-refresh';
export const notificationTargets={
 contact:['Enquiries','Contact Messages'],trip_plan:['Enquiries','Request a Plan'],adventure:['Enquiries','Adventure Enquiries'],
 booking:['Bookings','All Bookings'],departure:['Bookings','Departure Calendar'],review:['Guest Reviews','Pending Approval'],
 email:['Email Management','Email History'],seo:['SEO Manager','SEO Audit'],search:['SEO Manager','Search Console'],analytics:['SEO Manager','Search Console'],
 groq_test:['Chatbot Management','AI Providers'],groq_error:['Chatbot Management','AI Providers'],groq_rate:['Chatbot Management','Usage & Limits'],backup_export:['Settings','Backup & Restore']
};
const aliases={search:[['Settings','Integrations']],analytics:[['Settings','Integrations']]};
const isEnquiry=k=>['contact','trip_plan','adventure'].includes(k);
const safeCount=n=>Number.isSafeInteger(n)&&n>0?n:0;
const labelCount=n=>n>99?'99+':String(n);
const element=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=String(text);if(cls)e.className=cls;return e;};
const button=(text,fn,cls)=>{const e=element('button',text,cls);e.type='button';e.onclick=fn;return e;};
const dateLabel=value=>{const d=new Date(value);return Number.isFinite(d.getTime())?new Intl.DateTimeFormat('en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Karachi'}).format(d):'';};
const itemKey=x=>JSON.stringify([x.kind,x.record_id,x.revision]);
const validData=x=>x&&x.counts&&typeof x.counts==='object'&&Array.isArray(x.items)&&Array.isArray(x.history);
export function notificationCounts(counts={},group,page){return Object.keys(notificationTargets).reduce((sum,k)=>{
 const n=safeCount(counts[k]);if(!n)return sum;if(group==='Dashboard')return sum+n;
 const destinations=[notificationTargets[k],...(aliases[k]||[])];
 return destinations.some(([g,p])=>g===group&&(!page||page===p||g==='Enquiries'&&page==='All Enquiries'))?sum+n:sum;
},0);}
// Keep navigation group aggregation consistent with individual child aliases.
export function notificationSeverity(counts={},group,page){const critical=['contact','trip_plan','adventure','email','search','analytics','groq_test','groq_error','backup_export'];return critical.some(k=>notificationCounts({[k]:counts[k]},group,page)>0)?'red':'amber';}
export function signalNotificationRefresh(){document.dispatchEvent(new Event(REFRESH));}
export async function notificationPost(data){const r=await fetch('/api/notifications',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',cache:'no-store',body:JSON.stringify(data),signal:AbortSignal.timeout(15000)});const j=await r.json();if(!r.ok)throw Error(j.error||'Notification operation failed');return j;}
export async function markEnquiryRead(id){try{const ok=await notificationPost({action:'read',kind:'enquiry',id});if(ok===true)signalNotificationRefresh();}catch{/* Keep unread on failure; the enquiry view remains usable. */}}
export async function observeNotification(kind,count){try{await notificationPost({action:'observe',kind,count});signalNotificationRefresh();}catch{/* Do not block a completed source operation when alert recording is unavailable. */}}

export function mountNotificationCenter(root,{openTarget,toast=()=>{},ready=()=>true,interval=30000}){
 const header=root.querySelector('.shell > header');if(!header)return {refresh:()=>{},paint:()=>{},dispose:()=>{},drawSection:()=>{}};
 const wrap=element('div',null,'indus-notify-wrap'),bell=button('',toggle,'indus-notify-bell');bell.setAttribute('aria-label','Notifications');bell.setAttribute('aria-expanded','false');
 const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('width','19');icon.setAttribute('height','19');icon.setAttribute('fill','none');icon.setAttribute('stroke','currentColor');icon.setAttribute('stroke-width','1.7');icon.setAttribute('aria-hidden','true');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');icon.append(path);bell.append(icon);
 const bellBadge=element('span',null,'indus-notify-badge red');bellBadge.hidden=true;bell.append(bellBadge);wrap.append(bell);header.insertBefore(wrap,header.querySelector('#backup')||header.lastElementChild);
 const panel=element('section',null,'indus-notify-panel');panel.hidden=true;panel.setAttribute('aria-label','Notification center');panel.id='indus-notify-panel';bell.setAttribute('aria-controls',panel.id);wrap.append(panel);
 let active=true,loaded=false,loading=false,queued=false,error='',state={counts:{},items:[],history:[]},tab='active',timer,scheduled,controller,sectionRoot=null,sectionKind=null,ackPending=new Set(),readGeneration=0;
 const total=()=>notificationCounts(state.counts,'Dashboard','');
 function paint(){if(!active)return;for(const b of root.querySelectorAll('#sidebar [data-group], #sidebar [data-nav]')){
   b.querySelector(':scope > .indus-notify-badge')?.remove();const g=b.dataset.group||b.dataset.nav,p=b.dataset.page||'',n=notificationCounts(state.counts,g,p);if(!n||!loaded)continue;
   const tag=element('span',labelCount(n),'indus-notify-badge '+notificationSeverity(state.counts,g,p));tag.setAttribute('aria-label',`${n} notifications${error?', last known count':''}`);tag.title=`${n} notifications${error?' (last known count)':''}`;
   if(b.dataset.group&&b.lastElementChild?.tagName==='SPAN')b.insertBefore(tag,b.lastElementChild);else b.append(tag);
  }
  const n=loaded?total():0;bellBadge.textContent=labelCount(n);bellBadge.hidden=!n;bell.setAttribute('aria-label',`Notifications${n?' ('+n+')':''}${error?', refresh failed':''}`);bell.classList.toggle('indus-notify-stale',!!error);bell.title=error?'Notifications unavailable; click to retry':n?`${n} active notifications`:'Notifications';
  if(!panel.hidden)draw();if(sectionRoot?.isConnected)drawSection(sectionRoot,sectionKind);
 }
 function close(){panel.hidden=true;bell.setAttribute('aria-expanded','false');}
 function toggle(){if(!panel.hidden){close();return;}panel.hidden=false;bell.setAttribute('aria-expanded','true');draw();if(!loaded||error)refresh();}
 function showTarget(x){if(openTarget(x)!==false){close();if(x.record_id&&!isEnquiry(x.kind))void acknowledge(x);}}
 async function acknowledge(x){const key=itemKey(x);if(ackPending.has(key))return;ackPending.add(key);if(!panel.hidden)draw();try{
  const ok=await notificationPost({action:'ack',kind:x.kind,id:x.record_id,revision:x.revision});
  if(ok!==true){toast('This notification changed. Refreshing alerts.');await refresh();return;}
  if(!active)return;
  // Invalidate any GET started before the successful acknowledgement.
  readGeneration++;
  if(state.items.some(i=>itemKey(i)===key)){
   state.items=state.items.filter(i=>itemKey(i)!==key);state.counts[x.kind]=Math.max(0,safeCount(state.counts[x.kind])-1);
   state.history=[{kind:x.kind,record_id:x.record_id,revision:x.revision,label:x.label,read_at:new Date().toISOString()},...state.history.filter(i=>itemKey(i)!==key)].slice(0,50);
  }
  paint();await refresh();
 }catch(e){toast(e.message||'Could not mark notification as read');}finally{ackPending.delete(key);if(!panel.hidden)draw();}}
 function row(x,history=false){const r=element('div',null,'indus-notify-row');const body=element('div',null,'indus-notify-row-body');const label=element('strong',x.label);const meta=element('small',dateLabel(history?x.read_at:x.happened));body.append(label,meta);if(history){r.append(body);return r;}
  const dot=element('span',null,'indus-notify-dot '+(x.severity==='red'?'red':'amber'));dot.setAttribute('aria-hidden','true');r.append(dot,body);const open=button('Open',()=>showTarget(x),'indus-notify-open');r.append(open);const ack=button(x.kind==='departure'?'Acknowledge':'Mark as read',()=>acknowledge(x),'indus-notify-open');ack.disabled=ackPending.has(itemKey(x));r.append(ack);return r;
 }
 function draw(){panel.replaceChildren();const h=element('div',null,'indus-notify-heading');h.append(element('strong','Notifications'),button('Refresh',()=>refresh(),'indus-notify-open'),button('×',close,'indus-notify-close'));panel.append(h);const tabs=element('div',null,'indus-notify-tabs');for(const [k,label] of [['active',`Active${loaded?' ('+total()+')':''}`],['history','Read history']]){const b=button(label,()=>{tab=k;draw();},tab===k?'active':'');b.setAttribute('aria-pressed',String(tab===k));tabs.append(b);}panel.append(tabs);
  if(error)panel.append(element('p',loaded?'Refresh failed. Showing last successful counts.':error,'indus-notify-message'));
  if(!loaded){panel.append(element('p',loading?'Loading…':'Notifications have not loaded.','indus-notify-message'));return;}
  const list=element('div',null,'indus-notify-list');const data=tab==='history'?state.history:state.items;
  if(!data.length)list.append(element('p',tab==='history'?'No read history yet.':'You are all caught up.','indus-notify-message'));
  else for(const x of data)list.append(row(x,tab==='history'));
  if(tab==='active'&&total()>data.length){const extra=element('div',null,'indus-notify-message');extra.append(element('p','More alerts are available in their management pages.'));for(const k of Object.keys(notificationTargets)){const count=safeCount(state.counts[k]),shown=state.items.filter(x=>x.kind===k).length;if(count>shown){const [g,p]=notificationTargets[k];extra.append(button(`${p} (${count})`,()=>showTarget({kind:k,record_id:'',revision:''}),'indus-notify-open'));}}list.append(extra);}
  panel.append(list);const footer=element('div',state.checked_at?'Last checked '+dateLabel(state.checked_at):'','indus-notify-footer');panel.append(footer);
 }
 function drawSection(target,kind){sectionRoot=target;sectionKind=kind;target.replaceChildren();const kinds=kind==='integrations'?['search','analytics']:['backup_export'];const data=state.items.filter(x=>kinds.includes(x.kind));if(data.length){const card=element('div',null,'panel indus-notify-section');card.append(element('h2','Attention required'));for(const x of data)card.append(row(x));target.append(card);}else if(kind==='integrations'){const card=element('div',null,'panel indus-notify-section');card.append(element('h2','Integration shortcuts'),button('Google Search Console / Analytics',()=>showTarget({kind:'search',record_id:''})),button('AI Providers',()=>showTarget({kind:'groq_test',record_id:''})));target.append(card);}}
 async function refresh(){if(!active||!ready()||document.visibilityState==='hidden')return;if(loading){queued=true;return;}loading=true;const generation=readGeneration;controller=new AbortController();const timeout=setTimeout(()=>controller?.abort(),15000);try{
  const r=await fetch('/api/notifications',{cache:'no-store',credentials:'same-origin',signal:controller.signal});const j=await r.json();if(!r.ok||!validData(j))throw Error(j?.error||'Notifications unavailable.');if(!active)return;if(generation!==readGeneration){queued=true;return;}
  const old=state.counts,wasLoaded=loaded;state={...j,counts:Object.fromEntries(Object.keys(notificationTargets).map(k=>[k,safeCount(j.counts[k])])),items:j.items.filter(x=>x&&notificationTargets[x.kind]),history:j.history.filter(x=>x&&notificationTargets[x.kind])};loaded=true;error='';
  if(wasLoaded){const increases=Object.keys(notificationTargets).reduce((sum,k)=>sum+Math.max(0,state.counts[k]-safeCount(old[k])),0);if(increases)toast(`${increases} new notification${increases===1?'':'s'}`);}
 }catch(e){if(active)error=e.message||'Notifications unavailable.';}finally{clearTimeout(timeout);loading=false;if(active){paint();if(queued){queued=false;schedule();}}}}
 function schedule(){if(!active)return;clearTimeout(scheduled);scheduled=setTimeout(refresh,350);}
 function visible(){if(document.visibilityState==='visible')schedule();else controller?.abort();}
 function outside(e){if(!panel.hidden&&!wrap.contains(e.target))close();}
 function keydown(e){if(e.key==='Escape'&&!panel.hidden){close();bell.focus();}}
 document.addEventListener(REFRESH,schedule);document.addEventListener('visibilitychange',visible);document.addEventListener('pointerdown',outside);document.addEventListener('keydown',keydown);window.addEventListener('focus',schedule);
 timer=setInterval(refresh,Math.max(10000,interval));
 return {refresh:schedule,paint,drawSection,dispose(){active=false;clearInterval(timer);clearTimeout(scheduled);controller?.abort();document.removeEventListener(REFRESH,schedule);document.removeEventListener('visibilitychange',visible);document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',keydown);window.removeEventListener('focus',schedule);for(const b of root.querySelectorAll('#sidebar .indus-notify-badge'))b.remove();wrap.remove();}};
}

export function mountNotificationEmailHistory(target,{openTarget}){let active=true,page=0,failed=true,generation=0;async function load(){const n=++generation;target.replaceChildren(element('h1','Email History'),element('p','Review recorded delivery attempts and resolve failures.'));const controls=element('div',null,'toolbar');const filter=element('select');filter.setAttribute('aria-label','Email history filter');for(const [v,l] of [['failed','Failed attempts'],['all','All attempts']]){const o=element('option',l);o.value=v;o.selected=failed===(v==='failed');filter.append(o);}filter.onchange=()=>{failed=filter.value==='failed';page=0;load();};controls.append(filter,button('Refresh',load));target.append(controls);const status=element('p','Loading…');target.append(status);try{const d=await notificationPost({action:'email_history',page,failed});if(!active||n!==generation)return;status.remove();const panel=element('div',null,'panel tablewrap');const table=element('table'),thead=element('thead'),tr=element('tr');for(const name of ['Type','Subject','Status','Recorded','Action'])tr.append(element('th',name));thead.append(tr);table.append(thead);const tbody=element('tbody');for(const r of d.rows){const t=element('tr');for(const val of [r.kind,r.subject,r.status,dateLabel(r.created_at)])t.append(element('td',val));const td=element('td');td.append(button('View enquiry',()=>openTarget({kind:'email',record_id:r.enquiry_id})));t.append(td);tbody.append(t);}table.append(tbody);if(d.rows.length)panel.append(table);else panel.append(element('p','No matching email attempts.'));target.append(panel);const pager=element('div',null,'toolbar');const prev=button('Previous',()=>{page--;load();});prev.disabled=page===0;const next=button('Next',()=>{page++;load();});next.disabled=(page+1)*50>=d.total;pager.append(prev,element('span',`${d.total} records`),next);target.append(pager);}catch(e){if(active&&n===generation)status.textContent=e.message||'Email history unavailable.';}}load();return ()=>{active=false;generation++;};}
