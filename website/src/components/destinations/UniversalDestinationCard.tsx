import { responsiveImageProps } from "@/lib/indus-responsive-images";

import Link from 'next/link';
import {Scale,CheckCircle2} from 'lucide-react';
import {
 ArrowUpRight,CalendarDays,MapPin,
 Mountain,Gauge,Sun,Route,ChevronRight
} from 'lucide-react';

import type {Adventure} from '@/content/indus-adventures';
import {getCardData} from './destination-card-data';
import {getAdventureIntelligence} from '@/content/indus-adventure-intelligence';
import styles from './DestinationCatalog.module.css';
import {getSmartFacts} from './smart-card-facts';

const names={
 trekking:'Trekking',
 expeditions:'Expedition',
 climbing:'Climbing',
 journeys:'Cultural & Scenic Tour'
};

export default function UniversalDestinationCard(
 {trip,selected=false,onCompare,compareDisabled=false}:{
  trip:Adventure;
  selected?:boolean;
  onCompare?:()=>void;
  compareDisabled?:boolean;
 }
){
 const data=getCardData(trip);
 const knowledge=getAdventureIntelligence(trip.slug);
 const href='/destinations/'+trip.kind+'/'+trip.slug;
 const smartFacts=getSmartFacts(trip);

 return (
  <article className={styles.card}>
   <Link prefetch={false} href={href} className={styles.photo}
    aria-label={'Explore '+trip.title} style={{cursor:'pointer'}}>
    <img src={trip.image} {...responsiveImageProps(trip.image)}
     alt={'Illustrative scenery for '+trip.region}
     loading="lazy" decoding="async"
     onError={e=>{
      const image=e.currentTarget;
      image.removeAttribute("srcset");
      if(!image.src.endsWith('/images/indus-hero-photo.jpg')){
       image.src='/images/indus-hero-photo.jpg';
      }
     }}/>
    <span className={styles.shade}/>
    <span className={styles.type}>{names[trip.kind]}</span>
    <span className={styles.photoDuration}>
     <CalendarDays size={15}/>
     {data.duration}
    </span>
   </Link>

   <div className={styles.cardBody}>
    <div className={styles.cardDetails}>

     
    <div className={styles.location}>
     <MapPin size={15}/>
     <span>{trip.region}</span>
    </div>

    <h3><Link prefetch={false} href={href}>{trip.title}</Link></h3>

    <p className={styles.description}>{trip.subtitle}</p>

    <div className={styles.metrics}>
     <div>
      <CalendarDays size={19}/>
      <strong>{data.duration}</strong>
      <small>{data.durationNote}</small>
     </div>
     <div>
      <Gauge size={19}/>
      <strong>{trip.level}</strong>
      <small>{trip.kind==='journeys'?'Travel activity':'Difficulty & experience'}</small>
     </div>
     {(knowledge?.keyElevation||trip.altitude)&&<div>
      {trip.kind==='journeys'&&knowledge&&!/\d.*m\b/i.test(knowledge.keyElevation)?<MapPin size={19}/>:<Mountain size={19}/>} 
      <strong>{knowledge?.keyElevation||trip.altitude}</strong>
      <small>{knowledge?.elevationLabel||"Listed elevation"}</small>
     </div>}
    </div>

    {knowledge&&<div className={styles.knowledgeTerrain}><Mountain size={17}/><div><small>{trip.kind==='journeys'?'Travel environment':trip.kind==='climbing'?'Technical terrain':trip.kind==='expeditions'?'Mountain terrain':'Terrain & experience'}</small><strong>{knowledge.terrain}</strong></div></div>}
    <div className={styles.smartFacts}>
      <p>{
       trip.kind==='trekking'?'TREKKING PROFILE':
       trip.kind==='expeditions'?'MOUNTAIN PROFILE':
       trip.kind==='climbing'?'TECHNICAL PROFILE':
       'EXPERIENCE HIGHLIGHTS'
      }</p>

      {smartFacts.map(f=>
       <div key={f.label}>
        <small>{f.label}</small>
        <strong>{f.value}</strong>
        {f.note&&<span>{f.note}</span>}
       </div>
      )}

      {smartFacts.length===0&&
       <strong>{trip.focus}</strong>}
     </div>

     </div>
     <div className={styles.routeBox}>
     <div className={styles.routeTitle}>
      <Route size={16}/>
      <strong>{data.custom?'Approach overview':'Route at a glance'}</strong>
     </div>

     <div className={styles.routeStops}>
      {data.preview.map((stop,i)=>
       <span key={i} className={styles.routeStop}>
        {i>0&&!data.custom&&<ChevronRight size={12}/>}
        <span>{stop}</span>
       </span>
      )}
     </div>

     <small>
      {data.custom?'Alternative access arrangements':
       data.stops.length>data.preview.length?
       'Selected landmarks - full route inside':
       'Indicative route landmarks'}
     </small>
    </div>

    <div className={styles.season}>
     <Sun size={17}/>
     <span>{trip.season}</span>
    </div>

    {onCompare&&
      <button type="button"
       className={styles.prominentCompare}
       aria-pressed={selected}
       disabled={compareDisabled&&!selected}
       onClick={onCompare}>

       {selected?
        <CheckCircle2 size={20}/>:
        <Scale size={20}/>}

       <span>{
        selected?'Added to Compare':
        'Add to Compare'
       }</span>

      </button>
     }

     <Link prefetch={false} href={href} className={styles.action}>
     <span>Explore {trip.kind==='trekking'?'Trek':
      trip.kind==='expeditions'?'Expedition':
      trip.kind==='climbing'?'Climb':'Tour'}</span>
     <span className={styles.arrow}>
      <ArrowUpRight size={19}/>
     </span>
    </Link>
   </div>
  </article>
 );
}
