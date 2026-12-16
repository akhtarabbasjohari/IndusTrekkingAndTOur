import Link from 'next/link';
import styles from './DestinationDetail.module.css';
import {publishedMetadata} from "@/lib/indus-published";
import {destinationPlan} from "@/lib/cms/commercial-content";
import {getDestinationSeo} from "@/lib/cms/destination-seo";
import AdventureSeo from "@/components/adventure-detail/AdventureSeo";
import {itineraryContent,adventureItineraryMetadata} from "@/lib/cms/itinerary-seo-model";
import {getPublishedAdventure,getPublishedCatalogue,getHistoricalAdventurePath} from "@/lib/cms/adventure-catalog";
import AdventureExperience from "@/components/adventure-detail/AdventureExperience";
import PublishedTripFacts from "@/components/adventure-detail/PublishedTripFacts";
import {Suspense} from "react";

import type {Metadata} from 'next';
import {notFound,permanentRedirect} from 'next/navigation';
import Header from '@/components/header/Header';
import SiteFooter from '@/components/footer/SiteFooter';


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

 const seo=await getDestinationSeo(entry);
 return publishedMetadata(entry.key, {
  ...adventureItineraryMetadata(entry),
  robots:{index:seo.index,follow:seo.follow},
  alternates:{canonical:seo.canonical},
  openGraph:{images:[trip.image]}
 },seo.fields);
}

async function DestinationDetailsContent({params}:Props){
 const {kind,slug}=await params;
 const entry=await getPublishedAdventure(kind,slug);const trip=entry?.trip;

 if(!entry||!trip){const target=await getHistoricalAdventurePath(kind,slug);if(target)permanentRedirect("/destinations"+target);notFound();}
 const seo=await getDestinationSeo(entry);
 const plan=destinationPlan(entry.fields);const itinerary=itineraryContent(entry);const related=(await getPublishedCatalogue()).filter(x=>x.trip.kind===trip.kind&&x.trip.slug!==slug).sort((a,b)=>Number(b.trip.region===trip.region)-Number(a.trip.region===trip.region)||Number(b.trip.level===trip.level)-Number(a.trip.level===trip.level)).slice(0,4).map(x=>x.trip);

 return <>
  <Header/>
  <div className={styles.destinationDetail} data-indus-destination-detail="true">
  {!entry.legacy?<AdventureExperience trip={trip} related={related} plan={plan} itinerary={itinerary}/>:trip.slug==='k2-base-camp-trek'
   ?<EnhancedK2JourneyExperience trip={trip} plan={plan} itinerary={itinerary}/>
   :<EnhancedAdventureJourneyExperience trip={trip} plan={plan} itinerary={itinerary}/>}
  <PublishedTripFacts plan={plan} images={entry.legacy?trip.cmsGallery:undefined}/><AdventureSeo entry={entry} seo={seo} itinerary={itinerary}/><section className={styles.packageCta} aria-label="Adventure package"><div className={styles.packageInner}><div><h2>Plan this <em>adventure</em></h2><p>Explore our offering and request a written quotation.</p></div><Link className={styles.packageLink} href={'/'+trip.kind+'/'+trip.slug}>View adventure package</Link></div></section>
  </div><SiteFooter/>
 </>;
}

export default function DestinationDetails(props:Props){return <Suspense fallback={null}><DestinationDetailsContent {...props}/></Suspense>;}
