import { connection as requireRuntime } from 'next/server';
import {siteOrigin} from '@/lib/cms/site-origin';
import {getSitemapEntries} from '@/lib/cms/sitemap-entries';
const headers={'Cache-Control':'no-store','Access-Control-Allow-Origin':'*'};
const escapeXml=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
export async function GET(){
 await requireRuntime();
const origin=siteOrigin();if(!origin)return new Response('Configure INDUS_SITE_URL.',{status:503,headers});
 try{
 const entries=(await getSitemapEntries(origin)).map(e=>`<url><loc>${escapeXml(e.loc)}</loc>${e.lastmod?`<lastmod>${e.lastmod}</lastmod>`:''}</url>`);
 const xml='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+entries.join('')+'</urlset>';
 if(entries.length>50000||new TextEncoder().encode(xml).length>50*1024*1024)throw new Error('Sitemap splitting required');
 return new Response(xml,{headers:{...headers,'Content-Type':'application/xml; charset=utf-8'}});
 }catch{console.warn('[INDUS sitemap] unable to generate complete sitemap');return new Response('Sitemap temporarily unavailable.',{status:503,headers});}
}
