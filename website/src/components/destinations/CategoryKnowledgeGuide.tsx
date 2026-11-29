
import {Mountain,Compass,ShieldCheck,BookOpen} from 'lucide-react';
import type {AdventureKind} from '@/content/indus-adventures';
import styles from './DestinationCatalog.module.css';

const guides={
 trekking:{
  title:'Find a Trek That Matches',
  emphasis:'Your Experience',
  intro:'Compare terrain, altitude and walking demands before choosing a mountain journey.',
  items:[
   ['Terrain','Mountain paths, rocky moraine and glacier crossings require different preparation.'],
   ['Physical fitness','Consider consecutive walking days, uphill endurance and recovery.'],
   ['Altitude','Sleeping elevation and ascent rate matter as much as the highest point.'],
   ['Remote logistics','Review camping facilities, baggage support and emergency arrangements.']
  ]
 },
 expeditions:{
  title:'Understand Your',
  emphasis:'Mountain Objective',
  intro:'Evaluate the selected summit, route and support model rather than relying on elevation alone.',
  items:[
   ['Route selection','Different routes on the same mountain can have very different technical demands.'],
   ['Previous experience','High-altitude and technical climbing records inform expedition suitability.'],
   ['Acclimatization','Rotation schedules and summit windows depend on conditions and individual response.'],
   ['Expedition support','Confirm guide roles, equipment, communications and evacuation limitations.']
  ]
 },
 climbing:{
  title:'Choose the Right',
  emphasis:'Technical Objective',
  intro:'Compare named routes, climbing styles and published historical grades before planning your expedition.',
  items:[
   ['Climbing style','Alpine, big-wall, free and aid climbing involve different technical systems.'],
   ['Technical grades','Published grades apply to named routes and may use different grading systems.'],
   ['Mountain environment','Altitude, approach terrain and weather add challenges beyond climbing grade.'],
   ['Team capability','Assess equipment, technical experience and independent retreat arrangements.']
  ]
 },
 journeys:{
  title:'Discover More Than',
  emphasis:'The Landscape',
  intro:'Explore the cultural, historical and geographical character of Pakistan through informed travel.',
  items:[
   ['Culture and heritage','Understand historic settlements, architecture and living traditions.'],
   ['Seasonal experiences','Blossoms, autumn colours and mountain access depend on local conditions.'],
   ['Travel suitability','Consider road journeys, walking demands, altitude and individual mobility.'],
   ['Responsible travel','Respect local communities, protected landscapes and cultural boundaries.']
  ]
 }
};

const icons=[Mountain,Compass,ShieldCheck,BookOpen];

export default function CategoryKnowledgeGuide(
 {kind}:{kind:AdventureKind}
){
 const guide=guides[kind];

 return (
  <section className={styles.categoryGuide}
   aria-label="Adventure selection guide" data-indus-clean-section="true">

   <header data-indus-clean-header="true">
    
    <p>TRAVEL WITH UNDERSTANDING</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{guide.title} <em>{guide.emphasis}</em></h2>
    <span>{guide.intro}</span>
   </header>

   <div className={styles.guideGrid}>
    {guide.items.map(([title,description],i)=>{
     const Icon=icons[i];

     return (
      <article key={title}>
       <div className={styles.guideIcon}>
        <Icon size={22}/>
       </div>
       <h3>{title}</h3>
       <p>{description}</p>
      </article>
     );
    })}
   </div>
  </section>
 );
}
