import Link from '@/components/performance/NavigationLink';
import {ArrowUpRight} from 'lucide-react';
import type {CmsPlan} from '@/lib/cms/itinerary';
import {tripContent} from '@/lib/cms/cms-content-model.js';
import {CmsSection,CmsFacts,CmsLists,CmsGallery} from '@/components/cms/CmsContent';
export default function PublishedTripFacts({plan,images=[],galleryAlt,itineraryLink,splitBooking=false,destination=false}:{plan?:CmsPlan;images?:string[];galleryAlt?:Record<string,string>;itineraryLink?:{href:string;label:string};splitBooking?:boolean;destination?:boolean}){
 const content=tripContent(splitBooking?{...plan,price:undefined,currency:undefined,departures:undefined}:plan,images);if(!content.hasContent&&!itineraryLink)return null;
 return <CmsSection title={destination?"Travel":"Trip"} accent="Information"><CmsFacts facts={content.facts}/><CmsLists lists={content.lists}/><CmsGallery images={content.gallery} descriptions={galleryAlt}/>{content.hasContent&&<p className="indus-cms-note">{destination?"Confirm the final itinerary and travel arrangements before booking.":"Confirm prices, availability and services in a written quotation before booking."}</p>}{itineraryLink&&<div className="indus-cms-itinerary-link"><p>Read the detailed journey, route map and itinerary on the dedicated destination page.</p><Link href={itineraryLink.href}>{itineraryLink.label} <ArrowUpRight size={16} aria-hidden="true"/></Link></div>}</CmsSection>;
}
