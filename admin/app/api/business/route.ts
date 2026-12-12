import { serverSupabase } from '../../../lib/supabase-server';
import { isAllowedOrigin } from '../../../lib/request-origin';
import { deliver, unseal, validEmail } from '../../../lib/email-provider';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const headers = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' };
const actions = new Set(['summary','legacy','list','calendar','enquiry','customer','booking','enquiry_create','enquiry_update','enquiry_note','enquiry_link','customer_save','booking_save','payment_add','payment_void','traveller_add','traveller_remove','retry_email','reply_email']);
function fail(error: string, status = 400) { return Response.json({ error }, { status, headers }); }
class DbError extends Error { constructor(readonly code: string, message: string) { super(message); } }
function dbFailure(e: DbError) {
  if (['42501','PGRST301','PGRST302','PGRST303'].includes(e.code)) return fail('Admin access required.',403);
  if (e.code === '40001') return fail('This record has changed. Refresh and try again.',409);
  if (e.code === '23505') return fail('A record with this email or reference already exists.',409);
  if (e.code === 'P0002' || e.code === '23503') return fail('The linked record could not be found. Refresh and try again.',404);
  if (e.code === 'PGRST202' || e.code === '42883') return fail('Business database migration has not been applied.',503);
  if (e.code.startsWith('22') || ['23502','23514'].includes(e.code)) return fail('Check the required fields and values.');
  const friendly = new Set(['Invalid enquiry status','Invalid email','Booking already linked','Invalid booking fields','Payment history conflicts with the price or currency','Group size is smaller than the recorded travellers','Invalid booking status transition','New bookings must be pending or confirmed','Link an active enquiry to a customer first','Customer required','Cannot record a new payment for a cancelled booking','Invalid payment or amount exceeds balance','A correction reason is required','Cannot add more travellers','Historical traveller list is locked','Notification already accepted','Email attempt still in progress','Enable notifications in Email Settings first','No valid reply address','Invalid reply']);
  if (friendly.has(e.message)) return fail(e.message);
  return fail('Business database operation failed. Refresh and try again.',502);
}
export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return fail('Invalid request origin.',403);
  try {
    const reader = request.body?.getReader(); if (!reader) return fail('Missing request.');
    const chunks: Uint8Array[] = []; let size = 0;
    for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.byteLength; if (size > 32000) { await reader.cancel(); return fail('Request too large.',413); } chunks.push(value); }
    let p;
    try { p = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return fail('Invalid request.'); }
    if (!p || !actions.has(p.action) || !p.data || typeof p.data !== 'object' || Array.isArray(p.data)) return fail('Invalid operation.');
    const s = await serverSupabase();
    const rpc = async (action: string, data: Record<string, unknown>) => {
      const r = await s.rpc('indus_business', { p_action: action, p_data: data });
      if (r.error) throw new DbError(r.error.code || '', r.error.message || '');
      return r.data;
    };
    // Every call, including reads, checks JWT admin membership inside the database.
    if (p.action !== 'retry_email' && p.action !== 'reply_email') {
      const data = await rpc(p.action,p.data);
      if(p.action==='list'&&p.data.view==='enquiries'&&p.data.full!==true&&Array.isArray(data?.rows)&&data.rows.length){
        try{const r=await s.rpc('indus_notification_unread',{p_ids:data.rows.map((x:{id:string})=>x.id)});if(!r.error&&Array.isArray(r.data)){const unread=new Set(r.data);data.rows=data.rows.map((x:{id:string})=>({...x,unread:unread.has(x.id)}));}}catch{/* Notification migration may not be installed yet. */}
      }
      return Response.json(data,{headers});
    }
    const claim = await rpc(p.action === 'retry_email' ? 'retry_claim' : 'reply_claim',p.data);
    if (claim?.duplicate === true) return Response.json({ status: claim.status, duplicate: true }, {headers});
    if (!claim?.event_id) return fail('Could not reserve the email attempt.',502);
    let status: 'accepted' | 'failed' = 'failed';
    try {
      if (!Array.isArray(claim.recipients) || claim.recipients.length < 1 || claim.recipients.length > 3 || !claim.recipients.every(validEmail)) throw Error('Invalid recipients');
      if (typeof claim.subject !== 'string' || typeof claim.body !== 'string') throw Error('Invalid email');
      const user = process.env.INDUS_SMTP_USER || '', pass = process.env.INDUS_SMTP_PASSWORD || '';
      const provider = claim.provider_cipher ? unseal(claim.provider_cipher) : {provider:'gmail',sender:user,user,secret:pass,name:'Indus Trekking & Tour'};
      await deliver(provider,claim.recipients,claim.subject,claim.body,validEmail(claim.reply_to) ? claim.reply_to : undefined);
      status = 'accepted';
    } catch { console.warn('[INDUS business] Email acceptance not confirmed'); }
    try { await rpc('email_finish',{id:claim.event_id,status}); }
    catch { return Response.json({status:'unknown'}, {headers}); }
    return Response.json({status}, {headers});
  } catch (e) {
    if (e instanceof DbError) return dbFailure(e);
    return fail('Unable to complete the business operation.',500);
  }
}
