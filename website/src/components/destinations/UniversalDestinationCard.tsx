import type {Adventure} from '@/content/indus-adventures';
import {getCardData} from './destination-card-data';
import AdventureCard from '@/components/cards/AdventureCard';
const names={trekking:'Trekking',expeditions:'Expedition',climbing:'Climbing',journeys:'Tour'};
export default function UniversalDestinationCard({trip,selected=false,onCompare,compareDisabled=false}:{trip:Adventure;selected?:boolean;onCompare?:()=>void;compareDisabled?:boolean}){
 const data=getCardData(trip);
 const action=trip.kind==='trekking'?'Explore Trek':trip.kind==='expeditions'?'Explore Expedition':trip.kind==='climbing'?'Explore Climb':'Explore Tour';
 return <AdventureCard title={trip.title} category={names[trip.kind]} location={trip.region} summary={trip.subtitle} image={trip.image} href={'/destinations/'+trip.kind+'/'+trip.slug} duration={data.duration} durationNote={data.durationNote==='Published duration'?undefined:data.durationNote} difficulty={trip.level} action={action} selected={selected} onCompare={onCompare} compareDisabled={compareDisabled}/>;
}
