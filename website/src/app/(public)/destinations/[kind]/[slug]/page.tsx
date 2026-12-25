import Link from '@/components/performance/NavigationLink';
import styles from './DestinationDetail.module.css';
import {publishedMetadata} from "@/lib/indus-published";
import {destinationPlan} from "@/lib/cms/commercial-content";
import {getDestinationSeo} from "@/lib/cms/destination-seo";
import AdventureSeo from "@/components/adventure-detail/AdventureSeo";
import {legacyResearchSlug} from "@/lib/cms/itinerary-seo-model";
import {destinationSearchContent} from "@/lib/cms/destination-search-content";
import {getPublishedAdventure,getPublishedCatalogue,getHistoricalAdventurePath} from "@/lib/cms/adventure-catalog";
import AdventureExperience from "@/components/adventure-detail/AdventureExperience";
import PublishedTripFacts from "@/components/adventure-detail/PublishedTripFacts";
import UniversalDestinationCard from "@/components/destinations/UniversalDestinationCard";
import {CardGrid} from "@/components/cards/AdventureCard";
import {Suspense} from "react";

import type {Metadata} from 'next';
import {notFound,permanentRedirect} from 'next/navigation';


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
  ...destinationSearchContent(entry).metadata,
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
 const plan=destinationPlan(entry.fields);const searchContent=destinationSearchContent(entry);const itinerary=searchContent.itinerary;const relatedEntries=(await getPublishedCatalogue()).filter(x=>x.trip.kind===trip.kind&&x.trip.slug!==slug).sort((a,b)=>Number(trip.slug==='biafo-hispar-trek'&&b.trip.slug==='snow-lake-hispar-la-trek'&&b.fields.index!==false)-Number(trip.slug==='biafo-hispar-trek'&&a.trip.slug==='snow-lake-hispar-la-trek'&&a.fields.index!==false)||Number(b.trip.region===trip.region)-Number(a.trip.region===trip.region)||Number(b.trip.level===trip.level)-Number(a.trip.level===trip.level)).slice(0,4);const related=relatedEntries.map(x=>x.trip);

 const researchSlug=legacyResearchSlug(entry);
 const destinationFacts=<PublishedTripFacts plan={plan} destination images={entry.legacy?trip.cmsGallery:undefined} galleryAlt={trip.cmsGalleryAlt}/>;
 const packageHref='/'+trip.kind+'/'+trip.slug;
 return <>
  
  <div className={styles.destinationDetail} data-indus-destination-detail="true">
  {!researchSlug?<AdventureExperience trip={trip} related={related} plan={plan} itinerary={itinerary} destinationFacts={destinationFacts} externalDestinationTail/>:researchSlug==='k2-base-camp-trek'
   ?<EnhancedK2JourneyExperience trip={trip} plan={plan} itinerary={itinerary} researchSlug={researchSlug} destinationFacts={destinationFacts}/>
   :<EnhancedAdventureJourneyExperience trip={trip} plan={plan} itinerary={itinerary} researchSlug={researchSlug} destinationFacts={destinationFacts}/>}
  <AdventureSeo entry={entry} seo={seo} content={searchContent}/>
  <section className={styles.packageCta} aria-label="Adventure package"><div className={styles.packageInner}><div><h2>Experience <em>{trip.title}</em></h2><p>Explore our services, dates and quotation options.</p></div><Link className={styles.packageLink} href={packageHref}>View {trip.title} Package</Link></div></section>
  {related.length>0&&<section className={styles.related} aria-labelledby="related-destinations-title"><h2 id="related-destinations-title">Related <em>Destinations</em></h2><CardGrid>{relatedEntries.map(r=><UniversalDestinationCard key={r.trip.kind+'/'+r.trip.slug} trip={r.trip} researchSlug={legacyResearchSlug(r)??null}/>)}</CardGrid></section>}
  </div>
 </>;
}

export default function DestinationDetails(props:Props){return <Suspense fallback={null}><DestinationDetailsContent {...props}/></Suspense>;}
