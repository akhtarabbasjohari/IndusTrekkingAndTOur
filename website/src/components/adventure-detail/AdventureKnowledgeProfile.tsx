
import {Compass,Mountain,BookOpen,ShieldCheck} from 'lucide-react';
import {getAdventureIntelligence} from '@/content/indus-adventure-intelligence';
import styles from './AdventureKnowledgeProfile.module.css';
import RouteElevationProfile from './RouteElevationProfile';
import {adventures} from '@/content/indus-adventures';

export default function AdventureKnowledgeProfile(
 {slug,showElevation=true}:{slug:string;showElevation?:boolean}
){
 const profile=getAdventureIntelligence(slug);

 if(!profile)return null;

 const kind=adventures.find(a=>a.slug===slug)?.kind;

 const heading=
  kind==='journeys'?'Culture & Destination':
  kind==='expeditions'?'Mountain & Expedition':
  kind==='climbing'?'Technical Climbing':
  'Route & Terrain';

 const experienceLabel=
  kind==='journeys'?'Travel environment':
  kind==='climbing'?'Technical terrain':
  kind==='expeditions'?'Mountain terrain':
  'Terrain';

 return (
  <section className={styles.section}
   aria-labelledby={'knowledge-'+slug}>

   <p className={styles.kicker}>
    <Compass size={16}/> UNDERSTAND THE ADVENTURE
   </p>

   <h2 id={'knowledge-'+slug} data-indus-centered-title="true">
    {heading} <em>Intelligence</em>
   </h2>

   <p className={styles.intro}>{profile.overview}</p>

   <div className={styles.summary}>
    <Mountain size={24}/>
    <div>
     <small>{profile.elevationLabel}</small>
     <strong>{profile.keyElevation}</strong>
    </div>
    <div>
     <small>{experienceLabel}</small>
     <strong>{profile.terrain}</strong>
    </div>
   </div>

   <div className={styles.facts}>
    {profile.facts.map(f=>
     <div key={f.label}>
      <small>{f.label}</small>
      <strong>{f.value}</strong>
      {f.note&&<p>{f.note}</p>}
     </div>
    )}
   </div>

   <h3><ShieldCheck size={19}/> {kind==='journeys'?'Travel planning & preparation':'Experience & preparation'}</h3>

   <ul>
    {profile.preparation.map(item=>
     <li key={item}>{item}</li>
    )}
   </ul>

   <div className={styles.sources}>
    <h3><BookOpen size={18}/> Research references</h3>

    {profile.sources.map(source=>
     <a key={source.url} href={source.url}
      target="_blank" rel="noopener noreferrer">
      {source.title} &#8599;
     </a>
    )}

    <p>Route characteristics are reference information.
     Final logistics and itinerary suitability require
     professional assessment and organizer confirmation.</p>
   </div>

  {showElevation&&<RouteElevationProfile slug={slug}/>}
   
  </section>
 );
}
