import 'server-only';
import type {Metadata} from 'next';
import {notFound,permanentRedirect} from 'next/navigation';
import {getPublishedAdventure,getPublishedCatalogue,getHistoricalAdventurePath} from '@/lib/cms/adventure-catalog';
import {commercialTrip,commercialPlan,commercialSeoCopy} from '@/lib/cms/commercial-content';
import type {AdventureKind} from '@/content/indus-adventures';
import Header from '@/components/header/Header';
import SiteFooter from '@/components/footer/SiteFooter';
import AdventureExperience from './AdventureExperience';
import PublishedTripFacts from './PublishedTripFacts';
// INDUS_COMMERCIAL_SEPARATION_V1: independently navigable offerings; destination URLs remain the indexable research pages.
export async function commercialStaticParams(kind:AdventureKind){const rows=(await getPublishedCatalogue()).filter(e=>e.trip.kind===kind).map(e=>({slug:e.trip.slug}));return rows.length?rows:[{slug:'__indus_unpublished_placeholder__'}];}
export async function commercialMetadata(kind:AdventureKind,slug:string):Promise<Metadata>{
 const entry=await getPublishedAdventure(kind,slug);if(!entry)return {title:'Adventure unavailable',robots:{index:false,follow:false}};
 const t=entry.trip;const {title,description}=commercialSeoCopy(entry);
 const canonical='/'+kind+'/'+t.slug;
 // Conservative launch policy until distinct commercial SEO records and copy are approved.
 return {title,description,robots:{index:false,follow:true},alternates:{canonical},openGraph:{title,description,url:canonical,images:[t.image]}};
}
export async function CommercialAdventureContent({kind,params}:{kind:AdventureKind;params:Promise<{slug:string}>}){
 const {slug}=await params;const entry=await getPublishedAdventure(kind,slug);
 if(!entry){const target=await getHistoricalAdventurePath(kind,slug);if(target)permanentRedirect(target);notFound();}
 const trip=commercialTrip(entry);
 const plan=commercialPlan(entry.fields);
 const related=(await getPublishedCatalogue()).filter(x=>x.trip.kind===kind&&x.trip.slug!==slug).slice(0,3).map(commercialTrip);
 return <><Header/><AdventureExperience trip={trip} related={related} plan={plan} commercial/><PublishedTripFacts plan={plan}/><SiteFooter/></>;
}
