"use client";

import {destinationLink} from '@/lib/cms/destination-path';
import type {CardEntry} from "@/lib/cms/adventure-catalog-model";
import { DeferredDiv } from '@/components/performance/DeferredBackground';
import CompactMobileSearch from "@/components/mobile/CompactMobileSearch";

import VoiceSearchButton from '@/components/mobile/VoiceSearchButton';
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal, RotateCcw, MapPin, Mountain, Scale, Check, Info } from "lucide-react";
import styles from "@/app/expeditions/expeditions.module.css";

type Peak = {name:string; meters:number; region:string; focus:string; route:string; desc:string; image:string; href:string};
const originalCards: Peak[] = [
  {name:"K2",meters:8611,region:"Baltoro / Karakoram",focus:"Extreme high altitude",route:"K2 Expedition",desc:"A serious and highly technical eight-thousand-metre objective in the central Karakoram.",image:"/images/adventure-types/indus-expeditions.jpg",href:"/expeditions/k2-expedition"},
  {name:"Broad Peak",meters:8051,region:"Baltoro / Karakoram",focus:"High-altitude mountaineering",route:"Broad Peak Expedition",desc:"An eight-thousander near K2 with demanding altitude, remote logistics and route-specific hazards.",image:"/images/adventure-types/indus-trekking.jpg",href:"/expeditions/broad-peak-expedition"},
  {name:"Gasherbrum I",meters:8080,region:"Baltoro / Karakoram",focus:"Technical high altitude",route:"Gasherbrum I Expedition",desc:"A remote high-altitude objective, often called Hidden Peak, requiring advanced preparation.",image:"/images/adventure-types/indus-expeditions.jpg",href:"/expeditions/gasherbrum-i-expedition"},
  {name:"Gasherbrum II",meters:8035,region:"Baltoro / Karakoram",focus:"High-altitude mountaineering",route:"Gasherbrum II Expedition",desc:"A major eight-thousander with considerable altitude, exposure and expedition complexity.",image:"/images/adventure-types/indus-trekking.jpg",href:"/expeditions/gasherbrum-ii-expedition"},
  {name:"Spantik",meters:7027,region:"Hunza / Nagar",focus:"High-altitude mountaineering",route:"Spantik Expedition",desc:"A Karakoram seven-thousander requiring mountaineering skills, fitness and careful planning.",image:"/images/adventure-types/indus-expeditions.jpg",href:"/expeditions/spantik-expedition"},
  {name:"Nanga Parbat",meters:8126,region:"Himalayas",focus:"Technical high altitude",route:"Nanga Parbat Expedition",desc:"A formidable Himalayan peak with serious exposure and route-dependent technical demands.",image:"/images/adventure-types/indus-climbing.jpg",href:"/expeditions/nanga-parbat-expedition"},
  {name:"Rakaposhi",meters:7788,region:"Hunza / Nagar",focus:"Technical high altitude",route:"Rakaposhi Expedition",desc:"An immense mountain with serious technical, logistical and high-altitude requirements.",image:"/images/adventure-types/indus-trekking.jpg",href:"/expeditions/rakaposhi-expedition"},
  {name:"Masherbrum",meters:7821,region:"Baltoro / Karakoram",focus:"Technical high altitude",route:"Masherbrum Expedition",desc:"A demanding Karakoram objective suitable only for accomplished expedition climbers.",image:"/images/adventure-types/indus-climbing.jpg",href:"/expeditions/masherbrum-expedition"},
];
const heightClass=(meters:number)=>meters===0?"Unknown":meters>=8000?"8,000m":meters>=7000?"7,000m":"6,000m";
const focusOptions=["High-altitude mountaineering","Technical high altitude","Extreme high altitude"];
export default function ExpeditionExplorer({catalog}:{catalog:CardEntry[]}){
 const peaks=useMemo<Peak[]>(()=>catalog.map(c=>{const b=originalCards.find(x=>x.href===c.href),o=c.overrides;return {name:o.title??b?.name??c.title,route:o.title??b?.route??c.title,meters:o.meters??b?.meters??c.meters??0,region:o.region??b?.region??c.region,focus:o.focus??b?.focus??c.focus,desc:o.description??b?.desc??c.description,image:o.image??b?.image??c.image,href:destinationLink(c.href)};}),[catalog]);
  const [query,setQuery]=useState("");
  const [height,setHeight]=useState("all");
  const [region,setRegion]=useState("all");
  const [focus,setFocus]=useState("all");
  const [order,setOrder]=useState("default");
  const filtered=useMemo(()=>{
    const q=query.trim().toLocaleLowerCase();
    const list=peaks.filter(x=>(!q||[x.name,x.route,x.region,x.focus,x.desc].join(" ").toLocaleLowerCase().includes(q))&&(height==="all"||heightClass(x.meters)===height)&&(region==="all"||x.region===region)&&(focus==="all"||x.focus===focus));
    if(order==="high")list.sort((a,b)=>b.meters-a.meters);
    if(order==="low")list.sort((a,b)=>a.meters-b.meters);
    return list;
  },[query,height,region,focus,order,peaks]);
  const reset=()=>{setQuery("");setHeight("all");setRegion("all");setFocus("all");setOrder("default");};
  return <>
    <div className={styles.filterPanel} data-indus-search-panel="expeditions">
      <div className={styles.filterTitle} data-indus-search-intro="true"><SlidersHorizontal size={22}/><div><h3>Refine Your Expedition Search</h3><p>Browse mountain objectives; detailed routes and available services require confirmation.</p></div></div>
      <div className={styles.searchInput} data-indus-old-search="true">Search peaks and expeditions<div><Search size={19}/><input aria-label="Search peaks and expeditions" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="K2, Spantik, Broad Peak, Gasherbrum..."/><VoiceSearchButton onText={setQuery}/></div></div>
      <CompactMobileSearch responsiveFirstPaint value={query} onText={setQuery} placeholder="Search mountain peaks..." onReset={reset}><div className={styles.filterGrid}>
        <label>Peak elevation<select value={height} onChange={e=>setHeight(e.target.value)}><option value="all">All Elevations</option><option value="6,000m">6,000m Peaks</option><option value="7,000m">7,000m Peaks</option><option value="8,000m">8,000m Peaks</option></select></label>
        <label>Region<select value={region} onChange={e=>setRegion(e.target.value)}><option value="all">All Regions</option>{[...new Set(peaks.map(x=>x.region))].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Climbing focus<select value={focus} onChange={e=>setFocus(e.target.value)}><option value="all">All Focus Areas</option>{[...new Set(peaks.map(x=>x.focus))].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Sort<select value={order} onChange={e=>setOrder(e.target.value)}><option value="default">Recommended order</option><option value="high">Highest first</option><option value="low">Lowest first</option></select></label>
      </div></CompactMobileSearch>
      <div className={styles.filterFooter} data-indus-search-count="true"><span role="status" aria-live="polite">Showing {filtered.length} of {peaks.length} expedition ideas</span><button onClick={reset} type="button" data-indus-old-reset="true"><RotateCcw size={16}/> Reset Search</button></div>
    </div>
    <div className={styles.resultsHeading} data-indus-centered-results="true"><div><p className={styles.eyebrow}>EXPLORE YOUR OBJECTIVE</p>
<h3>Featured <span>Expeditions</span></h3></div><p>Indicative mountain information, not confirmed departures</p></div>
    <div className={styles.cards}>{filtered.map(p=><article className={styles.peakCard} key={p.name}>
      <DeferredDiv className={styles.peakImage} data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+p.image+"')"} as React.CSSProperties}><span>{p.meters?heightClass(p.meters)+" CLASS":"Elevation on enquiry"}</span><Link prefetch={false} href={p.href} aria-label={'Explore '+p.name} data-indus-image-click="true" style={{position:'absolute',inset:0,zIndex:3,cursor:'pointer',display:'block'}} /></DeferredDiv>
      <div className={styles.cardContent}><p className={styles.cardLocation}><MapPin size={14}/>{p.region}</p><div className={styles.cardTitle}><h4>{p.route}</h4><strong>{p.meters?p.meters.toLocaleString("en-US")+"m":"Confirm elevation"}</strong></div><p>{p.desc}</p><div className={styles.cardTags}><span><Mountain size={14}/>{p.focus}</span></div>
      <div className={styles.cardActions}><Link href={p.href}>Explore Expedition<ArrowUpRight size={16}/></Link></div>
      </div></article>)}</div>
    {filtered.length===0&&<div className={styles.empty}><CompassNotice/><h4>No expeditions match your filters.</h4><p>Reset the filters to explore all eight mountain objectives.</p><button type="button" onClick={reset}>Show all expeditions</button></div>}
  </>;
}
function CompassNotice(){return <Info size={26}/>}
