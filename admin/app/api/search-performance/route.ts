import {recordNotificationObservation} from '../../../lib/notification-observation';
import {readConfig,googleToken} from '../../../lib/google-integrations';
import {serverSupabase} from '../../../lib/supabase-server';
import {isAllowedOrigin} from '../../../lib/request-origin';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers});
export async function POST(req:Request){
 if(!isAllowedOrigin(req))return reply({error:'Invalid origin'},403);
 let supa:Awaited<ReturnType<typeof serverSupabase>>|undefined,checking=false;
 try{
 supa=await serverSupabase();if((await supa.rpc('indus_workspace_read')).error)return reply({error:'Admin access required'},403);
 const raw=await req.text();if(raw.length>1024)return reply({error:'Invalid request'},400);const {days}=JSON.parse(raw);if(![7,28,90].includes(days))return reply({error:'Invalid date range'},400);
 const config=await readConfig();if(!config?.property)return reply({error:'Google Search Console not configured.'},503);checking=true;const property=config.property,access_token=await googleToken(config,'https://www.googleapis.com/auth/webmasters.readonly');
 const end=new Date(Date.now()-3*86400000).toISOString().slice(0,10),start=new Date(Date.now()-(days+2)*86400000).toISOString().slice(0,10);
 const query=async(dimensions:string[])=>{const r=await fetch('https://www.googleapis.com/webmasters/v3/sites/'+encodeURIComponent(property)+'/searchAnalytics/query',{method:'POST',headers:{Authorization:'Bearer '+access_token,'Content-Type':'application/json'},body:JSON.stringify({startDate:start,endDate:end,dimensions,rowLimit:dimensions.length?1000:1,type:'web',dataState:'final'}),signal:AbortSignal.timeout(20000),cache:'no-store'});if(!r.ok)throw Error('Google query HTTP '+r.status);const d=await r.json();return Array.isArray(d.rows)?d.rows:[];};
 const [tot,q,p,c,d]=await Promise.all([query([]),query(['query']),query(['page']),query(['country']),query(['device'])]);await recordNotificationObservation(supa,'search',0);return reply({property,start,end,total:tot[0]||{clicks:0,impressions:0,ctr:0,position:0},query:q,page:p,country:c,device:d});
 }catch{if(checking&&supa)await recordNotificationObservation(supa,'search',1);return reply({error:'Search Console request failed. Verify property permissions, API enablement and credentials.'},502);}
}
