import {serverSupabase} from '../../../lib/supabase-server';
import {isAllowedOrigin} from '../../../lib/request-origin';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
function fail(error:string,status:number){return Response.json({error},{status,headers});}
export async function POST(req:Request){
 if(!isAllowedOrigin(req))return fail('Invalid origin',403);
 try{
 const s=await serverSupabase();const auth=await s.rpc('indus_workspace_read');if(auth.error)return fail('Admin access required',403);
 const raw=await req.text();if(raw.length>12000)return fail('Request too large',413);
 const body=JSON.parse(raw);const paths:unknown=body.paths;
 if(!Array.isArray(paths)||paths.length<1||paths.length>4)return fail('Expected 1–4 paths',400);
 const origin=new URL(process.env.INDUS_AUDIT_ORIGIN||'http://localhost:3000');
 if(origin.username||origin.password||origin.pathname!=='/'||origin.search||origin.hash||!(origin.protocol==='https:'||origin.origin==='http://localhost:3000'||origin.origin==='http://127.0.0.1:3000'))return fail('Invalid configured audit origin',500);
 const urls=paths.map(p=>{if(typeof p!=='string'||p.length>2000||!p.startsWith('/')||p.startsWith('//')||/[\\\x00-\x20]/.test(p))throw Error('Invalid path');const u=new URL(p,origin);if(u.origin!==origin.origin||/^\/(api|admin)(\/|$)/i.test(u.pathname)||u.hash)throw Error('Restricted path');return u;});
 const results=await Promise.all(urls.map(async u=>{const start=Date.now();try{const request=(target:URL)=>fetch(target,{redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(12000),headers:{'User-Agent':'Indus-SEO-Audit/1.0'}});let r:Response;try{r=await request(u);}catch(first){if(origin.origin!=='http://localhost:3000')throw first;const ipv4=new URL(u.href);ipv4.hostname='127.0.0.1';r=await request(ipv4);}const type=r.headers.get('content-type')||'';let text='',truncated=false;const reader=r.body?.getReader();if(reader){if(/text\/|xml|json/i.test(type)&&r.ok){const decoder=new TextDecoder();let bytes=0;for(;;){const {done,value}=await reader.read();if(done){text+=decoder.decode();break;}bytes+=value.length;if(bytes>4000000){truncated=true;await reader.cancel();break;}text+=decoder.decode(value,{stream:true});}}else await reader.cancel();}return {path:u.pathname+u.search,status:r.status,type,location:r.headers.get('location'),robots:r.headers.get('x-robots-tag'),text,truncated,ms:Date.now()-start};}catch(error){const e=error as {name?:string;cause?:{code?:string}};return {path:u.pathname+u.search,status:0,error:e.name==='TimeoutError'?'Request timed out':('Connection failed'+(e.cause?.code?' ('+e.cause.code+')':'')),ms:Date.now()-start};}}));
 return Response.json({origin:origin.origin,results},{headers});
 }catch{return fail('Audit request failed or invalid path',400);}
}
