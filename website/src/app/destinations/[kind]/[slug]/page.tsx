import {publishedMetadata} from "@/lib/indus-published";
import {parsePlan} from "@/lib/cms/itinerary";
import {getPublishedAdventure,getPublishedCatalogue,getHistoricalAdventurePath} from "@/lib/cms/adventure-catalog";
import AdventureExperience from "@/components/adventure-detail/AdventureExperience";
import PublishedTripFacts from "@/components/adventure-detail/PublishedTripFacts";
import {Suspense} from "react";

import type {Metadata} from 'next';
import {notFound,permanentRedirect} from 'next/navigation';
import Header from '@/components/header/Header';
import SiteFooter from '@/components/footer/SiteFooter';
import {categoryPaths} from '@/content/indus-adventures';

import EnhancedAdventureJourneyExperience
 from '@/components/adventure-detail/EnhancedAdventureJourneyExperience';

import EnhancedK2JourneyExperience
 from '@/components/adventure-detail/EnhancedK2JourneyExperience';

type Props={
 params:Promise<{kind:string;slug:string}>;
};

export async function generateStaticParams(){const rows=(await getPublishedCatalogue()).map(({trip})=>({kind:trip.kind,slug:trip.slug}));return rows.length?rows:[{kind:'trekking',slug:'__indus_unpublished_placeholder__'}];}

export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {kind,slug}=await params;
 const entry=await getPublishedAdventure(kind,slug);const trip=entry?.trip;

 if(!entry||!trip){
  return {
   title:'Adventure unavailable',
   robots:{index:false,follow:false}
  };
 }

 return publishedMetadata(entry.key, {
  title:trip.title+' | Indus Trekking & Tour',
  description:trip.subtitle,
  robots:{index:false,follow:true},
  alternates:{canonical:categoryPaths[trip.kind]+'/'+trip.slug},
  openGraph:{title:trip.title,description:trip.subtitle,images:[trip.image]}
 });
}

async function DestinationDetailsContent({params}:Props){
 const {kind,slug}=await params;
 const entry=await getPublishedAdventure(kind,slug);const trip=entry?.trip;

 if(!entry||!trip){const target=await getHistoricalAdventurePath(kind,slug);if(target)permanentRedirect(target);notFound();}
 const plan=parsePlan(entry.fields);const related=(await getPublishedCatalogue()).filter(x=>x.trip.kind===trip.kind&&x.trip.slug!==slug).slice(0,3).map(x=>x.trip);

 return <>
  <Header/>
  {!entry.legacy?<AdventureExperience trip={trip} related={related} plan={plan}/>:trip.slug==='k2-base-camp-trek'
   ?<EnhancedK2JourneyExperience trip={trip} plan={plan}/>
   :<EnhancedAdventureJourneyExperience trip={trip} plan={plan}/>}
  <PublishedTripFacts plan={plan} images={entry.legacy?trip.cmsGallery:undefined}/><SiteFooter/>
 </>;
}

export default function DestinationDetails(props:Props){return <Suspense fallback={null}><DestinationDetailsContent {...props}/></Suspense>;}
