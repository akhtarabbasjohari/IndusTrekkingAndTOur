export const instant = false;

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { journalStories } from '@/content/indus-journal';
import Header from '@/components/header/Header';
import SiteFooter from '@/components/footer/SiteFooter';
import ImmersiveArticle from '@/components/journal/ImmersiveArticle';
export const metadata:Metadata={title:'Editorial design preview — Indus Journal',robots:{index:false,follow:false},referrer:'no-referrer'};
export default async function PreviewPage({params}:{params:Promise<{slug:string}>}){
 if(process.env.NODE_ENV==='production')notFound();
 const {slug}=await params;const story=journalStories.find(s=>s.slug===slug);if(!story)notFound();
 return <><Header/><ImmersiveArticle story={story} preview/><SiteFooter/></>;
}
