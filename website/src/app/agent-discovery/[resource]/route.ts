import {discoveryHost,noStore} from '@/lib/agent-discovery/access';
import {manifest,serverCard,SKILL} from '@/lib/agent-discovery/protocol';
export async function GET(request:Request,{params}:{params:Promise<{resource:string}>}){
 if(!discoveryHost(request))return new Response(null,{status:404,headers:noStore});
 const {resource}=await params;
 const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Access-Control-Allow-Origin':'*'};
 if(resource==='catalog')return new Response(JSON.stringify(manifest()),{headers:{...headers,'Content-Type':'application/ai-catalog+json; charset=utf-8'}});
 if(resource==='card')return new Response(JSON.stringify(serverCard()),{headers:{...headers,'Content-Type':'application/mcp-server-card+json; charset=utf-8'}});
 if(resource==='skill')return new Response(SKILL,{headers:{...headers,'Content-Type':'text/markdown; charset=utf-8'}});
 return new Response(null,{status:404,headers:noStore});
}
