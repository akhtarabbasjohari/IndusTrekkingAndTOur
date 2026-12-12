import {serverSupabase} from '../../../lib/supabase-server';
import {isAllowedOrigin} from '../../../lib/request-origin';
export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers});
export async function POST(req:Request){
 if(!isAllowedOrigin(req))return reply({error:'Invalid origin'},403);
 try{
 const reader=req.body?.getReader();if(!reader)return reply({error:'Missing request'},400);const chunks:Uint8Array[]=[];let size=0;
 for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>100000){await reader.cancel();return reply({error:'Request too large'},413);}chunks.push(value);}
 const p=JSON.parse(Buffer.concat(chunks).toString('utf8'));if(!p||!['list','detail','create','edit','queue','cancel','retry'].includes(p.action)||!p.data||typeof p.data!=='object'||Array.isArray(p.data))return reply({error:'Invalid request'},400);
 const s=await serverSupabase();const r=await s.rpc('indus_campaign_admin',{p_action:p.action,p_data:p.data});
 if(r.error)return reply({error:r.error.code==='42501'?'Admin access required':r.error.code==='P0001'?r.error.message:'Campaign request failed. Check migration and refresh.'},r.error.code==='42501'?403:400);
 return reply(r.data);
 }catch{return reply({error:'Campaign service unavailable'},503);}
}
