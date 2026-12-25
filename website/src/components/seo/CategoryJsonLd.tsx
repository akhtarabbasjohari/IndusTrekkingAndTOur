import {Suspense} from 'react';
import type {Metadata} from 'next';
import {connection} from 'next/server';
import {siteOrigin} from '@/lib/cms/site-origin';
import {getSitemapSnapshot} from '@/lib/cms/sitemap-entries';
import {categorySchema,schemaEligible} from '@/lib/cms/structured-data';
import JsonLd from '@/components/seo/JsonLd';

async function CategoryData({
 path,metadata
}:{path:string;metadata:Metadata}){
 await connection();

 const origin=siteOrigin();

 if(!origin||!schemaEligible(metadata,path,origin)){
   return null;
 }

 let data:ReturnType<typeof categorySchema>;

 try{
   const snapshot=await getSitemapSnapshot(origin);

   if(!snapshot.crawlingAllowed)return null;

   if(!snapshot.entries.some(e=>e.path===path)){
     return null;
   }

   data=categorySchema(
     origin,metadata,path,snapshot.entries
   );

 }catch{
   return null;
 }

 return data?<JsonLd data={data}/>:null;
}

export default function CategoryJsonLd({
 path,metadata
}:{path:string;metadata:Metadata}){
 return <Suspense fallback={null}>
   <CategoryData path={path} metadata={metadata}/>
 </Suspense>;
}
