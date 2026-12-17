import {cardResearchSlug} from './destination-card-data';

import type {Adventure} from '@/content/indus-adventures';
import {getAdventureIntelligence} from '@/content/indus-adventure-intelligence';

const priorities={
 trekking:[
  /approach distance/i,
  /approach walking time/i,
  /reference walking time/i,
  /principal glacier/i,
  /high mountain pass/i,
  /trailhead/i,
  /traditional trailhead/i,
  /main objective/i,
  /principal objective/i,
  /key landmark/i,
  /main challenge/i,
  /route style/i,
  /exit valley/i
 ],
 expeditions:[
  /established route/i,
  /historical ascent route/i,
  /historical first-ascent side/i,
  /historical ascent terrain/i,
  /route selection/i,
  /principal objectives/i,
  /first ascent$/i,
  /gasherbrum i$/i,
  /gasherbrum ii$/i,
  /principal demands/i,
  /principal challenge/i
 ],
 climbing:[
  /famous route/i,
  /documented route/i,
  /historical route grade/i,
  /published free-climbing grade/i,
  /historical czech express grade/i,
  /historical southwest face grade/i,
  /established objective/i,
  /historical route$/i,
  /principal objectives/i,
  /summit distinction/i,
  /separate objectives/i,
  /reported climbing length/i
 ],
 journeys:[
  /historic landmarks?/i,
  /heritage interests/i,
  /archaeological interest/i,
  /lake attractions?/i,
  /lake experience/i,
  /natural attraction/i,
  /natural landmark/i,
  /traditional knowledge/i,
  /conservation interest/i,
  /geographical significance/i,
  /indus civilization/i,
  /mughal heritage/i,
  /seasonal attraction/i,
  /spring experience/i,
  /autumn experience/i,
  /photography interests/i,
  /travel pace/i,
  /walking requirements/i
 ]
};

export function getSmartFacts(trip:Adventure){
 const profile=getAdventureIntelligence(cardResearchSlug(trip)??'');

 if(!profile)return [];

 const selected:typeof profile.facts=[];

 for(const pattern of priorities[trip.kind]){
  const match=profile.facts.find(
   f=>pattern.test(f.label)&&!selected.includes(f)
  );

  if(match)selected.push(match);

  if(selected.length===3)break;
 }

 return selected.slice(0,3);
}
