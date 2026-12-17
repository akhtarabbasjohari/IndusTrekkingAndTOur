import { createHash } from 'node:crypto';
import { publishedMediaBytes, publishedMediaGeneration, MediaFailure } from '../../../lib/indus-media-memory';
const pathPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/;
const headers = {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const widths = new Set(['320','480','640','800','1200']);
const max = 1024 * 1024;
async function readPublished(path: string, url: string, key: string): Promise<ArrayBuffer> {
  const endpoint = new URL('/storage/v1/object/authenticated/indus-media/' + path,url);
  const auth: Record<string,string> = {apikey:key};
  if (key.split('.').length === 3) auth.Authorization = 'Bearer ' + key;
  const upstream = await fetch(endpoint,{headers:auth,cache:'no-store',signal:AbortSignal.timeout(8000),redirect:'error'});
  if (!upstream.ok) throw new MediaFailure(upstream.status >= 500 ? 502 : 404);
  const reader=upstream.body?.getReader(); if(!reader) throw new MediaFailure(502);
  const chunks: Uint8Array[]=[]; let size=0;
  for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>max){await reader.cancel();throw new MediaFailure(502);}chunks.push(value);}
  const bytes=new ArrayBuffer(size);const view=new Uint8Array(bytes);let offset=0;for(const chunk of chunks){view.set(chunk,offset);offset+=chunk.byteLength;}
  if(size<16 || String.fromCharCode(...view.slice(0,4))!=='RIFF' || String.fromCharCode(...view.slice(8,12))!=='WEBP' || new DataView(bytes).getUint32(4,true)+8!==size) throw new MediaFailure(502);
  return bytes;
}
// Cache transformed bytes, not access decisions. Key includes the actual source content.
const variants = new Map<string, ArrayBuffer>();
const transforms = new Map<string, Promise<ArrayBuffer>>();
async function variant(source: ArrayBuffer, width: number): Promise<ArrayBuffer> {
  const budget=width<=320?18000:width<=480?26000:width<=800?50000:120000;
  const id=createHash('sha256').update(new Uint8Array(source)).digest('hex')+':'+width;
  const hit=variants.get(id);if(hit)return hit;
  const active=transforms.get(id);if(active)return active;
  // Cap concurrent work to avoid an unbounded transformation queue.
  while(transforms.size>=8){
      await Promise.race(Array.from(transforms.values()).map(p=>p.catch(()=>undefined)));
      const cached=variants.get(id);if(cached)return cached;
      const pending=transforms.get(id);if(pending)return pending;
    }
  const work=(async()=>{
    const sharp=(await import('sharp')).default;
    const input=Buffer.from(source);
    const metadata=await sharp(input,{limitInputPixels:20_000_000}).metadata();
    if((metadata.pages||1)>1)return source;
    if((metadata.width||0)<=width&&source.byteLength<=budget)return source;
    let best: Buffer | undefined;
    for(const q of [82,72,62]) {
      const output=await sharp(input,{limitInputPixels:20_000_000}).rotate().resize({width,withoutEnlargement:true}).webp({quality:q,effort:3}).toBuffer();
      if(!best||output.length<best.length)best=output;
      if(output.length<=budget)break;
    }
    if(!best||((metadata.width||0)<=width&&best.length>=source.byteLength))return source;
    const result=new Uint8Array(best).buffer;
    while(variants.size>=64){const first=variants.keys().next().value;if(first===undefined)break;variants.delete(first);}
    variants.set(id,result);return result;
  })();
  transforms.set(id,work);
  try{return await work;}finally{transforms.delete(id);}
}
export async function GET(request: Request) {
  const params=new URL(request.url).searchParams;
  const path=params.get('path')||'', width=params.get('w');
  if(!pathPattern.test(path)|| (width!==null&&!widths.has(width)))return new Response(null,{status:400,headers});
  const url=process.env.INDUS_SUPABASE_URL,key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY;
  if(!url||!key)return new Response(null,{status:503,headers});
  try {
    const generation=publishedMediaGeneration();
    const bytes=await publishedMediaBytes(url+'|'+createHash('sha256').update(key).digest('hex')+'|'+path,()=>readPublished(path,url,key));
    const output=width?await variant(bytes,Number(width)).catch(()=>bytes):bytes;
    if(generation!==publishedMediaGeneration())throw new MediaFailure(503);
    return new Response(output,{headers:{...headers,'Content-Type':'image/webp','Content-Length':String(output.byteLength)}});
  } catch(e) {return new Response(null,{status:e instanceof MediaFailure?e.status:502,headers});}
}
