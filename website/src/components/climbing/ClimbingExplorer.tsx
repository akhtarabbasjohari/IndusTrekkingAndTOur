"use client";

import {destinationLink} from '@/lib/cms/destination-path';
import type {CardEntry} from "@/lib/cms/adventure-catalog-model";
import { DeferredDiv } from '@/components/performance/DeferredBackground';
import CompactMobileSearch from "@/components/mobile/CompactMobileSearch";

import VoiceSearchButton from '@/components/mobile/VoiceSearchButton';
import {useMemo,useState} from "react";
import Link from "next/link";
import {ArrowUpRight, MapPin, Search, SlidersHorizontal, RotateCcw, Scale, Info, Mountain, X} from "lucide-react";
import styles from "@/app/climbing/climbing.module.css";

type Climb={name:string;area:string;style:string;level:string;summary:string;image:string;href:string};
const originalCards:Climb[]=[
 {name:"Great Trango Tower",area:"Baltoro / Trango",style:"Big wall",level:"Expert / technical",summary:"Iconic sheer granite walls in the Trango group. The route chosen determines the required expertise.",image:"/images/adventure-types/indus-climbing.jpg",href:"/climbing/great-trango-tower"},
 {name:"Nameless Tower",area:"Baltoro / Trango",style:"Big wall",level:"Expert / technical",summary:"A prominent Trango granite tower associated with demanding multipitch big-wall objectives.",image:"/images/adventure-types/indus-expeditions.jpg",href:"/climbing/nameless-tower"},
 {name:"Shipton Spire",area:"Baltoro / Trango",style:"Big wall",level:"Expert / technical",summary:"A remote granite spire where approaches, climbing systems and weather demand careful consideration.",image:"/images/adventure-types/indus-climbing.jpg",href:"/climbing/shipton-spire"},
 {name:"Amin Brakk",area:"Nangma Valley",style:"Big wall",level:"Expert / technical",summary:"A dramatic granite objective in Nangma Valley, with challenging route-specific climbing requirements.",image:"/images/adventure-types/indus-trekking.jpg",href:"/climbing/amin-brakk"},
 {name:"K7 alpine objectives",area:"Charakusa / Hushe",style:"Alpine",level:"Expert / technical",summary:"Steep alpine terrain where rock, snow, ice, remoteness and conditions may combine.",image:"/images/adventure-types/indus-expeditions.jpg",href:"/climbing/k7-climbing"},
 {name:"K6 alpine objectives",area:"Charakusa / Hushe",style:"Mixed / ice",level:"Expert / technical",summary:"Complex and demanding high-altitude alpine climbing with route-specific technical demands.",image:"/images/adventure-types/indus-climbing.jpg",href:"/climbing/k6-climbing"},
 {name:"Naisa Brakk",area:"Charakusa / Hushe",style:"Rock / multi-pitch",level:"Advanced",summary:"Granite alpine climbing objective; approach, route grading and service options require verification.",image:"/images/adventure-types/indus-trekking.jpg",href:"/climbing/naisa-brakk"},
 {name:"Uli Biaho Tower",area:"Baltoro / Trango",style:"Rock / multi-pitch",level:"Expert / technical",summary:"A striking granite tower in the Baltoro area with serious technical rock objectives.",image:"/images/adventure-types/indus-expeditions.jpg",href:"/climbing/uli-biaho-tower"},
];
export default function ClimbingExplorer({catalog}:{catalog:CardEntry[]}){
 const climbs=useMemo<Climb[]>(()=>catalog.map(c=>{const b=originalCards.find(x=>x.href===c.href),o=c.overrides;return {name:o.title??b?.name??c.title,area:o.region??b?.area??c.region,style:o.focus??b?.style??c.focus,level:o.level??b?.level??c.level,summary:o.description??b?.summary??c.description,image:o.image??b?.image??c.image,href:destinationLink(c.href)};}),[catalog]);
 const [query,setQuery]=useState("");const [area,setArea]=useState("all");const [style,setStyle]=useState("all");const [level,setLevel]=useState("all");const [compare,setCompare]=useState<string[]>([]);
 const filtered=useMemo(()=>{const q=query.trim().toLocaleLowerCase();return climbs.filter(c=>(!q||[c.name,c.area,c.style,c.level,c.summary].join(" ").toLocaleLowerCase().includes(q))&&(area==="all"||c.area===area)&&(style==="all"||c.style===style)&&(level==="all"||c.level===level));},[query,area,style,level,climbs]);
 const chosen=climbs.filter(c=>compare.includes(c.name));const reset=()=>{setQuery("");setArea("all");setStyle("all");setLevel("all");};
 const toggle=(name:string)=>setCompare(prev=>prev.includes(name)?prev.filter(x=>x!==name):prev.length<4?[...prev,name]:prev);
 return <>
  <div className={styles.filterPanel} data-indus-search-panel="climbing"><div className={styles.filterTitle} data-indus-search-intro="true"><SlidersHorizontal size={23}/><div><h3>Search Technical Climbing Objectives</h3><p>Choose an area or climbing style. Results update automatically.</p></div></div>
   <div className={styles.searchInput} data-indus-old-search="true">Search climbing objectives<div><Search size={19}/><input aria-label="Search climbing objectives" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Trango Towers, Shipton Spire, Amin Brakk..."/><VoiceSearchButton onText={setQuery}/></div></div>
   <CompactMobileSearch responsiveFirstPaint value={query} onText={setQuery} placeholder="Search climbing..." onReset={reset}><div className={styles.filterGrid}>
    <label>Climbing area<select value={area} onChange={e=>setArea(e.target.value)}><option value="all">All Areas</option>{[...new Set(climbs.map(c=>c.area))].map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Climbing style<select value={style} onChange={e=>setStyle(e.target.value)}><option value="all">All Styles</option>{[...new Set(climbs.map(c=>c.style))].map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Experience focus<select value={level} onChange={e=>setLevel(e.target.value)}><option value="all">Any Experience</option>{[...new Set(climbs.map(x=>x.level))].map(x=><option key={x}>{x}</option>)}</select></label>
    <label data-indus-retired-comparison="true">Comparison<select value={compare.length?"selected":"none"} onChange={e=>{if(e.target.value==="clear")setCompare([])}}><option value="none">Select cards below</option><option value="selected">{compare.length} selected</option><option value="clear">Clear selections</option></select></label>
   </div></CompactMobileSearch><div className={styles.filterFooter} data-indus-search-count="true"><span role="status" aria-live="polite">Showing {filtered.length} of {climbs.length} climbing objectives</span><button type="button" onClick={reset} data-indus-old-reset="true"><RotateCcw size={16}/> Reset filters</button></div>
  </div>
  <div className={styles.resultsHeading} data-indus-centered-results="true"><div><p className={styles.eyebrow}>THE KARAKORAM VERTICAL</p>
<h3>Featured <span>Climbing Objectives</span></h3></div><p>Concepts for enquiries, not confirmed guided packages</p></div>
  <div className={styles.cards}>{filtered.map(c=><article key={c.name} className={styles.peakCard}><DeferredDiv className={styles.peakImage} data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+c.image+"')"} as React.CSSProperties}><span>{c.style.toUpperCase()}</span><Link prefetch={false} href={c.href} aria-label={'Explore '+c.name} data-indus-image-click="true" style={{position:'absolute',inset:0,zIndex:3,cursor:'pointer',display:'block'}} /></DeferredDiv><div className={styles.cardContent}>
   <p className={styles.cardLocation}><MapPin size={14}/>{c.area}</p><div className={styles.cardTitle}><h4>{c.name}</h4></div><p>{c.summary}</p><div className={styles.cardTags}><span><Mountain size={14}/>{c.level}</span></div>
   <div className={styles.cardActions}><Link href={c.href}>Explore Climb<ArrowUpRight size={16}/></Link></div>
  </div></article>)}</div>
  {!filtered.length&&<div className={styles.empty}><Info size={25}/><h4>No climbing objectives found.</h4><p>Try a different area or style.</p><button type="button" onClick={reset}>Show all climbs</button></div>}
  
 </>;
}
