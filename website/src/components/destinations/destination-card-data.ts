
import type {Adventure} from '@/content/indus-adventures';
import summaries from "@/content/indus-card-summary.json";
const summary = summaries as Record<string,{days:number|null;stops:string[]}>;

const dedicated:Record<string,{days:number;stops:string[]}>={
 'k2-base-camp-trek':{
  days:21,
  stops:['Islamabad','Skardu','Askole','Paiju','Concordia','K2 Base Camp']
 },
 'fairy-meadows-trek':{
  days:5,
  stops:['Islamabad','Chilas','Raikot Bridge','Tattu','Fairy Meadows']
 }
};

export function cardResearchSlug(trip:Adventure):string|null {
 const value=(trip as Adventure & {cmsResearchSlug?:string|null}).cmsResearchSlug;
 return value===undefined?trip.slug:value;
}

export function getCardData(trip:Adventure,researchSlug:string|null=cardResearchSlug(trip)){
 const key=researchSlug??"";
 const custom=['latok-ogre-peaks','changi-tower'].includes(key);
 const regional=key==='naisa-brakk';
 const special=dedicated[key];

 const publishedDuration='cmsDuration' in trip && typeof trip.cmsDuration==='string'?trip.cmsDuration:undefined;
 const parsed=publishedDuration?.match(/^\s*(\d+)\s*(?:days?|d)?\s*$/i);const explicitDays=parsed?Number(parsed[1]):undefined;
 const days=publishedDuration?(explicitDays&&explicitDays>0?explicitDays:null):custom?null:(
  special?.days ??
  summary[key]?.days ??
  null
 );

 const raw=special?.stops ??
  summary[key]?.stops ??
  [];

 const stops=Array.from(new Set(raw));

 const preview=stops.length<=5?stops:
  Array.from({length:5},(_,i)=>
   stops[Math.round(i*(stops.length-1)/4)]
  );

 return {
  days,
  custom,
  regional,
  stops,
  preview,
  duration:publishedDuration??(days===null?'Custom plan':days+' days'),
  durationNote:publishedDuration?'Published duration':custom?'Technical proposal required':
   regional?'Regional example':'Planning example'
 };
}
