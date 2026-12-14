import { isAllowedOrigin } from '../../../lib/request-origin';
import { randomUUID } from 'node:crypto';
import { serverSupabase } from '../../../lib/supabase-server';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
const bucket = 'indus-media';
const max = 200_000;
const headers = {'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
function fail(message:string,status:number){return Response.json({error:message},{status,headers});}
async function authorized(){
  const client = await serverSupabase();
  const {data:{user},error} = await client.auth.getUser();
  if(error || !user) return null;
  const check = await client.rpc('indus_check_admin');
  return !check.error && check.data === true ? client : null;
}
export async function POST(request:Request){
  try {
    if(!isAllowedOrigin(request)) return fail('Invalid request origin',403);
    const client = await authorized();
    if(!client) return fail('Admin access required',403);
    if(request.headers.get('content-type') !== 'image/webp') return fail('Expected optimized WebP image',415);
    const length = Number(request.headers.get('content-length'));
    if(length > max) return fail('Optimized WebP must not exceed 200 KB',413);
    const reader = request.body?.getReader();
    if(!reader) return fail('Image missing',400);
    const chunks:Uint8Array[]=[]; let size=0;
    for(;;){const {done,value}=await reader.read();if(done) break; size+=value.byteLength;if(size>max){await reader.cancel();return fail('Optimized WebP must not exceed 200 KB',413);}chunks.push(value);}
    const bytes=Buffer.concat(chunks);
    if(bytes.length<16 || bytes.toString('ascii',0,4)!=='RIFF' || bytes.toString('ascii',8,12)!=='WEBP' || bytes.readUInt32LE(4)+8!==bytes.length) return fail('Invalid WebP image',400);
    const path=randomUUID()+'.webp';
    const upload=await client.storage.from(bucket).upload(path,bytes,{contentType:'image/webp',upsert:false,cacheControl:'0'});
    if(upload.error) return fail('Storage upload failed. Check bucket policies.',502);
    const record=await client.from('indus_media').insert({object_path:path,mime_type:'image/webp',byte_size:size});
    if(record.error){await client.storage.from(bucket).remove([path]);return fail('Media record could not be saved. Check database policies.',502);}
    return Response.json({url:'/api/media?path='+path},{headers});
  } catch {return fail('Photo upload failed',500);}
}
export async function GET(request:Request){
  try {
    const client=await authorized();
    if(!client) return fail('Admin access required',403);
    const path=new URL(request.url).searchParams.get('path')||'';
    if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/.test(path)) return fail('Invalid photo path',400);
    const result=await client.storage.from(bucket).download(path);
    if(result.error || !result.data) return fail('Photo unavailable',404);
    return new Response(await result.data.arrayBuffer(),{headers:{...headers,'Content-Type':'image/webp'}});
  } catch {return fail('Photo unavailable',500);}
}

// Permanent deletion is explicit and limited to unreferenced media.
export async function DELETE(request:Request){
  try {
    if(!isAllowedOrigin(request)) return fail('Invalid request origin',403);
    const client=await authorized();
    if(!client) return fail('Admin access required',403);
    const path=new URL(request.url).searchParams.get('path')||'';
    if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/.test(path)) return fail('Invalid photo path',400);
    const marked=await client.rpc('indus_media_begin_delete',{p_path:path});
    if(marked.error)return fail(marked.error.code==='23503'?'Photo is still referenced by content or retained version history.':'Could not verify media references.',marked.error.code==='23503'?409:502);
    if(marked.data!==true)return fail('Media record not found',404);
    const removed=await client.storage.from(bucket).remove([path]);
    if(removed.error)return fail('Storage deletion failed. Retry from Media Library.',502);
    const record=await client.rpc('indus_media_finish_delete',{p_path:path});
    if(record.error||record.data!==true)return fail('File removed but database cleanup failed. Retry deletion.',502);
    return Response.json({deleted:true},{headers});
  } catch {return fail('Photo deletion failed. Please retry.',500);}
}
