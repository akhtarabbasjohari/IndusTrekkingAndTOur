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


const destinationDecisionQuestions: Record<string,[string,string][]> = {
  "k2-base-camp-trek": [
    [
      "Is the K2 Base Camp Trek the same as climbing K2?",
      "No. The trek approaches the base of K2 through the Baltoro region; it does not include a summit attempt. Ask for a trekking quotation rather than a mountaineering expedition proposal."
    ],
    [
      "What should I compare between K2 Base Camp trek operators?",
      "Compare the walking itinerary, acclimatization days, camping arrangements, porter baggage allowance, domestic transfers and provisions for delays. Compare written inclusions rather than headline prices."
    ]
  ],
  "k2-gondogoro-la-trek": [
    [
      "How is the Gondogoro La trek different from the standard K2 Base Camp trek?",
      "The Gondogoro La itinerary aims to cross a high mountain pass towards Hushe instead of returning by the classic Baltoro route. The crossing is conditional and requires separate assessment."
    ],
    [
      "What should a Gondogoro La quotation explain?",
      "Ask whether the crossing is provisional, how suitability is assessed, what support is included and what alternative arrangements apply if the crossing cannot proceed."
    ]
  ],
  "fairy-meadows-trek": [
    [
      "Does visiting Fairy Meadows include Nanga Parbat Base Camp?",
      "Not necessarily. Fairy Meadows is a destination in its own right. A visit towards the Nanga Parbat Base Camp viewpoint is an additional walking objective. Check your selected itinerary."
    ],
    [
      "Is a Fairy Meadows tour different from a Fairy Meadows trek?",
      "Compare walking days, jeep transfers and overnight arrangements. A sightseeing visit and a longer trekking itinerary can have different requirements."
    ]
  ],
  "latok-ogre-peaks": [
    [
      "Is the Latok group the same mountain as the Ogre?",
      "No. The Latok group and Baintha Brakk, known as the Ogre, are separate objectives in the Central Karakoram."
    ],
    [
      "How can international climbers plan a Latok expedition?",
      "Specify the mountain, intended climbing objective, team size, previous experience, preferred season and desired logistical support. A regional enquiry does not imply a confirmed ascent itinerary."
    ]
  ],
  "ladyfinger-peak": [
    [
      "Can tourists see Ladyfinger Peak without climbing it?",
      "Yes. Ladyfinger, also known as Bublimotin, is visible from parts of Hunza including Karimabad when conditions allow. Sightseeing and technical climbing are different services."
    ],
    [
      "Is Ladyfinger Peak the same as Hunza Peak?",
      "No. They are neighbouring but distinct mountain objectives. Specify the intended peak in your enquiry."
    ]
  ],
  "great-trango-tower": [
    [
      "What is the difference between Great Trango and Nameless Tower?",
      "They are distinct climbing objectives within the Trango group. A proposal should identify the exact mountain, summit and climbing line."
    ],
    [
      "Can international climbing teams request Great Trango logistics?",
      "Explain whether your team needs approach and base camp logistics or a separately assessed climbing service. Request a written breakdown of the proposed support."
    ]
  ],
  "hunza-valley-tour": [
    [
      "What is the difference between Central Hunza and Upper Hunza?",
      "Karimabad and its historic forts are commonly associated with Central Hunza. Upper Hunza offers a different landscape around Gulmit, Passu and Attabad Lake."
    ],
    [
      "Can a Hunza tour focus on culture rather than trekking?",
      "Discuss an itinerary with historic buildings, village visits and local culture. Ask about walking requirements, transport and accommodation."
    ]
  ],
  "skardu-valley-tour": [
    [
      "Is a Skardu Valley tour the same as a K2 trek?",
      "No. Skardu is a gateway to the Karakoram, but a valley tour focuses on Baltistan scenery and heritage rather than a multi-day glacier trek."
    ],
    [
      "What should visitors compare when choosing a Skardu tour?",
      "Check whether Kachura lakes, Kharpocho Fort and Manthal Buddha Rock are included or optional. Compare transport, overnight locations and time allowed for each visit."
    ]
  ]
};
export function destinationQuestions(trip:Adventure,itinerary?:AdventureItinerary):ContentQuestion[]{
 return [...itineraryQuestions(trip,itinerary),...(destinationDecisionQuestions[trip.slug]??[]).map(([question,answer])=>({question,answer}))];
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
