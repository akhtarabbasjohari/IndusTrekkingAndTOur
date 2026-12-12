// The SDK may make multiple steps. Count actual HTTP requests, not just model turns.
import type {Provider,Settings} from './private';
import {blockedUntil,observeRateLimit} from './rate-limit';
import {recordMetrics} from './metrics';
export function isGroq(p:Provider|undefined):p is Provider{
 try{return !!p&&p.protocol==='openai'&&new URL(p.url).hostname==='api.groq.com'&&new URL(p.url).protocol==='https:';}catch{return false;}
}
export function chooseGroq(s:Settings,backupId:string|undefined){
 const active=s.providers.find(p=>p.id===s.active);
 if(!isGroq(active))return undefined;
 if(!blockedUntil(active))return active;
 const backup=s.providers.find(p=>p.id===backupId&&p.id!==active.id);
 return isGroq(backup)&&!blockedUntil(backup)?backup:active;
}
export function createTransport(p:Provider,s:Settings,baseURL:string,started:number,reserve:(s:Settings)=>Promise<boolean>,transport:typeof fetch=fetch){
 let count=0,lastStatus=0,reason='';
 const guarded:typeof fetch=async(input,init)=>{
  const request=new Request(input,init);
  if(request.url!==baseURL+'/chat/completions'||request.method!=='POST'){reason='unexpected provider endpoint';throw Error(reason);}
  const timeLeft=26000-(Date.now()-started);
  if(timeLeft<2000){reason='request deadline';throw Error(reason);}
  const blocked=blockedUntil(p);
  if(blocked){reason='provider cooldown; retry after '+Math.ceil((blocked-Date.now())/1000)+' seconds';throw Error(reason);}
  // Monitoring is best effort and never denies an AI request.
  try{if(!await reserve(s))console.warn('[INDUS chatbot SDK] usage monitoring unavailable');}catch{console.warn('[INDUS chatbot SDK] usage monitoring unavailable');}
  count++;lastStatus=0;reason='';
  let responseHeaders:Headers|undefined,reportedUsage:Parameters<typeof recordMetrics>[0]['usage'];let failed=true;
  try{
   const response=await transport(request,{redirect:'error',cache:'no-store',signal:AbortSignal.any([request.signal,AbortSignal.timeout(Math.min(12000,timeLeft))])});
   lastStatus=response.status;responseHeaders=response.headers;failed=!response.ok;
   observeRateLimit(p,response.status,response.headers);
   if(!response.ok){reason='provider HTTP '+response.status;const until=blockedUntil(p);if(until)reason+='; retry after '+Math.ceil((until-Date.now())/1000)+' seconds';}
   // Bound the body before the SDK parses it. Never log credentials or response content.
   const reader=response.body?.getReader();if(!reader)return response;
   const chunks:Uint8Array[]=[];let size=0;
   for(;;){const item=await reader.read();if(item.done)break;size+=item.value.length;if(size>256000){await reader.cancel();reason='provider response too large';throw Error(reason);}chunks.push(item.value);}
   const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
   // Provider-reported token metrics only: never log prompts, keys or response text.
   try{
    const payload=JSON.parse(new TextDecoder().decode(bytes));
    const usage=payload.usage;
    if(usage&&typeof usage==='object')reportedUsage=usage;
    if(usage&&typeof usage==='object'){
     const numeric=(x:unknown)=>typeof x==='number'&&Number.isFinite(x)?x:null;
     console.info('[INDUS Groq usage]',JSON.stringify({model:p.model,status:response.status,input:numeric(usage.prompt_tokens),output:numeric(usage.completion_tokens),cached:numeric(usage.prompt_tokens_details?.cached_tokens),total:numeric(usage.total_tokens)}));
    }else if(!response.ok){
     const code=payload.error?.code;
     const type=payload.error?.type;
     const safe=(x:unknown)=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(x)?x:undefined;
     console.warn('[INDUS Groq error]',JSON.stringify({model:p.model,status:response.status,code:safe(code),type:safe(type),retryAfter:response.headers.get('retry-after'),remainingRequests:response.headers.get('x-ratelimit-remaining-requests'),remainingTokens:response.headers.get('x-ratelimit-remaining-tokens')}));
    }
   }catch{/* usage metadata is optional */}
   const headers=new Headers(response.headers);headers.delete('content-encoding');headers.delete('content-length');
   return new Response(bytes,{status:response.status,statusText:response.statusText,headers});
  }catch(error){failed=true;if(!reason)reason=error instanceof Error&&['TimeoutError','AbortError'].includes(error.name)?'provider timeout':'provider transport failure';throw error;}finally{try{await recordMetrics({model:p.model,status:lastStatus,failed,usage:reportedUsage,headers:responseHeaders,cooldownUntil:blockedUntil(p)});}catch{console.warn('[INDUS chatbot SDK] metrics unavailable');}}
 };
 return {fetch:guarded,count:()=>count,status:()=>lastStatus,reason:()=>reason};
}
