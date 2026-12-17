import {buildEnquiry} from "../../../lib/trip-enquiry-message";
import {getPublishedCatalogue} from "../../../lib/cms/adventure-catalog";
import {validateTrip} from "../../../lib/trip-validation";
import { isAllowedOrigin } from '../../../lib/request-origin';
import { renderEnquiryEmail, logoBase64, logoCid } from '../../../lib/enquiry-email';
import { deliver, unseal, emailOutcome } from '../../../lib/email-provider';

const headers = { 'Cache-Control': 'no-store' };
const emailOk = (v: unknown): v is string => typeof v === 'string' && v.length <= 254 && /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(v);
const uuidOk = (v: unknown): v is string => typeof v === 'string' && /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(v);
function fail(status: number) {
  return Response.json({ error: status === 429 ? 'Too many requests. Please try later.' : 'Your request could not be received. Please try again.' }, { status, headers });
}
async function rpc(url: string, key: string, name: string, args: Record<string, unknown>) {
  const r = await fetch(new URL('/rest/v1/rpc/' + name, url), {
    method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' },
    body: JSON.stringify(args), cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(5000),
  });
  if (!r.ok) throw Error('Database request failed');
  return await r.json();
}
export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) return fail(403);
  try {
    const reader = req.body?.getReader();
    if (!reader) return fail(400);
    const chunks: Uint8Array[] = []; let n = 0;
    for (;;) {
      const { done, value } = await reader.read(); if (done) break;
      n += value.byteLength; if (n > 16000) { await reader.cancel(); return fail(413); }
      chunks.push(value);
    }
    let p;
    try { p = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return fail(400); }
    if (!p || !['contact', 'trip_plan', 'adventure'].includes(p.kind) || !emailOk(p.email) || typeof p.name !== 'string' || !p.name.trim() || p.name.length > 240 || typeof p.message !== 'string' || p.message.trim().length < 5 || p.message.length > 10000 || p.consent !== true) return fail(400);
    let message=p.message as string;
    if(p.kind!=="contact"){
      const t=p.trip;
      if(!t||typeof t!=="object"||Array.isArray(t))return fail(400);
      const mode=t.mode;
      if(p.kind!==(mode==="planner"?"trip_plan":"adventure"))return fail(400);
      const error=validateTrip(t,mode);if(error)return Response.json({error},{status:400,headers});
      if(t.email!==p.email||`${t.firstName} ${t.lastName}`!==p.name)return fail(400);
      if(mode!=="planner"){
        const kinds:Record<string,string>={Trekking:"trekking",Expeditions:"expeditions",Climbing:"climbing",Tours:"journeys"};
        let entries;try{entries=await getPublishedCatalogue();}catch{return fail(503);}
        const matches=entries.filter(({trip})=>trip.kind===kinds[t.activity]&&trip.title.trim().toLowerCase()===t.destination.trim().toLowerCase());
        if(matches.length!==1)return Response.json({error:"This adventure could not be uniquely verified. Please use Plan a Trip or contact our team."},{status:400,headers});
        t.destination=matches[0].trip.title;
      }
      message=buildEnquiry(t,mode);
      if(message.length>10000)return fail(400);
    }else if(p.trip!==undefined)return fail(400);
    const form = { kind: p.kind as string, name: p.name.trim(), email: p.email.toLowerCase(), message, consent: true };
    const url = process.env.INDUS_SUPABASE_URL, key = process.env.INDUS_SUPABASE_PUBLISHABLE_KEY, token = process.env.INDUS_EMAIL_SERVICE_TOKEN;
    if (!url || !key || !token) return fail(503);
    let claim;
    try { claim = await rpc(url, key, 'indus_business_submit', { p_token: token, p_form: form }); }
    catch { console.warn('[INDUS enquiry] Database submission unavailable'); return fail(503); }
    if (claim?.limited === true) return fail(429);
    if (!uuidOk(claim?.id)) return fail(503);
    // Commit acknowledgement comes from the database, not the email provider.
    // Identical retries and disabled notifications must not send another message.
    if (claim.duplicate === true || claim.send !== true) return Response.json({ ok: true, reference: claim.id }, { headers });
    if (!uuidOk(claim.event_id)) {
      console.warn('[INDUS enquiry] Stored; notification attempt reference missing');
      return Response.json({ ok: true, reference: claim.id }, { headers });
    }
    let state: 'accepted' | 'failed' | 'unconfirmed' = 'unconfirmed';
    let reason='',providerName='',messageId='',actualSubject='';
    try {
      if (!Array.isArray(claim.recipients) || !claim.recipients.length || claim.recipients.length > 3 || !claim.recipients.every(emailOk)) throw Error('Invalid notification recipients');
      const user = process.env.INDUS_SMTP_USER, pass = process.env.INDUS_SMTP_PASSWORD;
      const provider = claim.provider_cipher ? unseal(claim.provider_cipher) : { provider: 'gmail', sender: user || '', user: user || '', secret: pass || '', name: 'Indus Trekking & Tour' };
      const label = form.kind === 'contact' ? 'Contact enquiry' : form.kind === 'adventure' ? 'Adventure enquiry' : 'Trip plan request';
      let template:{subject?:string;body?:string}|null=null;
      try{template=await rpc(url,key,'indus_message_template_read',{p_token:token,p_kind:form.kind});}catch{/* Keep the established default email available. */}
      const branded = renderEnquiryEmail(form,new Date(),typeof template?.body==='string'?template.body:undefined);
      providerName=provider.provider; actualSubject=typeof template?.subject==='string'?template.subject:'Indus website — ' + label;
      const result=await deliver(provider, claim.recipients, actualSubject, branded.text, form.email, { html: branded.html, logoBase64, logoCid });
      messageId=result.messageId; state = 'accepted';
    } catch(e) {const outcome=emailOutcome(e);state=outcome.status;reason=outcome.reason;console.warn('[INDUS enquiry] Email outcome:',reason);}
    try { await rpc(url, key, 'indus_business_email_result_v2', { p_token: token, p_event: claim.event_id, p_status: state,p_meta:{reason,provider:providerName,message_id:messageId,subject:actualSubject} }); }
    catch { console.warn('[INDUS enquiry] Stored; email result could not be recorded'); }
    return Response.json({ ok: true, reference: claim.id }, { headers });
  } catch { return fail(502); }
}
