"use client";

import {destinationLink} from '@/lib/cms/destination-path';
import type {CardEntry} from "@/lib/cms/adventure-catalog-model";
import { DeferredDiv } from '@/components/performance/DeferredBackground';
import CompactMobileSearch from "@/components/mobile/CompactMobileSearch";

import VoiceSearchButton from '@/components/mobile/VoiceSearchButton';
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal, RotateCcw, MapPin, CalendarDays, Footprints, Compass, Clock3 } from "lucide-react";
import styles from "@/app/trekking/trekking.module.css";

type Trek = {
  title: string; region: string; difficulty: string; duration: string; season: string;
  description: string; highlights: string[]; image: string; link: string;
};
const originalCards: Trek[] = [
  {title:"K2 Base Camp Trek",region:"Skardu & Baltoro",difficulty:"Strenuous",duration:"16+",season:"Summer",description:"A remote high-altitude trek through the Baltoro region toward Concordia and K2.",highlights:["Baltoro glacier","Concordia","High altitude"],image:"/images/adventure-types/indus-trekking.jpg",link:"/trekking/k2-base-camp-trek"},
  {title:"K2 Base Camp & Gondogoro La",region:"Skardu & Baltoro",difficulty:"Technical / Advanced",duration:"16+",season:"Summer",description:"An advanced route concept with a demanding high-pass crossing; technical requirements must be assessed.",highlights:["Baltoro","High pass","Advanced conditions"],image:"/images/adventure-types/indus-trekking.jpg",link:"/trekking/k2-gondogoro-la-trek"},
  {title:"Fairy Meadows Trek",region:"Diamer & Nanga Parbat",difficulty:"Moderate",duration:"1–5",season:"Summer",description:"An alpine meadow experience with spectacular views of Nanga Parbat and an approach hike.",highlights:["Alpine meadows","Nanga Parbat","Scenic walking"],image:"/images/adventure-types/indus-trekking.jpg",link:"/trekking/fairy-meadows-trek"},
  {title:"Rakaposhi Base Camp Trek",region:"Hunza & Nagar",difficulty:"Challenging",duration:"6–10",season:"Summer",description:"A trekking idea around the Minapin valley and Rakaposhi's magnificent mountain scenery.",highlights:["Minapin","Glacier views","Mountain landscapes"],image:"/images/adventure-types/indus-trekking.jpg",link:"/trekking/rakaposhi-base-camp-trek"},
  {title:"Nangma Valley Trek",region:"Khaplu & Hushe",difficulty:"Challenging",duration:"6–10",season:"Summer",description:"Discover dramatic granite towers, alpine valley scenery and camping landscapes.",highlights:["Granite peaks","Alpine valley","Khaplu region"],image:"/images/adventure-types/indus-trekking.jpg",link:"/trekking/nangma-valley-trek"},
  {title:"Nanga Parbat Base Camp Trek",region:"Diamer & Nanga Parbat",difficulty:"Challenging",duration:"6–10",season:"Summer",description:"A mountain route concept extending beyond the Fairy Meadows area toward Nanga Parbat scenery.",highlights:["Nanga Parbat","Mountain trails","Alpine camps"],image:"/images/adventure-types/indus-trekking.jpg",link:"/trekking/nanga-parbat-base-camp-trek"},
  {title:"Rush Lake Trek",region:"Hunza & Nagar",difficulty:"Strenuous",duration:"6–10",season:"Summer",description:"A demanding high-altitude lake journey with changing trail and weather conditions.",highlights:["High-altitude lake","Nagar region","Remote terrain"],image:"/images/adventure-types/indus-trekking.jpg",link:"/trekking/rush-lake-trek"},
  {title:"Patundas Trek",region:"Hunza & Nagar",difficulty:"Challenging",duration:"6–10",season:"Summer",description:"An elevated trekking experience in Upper Hunza with striking mountain views and exposed terrain.",highlights:["Passu region","Panoramic views","Mountain walking"],image:"/images/adventure-types/indus-tours.jpg",link:"/trekking/patundas-trek"},
];
const durations: Record<string,string> = {"1–5":"1–5 days","6–10":"6–10 days","11–15":"11–15 days","16+":"16+ days"};
export default function TrekExplorer({catalog}:{catalog:CardEntry[]}){
 const treks=useMemo<Trek[]>(()=>catalog.map(c=>{const b=originalCards.find(x=>x.link===c.href),o=c.overrides;return {title:o.title??b?.title??c.title,region:o.region??b?.region??c.region,difficulty:o.level??b?.difficulty??c.level,duration:o.duration??b?.duration??c.duration??'Unknown',season:o.season??b?.season??c.season,description:o.description??b?.description??c.description,highlights:b?.highlights??c.highlights,image:o.image??b?.image??c.image,link:destinationLink(c.href)};}),[catalog]);
  const [search,setSearch]=useState("");
  const [region,setRegion]=useState("all");
  const [difficulty,setDifficulty]=useState("all");
  const [duration,setDuration]=useState("all");
  const [season,setSeason]=useState("all");
  const reset=()=>{setSearch("");setRegion("all");setDifficulty("all");setDuration("all");setSeason("all");};
  const filtered=useMemo(()=>treks.filter(t=>{
    const term=search.trim().toLocaleLowerCase();
    const text=[t.title,t.region,t.description,...t.highlights].join(" ").toLocaleLowerCase();
    return (!term||text.includes(term))&&(region==="all"||t.region===region)&&(difficulty==="all"||t.difficulty===difficulty)&&(duration==="all"||t.duration===duration)&&(season==="all"||t.season===season);
  }),[search,region,difficulty,duration,season,treks]);
  return <>
    <div className={styles.filterBox} data-indus-search-panel="trekking">
      <div className={styles.filterIntro} data-indus-search-intro="true"><SlidersHorizontal size={23}/><div><h3>Refine Your Trek Search</h3><p>Compare illustrative route ideas — confirm all route details with your trip advisor.</p></div></div>
      <div className={styles.searchField} data-indus-old-search="true">Search trekking routes<div className={styles.inputWithIcon}><Search size={18}/><input aria-label="Search trekking routes" value={search} onChange={e=>setSearch(e.target.value)} type="search" placeholder="K2 Base Camp, Fairy Meadows, Rakaposhi..." /><VoiceSearchButton onText={setSearch}/></div></div>
      <CompactMobileSearch responsiveFirstPaint value={search} onText={setSearch} placeholder="Search treks..." onReset={reset}><div className={styles.filterGrid}>
        <label>Region<select value={region} onChange={e=>setRegion(e.target.value)}><option value="all">All Regions</option>{[...new Set(treks.map(t=>t.region))].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Difficulty<select value={difficulty} onChange={e=>setDifficulty(e.target.value)}><option value="all">All Difficulties</option>{[...new Set(treks.map(t=>t.difficulty))].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Indicative trip length<select value={duration} onChange={e=>setDuration(e.target.value)}><option value="all">Any Duration</option>{Object.entries(durations).map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></label>
        <label>Likely season<select value={season} onChange={e=>setSeason(e.target.value)}><option value="all">Any Season</option>{[...new Set(treks.map(t=>t.season))].map(x=><option key={x}>{x}</option>)}</select></label>
      </div></CompactMobileSearch>
      <div className={styles.filterActions} data-indus-search-count="true"><span role="status" aria-live="polite">Showing {filtered.length} of {treks.length} trek ideas</span><button type="button" onClick={reset} data-indus-old-reset="true"><RotateCcw size={16}/> Reset Filters</button></div>
    </div>
    <div className={styles.resultsHead} data-indus-centered-results="true"><div><p className={styles.eyebrow}>DISCOVER YOUR PATH</p>
<h3>Featured <span>Trekking Routes</span></h3></div><p>Route ideas; not confirmed departures</p></div>
    <div className={styles.cards}>{filtered.map(t=><article key={t.title} className={styles.trekCard}><DeferredDiv className={styles.cardImage} data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+t.image+"')"} as React.CSSProperties}><span>{t.difficulty}</span><Link prefetch={false} href={t.link} aria-label={'Explore '+t.title} data-indus-image-click="true" style={{position:'absolute',inset:0,zIndex:3,cursor:'pointer',display:'block'}} /></DeferredDiv><div className={styles.cardBody}><div className={styles.cardMeta}><span><MapPin size={14}/>{t.region}</span><span><CalendarDays size={14}/>{t.season}</span></div><h4>{t.title}</h4><p>{t.description}</p><div className={styles.tagRow}>{t.highlights.map(h=><span key={h}>{h}</span>)}</div><div className={styles.duration}><Footprints size={15}/> Suggested planning band: {(durations[t.duration]??"Confirm duration")}</div><div className={styles.cardBottom}><span>Quotation on request</span><Link href={t.link}>Explore Trek<ArrowUpRight size={17}/></Link></div></div></article>)}</div>
    {filtered.length===0&&<div className={styles.empty}><Compass size={27}/><h4>No trek ideas match these filters</h4><p>Try broader criteria or ask us about a custom route.</p><button type="button" onClick={reset}>Show All Treks</button></div>}
    <p style={{fontSize:12,lineHeight:1.5,margin:"8px 0 0",color:"#526773",textAlign:"center"}}>Indicative routes, seasons and difficulty. Confirm trip details, safety requirements and pricing in writing before booking.</p>
  </>;
}
