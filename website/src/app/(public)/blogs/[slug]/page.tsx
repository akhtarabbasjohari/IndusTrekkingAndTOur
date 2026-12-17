import {journalAdventureLink} from '@/lib/cms/content-seo-model';
import {getPublishedCatalogue} from '@/lib/cms/adventure-catalog';
import {siteOrigin} from '@/lib/cms/site-origin';
import {articleSchema,schemaEligible} from '@/lib/cms/structured-data';
import JsonLd from '@/components/seo/JsonLd';
import {getJournal} from "@/lib/cms/journal";
import {publishedMetadata} from "@/lib/indus-published";
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { journalStories,isPublished } from '@/content/indus-journal';
import ImmersiveArticle from '@/components/journal/ImmersiveArticle';
type Props={params:Promise<{slug:string}>};
async function getArticle(slug:string){const story=(await getJournal()).find(s=>s.slug===slug);return story&&isPublished(story)?story:undefined;}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const story=await getArticle(slug);if(!story)return{title:'Article unavailable',robots:{index:false,follow:false}};return publishedMetadata(`journal/${slug}`,{title:story.title,description:story.excerpt,alternates:{canonical:`/blogs/${story.slug}`},openGraph:{title:story.title,description:story.excerpt,type:'article',publishedTime:story.publishedAt,modifiedTime:story.updatedAt||story.publishedAt,images:story.cover?[{url:story.cover}]:undefined}});}
export function generateStaticParams(){
  const published = journalStories.filter(isPublished).map(s => ({slug: s.slug}));
  return published.length > 0
    ? published
    : [{slug: "__indus_unpublished_placeholder__"}];
}
export default async function ArticlePage({params}:Props){
 const {slug}=await params;const story=await getArticle(slug);if(!story)notFound();
 const origin=siteOrigin();const [metadata,catalogue]=await Promise.all([generateMetadata({params}),getPublishedCatalogue().catch(()=>[])]);
 const schema=origin&&schemaEligible(metadata,`/blogs/${story.slug}`,origin)?articleSchema(origin,story):undefined;
 const related=journalAdventureLink(story.slug,catalogue);
 return <><ImmersiveArticle story={story} relatedAdventure={related}/><JsonLd data={schema}/></>;
}
