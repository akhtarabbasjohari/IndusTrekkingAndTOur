import {recordNotificationObservation} from '../../../lib/notification-observation';
import {serverSupabase} from '../../../lib/supabase-server';
import {readConfig,googleToken,gscQuery} from '../../../lib/google-integrations';
export const dynamic='force-dynamic';
export const runtime='nodejs';
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
const date=(x:string)=>/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
const today=()=>new Date(Date.now()+5*3600000).toISOString().slice(0,10);
export async function GET(req:Request){try{
 const q=new URL(req.url).searchParams,start=q.get('start')||'',end=q.get('end')||'';
 if(!date(start)||!date(end)||end<start||end>today()||Date.parse(end)-Date.parse(start)>366*86400000)return reply({error:'Invalid date range'},400);
 const s=await serverSupabase();
 if(q.get('analytics')!=='1'){const r=await s.rpc('indus_dashboard',{p_start:start,p_end:end});
 if(r.error)return reply({error:r.error.code==='42501'?'Admin access required':r.error.code==='PGRST202'?'Run the dashboard SQL migration first.':'Dashboard data unavailable.'},r.error.code==='42501'||r.status===401||r.status===403?403:503);
 return reply(r.data);}
 const membership=await s.rpc('indus_check_admin');if(membership.error||membership.data!==true)return reply({error:'Admin access required'},403);
 let config;try{config=await readConfig();}catch{return reply({ga:{status:'unavailable'},gsc:{status:'unavailable'}});}
 const finalEnd=new Date(Date.now()-3*86400000).toISOString().slice(0,10),gEnd=end<finalEnd?end:finalEnd;
 const ga=async()=>{if(!config?.gaProperty)return {status:'not configured'};try{const token=await googleToken(config,'https://www.googleapis.com/auth/analytics.readonly');const res=await fetch('https://analyticsdata.googleapis.com/v1beta/properties/'+config.gaProperty+':runReport',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({dateRanges:[{startDate:start,endDate:end}],metrics:[{name:'activeUsers'},{name:'sessions'}]}),signal:AbortSignal.timeout(12000),cache:'no-store'});if(!res.ok)throw Error();const j=await res.json();if(!Array.isArray(j.rows)&&j.rowCount!==0)throw Error();const v=j.rows?.[0]?.metricValues;return {status:'ok',users:Number(v?.[0]?.value||0),sessions:Number(v?.[1]?.value||0)};}catch{return {status:'unavailable'};}};
 const gsc=async()=>{if(!config?.property)return {status:'not configured'};if(gEnd<start)return {status:'awaiting finalized data'};try{const token=await googleToken(config,'https://www.googleapis.com/auth/webmasters.readonly');const rows=await gscQuery(config,token,start,gEnd,[]);return {status:'ok',clicks:Number(rows[0]?.clicks||0),impressions:Number(rows[0]?.impressions||0),end:gEnd};}catch{return {status:'unavailable'};}};
 const [a,b]=await Promise.all([ga(),gsc()]);await Promise.all([...(a.status==='ok'||a.status==='unavailable'?[recordNotificationObservation(s,'analytics',a.status==='ok'?0:1)]:[]),...(b.status==='ok'||b.status==='unavailable'?[recordNotificationObservation(s,'search',b.status==='ok'?0:1)]:[])]);return reply({ga:a,gsc:b});
 }catch{return reply({error:'Dashboard unavailable'},503);}}
