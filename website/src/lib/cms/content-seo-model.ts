import type {Adventure} from '@/content/indus-adventures';
import type {AdventureItinerary} from './itinerary-seo-model';
import type {CatalogEntry} from './adventure-catalog-model';
import {destinationPath} from './destination-path';

// Use the existing itinerary, never infer a confirmed day count from stage count.
export type ContentQuestion={question:string;answer:string;href?:string;label?:string;guide?:string;guideLabel?:string};
export function itineraryQuestions(trip:Adventure,itinerary?:AdventureItinerary):ContentQuestion[]{
 const stages=itinerary?.days.length??0;
 const duration=itinerary?.duration;
 const landmarks=!itinerary?.cms&&!itinerary?.stageOnly?itinerary?.route?.stops.filter(Boolean).slice(0,4):undefined;
 const status=itinerary?.cms?'The published itinerary contains': 'The illustrative planning example contains';
 return [
  {question:`How long is the ${trip.title} itinerary?`,answer:itinerary?.stageOnly?'The research describes conditional route stages, not a fixed trip duration. Request a route-specific expedition plan.':stages?`${status} ${stages} listed stages${duration?`; the stated duration is ${duration}`:''}. Confirm the final trip duration and arrangements in writing.`:'A complete schedule is not currently available. Request the route, duration and logistics before booking.'},
  {question:`Where can I review the ${trip.title} route and preparation?`,answer:`${landmarks?.length?`Published route references include ${landmarks.join(', ')}. `:''}Read the itinerary section for the available route stages, then check the relevant preparation guide. Confirm access, seasonal conditions, permits and arrangements with the organizer.`,href:'#itinerary',label:'View itinerary',guide:trip.kind==='journeys'?'/travel-essentials/getting-here-around':'/travel-essentials/fitness-altitude-preparation',guideLabel:trip.kind==='journeys'?'Pakistan transport guide':'Fitness and altitude preparation'},
  ...(trip.slug==='snow-lake-hispar-la-trek'?[]:internationalQuestions(trip))
 ];
}

// International planning guidance is shared across the existing destination FAQs.
export function internationalQuestions(trip:Adventure):ContentQuestion[]{
 const technical=trip.kind==='climbing'||trip.kind==='expeditions';
 return [
  {question:`What should international travellers check before the ${trip.title}?`,answer:`Check the entry requirements for your passport, any route-specific permits and travel insurance${technical?' that explicitly covers your climbing objective and altitude':' appropriate to your planned activity and altitude'}. Confirm approvals and arrangements before booking flights.`,href:'/travel-essentials/pakistan-visa-entry-guide',label:'Pakistan visa and entry guide',guide:'/travel-essentials/permits-trekking-regulations',guideLabel:'Trekking and expedition permits'},
  {question:`How can overseas visitors plan and request a quotation for the ${trip.title}?`,answer:'Allow contingency time for international flights and onward travel in northern Pakistan. Request a written quotation stating the currency, payment arrangements, transfers, accommodation, meals and inclusions. Confirm guide language and any individual requirements with the team before booking.',href:'/travel-essentials/getting-here-around',label:'International arrivals and transport',guide:'/contact',guideLabel:'Contact the team'}
 ];
}

// Editorial links are only resolved against the current published catalogue.
const journalTargets:Record<string,string[]>={
 'k2-base-camp-journey-guide':['k2-base-camp-trek'],
 'hunza-first-time-travel-guide':['hunza-valley-tour'],
 'skardu-travel-planning-guide':['skardu-valley-tour'],
 'fairy-meadows-trek-guide':['fairy-meadows-trek'],
 'hunza-spring-blossom-season':['cherry-blossom-tour'],
 'trango-towers-granite-climbing':['great-trango-tower','nameless-tower'],
 'karakoram-expedition-planning':['spantik-expedition'],
 'people-and-culture-of-gilgit-baltistan':['cultural-heritage-tour']
};
export function journalAdventureLink(slug:string,entries:CatalogEntry[]){
 for(const target of journalTargets[slug]??[]){
  const e=entries.find(e=>e.legacy&&e.key.endsWith('/'+target)&&e.fields.visible!==false&&e.fields.index!==false);
  if(e)return {href:destinationPath(e.trip.kind,e.trip.slug),label:e.trip.title};
 }
}
