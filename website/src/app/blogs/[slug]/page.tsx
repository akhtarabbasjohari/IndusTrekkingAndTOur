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
export default async function ArticlePage({params}:Props){const {slug}=await params;const story=await getArticle(slug);if(!story)notFound();const schema={'@context':'https://schema.org','@type':'BlogPosting',headline:story.title,description:story.excerpt,datePublished:story.publishedAt,dateModified:story.updatedAt||story.publishedAt,author:{'@type':'Person',name:story.author},image:story.cover||undefined};return <><ImmersiveArticle story={story}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/></>;}
