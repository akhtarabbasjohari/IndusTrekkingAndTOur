
import {destinationSeoPolicy} from '@/lib/cms/destination-seo-policy';
import {chosenCanonical} from '@/lib/cms/seo-rules';
import {siteOrigin} from '@/lib/cms/site-origin';
import {mergeJournal} from '@/lib/cms/journal';
import {journalStories,isPublished} from '@/content/indus-journal';
import {buildCatalogue} from '@/lib/cms/adventure-catalog-model';
import {adventures} from '@/content/indus-adventures';
import {publishedHeroImage} from '@/lib/indus-published';
import {staticSitemapPaths} from '@/lib/cms/sitemap-registry';
import type {PublishedFields} from '@/lib/cms/content';
const headers={'Cache-Control':'no-store','Access-Control-Allow-Origin':'*'};
const escapeXml=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
type Row={content_key:string;kind:string;payload:PublishedFields;published_at:string};
async function snapshot():Promise<Row[]>{
 const url=process.env.INDUS_SUPABASE_URL,key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key)throw new Error('CMS not configured');
 const endpoint=new URL('/rest/v1/indus_published',url);
 endpoint.searchParams.set('select','content_key,kind,payload,published_at');endpoint.searchParams.set('or','(kind.eq.seo,kind.eq.adventure,kind.eq.article)');endpoint.searchParams.set('order','content_key.asc');endpoint.searchParams.set('limit','500');
 const auth:Record<string,string>={apikey:key};if(key.split('.').length===3)auth.Authorization='Bearer '+key;
 const result:Row[]=[];for(let offset=0;offset<100000;){endpoint.searchParams.set('offset',String(offset));const r=await fetch(endpoint,{headers:auth,cache:'no-store',signal:AbortSignal.timeout(8000),redirect:'error'});if(!r.ok)throw new Error('CMS unavailable');const rows=await r.json();if(!Array.isArray(rows))throw new Error('Invalid CMS snapshot');for(const row of rows){if(!row||typeof row.content_key!=='string'||!row.payload||typeof row.payload!=='object'||Array.isArray(row.payload))throw new Error('Invalid CMS row');result.push(row);}if(rows.length<500)return result;offset+=rows.length;}throw new Error('Sitemap snapshot exceeds safety limit');
}
export async function GET(){const origin=siteOrigin();if(!origin)return new Response('Configure INDUS_SITE_URL.',{status:503,headers});
 try{
 const rows=await snapshot();const records=new Map(rows.map(r=>[r.content_key,r]));
 const fields=(kind:string)=>Object.fromEntries(rows.filter(r=>r.kind===kind).map(r=>[r.content_key,r.payload]));
 const trips=buildCatalogue(fields('adventure'),adventures,publishedHeroImage);const stories=mergeJournal(journalStories,fields('article')).filter(isPublished);
 const paths=new Map<string,Row|undefined>(staticSitemapPaths.map(p=>[p,undefined]));
 const allFields=Object.fromEntries(rows.map(r=>[r.content_key,r.payload]));
 const destinationPolicies=new Map(trips.map(e=>{const policy=destinationSeoPolicy(e,allFields,origin);return [policy.path,policy] as const;}));
 for(const e of trips){const policy=destinationSeoPolicy(e,allFields,origin);if(policy.sitemap)paths.set(policy.path,records.get(e.key));}
 for(const story of stories)paths.set('/blogs/'+story.slug,records.get('journal/'+story.slug)??rows.find(r=>r.kind==='article'&&r.payload.slug===story.slug));
 const entries:string[]=[];for(const [path,source] of paths){const key='seo/page/'+path.slice(1);const relevant=[records.get(key),records.get(path),source].filter((r):r is Row=>!!r);if(!destinationPolicies.has(path)&&!relevant.every(({payload:p})=>p.index!==false&&p.visible!==false&&p.sitemap!==false&&chosenCanonical(p,path,origin)===path))continue;
 const loc=escapeXml(new URL(path,origin).href);const stamp=source?.published_at;const lastmod=stamp&&Number.isFinite(Date.parse(stamp))&&Date.parse(stamp)<=Date.now()?`<lastmod>${new Date(stamp).toISOString()}</lastmod>`:'';entries.push(`<url><loc>${loc}</loc>${lastmod}</url>`);}
 const xml='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+entries.join('')+'</urlset>';
 if(entries.length>50000||new TextEncoder().encode(xml).length>50*1024*1024)throw new Error('Sitemap splitting required');
 return new Response(xml,{headers:{...headers,'Content-Type':'application/xml; charset=utf-8'}});
 }catch{console.warn('[INDUS sitemap] unable to generate complete sitemap');return new Response('Sitemap temporarily unavailable.',{status:503,headers});}
}
