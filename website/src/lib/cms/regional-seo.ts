import type {Adventure} from '@/content/indus-adventures';
import {destinationPath} from './destination-path';
// Use the existing region cards, not duplicate geographic landing pages.
const regionalTargets:Readonly<Record<string,readonly string[]>>={
 hunza:['hunza-valley-tour','hunza-skardu-grand-tour'],skardu:['skardu-valley-tour','hunza-skardu-grand-tour'],
 baltoro:['k2-base-camp-trek','k2-gondogoro-la-trek'],nagar:['rakaposhi-base-camp-trek','rush-lake-trek'],
 ghizer:['ghizer-phander-tour'],astore:['deosai-astore-tour','deosai-national-park-tour'],
 khaplu:['nangma-valley-trek'],fairy:['fairy-meadows-trek','fairy-meadows-tour']
};
export function regionalAdventureLink(id:string,all:Adventure[],fallback:string):string{
 for(const slug of regionalTargets[id]??[]){const trip=all.find(t=>t.slug===slug);if(trip)return destinationPath(trip.kind,trip.slug);}
 // Never send a region card to a removed or unpublished adventure.
 return /^\/(trekking|climbing|expeditions|journeys)(?:\/|$)/.test(fallback)?'/'+fallback.split('/')[1]:'/destinations';
}
export function geographicContext(trip:Adventure):string|undefined{
 const region=trip.region.trim().replace(/\s*·\s*/g,', ');
 return region&&region.length<=80&&region.toLowerCase()!=='pakistan'?region:undefined;
}
