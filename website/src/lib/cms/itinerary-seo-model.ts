import {adventures} from '@/content/indus-adventures';
import {adventureKeywords} from './keyword-seo';
import {geographicContext} from './regional-seo';
import {publishedItineraries,itinerarySources,expeditionSchedules} from '@/content/indus-itineraries';
import {fairyMeadowsPublishedExample} from '@/content/indus-fairy-meadows-itinerary';
import {k2SampleDays} from '@/lib/chatbot/k2-example';
import {climbingPlanning} from '@/content/indus-climbing-planning';
import {verifiedRouteGuides} from '@/content/indus-verified-route-guides';
import {routeElevations} from '@/content/indus-route-elevations';
import {parsePlan,isConditionalOutline,COMPACT_DETAIL_UNSPECIFIED,type CmsDay} from './itinerary';
import type {CatalogEntry} from './adventure-catalog-model';
const originalAdventureTitles=new Map(adventures.map(t=>[`/${t.kind}/${t.slug}`,t.title]));
export const adventurePath=(e:CatalogEntry)=>`/${e.trip.kind}/${e.trip.slug}`;
export const itineraryAnchor=(e:CatalogEntry)=>`/destinations${adventurePath(e)}#itinerary`;
export function legacyResearchSlug(e:CatalogEntry):string|undefined{
 const original=originalAdventureTitles.get(e.key);
 return e.legacy&&original&&e.key.startsWith('/'+e.trip.kind+'/')?e.key.split('/').pop():undefined;
}
export function itineraryContent(e:CatalogEntry){
 // Legacy research is tied to the original objective, not arbitrary CMS slugs.
 const original=legacyResearchSlug(e)??'';
 const plan=parsePlan(e.fields);const cmsDays=plan?.days;
 const research=climbingPlanning[original];const schedule=expeditionSchedules[original];
 const sample=original==='k2-base-camp-trek'?k2SampleDays.map(d=>({title:d.title,mode:d.method,time:d.time??'Timing not confirmed',overnight:d.stay,details:d.desc})):original==='fairy-meadows-trek'?[...fairyMeadowsPublishedExample]:publishedItineraries[original]??research?.days;
 // An explicitly supplied but invalid itinerary must not silently fall back to an old sample.
 const hasCms=e.fields.itinerary!==undefined&&e.fields.itinerary!==null&&e.fields.itinerary!=='';
 const days:CmsDay[]|undefined=cmsDays??(hasCms?undefined:sample);
 if(!days?.length)return;
 const route=verifiedRouteGuides[original],elevation=routeElevations[original];
 const sources=[...(route?.sources??[]),...(research?.sources??[]),...(itinerarySources[original]?[{title:'Published itinerary reference',url:itinerarySources[original]}]:[]),...(elevation?[elevation.source]:[])];
 const intro=typeof e.fields.itinerarySeoIntro==='string'?e.fields.itinerarySeoIntro.trim():'';
 // Use itinerary-focused metadata only for sufficiently supported or editorially approved content.
 // The itinerary remains part of its parent page, not a separate indexable URL.
 const reviewRequired=!!research||!sources.length|| (!!cmsDays&&!route?.facts.length&&!elevation?.points.length);
 const reviewed=e.fields.itinerarySeoApproved===true&&intro.length>0;
 const compact=!!cmsDays?.some(d=>[d.mode,d.time,d.overnight].includes(COMPACT_DETAIL_UNSPECIFIED));
 const conditional=isConditionalOutline(e.fields.itinerary);
 const ready=!conditional&&days.length>=3&&e.fields.itinerarySeoApproved!==false&&(!reviewRequired||reviewed)&&(!compact||reviewed);
 const labels=!cmsDays&&schedule?.labels.length===days.length?schedule.labels:days.map((d,i)=>cmsDays&&/^((?:Day|Stage) \d+(?:\u2013\d+)?):/.test(d.title)?d.title.split(':')[0]:research&&!cmsDays?`Stage ${i+1}`:e.trip.kind==='climbing'||e.trip.kind==='expeditions'?`Stage ${i+1}`:`Day ${i+1}`);
 return {days,labels,ready,intro,route,elevation,sources:[...new Map(sources.map(s=>[s.url,s])).values()],duration:cmsDays?plan?.duration:schedule?`${schedule.days} days (published example)`:research?'Route-dependent':e.trip.kind==='climbing'||e.trip.kind==='expeditions'?undefined:`${days.length} days (planning example)`,cms:!!cmsDays,stageOnly:conditional||!!research&&!cmsDays,conditionalReference:conditional?research?.days:undefined};
}
export type AdventureItinerary=NonNullable<ReturnType<typeof itineraryContent>>;
export function adventureItineraryMetadata(e:CatalogEntry,data=itineraryContent(e)){
 const {trip}=e;
 const mapping=e.legacy&&(!e.fields.title||e.fields.title===originalAdventureTitles.get(e.key))?adventureKeywords[e.key]:undefined;
 if(mapping){
  const title=`${mapping.name}${data?.ready?' Itinerary & Guide':' – Pakistan'}`;
  const region=geographicContext(trip);
  const location=region&&!/Pakistan/i.test(region)&&!`${mapping.name} ${mapping.subject}`.toLowerCase().includes(region.toLowerCase())?`${region}, Pakistan`:'Pakistan';
  const description=data?.ready?`Explore the ${mapping.name} itinerary in ${location}, including ${mapping.subject}. Review route stages and preparation.`:`Explore ${mapping.name} in ${location}, including ${mapping.subject}. Confirm route requirements with the team.`;
  return {title:`${title} | Indus Trekking & Tour`,description};
 }
 const title=data?.ready&&!/\bitinerary\b/i.test(trip.title)?`${trip.title} Itinerary & Guide` : trip.title;
 const description=data?.ready?`${trip.subtitle} Explore the ${trip.title} itinerary, route stages, overnight stops and travel preparation. Confirm arrangements before booking.`:`${trip.subtitle} Explore adventure information, preparation, indicative route stages and request a written quotation.`;
 return {title:`${title} | Indus Trekking & Tour`,description};
}
