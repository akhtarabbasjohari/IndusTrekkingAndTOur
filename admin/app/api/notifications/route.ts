import {serverSupabase} from '../../../lib/supabase-server';
import {isAllowedOrigin} from '../../../lib/request-origin';
import {readMetrics} from '../../../lib/chatbot-metrics';
export const runtime='nodejs';export const dynamic='force-dynamic';
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
const denied=(code?:string)=>['42501','PGRST301','PGRST302','PGRST303'].includes(code||'');
const dbError=(code?:string)=>reply({error:denied(code)?'Admin access required':code==='PGRST202'?'Run the notifications SQL migration first.':'Notifications unavailable.'},denied(code)?403:503);
const notificationKinds=new Set(["contact","trip_plan","adventure","booking","departure","review","email","seo","search","analytics","groq_test","groq_error","groq_rate","backup_export"]);
async function metricAlert(){
 const last=(await readMetrics().catch(()=>null))?.last;
 if(!last)return null;
 const at=Date.parse(last.at),now=Date.now();if(!Number.isFinite(at))return null;
 const limited=last.status===429&&(last.cooldownUntil>now||now-at<60000),failed=last.status!==429&&(last.status===0||last.status>=400);
 if(!limited&&!failed)return null;
 const kind=limited?'groq_rate':'groq_error';
 return {kind,record_id:kind,revision:new Date(at).toISOString(),label:limited?'Groq rate limit active (last recorded)':'Latest Groq request failed',happened:last.at,severity:limited?'amber':'red'};
}
export async function GET(){try{
 const s=await serverSupabase();const r=await s.rpc('indus_notifications');if(r.error)return dbError(r.error.code);
 const data=r.data;if(!data||typeof data.counts!=='object'||!Array.isArray(data.items)||!Array.isArray(data.history))return reply({error:'Invalid notifications response'},503);
 const metric=await metricAlert();
 if(metric){const seen=await s.rpc('indus_notification_metric_read',{p_kind:metric.kind,p_revision:metric.revision});if(seen.error)return dbError(seen.error.code);if(seen.data!==true){data.counts[metric.kind]=1;data.items.unshift(metric);}}
 return reply(data);
}catch{return reply({error:'Notifications unavailable'},503);}}
export async function POST(req:Request){if(!isAllowedOrigin(req))return reply({error:'Invalid request origin'},403);try{
 const reader=req.body?.getReader();if(!reader)return reply({error:'Missing request'},400);const chunks:Uint8Array[]=[];let length=0;for(;;){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>2048){await reader.cancel();return reply({error:'Request too large'},413);}chunks.push(value);}
 const p=JSON.parse(Buffer.concat(chunks).toString('utf8'));const s=await serverSupabase();
 let r;
 if(p?.action==='read'&&['enquiry','departure'].includes(p.kind)&&typeof p.id==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(p.id))r=await s.rpc('indus_notification_read',{p_kind:p.kind,p_id:p.id,p_revision:typeof p.revision==='string'?p.revision.slice(0,80):''});
 else if(p?.action==='ack'&&typeof p.kind==='string'&&notificationKinds.has(p.kind)&&typeof p.id==='string'&&p.id.length>=1&&p.id.length<=120&&typeof p.revision==='string'&&p.revision.length<=80){
  if(p.kind==='groq_error'||p.kind==='groq_rate'){const seen=await s.rpc('indus_notification_metric_read',{p_kind:p.kind,p_revision:p.revision});if(seen.error)return dbError(seen.error.code);if(p.id!==p.kind)return reply(false);if(seen.data===true)return reply(true);const metric=await metricAlert();if(!metric||metric.kind!==p.kind||metric.revision!==p.revision)return reply(false);}
  r=await s.rpc('indus_notification_ack',{p_kind:p.kind,p_id:p.id,p_revision:p.revision});
 }
 else if(p?.action==='observe'&&['seo','search','analytics','groq_test','backup_export'].includes(p.kind)&&Number.isInteger(p.count)&&p.count>=0&&p.count<=10000000&&(p.kind==='seo'||p.count<=1))r=await s.rpc('indus_notification_observe',{p_kind:p.kind,p_count:p.count});
 else if(p?.action==='email_history'&&Number.isInteger(p.page)&&p.page>=0&&p.page<=100000&&typeof p.failed==='boolean')r=await s.rpc('indus_notification_email_history',{p_page:p.page,p_failed:p.failed});
 else return reply({error:'Invalid notification action'},400);
 if(r.error)return dbError(r.error.code);return reply(r.data);
}catch{return reply({error:'Notification operation failed'},400);}}
