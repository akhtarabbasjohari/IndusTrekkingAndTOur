import { serverSupabase } from '../../../lib/supabase-server';
import { isAllowedOrigin } from '../../../lib/request-origin';
import {deliver,seal,unseal,validate,validEmail,type Provider} from '../../../lib/email-provider';
const headers={'Cache-Control':'private, no-store'};
function error(status:number){return Response.json({error:'Email settings unavailable or provider test failed'},{status,headers});}
function safe(p:Provider){return {provider:p.provider,sender:p.sender,user:p.user,name:p.name,hasSecret:true};}
async function read(){const s=await serverSupabase();const r=await s.rpc('indus_email_settings',{p_settings:null});if(r.error)throw Error('Denied');const c=await s.rpc('indus_email_provider',{p_cipher:null});if(c.error)throw Error('Denied');return {s,settings:r.data,cipher:typeof c.data==='string'?c.data:''};}
export async function GET(){try{const {settings,cipher}=await read();return Response.json({...settings,transport:cipher?safe(unseal(cipher)):null},{headers});}catch{return error(403);}}
export async function POST(req:Request){if(!isAllowedOrigin(req))return error(403);try{const {s,settings,cipher}=await read();const text=await req.text();if(text.length>8000)return error(413);const p=JSON.parse(text);if(p.action==='provider'){
 const previous=cipher?unseal(cipher):null;const transport=validate({provider:p.provider,sender:p.sender,user:p.user||'',name:p.name,secret:p.secret||(previous && previous.provider===p.provider?previous.secret:'')});const target=settings.recipients?.[0];if(!validEmail(target))return error(400);
 const encrypted=seal(transport);await deliver(transport,[target],'Indus email provider test','Your new email provider accepted this test message.');const r=await s.rpc('indus_email_provider',{p_cipher:encrypted});if(r.error)return error(400);return Response.json({...settings,transport:safe(transport)},{headers});}
 if(!Array.isArray(p.recipients))return error(400);const r=await s.rpc('indus_email_settings',{p_settings:{recipients:p.recipients.map((x:unknown)=>typeof x==='string'?x.trim():'').filter(Boolean),contact:p.contact,trip_plan:p.trip_plan,adventure:p.adventure}});if(r.error)return error(400);return Response.json({...r.data,transport:cipher?safe(unseal(cipher)):null},{headers});}catch{return error(400);}}
