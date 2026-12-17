import {createHash,randomBytes} from 'node:crypto';
import {isAllowedOrigin} from '../../../lib/request-origin';
import {deliver,unseal,validEmail,emailOutcome} from '../../../lib/email-provider';
import {siteOrigin} from '../../../lib/cms/site-origin';
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
const headers={'Cache-Control':'no-store','Referrer-Policy':'no-referrer'};
const reply=(data:object,status=200)=>Response.json(data,{status,headers});
async function rpc(name:string,body:object){const url=process.env.INDUS_SUPABASE_URL,key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY;if(!url||!key)throw Error('Unavailable');const auth:Record<string,string>={apikey:key,'Content-Type':'application/json'};if(key.split('.').length===3)auth.Authorization='Bearer '+key;const r=await fetch(new URL('/rest/v1/rpc/'+name,url),{method:'POST',headers:auth,body:JSON.stringify(body),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(5000)});if(!r.ok)throw Error('Unavailable');return r.json();}
export async function POST(req:Request){
 if(!isAllowedOrigin(req))return reply({error:'Invalid origin'},403);
 try{
 const reader=req.body?.getReader();if(!reader)return reply({error:'Missing request'},400);const chunks:Uint8Array[]=[];let size=0;for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4096){await reader.cancel();return reply({error:'Request too large'},413);}chunks.push(value);}
 const p=JSON.parse(Buffer.concat(chunks).toString('utf8'));
 if(p?.action==='confirm'||p?.action==='unsubscribe'){
 if(typeof p.token!=='string'||! /^[a-f0-9]{64}$/.test(p.token))return reply({error:'Invalid link'},400);
 const ok=await rpc('indus_newsletter_choice',{p_hash:hash(p.token),p_action:p.action});return ok===true?reply({ok:true}):reply({error:'Invalid or expired link. Please subscribe again.'},400);
 }
 if(p?.action!==undefined&&p.action!=='subscribe')return reply({error:'Invalid action'},400);
 const email=typeof p?.email==='string'?p.email.trim().toLowerCase():'';if(!validEmail(email)||p?.consent!==true)return reply({error:'Enter a valid email and agree to receive newsletters.'},400);
 const origin=siteOrigin(process.env.INDUS_SITE_URL)|| (process.env.NODE_ENV!=='production'?new URL(req.url):undefined);const secret=process.env.INDUS_EMAIL_SERVICE_TOKEN;if(!origin||!secret)return reply({error:'Subscription temporarily unavailable.'},503);
 const token=randomBytes(32).toString('hex');const claim=await rpc('indus_newsletter_request',{p_token:secret,p_email:email,p_hash:hash(token)});
 if(claim?.limited)return reply({error:'Please try again later.'},429);
 if(claim?.send===true){
 let delivery:'accepted'|'failed'|'unknown'='unknown';
 try{const provider=claim.provider_cipher?unseal(claim.provider_cipher):{provider:'gmail',sender:process.env.INDUS_SMTP_USER||'',user:process.env.INDUS_SMTP_USER||'',secret:process.env.INDUS_SMTP_PASSWORD||'',name:'Indus Trekking & Tour'};const link=(action:string)=>new URL('/newsletter#'+action+'='+token,origin).href;
 let template:{subject?:string;body?:string}|null=null;try{template=await rpc('indus_message_template_read',{p_token:secret,p_kind:'newsletter'});}catch{/* Existing default remains available. */}
 await deliver(provider,[email],typeof template?.subject==='string'?template.subject:'Confirm your Indus newsletter subscription',(typeof template?.body==='string'?template.body:'Please confirm your request to receive travel updates from Indus Trekking & Tour:')+'\n'+link('confirm')+'\n\nIf you did not request this, ignore this message or cancel here:\n'+link('unsubscribe'));delivery='accepted';
 }catch(error){const outcome=emailOutcome(error);delivery=outcome.status==='failed'?'failed':'unknown';console.warn('[INDUS newsletter] Sending outcome:',outcome.reason);}
 // The existing RPC accepts only accepted/failed. A new request with no recorded result is shown as unknown by the subscriber list.
 if(delivery!=='unknown'){try{const recorded=await rpc('indus_newsletter_delivery',{p_token:secret,p_hash:hash(token),p_status:delivery});if(recorded!==true)console.warn('[INDUS newsletter] Delivery result not recorded');}catch{console.warn('[INDUS newsletter] Delivery result could not be recorded');}}
 if(delivery==='unknown')return reply({ok:true,delivery:'unknown'});
 if(delivery==='failed')return reply({error:'Confirmation email could not be sent. Please try again later.'},503);
 }
 return reply({ok:true});
 }catch{return reply({error:'Unable to complete your request. Please try again later.'},503);}
}
