// Only the published hero's image is readable under the accompanying Storage RLS policy.
const pathPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/;
const headers = {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get('path') || '';
  if (!pathPattern.test(path)) return new Response(null,{status:400,headers});
  const url = process.env.INDUS_SUPABASE_URL;
  const key = process.env.INDUS_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return new Response(null,{status:503,headers});
  try {
    const endpoint = new URL('/storage/v1/object/authenticated/indus-media/' + path,url);
    const auth: Record<string,string> = {apikey:key};
    if (key.split('.').length === 3) auth.Authorization = 'Bearer ' + key;
    const upstream = await fetch(endpoint,{headers:auth,cache:'no-store',signal:AbortSignal.timeout(8000),redirect:'error'});
    if (!upstream.ok) return new Response(null,{status:upstream.status >= 500 ? 502 : 404,headers});
    const reader=upstream.body?.getReader();if(!reader)return new Response(null,{status:502,headers});
    const chunks:Uint8Array[]=[];let size=0;for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>1024*1024){await reader.cancel();return new Response(null,{status:502,headers});}chunks.push(value);}const bytes=new ArrayBuffer(size);const view=new Uint8Array(bytes);let offset=0;for(const chunk of chunks){view.set(chunk,offset);offset+=chunk.byteLength;}
    if (bytes.byteLength < 16 || bytes.byteLength > 1024*1024) return new Response(null,{status:502,headers});
    const b = new Uint8Array(bytes);
    if (String.fromCharCode(...b.slice(0,4)) !== 'RIFF' || String.fromCharCode(...b.slice(8,12)) !== 'WEBP' || new DataView(bytes).getUint32(4,true)+8!==bytes.byteLength) return new Response(null,{status:502,headers});
    return new Response(bytes,{headers:{...headers,'Content-Type':'image/webp'}});
  } catch {return new Response(null,{status:502,headers});}
}
