// Explicit commercial projection. Identity, verified media and location remain shared.
import type {CatalogEntry,PublicTrip} from './adventure-catalog-model';
import type {PublishedFields} from './content';
import {parsePlan} from './itinerary';
export function commercialText(value:unknown,max=4000):string|undefined{return typeof value==='string'&&value.trim()?value.trim().slice(0,max):undefined;}
export function commercialCopy(title:string,fields:PublishedFields){
 const subtitle=commercialText(fields.commercialSubtitle,300)??('Plan '+title+' with Indus Trekking & Tour.');
 const description=commercialText(fields.commercialDescription)??('Tell our team your preferred dates, group size and travel requirements for '+title+'. Request a written quotation and confirm available services before booking.');
 return {subtitle,description};
}
export function commercialTrip(entry:CatalogEntry):PublicTrip{
 const t=entry.trip,p=entry.fields,copy=commercialCopy(t.title,p);
 const highlights=commercialText(p.commercialHighlights)?.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 return {...t,subtitle:copy.subtitle,intro:copy.description,route:[],cmsDuration:commercialText(p.commercialDuration,200),highlights:highlights?.length?highlights:t.highlights};
}
export function commercialPlan(p:PublishedFields){return parsePlan({...p,duration:commercialText(p.commercialDuration,200),itinerary:undefined});}
export function destinationPlan(p:PublishedFields){return parsePlan({...p,price:undefined,currency:undefined,included:undefined,excluded:undefined,departures:undefined,groupSize:undefined});}
export function commercialSeoCopy(entry:CatalogEntry){const p=entry.fields,t=entry.trip;return {title:commercialText(p.commercialMetaTitle,150)??(t.title+' | Packages & Enquiries | Indus Trekking & Tour'),description:commercialText(p.commercialMetaDescription,350)??('Explore '+t.title+' with Indus Trekking & Tour. Request a tailored quotation for dates, services and booking arrangements.')};}
