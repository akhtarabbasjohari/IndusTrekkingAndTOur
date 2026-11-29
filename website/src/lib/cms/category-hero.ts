import { readFeature } from './content';
import { publishedHeroImage, localLink } from '../indus-published';
const defaults = {
  "trekking-hero": {
    "eyebrow": "TREKKING ADVENTURES IN PAKISTAN",
    "heading": "Walk Beyond",
    "highlight": "the Ordinary.",
    "description": "From alpine meadows beneath Nanga Parbat to the legendary glaciers of the Karakoram, discover routes worth preparing for.",
    "image": "/images/adventure-types/indus-trekking.jpg",
    "button": "Explore Treks",
    "link": "#trek-explorer",
    "secondaryButton": "Plan a Private Trek",
    "secondaryLink": "/journeys/custom",
    "note": "Adventure ideas and planning information — departures, prices and inclusions are confirmed by written quotation."
  },
  "expeditions-hero": {
    "eyebrow": "MOUNTAINEERING EXPEDITIONS IN PAKISTAN",
    "heading": "Beyond Limits.",
    "highlight": "Above the Clouds.",
    "description": "Explore Pakistan's legendary peaks with clear information on objectives, planning, climbing experience and expedition support discussions.",
    "image": "/images/adventure-types/indus-expeditions.jpg",
    "button": "Explore Expeditions",
    "link": "#expedition-search",
    "secondaryButton": "Request Expedition Details",
    "secondaryLink": "/journeys/custom",
    "note": "Mountain information and enquiry options only. No departures, services or summit outcomes are guaranteed."
  },
  "climbing-hero": {
    "eyebrow": "TECHNICAL CLIMBING IN THE KARAKORAM",
    "heading": "Go Beyond the Trail.",
    "highlight": "Climb Higher.",
    "description": "Explore Pakistan's iconic granite towers and technical alpine objectives, with the planning information serious climbers need before enquiring.",
    "image": "/images/adventure-types/indus-climbing.jpg",
    "button": "Explore Climbs",
    "link": "#find-climb",
    "secondaryButton": "Plan a Climbing Trip",
    "secondaryLink": "/journeys/custom",
    "note": "Climbing objectives for research and enquiries, not guaranteed guided packages or departures."
  },
  "journeys-hero": {
    "eyebrow": "EXPLORE PAKISTAN WITH INDUS TREKKING & TOUR",
    "heading": "Discover Pakistan.",
    "highlight": "Beyond the Ordinary.",
    "description": "Beautiful mountain valleys, unforgettable road journeys and rich local heritage. Explore tour ideas and request a journey designed around you.",
    "image": "/images/indus-hero-photo.jpg",
    "button": "Explore Tours",
    "link": "#tour-explorer",
    "secondaryButton": "Plan a Private Trip",
    "secondaryLink": "/journeys/custom",
    "note": ""
  }
};
type HeroKey=keyof typeof defaults;
export async function categoryHero(key:HeroKey){
 const base=defaults[key];
 const records=await readFeature(key);
 // A category is a singleton. Ignore ambiguous duplicate publications safely.
 if(records.length!==1)return base;
 const record=records[0];
 const p=record.publicData;
 if(!p||typeof p!=='object'||Array.isArray(p))return base;
 const data=p as Record<string,unknown>;
 const value=(k:keyof typeof base)=>typeof data[k]==='string'?(data[k] as string).trim()||base[k]:base[k];
 return {...base,eyebrow:value('eyebrow'),heading:value('heading'),highlight:value('highlight'),description:value('description'),note:value('note'),button:value('button'),secondaryButton:value('secondaryButton'),link:localLink(data.link)??base.link,secondaryLink:localLink(data.secondaryLink)??base.secondaryLink,image:publishedHeroImage(record.image)??base.image};
}
