import AdventureSeo from "@/components/adventure-detail/AdventureSeo";
import {parsePlan} from "@/lib/cms/itinerary";
import {getPublishedAdventure,getPublishedCatalogue,getHistoricalAdventurePath} from "@/lib/cms/adventure-catalog";
import PublishedTripFacts from "@/components/adventure-detail/PublishedTripFacts";
import {publishedMetadata} from "@/lib/indus-published";
export const instant = false;

import type {Metadata} from 'next';
import {notFound,permanentRedirect} from 'next/navigation';
import Header from '@/components/header/Header';
import SiteFooter from '@/components/footer/SiteFooter';
import AdventureExperience from '@/components/adventure-detail/AdventureExperience';

type Props={params:Promise<{slug:string}>};
const category='expeditions' as const;
export async function generateStaticParams(){const rows=(await getPublishedCatalogue()).filter(x=>x.trip.kind===category).map(x=>({slug:x.trip.slug}));return rows.length?rows:[{slug:'__indus_unpublished_placeholder__'}];}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;const entry=await getPublishedAdventure(category,slug);const trip=entry?.trip;
 if(!entry||!trip)return {title:'Adventure unavailable',robots:{index:false,follow:false}};
 return publishedMetadata(entry.key, {title:`${trip.title} | Indus Trekking & Tour`,description:`${trip.subtitle} Explore adventure information, preparation, indicative route stages and request a written quotation.`,alternates:{canonical:`/${category}/${trip.slug}`},openGraph:{title:trip.title,description:trip.subtitle,images:[trip.image]}});
}
export default async function AdventureDetails({params}:Props){
 const {slug}=await params;const entry=await getPublishedAdventure(category,slug);const trip=entry?.trip;
 if(!entry||!trip){const target=await getHistoricalAdventurePath(category,slug);if(target)permanentRedirect(target);notFound();}
 const related=(await getPublishedCatalogue()).filter(x=>x.trip.kind===category&&x.trip.slug!==slug).slice(0,3).map(x=>x.trip);
 const plan=parsePlan(entry.fields);
 return <><Header/><AdventureExperience trip={trip} related={related} plan={plan}/><PublishedTripFacts plan={plan}/><AdventureSeo entry={entry}/><SiteFooter/></>;
}
