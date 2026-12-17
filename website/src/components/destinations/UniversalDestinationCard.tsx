import type {Adventure} from '@/content/indus-adventures';
import {getCardData} from './destination-card-data';
import {cardMediaOverride} from '@/lib/cms/card-media';
import DestinationCard from '@/components/cards/DestinationCard';
const names={trekking:'Trekking',expeditions:'Expedition',climbing:'Climbing',journeys:'Tour'};
export default function UniversalDestinationCard({trip,selected=false,onCompare,compareDisabled=false,researchSlug}:{trip:Adventure;selected?:boolean;onCompare?:()=>void;compareDisabled?:boolean;researchSlug?:string|null}){
 const data=getCardData(trip,researchSlug);
 return <DestinationCard title={trip.title} category={names[trip.kind]} location={trip.region} summary={trip.subtitle} image={cardMediaOverride(trip,'destination')??trip.image} href={'/destinations/'+trip.kind+'/'+trip.slug} duration={data.duration} durationNote={data.durationNote==='Published duration'?undefined:data.durationNote} difficulty={trip.level} action="Explore Destination" selected={selected} onCompare={onCompare} compareDisabled={compareDisabled}/>;
}
