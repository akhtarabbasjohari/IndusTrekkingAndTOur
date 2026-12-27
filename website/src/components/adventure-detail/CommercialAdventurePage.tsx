import 'server-only';
import type {Metadata} from 'next';
import {getDestinationSeo} from '@/lib/cms/destination-seo';
import {commercialIndexPolicy} from '@/lib/cms/commercial-index-policy';
import {commercialAdventureSchema} from '@/lib/cms/commercial-adventure-schema';
import {siteOrigin} from '@/lib/cms/site-origin';
import {schemaImage} from '@/lib/cms/structured-data';
import JsonLd from '@/components/seo/JsonLd';
import {notFound,permanentRedirect} from 'next/navigation';
import {getPublishedAdventure,getPublishedCatalogue,getHistoricalAdventurePath} from '@/lib/cms/adventure-catalog';
import {commercialTrip,commercialPlan,commercialSeoCopy,commercialText} from '@/lib/cms/commercial-content';
import type {AdventureKind} from '@/content/indus-adventures';
import AdventureExperience from './AdventureExperience';
import PublishedTripFacts from './PublishedTripFacts';
import CommercialBooking from './CommercialBooking';
import styles from './AdventureExperience.module.css';
// INDUS_COMMERCIAL_SEPARATION_V1: independently navigable offerings; destination URLs remain separate research pages.
export async function commercialStaticParams(kind:AdventureKind){const rows=(await getPublishedCatalogue()).filter(e=>e.trip.kind===kind).map(e=>({slug:e.trip.slug}));return rows.length?rows:[{slug:'__indus_unpublished_placeholder__'}];}
export async function commercialMetadata(kind:AdventureKind,slug:string):Promise<Metadata>{
 const entry=await getPublishedAdventure(kind,slug);if(!entry)return {title:'Adventure unavailable',robots:{index:false,follow:false}};
 const t=entry.trip;const {title,description}=commercialSeoCopy(entry);
 const policy= commercialIndexPolicy(entry,await getDestinationSeo(entry));
 const canonical=policy.canonical;
 // Index only published commercial pages with distinct, useful booking content.
 return {title,description,robots:{index:policy.index,follow:policy.follow},alternates:{canonical},openGraph:{title,description,url:canonical,images:[t.image]}};
}
export async function CommercialAdventureContent({kind,params}:{kind:AdventureKind;params:Promise<{slug:string}>}){
 const {slug}=await params;const entry=await getPublishedAdventure(kind,slug);
 if(!entry){const target=await getHistoricalAdventurePath(kind,slug);if(target)permanentRedirect(target);notFound();}
 const trip=commercialTrip(entry);
 const origin=siteOrigin();
 const schema=origin?commercialAdventureSchema(origin,trip,commercialIndexPolicy(entry,await getDestinationSeo(entry)),schemaImage(origin,trip.image)):undefined;
 const plan=commercialPlan(entry.fields);
 const related=(await getPublishedCatalogue()).filter(x=>x.trip.kind===kind&&x.trip.slug!==slug).slice(0,4).map(e=>{const item=commercialTrip(e);return {...item,subtitle:commercialText(e.fields.commercialSubtitle,300)??(e.trip.subtitle.trim()?e.trip.subtitle:item.subtitle)};});
 return <><JsonLd data={schema}/><div className={styles.commercialPage}><AdventureExperience trip={trip} related={related} plan={plan} commercial bookingInformation={<CommercialBooking plan={plan} href={`/journeys/custom?trip=${encodeURIComponent(trip.title)}&kind=${encodeURIComponent(trip.kind)}`}/>} tripInformation={<PublishedTripFacts plan={plan} splitBooking itineraryLink={{href:'/destinations/'+trip.kind+'/'+trip.slug+'#itinerary',label:'View '+trip.title+' Itinerary'}}/>}/></div></>;
}
