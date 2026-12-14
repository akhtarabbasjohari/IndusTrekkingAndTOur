import {connection} from 'next/server';
import type {MetadataRoute} from 'next';
import {approvedOrigin} from '@/lib/cms/indexing-policy';
import {readPublished} from '@/lib/cms/content';
export default async function robots():Promise<MetadataRoute.Robots> {
 await connection();
 const origin=approvedOrigin(process.env.INDUS_SITE_URL,process.env.INDUS_INDEXING_ORIGIN);
 if(!origin)return {rules:{userAgent:'*',disallow:'/'}};
 const records=await readPublished('record','seo/page/');
 if(records['seo/page/']?.allowSiteCrawling!==true)return {rules:{userAgent:'*',disallow:'/'}};
 return {rules:{userAgent:'*',allow:['/','/api/public-media?path='],disallow:['/api/']},sitemap:new URL('/sitemap.xml',origin).href};
}
