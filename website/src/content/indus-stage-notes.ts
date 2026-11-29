import type { Adventure, AdventureKind } from './indus-adventures';
const tips:Record<AdventureKind,string>={
 trekking:'Discuss terrain, walking times, acclimatization, overnight stops and return options.',
 expeditions:'Review technical experience, acclimatization, weather, support and descent contingencies.',
 climbing:'Check route grade, technical equipment, climbing partners, weather and descent plan.',
 journeys:'Check road access, realistic transfer times, preferred visits and accommodation.'
};
export function highlightNote(trip:Adventure,item:string):string{
 return item+' is part of the appeal of '+trip.region+'. Ask for the conditions, access and practical arrangements specific to this location.';
}
export function stageNote(kind:AdventureKind,step:string,index:number,total:number):string{
 return 'Stage '+(index+1)+' of '+total+': '+step+'. '+tips[kind]+' Exact dates, services, meals and accommodations require a written trip proposal.';
}
