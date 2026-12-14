import {serverSupabase} from '../../../lib/supabase-server';
import {isAllowedOrigin} from '../../../lib/request-origin';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers});
export async function POST(req:Request){
 if(!isAllowedOrigin(req))return reply({error:'Invalid origin'},403);
 try{const reader=req.body?.getReader();if(!reader)return reply({error:'Missing request'},400);const chunks:Uint8Array[]=[];let size=0;for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>12000){await reader.cancel();return reply({error:'Request too large'},413);}chunks.push(value);}const p=JSON.parse(Buffer.concat(chunks).toString('utf8'));
 const s=await serverSupabase();const check=await s.rpc('indus_check_admin');if(check.error||check.data!==true)return reply({error:'Admin required'},403);
 let r;
 if(p?.service==='access'&&['list','grant','revoke'].includes(p.action)){
  if(p.action!=='list'&&(typeof p.id!=='string'||! /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.test(p.id)))return reply({error:'Valid Auth user UUID required'},400);
  r=await s.rpc('indus_admin_access',{p_action:p.action,p_user:p.action==='list'?null:p.id});
 }else if(p?.service==='templates'&&['list','save'].includes(p.action)){
  if(p.action==='save'&&(!['newsletter','contact','trip_plan','adventure'].includes(p.kind)||typeof p.subject!=='string'||typeof p.body!=='string'))return reply({error:'Invalid template'},400);
  r=await s.rpc('indus_message_templates',{p_kind:p.action==='save'?p.kind:null,p_subject:p.action==='save'?p.subject:null,p_body:p.action==='save'?p.body:null});
 }else return reply({error:'Invalid operation'},400);
 if(r.error)return reply({error:r.error.code==='42501'?'Insufficient permissions':'Database operation failed. Verify migration and input.'},r.error.code==='42501'?403:400);
 return reply(r.data);
 }catch{return reply({error:'Request unavailable'},503);}
}
