import {staticSitemapPaths} from './sitemap-registry';
const sourcePattern=/^\/legacy\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
const targets=new Set<string>(staticSitemapPaths);
type Rule={from:string;to:string;status:301|302|308;enabled:boolean};
export function resolveManualRedirect(path:string,rows:unknown[]):Rule|undefined{
 if(!sourcePattern.test(path)||path.length>140)return;
 const matching=rows.flatMap(row=>{if(!row||typeof row!=='object')return [];const payload=(row as {payload?:{publicData?:unknown}}).payload;const p=payload?.publicData;if(!p||typeof p!=='object')return [];const rule=p as Partial<Rule>;return rule.from===path?[rule]:[];});
 if(matching.length!==1)return;const r=matching[0];
 if(r.enabled!==true||typeof r.to!=='string'||!targets.has(r.to)||(r.status!==301&&r.status!==302&&r.status!==308))return;
 return {from:path,to:r.to,status:r.status,enabled:true};
}
export async function manualRedirect(path:string,method:string):Promise<Rule|undefined>{
 if(!sourcePattern.test(path)||path.length>140||!['GET','HEAD'].includes(method))return;
 const base=process.env.INDUS_SUPABASE_URL,key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY;if(!base||!key)return;
 try{const url=new URL('/rest/v1/indus_published',base);url.searchParams.set('select','payload');url.searchParams.set('payload->>_workspace_bucket','eq.Features/manual-redirects');url.searchParams.set('payload->publicData->>from','eq.'+path);url.searchParams.set('limit','2');const headers:Record<string,string>={apikey:key};if(key.split('.').length===3)headers.Authorization='Bearer '+key;const res=await fetch(url,{headers,cache:'no-store',signal:AbortSignal.timeout(3000),redirect:'error'});if(!res.ok)return;const rows=await res.json();return Array.isArray(rows)?resolveManualRedirect(path,rows):undefined;}catch{return;}
}
