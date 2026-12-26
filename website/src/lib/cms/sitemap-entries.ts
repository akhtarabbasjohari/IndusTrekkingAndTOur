import { connection } from "next/server";
import 'server-only';

import {destinationSeoPolicy} from '@/lib/cms/destination-seo-policy';
import {commercialIndexPolicy} from '@/lib/cms/commercial-index-policy';
import {chosenCanonical} from '@/lib/cms/seo-rules';
import {siteOrigin} from '@/lib/cms/site-origin';
import {mergeJournal} from '@/lib/cms/journal';
import {journalStories,isPublished} from '@/content/indus-journal';
import {buildCatalogue} from '@/lib/cms/adventure-catalog-model';
import {adventures} from '@/content/indus-adventures';
import {publishedHeroImage} from '@/lib/indus-published';
import {staticSitemapPaths} from '@/lib/cms/sitemap-registry';
import type {PublishedFields} from '@/lib/cms/content';
type Row={content_key:string;kind:string;payload:PublishedFields;published_at:string};
async function fetchSnapshot():Promise<Row[]>{
 const url=process.env.INDUS_SUPABASE_URL,key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key)throw new Error('CMS not configured');
 const endpoint=new URL('/rest/v1/indus_published',url);
 endpoint.searchParams.set('select','content_key,kind,payload,published_at');endpoint.searchParams.set('or','(kind.eq.seo,kind.eq.adventure,kind.eq.article)');endpoint.searchParams.set('order','content_key.asc');endpoint.searchParams.set('limit','500');
 const auth:Record<string,string>={apikey:key};if(key.split('.').length===3)auth.Authorization='Bearer '+key;
 const result:Row[]=[];for(let offset=0;offset<100000;){endpoint.searchParams.set('offset',String(offset));const r=await fetch(endpoint,{headers:auth,cache:'no-store',signal:AbortSignal.timeout(8000),redirect:'error'});if(!r.ok)throw new Error('CMS unavailable');const rows=await r.json();if(!Array.isArray(rows))throw new Error('Invalid CMS snapshot');for(const row of rows){if(!row||typeof row.content_key!=='string'||!row.payload||typeof row.payload!=='object'||Array.isArray(row.payload))throw new Error('Invalid CMS row');result.push(row);}if(rows.length<500)return result;offset+=rows.length;}throw new Error('Sitemap snapshot exceeds safety limit');
}

// Share concurrent requests only; never persist stale CMS data.
let pendingSnapshot:Promise<Row[]>|undefined;

function snapshot():Promise<Row[]>{
 if(pendingSnapshot)return pendingSnapshot;

 const task=fetchSnapshot();
 pendingSnapshot=task;

 void task.then(
   ()=>{if(pendingSnapshot===task)pendingSnapshot=undefined;},
   ()=>{if(pendingSnapshot===task)pendingSnapshot=undefined;}
 );

 return task;
}

export type SitemapEntry={path:string;loc:string;title:string;description?:string;lastmod?:string};
export async function getSitemapSnapshot(origin:URL, publicNavigation=false) {
 await connection();
 const rows=await snapshot();const records=new Map(rows.map(r=>[r.content_key,r]));
 const fields=(kind:string)=>Object.fromEntries(rows.filter(r=>r.kind===kind).map(r=>[r.content_key,r.payload]));
 const trips=buildCatalogue(fields('adventure'),adventures,publishedHeroImage);const stories=mergeJournal(journalStories,fields('article')).filter(isPublished);
 const paths=new Map<string,Row|undefined>(staticSitemapPaths.map(p=>[p,undefined]));
 const allFields=Object.fromEntries(rows.map(r=>[r.content_key,r.payload]));
 const destinationPolicies=new Map(trips.map(e=>{const policy=destinationSeoPolicy(e,allFields,origin);return [policy.path,policy] as const;}));
 for(const e of trips){const policy=destinationSeoPolicy(e,allFields,origin);if(policy.sitemap||(publicNavigation&&(policy.fields as PublishedFields).visible!==false))paths.set(policy.path,records.get(e.key));if(publicNavigation&&e.fields.visible!==false)paths.set(`/${e.trip.kind}/${e.trip.slug}`,records.get(e.key));}
 const commercialPolicies=new Map(trips.map(e=>{const policy=commercialIndexPolicy(e,destinationSeoPolicy(e,allFields,origin));return [policy.path,policy] as const;}));
 for(const e of trips){const policy=commercialPolicies.get('/'+e.trip.kind+'/'+e.trip.slug)!;if(policy.sitemap)paths.set(policy.path,records.get(e.key));}
 for(const story of stories)paths.set('/blogs/'+story.slug,records.get('journal/'+story.slug)??rows.find(r=>r.kind==='article'&&r.payload.slug===story.slug));
 const tripTitles=new Map(trips.map(e=>[destinationSeoPolicy(e,allFields,origin).path,e.trip.title]));
 if(publicNavigation)for(const e of trips)tripTitles.set(`/${e.trip.kind}/${e.trip.slug}`,e.trip.title);
 const storyTitles=new Map(stories.map(s=>['/blogs/'+s.slug,s.title]));
 const entries:SitemapEntry[]=[];for(const [path,source] of paths){const key='seo/page/'+path.slice(1);const relevant=[records.get(key),records.get(path),source].filter((r):r is Row=>!!r);if(publicNavigation&&relevant.some(({payload:p})=>p.visible===false))continue;if(!publicNavigation&&!destinationPolicies.has(path)&&!commercialPolicies.has(path)&&!relevant.every(({payload:p})=>p.index!==false&&p.visible!==false&&p.sitemap!==false&&chosenCanonical(p,path,origin)===path))continue;
 const stamp=source?.published_at;const lastmod=stamp&&Number.isFinite(Date.parse(stamp))&&Date.parse(stamp)<=Date.now()?new Date(stamp).toISOString():undefined;
 const title=tripTitles.get(path)??storyTitles.get(path)??(path==='/'?'Home':path.split('/').pop()!.split('-').map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(' '));
 const description = relevant.flatMap(({payload}) => {
      const p = payload as Record<string, unknown>;
      return [p.metaDescription, p.seoDescription,
              p.description, p.excerpt, p.overview];
    }).find((v): v is string =>
      typeof v === 'string' && v.trim().length > 20
    );
    entries.push({path,loc:new URL(path,origin).href,title:commercialPolicies.get(path)?.index?commercialPolicies.get(path)!.title:title,description:commercialPolicies.get(path)?.index?commercialPolicies.get(path)!.description:description,lastmod});}

 return {entries,adventures:trips,crawlingAllowed:records.get('seo/page/')?.payload.allowSiteCrawling===true};
}

// Preserve the existing sitemap/llms.txt contract.
export async function getSitemapEntries(origin:URL):Promise<SitemapEntry[]> {return (await getSitemapSnapshot(origin)).entries;}


export async function getPublicSitemapEntries(origin:URL):Promise<SitemapEntry[]> {
 return (await getSitemapSnapshot(origin,true)).entries;
}
