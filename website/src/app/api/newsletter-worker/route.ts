import {createHash,randomBytes,timingSafeEqual} from 'node:crypto';
import {deliver,unseal,validate} from '../../../lib/email-provider';
import {approvedOrigin} from '../../../lib/cms/indexing-policy';
const reply=(data:object,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(req:Request){
 const secret=process.env.INDUS_EMAIL_SERVICE_TOKEN||'';const supplied=req.headers.get('authorization')||'';
 const expected=Buffer.from('Bearer '+secret),actual=Buffer.from(supplied);
 if(!/^[a-fA-F0-9]{64}$/.test(secret)||expected.length!==actual.length||!timingSafeEqual(expected,actual))return reply({error:'Denied'},403);
 const origin=approvedOrigin(process.env.INDUS_SITE_URL,process.env.INDUS_INDEXING_ORIGIN);
 // Never send subscribers links pointing to localhost or a temporary development origin.
 if(!origin)return reply({error:'Approved public site URL required'},503);
 const url=process.env.INDUS_SUPABASE_URL,key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY;if(!url||!key)return reply({error:'Missing database configuration'},503);
 async function rpc(action:string,data:object){const auth:Record<string,string>={apikey:key!,'Content-Type':'application/json'};if(key!.split('.').length===3)auth.Authorization='Bearer '+key;const r=await fetch(new URL('/rest/v1/rpc/indus_campaign_worker',url),{method:'POST',headers:auth,body:JSON.stringify({p_token:secret,p_action:action,p_data:data}),cache:'no-store',signal:AbortSignal.timeout(10000),redirect:'error'});if(!r.ok)throw Error('Database unavailable');return r.json();}
 try{
 const token=randomBytes(32).toString('hex');const d=await rpc('claim',{hash:createHash('sha256').update(token).digest('hex')});
 if(!d.id)return reply({state:d.limited?'daily_limit':d.busy?'busy':'idle'});
 const ref={id:d.id,attempt:d.attempt};let state='unconfirmed';
 try{
 const provider=validate(d.provider_cipher?unseal(d.provider_cipher):{provider:'gmail',sender:process.env.INDUS_SMTP_USER||'',user:process.env.INDUS_SMTP_USER||'',secret:process.env.INDUS_SMTP_PASSWORD||'',name:'Indus Trekking & Tour'});
 const check=await rpc('check',ref);if(check.allowed!==true)return reply({state:'skipped'});
 const link=new URL('/newsletter#unsubscribe='+token,origin).href;
 await deliver(provider,[d.email],d.subject,d.body+'\n\nIndus Trekking & Tour\nYou receive this email because you confirmed your newsletter subscription.\nUnsubscribe: '+link);
 state='accepted';
 }catch{/* Do not automatically repeat an uncertain delivery. */}
 await rpc('finish',{...ref,state});return reply({state});
 }catch{return reply({error:'Worker unavailable or result could not be saved'},503);}
}
