import {containsBlogBlocks} from "../../../lib/blog-content-blocks.mjs";
import {validateDays} from "../../../lib/admin2-itinerary.mjs";
import {validateTripContent} from "../../../lib/cms-content-model.js";
import { isAllowedOrigin } from '../../../lib/request-origin';
import { serverSupabase } from '../../../lib/supabase-server';
import { protectedFallbackKey,isGuestReviewPhoto,validateArticlePublish } from '../../../lib/cms-editor-contract.js';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const headers = {'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
function fail(error:string,status:number){return Response.json({error},{status,headers});}
// Both workspace RPCs validate the JWT and call indus_private.is_admin() before accessing data.
// No service-role key is used; never authorize on the basis of a local session.
function denied(code:string|undefined){return code==='42501'||code==='PGRST301'||code==='PGRST302'||code==='PGRST303';}
export async function GET(){
  const started=performance.now();
  try{
    const s=await serverSupabase();
    const r=await s.rpc('indus_workspace_read');
    if(r.error){console.error('[INDUS CONTENT READ]',r.error.code);return denied(r.error.code)||r.status===401||r.status===403?fail('Admin access required',403):fail('Database read failed. Please retry.',502);}
    return Response.json(r.data,{headers});
  }catch{return fail('Unable to load workspace',500);}
  finally{console.info(`[INDUS PERF] content read ${Math.round(performance.now()-started)}ms`);}
}
export async function POST(request:Request){try{if(!isAllowedOrigin(request))return fail('Invalid request origin',403);const s=await serverSupabase();const reader=request.body?.getReader();if(!reader)return fail('Missing request body',400);const chunks:Uint8Array[]=[];let size=0;for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>8_000_000){await reader.cancel();return fail('Request too large',413);}chunks.push(value);}let body;try{body=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{return fail('Invalid JSON',400);}if(!Array.isArray(body?.changes)||body.changes.length>500)return fail('Invalid change batch',400);if(body.changes.some((c:{action?:string;key?:string}|null)=>c?.action==='delete'&&protectedFallbackKey(c.key)))return fail('Built-in content cannot be hard-deleted while a website fallback exists. Use a supported visibility control.',409);if(body.changes.some((c:{bucket?:string;action?:string;expected?:string;record?:{image?:string;visible?:boolean}}|null)=>c?.bucket==='Guest Reviews'&&c.action!=='delete'&&!isGuestReviewPhoto(c.record?.image)&&!(c.expected&&c.record?.visible===false)))return fail('A guest profile photo is required before saving or publishing.',400);for(const change of body.changes){if(change?.action==='publish'&&change?.bucket==='Blogs & News/All Posts'&&change.record?.visible!==false&&change.record?.status==='published'){if(containsBlogBlocks(change.record.sections)){const error=validateArticlePublish(change.record);if(error)return fail(error,400);}}if(change?.action==='publish'&&change?.bucket==='Adventures/All Adventures'&&change.record&&typeof change.record==='object'){const error=validateTripContent(change.record)||(Array.isArray(change.record.itinerary)?validateDays(change.record.itinerary):'');if(error)return fail(error,400);}}const r=await s.rpc('indus_workspace_write',{p_changes:body.changes});if(r.error&&(denied(r.error.code)||r.status===401||r.status===403))return fail('Admin access required',403);if(r.error?.code==='23514'&&body.changes.some((c:{bucket?:string}|null)=>c?.bucket==='Guest Reviews'))return fail('A valid uploaded guest profile photo is required before saving or publishing.',400);if(r.error)return fail(r.error.code==='40001'?'Another session changed this record. Reload before saving.':'Unable to save changes. Check the submitted fields.',r.error.code==='40001'?409:400);let refreshStatus='not-requested';if(body.changes.some((c:{bucket?:string;action?:string})=>(c.action==='publish'||c.action==='delete'))){refreshStatus='deferred';const secret=process.env.INDUS_HOME_REVALIDATION_SECRET;const target=process.env.INDUS_HOME_REVALIDATION_URL;if(secret&&target){try{const refresh=await fetch(target,{method:'POST',headers:{Authorization:'Bearer '+secret},cache:'no-store',signal:AbortSignal.timeout(2500),redirect:'error'});if(refresh.ok)refreshStatus='accepted';else console.warn('[INDUS] Public content refresh returned',refresh.status);}catch{console.warn('[INDUS] Public content refresh deferred to cache interval');}}} return Response.json(r.data,{headers:{...headers,'X-Indus-Publish-Refresh':refreshStatus}});}catch{return fail('Database operation failed',500);}}
