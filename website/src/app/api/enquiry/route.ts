import {renderEnquiryEmail,logoBase64,logoCid} from '../../../lib/enquiry-email';
import {deliver,unseal} from '../../../lib/email-provider';
const headers={'Cache-Control':'no-store'};
const emailOk=(v:unknown):v is string=>typeof v==='string'&&v.length<=254&&/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v);
function fail(status:number){return Response.json({error:status===429?'Too many requests. Please try later.':'Your request could not be sent. Please try again.'},{status,headers});}
export async function POST(req:Request){try{
 const origin=req.headers.get('origin');const allowed=new Set(['http://localhost:3000','http://127.0.0.1:3000']);if(process.env.INDUS_SITE_URL)allowed.add(new URL(process.env.INDUS_SITE_URL).origin);if(!origin||!allowed.has(origin)||req.headers.get('sec-fetch-site')==='cross-site')return fail(403);
 const reader=req.body?.getReader();if(!reader)return fail(400);const chunks:Uint8Array[]=[];let n=0;for(;;){const {done,value}=await reader.read();if(done)break;n+=value.byteLength;if(n>16000){await reader.cancel();return fail(413);}chunks.push(value);}const p=JSON.parse(Buffer.concat(chunks).toString('utf8'));
 if(!p||!['contact','trip_plan','adventure'].includes(p.kind)||!emailOk(p.email)||typeof p.name!=='string'||!p.name.trim()||p.name.length>240||typeof p.message!=='string'||p.message.trim().length<5||p.message.length>10000||p.consent!==true)return fail(400);
 const url=process.env.INDUS_SUPABASE_URL,key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY,token=process.env.INDUS_EMAIL_SERVICE_TOKEN,user=process.env.INDUS_SMTP_USER,pass=process.env.INDUS_SMTP_PASSWORD;if(!url||!key||!token)return fail(503);
 const r=await fetch(new URL('/rest/v1/rpc/indus_email_claim',url),{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({p_token:token,p_kind:p.kind,p_email:p.email.toLowerCase()}),cache:'no-store',signal:AbortSignal.timeout(5000)});if(!r.ok)return fail(503);const claim=await r.json();if(claim?.limited)return fail(429);if(!Array.isArray(claim?.recipients)||!claim.recipients.length||!claim.recipients.every(emailOk))return fail(503);
 const label=p.kind==='contact'?'Contact enquiry':p.kind==='adventure'?'Adventure enquiry':'Trip plan request';
 const provider=claim.provider_cipher?unseal(claim.provider_cipher):{provider:'gmail',sender:user||'',user:user||'',secret:pass||'',name:'Indus Trekking & Tour'};
 const branded=renderEnquiryEmail(p);
 await deliver(provider,claim.recipients,'Indus website — '+label,branded.text,p.email,{html:branded.html,logoBase64,logoCid});return Response.json({ok:true},{headers});
 }catch{return fail(502);}}
