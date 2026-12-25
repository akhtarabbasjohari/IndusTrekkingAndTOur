
'use client';
import { CardGrid } from "@/components/cards/AdventureCard";
import CompactMobileSearch from "@/components/mobile/CompactMobileSearch";
import {DesktopChoice} from "@/components/mobile/IndusDesktopDropdown";


import VoiceSearchButton from '@/components/mobile/VoiceSearchButton';
import {useEffect,useMemo,useState} from 'react';
import {Search,X,SlidersHorizontal,Compass} from 'lucide-react';
import {
 type Adventure, type AdventureKind
} from '@/content/indus-adventures';

import UniversalDestinationCard from './UniversalDestinationCard';
import Link from '@/components/performance/NavigationLink';
import {loadComparison,saveComparison,comparisonId} from './comparison-storage';
import CategoryKnowledgeGuide from './CategoryKnowledgeGuide';
import {getAdventureIntelligence} from '@/content/indus-adventure-intelligence';
import {getCardData,cardResearchSlug} from './destination-card-data';
import styles from './DestinationCatalog.module.css';

const categories:{kind:AdventureKind;label:string}[]=[
 {kind:'trekking',label:'Trekking'},
 {kind:'expeditions',label:'Expeditions'},
 {kind:'climbing',label:'Climbing'},
 {kind:'journeys',label:'Tours'}
];



