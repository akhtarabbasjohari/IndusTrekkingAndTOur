import 'server-only';
import {getSitemapSnapshot} from '@/lib/cms/sitemap-entries';
import {itineraryContent} from '@/lib/cms/itinerary-seo-model';
import type {CatalogEntry} from '@/lib/cms/adventure-catalog-model';
import {SITE,rpc,PROTOCOLS} from './protocol';
import {discoveryHost,validBrowserOrigin,noStore} from './access';
// Bound origin load per Node instance without trusting spoofable proxy/IP headers.
// No persisted cache: simultaneous calls share one in-flight published snapshot only.
let pending:ReturnType<typeof getSitemapSnapshot>|undefined;
function load(){
 if(!pending){const task=getSitemapSnapshot(new URL(SITE));pending=task;void task.then(()=>{if(pending===task)pending=undefined;},()=>{if(pending===task)pending=undefined;});}
 return pending!;
}
let windowStart=0,used=0,inFlight=0;
function acquire(){const now=Date.now();if(now-windowStart>=60000){windowStart=now;used=0;}if(used>=120||inFlight>=12)return false;used++;inFlight++;return true;}
function response(body:unknown,status=200,extra:Record<string,string>={}){return body===null?new Response(null,{status,headers:{...noStore,...extra}}):Response.json(body,{status,headers:{...noStore,...extra}});}
const rpcError=(code:number,message:string)=>({jsonrpc:'2.0',id:null,error:{code,message}});
const MAX_BODY=16384;
async function readBody(request:Request){
 const declared=request.headers.get('content-length');if(declared&&(!/^\d+$/.test(declared)||Number(declared)>MAX_BODY))throw new Error('size');
 const reader=request.body?.getReader();if(!reader)throw new Error('body');
 const decoder=new TextDecoder('utf-8',{fatal:true});let length=0,result='';let timer:ReturnType<typeof setTimeout>|undefined;
 try{
  const timeout=new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(new Error('timeout')),3000);});
  for(;;){const {done,value}=await Promise.race([reader.read(),timeout]);if(done)break;length+=value.byteLength;if(length>MAX_BODY)throw new Error('size');result+=decoder.decode(value,{stream:true});}
  return result+decoder.decode();
 }finally{if(timer)clearTimeout(timer);void reader.cancel().catch(()=>{});}
}
export function unsupported(request:Request){if(!discoveryHost(request))return response(null,404);if(!validBrowserOrigin(request))return response(null,403);return response(null,405,{Allow:'POST'});}
export async function handlePost(request:Request){
 if(!discoveryHost(request))return response(null,404);
 if(!validBrowserOrigin(request))return response(rpcError(-32600,'Origin rejected'),403);
 if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type')??''))return response(rpcError(-32600,'JSON required'),415);
 const accept=request.headers.get('accept')??'';if(!accept.includes('*/*')&&!(accept.includes('application/json')&&accept.includes('text/event-stream')))return response(rpcError(-32600,'Accept application/json and text/event-stream'),406);
 const version=request.headers.get('mcp-protocol-version');if(version&&!(PROTOCOLS as readonly string[]).includes(version))return response(rpcError(-32600,'Unsupported MCP protocol version'),400);
 if(!acquire())return response(rpcError(-32000,'Server busy; retry later'),429,{'Retry-After':'60'});
 try{
  let raw:string;try{raw=await readBody(request);}catch(e){return response(rpcError(-32600,'Invalid or oversized request body'),e instanceof Error&&e.message==='size'?413:400);}
  let message:unknown;try{message=JSON.parse(raw);}catch{return response(rpcError(-32700,'Parse error'),400);}
  const result=await rpc(message,load,e=>itineraryContent(e as CatalogEntry));
  return result===null?response(null,202):response(result);
 }catch{return response(rpcError(-32603,'Internal service error'),500);}finally{inFlight--;}
}
