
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

export function getCardData(trip:Adventure){
 const custom=['latok-ogre-peaks','changi-tower'].includes(trip.slug);
 const regional=trip.slug==='naisa-brakk';
 const special=dedicated[trip.slug];

 const publishedDuration='cmsDuration' in trip && typeof trip.cmsDuration==='string'?trip.cmsDuration:undefined;
 const parsed=publishedDuration?.match(/^\s*(\d+)\s*(?:days?|d)?\s*$/i);const explicitDays=parsed?Number(parsed[1]):undefined;
 const days=explicitDays&&explicitDays>0?explicitDays:custom?null:(
  special?.days ??
  summary[trip.slug]?.days ??
  null
 );

 const raw=special?.stops ??
  summary[trip.slug]?.stops ??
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