export default function DestinationCatalog(
 {fixedKind,all}:{fixedKind?:AdventureKind;all:Adventure[]}
){
 const [category,setCategory]=useState<AdventureKind|'all'>('all');
 const [query,setQuery]=useState('');
 const [region,setRegion]=useState('');
 const [level,setLevel]=useState('');
 const [season,setSeason]=useState('');
 const [duration,setDuration]=useState('');
 const [sort,setSort]=useState('recommended');
 const [visibleCount,setVisibleCount]=useState(12);
 const [selected,setSelected]=useState<string[]>([]);
 const [comparisonReady,setComparisonReady]=useState(false);
 const [readyFilterKey,setReadyFilterKey]=useState<string|null>(null);
 const filterKey='indus-catalog-filters:'+ (fixedKind??'all');
 const filtersReady=readyFilterKey===filterKey;
 useEffect(()=>{const frame=requestAnimationFrame(()=>{
  try{const v=JSON.parse(sessionStorage.getItem(filterKey)??'null');if(v&&typeof v==='object'){
   if(['all','trekking','expeditions','climbing','journeys'].includes(v.category))setCategory(v.category);
   if(typeof v.query==='string')setQuery(v.query);
   if(typeof v.region==='string')setRegion(v.region);
   if(typeof v.level==='string')setLevel(v.level);
   if(typeof v.season==='string')setSeason(v.season);
   if(['','custom','short','medium','long','extended'].includes(v.duration))setDuration(v.duration);
   if(['recommended','shortest','longest'].includes(v.sort))setSort(v.sort);
  }}catch{}finally{setReadyFilterKey(filterKey)}
 });return()=>cancelAnimationFrame(frame);},[filterKey]);
 useEffect(()=>{if(filtersReady)try{sessionStorage.setItem(filterKey,JSON.stringify({category,query,region,level,season,duration,sort}))}catch{}},[filtersReady,filterKey,category,query,region,level,season,duration,sort]);

 useEffect(()=>{const frame=requestAnimationFrame(()=>{if(!fixedKind)setSelected(loadComparison(all));setComparisonReady(true);});return()=>cancelAnimationFrame(frame);},[fixedKind,all]);

 useEffect(()=>{
  if(comparisonReady&&!fixedKind){
   saveComparison(selected,all);
  }
 },[selected,comparisonReady,fixedKind,all]);

 const selectedTrips=selected.flatMap(slug=>{
  const trip=all.find(t=>comparisonId(t)===slug);
  return trip?[trip]:[];
 });

 function toggleCompare(slug:string){
  setSelected(previous=>{
   if(previous.includes(slug)){
    return previous.filter(s=>s!==slug);
   }

   const next=all.find(t=>comparisonId(t)===slug);
   const first=all.find(t=>comparisonId(t)===previous[0]);

   if(!next||previous.length>=6)return previous;
   if(first&&first.kind!==next.kind)return previous;

   return [...previous,slug];
  });
 }

 const pool=useMemo(
  ()=>fixedKind?all.filter(t=>t.kind===fixedKind):all,
  [fixedKind,all]
 );

 const regions=useMemo(()=>Array.from(new Set(pool.map(t=>t.region))).sort(),[pool]);
 const levels=useMemo(()=>Array.from(new Set(pool.map(t=>t.level))).sort(),[pool]);
 const seasons=useMemo(()=>Array.from(new Set(pool.map(t=>t.season))).sort(),[pool]);

 const results=useMemo(()=>{
  const filtered=pool.filter(trip=>{
   const data=getCardData(trip);
    const knowledge=getAdventureIntelligence(cardResearchSlug(trip)??'');

   const text=[
    trip.title,trip.region,trip.subtitle,
    trip.kind,trip.kind==='journeys'?'tours travel':'',trip.level,trip.focus,trip.season,
     ...trip.highlights,...data.stops,
     knowledge?.overview||'',
     knowledge?.terrain||'',
     ...(knowledge?.facts.flatMap(
      f=>[f.label,f.value,f.note||'']
     )||[])
   ].join(' ').toLowerCase();

   const matchesQuery=query.toLowerCase().trim()
    .split(/\s+/).every(word=>text.includes(word));

   const matchesDuration=
    !duration||
    (duration==='custom'&&data.days===null)||
    (duration==='short'&&data.days!==null&&data.days<=7)||
    (duration==='medium'&&data.days!==null&&data.days>=8&&data.days<=14)||
    (duration==='long'&&data.days!==null&&data.days>=15&&data.days<=30)||
    (duration==='extended'&&data.days!==null&&data.days>30);

   return matchesQuery &&
    (category==='all'||category===trip.kind) &&
    (!region||region===trip.region) &&
    (!level||level===trip.level) &&
    (!season||season===trip.season) &&
    matchesDuration;
  });

  if(sort!=='recommended'){
   filtered.sort((a,b)=>{
    const x=getCardData(a).days;
    const y=getCardData(b).days;
    if(x===null)return y===null?0:1;
    if(y===null)return -1;
    return sort==='shortest'?x-y:y-x;
   });
  }

  return filtered;
 },[pool,category,query,region,level,season,duration,sort]);

 useEffect(()=>{const frame=requestAnimationFrame(()=>setVisibleCount(12));return()=>cancelAnimationFrame(frame);},[category,query,region,level,season,duration,sort,fixedKind]);

 function reset(){
  setCategory('all');setQuery('');setRegion('');
  setLevel('');setSeason('');setDuration('');
  setSort('recommended');
 }

 useEffect(()=>{
  if(fixedKind!=='journeys')return;

  function selectTour(event:MouseEvent){
   const target=event.target;
   if(!(target instanceof Element))return;
   const link=target.closest('[data-tour-destination]');
   const value=link?.getAttribute('data-tour-destination');

   if(value){
    setQuery(value==='all'?'':value.replace(/-/g,' '));
   }
  }

  document.addEventListener('click',selectTour);
  return ()=>document.removeEventListener('click',selectTour);
 },[fixedKind]);

 return (
  <section className={styles.catalog}
   id="destination-adventures"
   aria-label="Explore available adventure ideas" data-indus-clean-section="true">

   {!fixedKind&&<header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true">
    
    <p>FIND YOUR KIND OF ADVENTURE</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">Discover Your Next <em>Adventure.</em></h2>
    
   </header>}

   {fixedKind&&<CategoryKnowledgeGuide kind={fixedKind}/>}
    

    <div className={styles.filterPanel} data-indus-search-panel="destinations" data-filters-ready={filtersReady} inert={!filtersReady}>
    <div className={styles.search} data-indus-old-search="true">
     <Search size={22}/>
     <input value={query}
      onChange={e=>setQuery(e.target.value)}
      aria-label="Search adventures"
      placeholder="Search mountains, routes, terrain or experiences..."/><VoiceSearchButton onText={setQuery}/>
     {query&&<button type="button" onClick={()=>setQuery('')}
      aria-label="Clear search"><X size={18}/></button>}
    </div>

    {!fixedKind&&<nav className={styles.tabs}
     aria-label="Adventure categories" data-indus-search-tabs="true">
     <button type="button"
      aria-pressed={category==='all'}
      onClick={()=>setCategory('all')}>
      All Adventures <span>{all.length}</span>
     </button>

     {categories.map(c=><button key={c.kind}
      id={'destination-'+c.kind}
      type="button"
      aria-pressed={category===c.kind}
      onClick={()=>setCategory(c.kind)}>
      {c.label}
      <span>{all.filter(t => t.kind === c.kind).length}</span>
     </button>)}
    </nav>}

    <CompactMobileSearch responsiveFirstPaint value={query} onText={setQuery} placeholder="Search destinations..." onReset={reset}><div className={styles.filters}>
     <label>Region
      <select value={region} onChange={e=>setRegion(e.target.value)}>
       <option value="">All regions</option>
       {regions.map(x=><option key={x}>{x}</option>)}
      </select>
     </label>

     <label>Duration
      <select value={duration} onChange={e=>setDuration(e.target.value)}>
       <option value="">Any duration</option>
       <option value="short">Up to 7 days</option>
       <option value="medium">8-14 days</option>
       <option value="long">15-30 days</option>
       <option value="extended">31+ days</option>
       <option value="custom">Custom plan</option>
      </select>
     </label>

     <label>Experience &amp; activity
      <select value={level} onChange={e=>setLevel(e.target.value)}>
       <option value="">All experience types</option>
       {levels.map(x=><option key={x}>{x}</option>)}
      </select>
     </label>

     <label>Season
      <select value={season} onChange={e=>setSeason(e.target.value)}>
       <option value="">Any season</option>
       {seasons.map(x=><option key={x}>{x}</option>)}
      </select>
     </label>
    </div></CompactMobileSearch>
   </div>

   <div className={styles.resultsBar} inert={!filtersReady}>
    <strong aria-live="polite">
     {results.length} {results.length===1?'Adventure':'Adventures'}
    </strong>
    <div>
     <button type="button" onClick={reset}>
      <SlidersHorizontal size={15}/> Reset
     </button>
     <DesktopChoice label="Sort adventures" keepMobile native={<select aria-label="Sort adventures"
      value={sort} onChange={e=>setSort(e.target.value)}>
      <option value="recommended">Recommended</option>
      <option value="shortest">Shortest duration</option>
      <option value="longest">Longest duration</option>
     </select>}/>
    </div>
   </div>

   {results.length?<CardGrid>
    {results.slice(0,visibleCount).map(trip=>
     <UniversalDestinationCard
       key={comparisonId(trip)}
       trip={trip}
       selected={selected.includes(comparisonId(trip))}
       onCompare={fixedKind?undefined:()=>toggleCompare(comparisonId(trip))}
       compareDisabled={
        selected.length>=6||
        Boolean(selectedTrips[0]&&
         selectedTrips[0].kind!==trip.kind)
       }
      />
    )}
   </CardGrid>:<div className={styles.empty}>
    <Compass size={36}/>
    <h3>No matching adventures</h3>
    <p>Try different search terms or reset your filters.</p>
    <button type="button" disabled={!filtersReady} onClick={reset}>Show all adventures</button>
   </div>}

   {results.length>visibleCount&&<div style={{display:"flex",justifyContent:"center",margin:"24px 0"}}><button type="button" className={styles.compareGo} onClick={()=>setVisibleCount(n=>n+12)}>Show more adventures ({Math.min(visibleCount,results.length)} of {results.length})</button></div>}

   {!fixedKind&&selectedTrips.length>0&&
     <aside className={styles.compareBar}
      aria-label="Selected adventure comparison">

      <div className={styles.compareSelection}>
       <strong>Compare Adventures ({selectedTrips.length}/6)</strong>
       <span>Select 2 to 6 adventures from the same category.</span>

       <div className={styles.compareChips}>
        {selectedTrips.map(t=>
         <button key={comparisonId(t)} type="button"
          onClick={()=>toggleCompare(comparisonId(t))}
          aria-label={'Remove '+t.title}>
          {t.title} <X size={13}/>
         </button>
        )}
       </div>
      </div>

      <div className={styles.compareActions}>
       <button type="button"
        onClick={()=>setSelected([])}>
        Clear
       </button>

       <Link href="/destinations/compare"
        className={styles.compareGo}>
        View Comparison
       </Link>
      </div>

     </aside>
    }

    

    <p style={{fontSize:12,lineHeight:1.5,margin:"8px 0 0",color:"#526773",textAlign:"center"}}>Indicative routes and durations; confirm before booking. Images may depict the wider region.</p>
  </section>
 );
}
