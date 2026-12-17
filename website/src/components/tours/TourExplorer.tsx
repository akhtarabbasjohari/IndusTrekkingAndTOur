"use client";

import {adventureOfferingLink} from '@/lib/cms/destination-path';
import type {CardEntry} from "@/lib/cms/adventure-catalog-model";
import AdventureCard, { CardGrid } from "@/components/cards/AdventureCard";
import CompactMobileSearch from "@/components/mobile/CompactMobileSearch";

import VoiceSearchButton from '@/components/mobile/VoiceSearchButton';
import {useEffect,useMemo,useState} from "react";
import Link from '@/components/performance/NavigationLink';
import {ArrowUpRight, SlidersHorizontal, RotateCcw, CalendarDays, MapPin, Compass, Clock3} from "lucide-react";
import styles from "@/app/(public)/journeys/tours.module.css";

type Tour={id:string,title:string,destination:string,style:string,season:string,duration:string,description:string,highlights:string[],image:string,href:string};
const originalCards:Tour[]=[
 {id:"hunza",title:"Discover Hunza Valley",destination:"Hunza",style:"Scenic",season:"Summer",duration:"6–10",description:"A scenic itinerary idea featuring mountain viewpoints, historic forts and turquoise lakes.",highlights:["Mountain viewpoints","Historic forts","Lakes & villages"],image:"/images/adventure-types/indus-tours.jpg",href:"/destinations/journeys/hunza-valley-tour"},
 {id:"skardu",title:"Skardu & Shigar Explorer",destination:"Skardu",style:"Scenic",season:"Summer",duration:"6–10",description:"Discover striking Baltistan scenery, traditional heritage and lakeside landscapes.",highlights:["Shigar heritage","Scenic valleys","Alpine lakes"],image:"/images/adventure-types/indus-tours.jpg",href:"/destinations/journeys/skardu-valley-tour"},
 {id:"blossom",title:"Spring Blossom Journey",destination:"Hunza",style:"Photography",season:"Spring",duration:"6–10",description:"A springtime photography concept around blooming valleys and dramatic scenery.",highlights:["Blossom views","Village landscapes","Photography"],image:"/images/adventure-types/indus-tours.jpg",href:"/journeys/cherry-blossom-tour"},
 {id:"autumn",title:"Autumn Colors of Hunza",destination:"Hunza",style:"Photography",season:"Autumn",duration:"6–10",description:"An autumn escape focused on colorful valley scenery and landscape photography.",highlights:["Autumn foliage","Viewpoints","Local culture"],image:"/images/adventure-types/indus-tours.jpg",href:"/journeys/autumn-hunza-tour"},
 {id:"de osai",title:"Deosai Highland Escape",destination:"Deosai",style:"Nature",season:"Summer",duration:"1–5",description:"A summer highlands concept featuring open landscapes, weather-dependent road access and nature.",highlights:["Highland scenery","Nature stops","Seasonal access"],image:"/images/adventure-types/indus-trekking.jpg",href:"/journeys/deosai-astore-tour"},
 {id:"fairy",title:"Fairy Meadows Discovery",destination:"Fairy Meadows",style:"Nature",season:"Summer",duration:"1–5",description:"An active mountain escape with an approach hike and majestic Nanga Parbat views.",highlights:["Mountain scenery","Active travel","Nature"],image:"/images/adventure-types/indus-trekking.jpg",href:"/journeys/fairy-meadows-tour"},
 {id:"ghizer",title:"Ghizer & Phander Valleys",destination:"Ghizer",style:"Scenic",season:"Summer",duration:"6–10",description:"Consider quieter valleys, rivers and lake scenery on a flexible northern journey.",highlights:["Phander lake","Scenic roads","Valley landscapes"],image:"/images/adventure-types/indus-tours.jpg",href:"/journeys/ghizer-phander-tour"},
 {id:"heritage",title:"Pakistan Cultural Discovery",destination:"Culture",style:"Cultural",season:"Autumn",duration:"11–15",description:"An adaptable cultural journey concept combining city heritage and mountain traditions.",highlights:["Architecture","Food & culture","Historic places"],image:"/images/adventure-types/indus-tours.jpg",href:"/journeys/cultural-heritage-tour"}
];
const durationLabels:Record<string,string>={"1–5":"1–5 days","6–10":"6–10 days","11–15":"11–15 days","16+":"16+ days"};
export default function TourExplorer({catalog}:{catalog:CardEntry[]}){
 const tours=useMemo<Tour[]>(()=>catalog.map(c=>{const b=originalCards.find(x=>x.href===c.href),o=c.overrides;return {id:c.slug,title:o.title??b?.title??c.title,destination:o.region??b?.destination??c.region,style:o.focus??b?.style??c.focus,season:o.season??b?.season??c.season,duration:o.duration??b?.duration??c.duration??'Unknown',description:o.description??b?.description??c.description,highlights:b?.highlights??c.highlights,image:o.image??b?.image??c.image,href:adventureOfferingLink(c.href)};}),[catalog]);
 const [destination,setDestination]=useState("all"),[style,setStyle]=useState("all"),[duration,setDuration]=useState("all"),[season,setSeason]=useState("all"),[search,setSearch]=useState("");
 useEffect(()=>{const handler=(e:MouseEvent)=>{const target=e.target;if(!(target instanceof Element))return;const card=target.closest<HTMLElement>('[data-tour-destination]');if(!card)return;const name=card.dataset.tourDestination;if(name){setDestination(name);setStyle("all");setDuration("all");setSeason("all");setSearch("");}};document.addEventListener('click',handler);return()=>document.removeEventListener('click',handler)},[]);
 const filtered=useMemo(()=>tours.filter(t=>(destination==="all"||t.destination===destination)&&(style==="all"||t.style===style)&&(duration==="all"||t.duration===duration)&&(season==="all"||t.season===season)&&(!search||[t.title,t.description,t.destination,...t.highlights].join(' ').toLowerCase().includes(search.toLowerCase()))),[destination,style,duration,season,search,tours]);
 const clear=()=>{setDestination("all");setStyle("all");setDuration("all");setSeason("all");setSearch("")};
 return <><div className={styles.filterBox} data-indus-search-panel="tours"><div className={styles.filterIntro} data-indus-search-intro="true"><SlidersHorizontal size={22}/><div><h3>Customize Your Search</h3><p>Filter example tour ideas by destination, interests and suggested length.</p></div></div><CompactMobileSearch responsiveFirstPaint value={search} onText={setSearch} placeholder="Search tours..." onReset={clear}><div className={styles.filterGrid}>
  <label>Destination<select value={destination} onChange={e=>setDestination(e.target.value)}><option value="all">All Destinations</option>{[...new Set(tours.map(t=>t.destination))].map(x=><option key={x}>{x}</option>)}</select></label>
  <label>Travel style<select value={style} onChange={e=>setStyle(e.target.value)}><option value="all">All Styles</option>{[...new Set(tours.map(t=>t.style))].map(x=><option key={x}>{x}</option>)}</select></label>
  <label>Suggested duration<select value={duration} onChange={e=>setDuration(e.target.value)}><option value="all">Any Duration</option>{Object.entries(durationLabels).map(([key,value])=><option key={key} value={key}>{value}</option>)}</select></label>
  <label>Season<select value={season} onChange={e=>setSeason(e.target.value)}><option value="all">Any Season</option>{[...new Set(tours.map(t=>t.season))].map(x=><option key={x}>{x}</option>)}</select></label>
 </div></CompactMobileSearch><div className={styles.filterBottom} data-indus-old-search="true"><div className={styles.search} data-indus-old-search="true">Search tour ideas<span className="indus-mobile-tour-search"><span className="indus-mobile-tour-icon" aria-hidden="true">⌕</span><input aria-label="Search tour ideas" value={search} onChange={e=>setSearch(e.target.value)} placeholder="e.g. lakes, culture, photography"/><VoiceSearchButton onText={setSearch}/></span></div><button type="button" className={styles.reset} onClick={clear}><RotateCcw size={16}/> Reset filters</button></div></div>
 <div className={styles.resultHeading} data-indus-centered-results="true"><div><p className={styles.gold}>THE POSSIBILITIES</p>
<h3>Tour <span>Ideas & Inspiration</span></h3></div><p role="status" aria-live="polite">{filtered.length} of {tours.length} suggested journeys</p></div>
 <CardGrid>{filtered.map(t=><AdventureCard key={t.id} title={t.title} category="Tour" location={t.destination} summary={t.description} image={t.image} href={t.href} duration={durationLabels[t.duration]??t.duration} difficulty={t.style} action="Explore Tour"/>)}</CardGrid>
 {filtered.length===0&&<div className={styles.empty}><Compass size={27}/><h4>No matching example tours</h4><p>Try different filters or tell us about your ideal trip.</p><button onClick={clear}>Show All Tour Ideas</button><Link href="/journeys/custom">Request a custom tour <ArrowUpRight size={16}/></Link></div>}
 <p style={{fontSize:12,lineHeight:1.5,margin:"8px 0 0",color:"#526773",textAlign:"center"}}>Illustrative itineraries. Confirm departures, inclusions and pricing in writing before booking.</p>
 </>;
}
