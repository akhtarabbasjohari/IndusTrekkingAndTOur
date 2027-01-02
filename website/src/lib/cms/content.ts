import 'server-only';
import {cache} from 'react';
export type PublishedFields=Record<string,unknown>;
type Scope='review-settings'|'header-buttons'|'map-settings'|'adventures'|'feature'|'record'|'records'|'homepage'|'navigation'|'footer'|'social'|'navigation-extra'|'footer-extra'|'contact-extra'|'faq'|'faq-extra'|'destinations'|'about'|'travel'|'journal'|'seo';
const filters:Record<Exclude<Scope,'record'|'records'|'feature'>,Record<string,string>>={'review-settings':{'payload->>_workspace_bucket':'eq.Guest Reviews/Review Page Settings'},'header-buttons':{'payload->>_workspace_bucket':'eq.Header & Footer/Header Buttons'},'map-settings':{'payload->>_workspace_bucket':'eq.Contact Us/Map Location'},adventures:{kind:'eq.adventure'},homepage:{or:'(content_key.like.homepage/*,kind.eq.guest_review)'},navigation:{content_key:'like.navigation/*'},'navigation-extra':{'payload->>_workspace_bucket':'eq.Header & Footer/Navigation Menu'},'footer-extra':{'payload->>_workspace_bucket':'eq.Header & Footer/Footer Content'},'contact-extra':{or:'(payload->>_workspace_bucket.eq.Contact Us/Contact Details,payload->>_workspace_bucket.eq.Contact Us/Office Address)'},footer:{or:'(content_key.like.footer/column/*,content_key.eq.header/social,content_key.eq.header/branding,content_key.eq.contact/details,content_key.eq.contact/office,content_key.eq.contact/form,content_key.eq.site/footer-config)'},social:{'payload->>_workspace_bucket':'eq.Header & Footer/Social Media Links'},faq:{content_key:'like.faq/*'},'faq-extra':{'payload->>_workspace_bucket':'eq.Travel Information/FAQs'},destinations:{or:'(content_key.like.destination/region/*,payload->>_workspace_bucket.eq.Destinations/All Destinations)'},about:{content_key:'like.about/*'},travel:{content_key:'like.travel/*'},journal:{kind:'eq.article'},seo:{or:'(kind.eq.seo,kind.eq.adventure,kind.eq.article)'}};
// Published reads are idempotent. Retry one transient failure without storing an
// unavailable response as publication or indexing state.
export async function fetchCmsRead(endpoint:URL,init:RequestInit & {next?:{revalidate?:number;tags?:string[]}},timeoutMs:number):Promise<Response>{
 for(let attempt=0;;attempt++){
  try{
   const result=await fetch(endpoint,{...init,signal:AbortSignal.timeout(timeoutMs)});
   if(attempt===0&&(result.status===429||result.status>=500)){
    // Do not override an explicit server-directed retry interval.
    if(result.headers.has('retry-after'))return result;
    await result.body?.cancel().catch(()=>{});
   }else return result;
  }catch(error){if(attempt!==0)throw error;}
  await new Promise(resolve=>setTimeout(resolve,250));
 }
}
const readSnapshot=cache(async(scope:Scope,key=''):Promise<Record<string,PublishedFields>|null>=>{
 const url=process.env.INDUS_SUPABASE_URL, apiKey=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY;
 if(!url||!apiKey)return null;
 if(scope==='feature'&&!/^[a-z][a-z0-9-]{0,59}$/.test(key))return null;
 if(scope==='record'&&(!key||key.length>300||/[\r\n]/.test(key)))return null;
 const requested=scope==='records'?key.split(','):[];
 if(scope==='records'&&(!requested.length||requested.length>10||requested.some(k=>!/^[-a-zA-Z0-9_/]{1,300}$/.test(k))))return null;
 try{
  const endpoint=new URL('/rest/v1/indus_published',url);
  const params=scope==='record'?{content_key:'eq.'+key}:scope==='records'?{content_key:'in.('+key+')'}:scope==='feature'?{'payload->>_workspace_bucket':'eq.Features/'+key}:filters[scope];
  for(const [k,v] of Object.entries(params))endpoint.searchParams.set(k,v);
  endpoint.searchParams.set('select','content_key,payload'); endpoint.searchParams.set('limit',scope==='record'?'1':'500'); if(scope==='adventures')endpoint.searchParams.set('order','content_key.asc');
  const headers:Record<string,string>={apikey:apiKey}; if(apiKey.split('.').length===3)headers.Authorization='Bearer '+apiKey;
  const records:Record<string,PublishedFields>=Object.create(null); let offset=0; for(;;){ if(scope==='adventures')endpoint.searchParams.set('offset',String(offset)); const response=await fetchCmsRead(endpoint,{headers,next:{revalidate:60,tags:scope==='homepage'?['indus-homepage','indus-public-content']:['indus-public-content']},redirect:'error'},5000);
  if(!response.ok){console.warn('[INDUS CMS] read failed',scope,response.status);return null;}
  const rows:unknown=await response.json();if(!Array.isArray(rows))return null;
  for(const row of rows){if(row&&typeof row.content_key==='string'&&row.payload&&typeof row.payload==='object'&&!Array.isArray(row.payload)&&(scope!=='record'||row.content_key===key)&&(scope!=='records'||requested.includes(row.content_key)))records[row.content_key]=row.payload;}
  if(scope!=='adventures'||rows.length<500)return records; offset+=rows.length; if(offset>=10000)throw new Error('Adventure catalogue exceeds safety limit'); }

 }catch{console.warn('[INDUS CMS] unavailable',scope);return null;}
});

export const readPublished=cache(async(scope:Scope,key='')=>await readSnapshot(scope,key)??{});
export const readAdventureSnapshot=()=>readSnapshot('adventures');
// Only returns published, visible content for a code-registered feature.
export async function readFeature(slug:string){const records=await readPublished('feature',slug);return Object.entries(records).filter(([,p])=>p.visible!==false&&p._workspace_bucket==='Features/'+slug).map(([key,p])=>({key,title:p.title,description:p.description,image:p.image,publicData:p.publicData}));}

// Strict lookup for SEO controls: distinguish unavailable CMS from an absent record.
export const readSeoRecordsSnapshot=(keys:string[]):Promise<Record<string,PublishedFields>|null>=>keys.length?readSnapshot("records",[...new Set(keys)].sort().join(",")):Promise.resolve({});
