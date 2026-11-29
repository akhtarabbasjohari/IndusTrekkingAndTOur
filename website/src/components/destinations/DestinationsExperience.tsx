'use client';

import { DeferredDiv } from '@/components/performance/DeferredBackground';
import { useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';
import Link from 'next/link';
import {
 ArrowUpRight, ArrowRight, MapPinned, MapPin, Mountain, Waves, Trees, Snowflake,
 Landmark, Bird, Search, X, Compass, Footprints, Route, Camera,
 CalendarDays, Check, ChevronDown, Globe2, Sparkles, ShieldCheck
} from 'lucide-react';
import styles from './destinations.module.css';
import AdventureDirectory from './AdventureDirectory';

// Illustration and photo choices are set by the installer using real files already in /public.
const photos = {
  hero: '/images/indus-hero-photo.jpg', hunza: '/images/adventure-types/indus-tours.jpg', skardu: '/images/adventure-types/indus-tours.jpg', baltoro: '/images/adventure-types/indus-expeditions.jpg',
  nagar: '/images/adventure-types/indus-trekking.jpg', ghizer: '/images/adventure-types/indus-tours.jpg', astore: '/images/adventure-types/indus-tours.jpg', khaplu: '/images/adventure-types/indus-climbing.jpg', fairy: '/images/adventure-types/indus-trekking.jpg'
};

type Destination = {
 id:string; name:string; region:string; short:string; note:string; image:string;
 tags:string[]; styles:string[]; link:string; approximateSeason:string;
 x:number; y:number;
};
const originalDestinations:Destination[] = [
 {id:'hunza',name:'Hunza Valley',region:'Gilgit-Baltistan',short:'Ancient forts, lakes and remarkable Karakoram landscapes.',note:'Discover villages, scenic viewpoints, lakes and cultural heritage in the Hunza region.',image:photos.hunza,tags:['Valleys','Lakes','Culture'],styles:['Tours','Trekking','Culture'],link:'/journeys/hunza-valley-tour',approximateSeason:'Spring–Autumn',x:32,y:37},
 {id:'skardu',name:'Skardu',region:'Baltistan',short:'Alpine lakes, mountain gateways and Baltistan heritage.',note:'Explore lakes, historic places and access points for major Karakoram adventures.',image:photos.skardu,tags:['Lakes','Mountains','Culture'],styles:['Tours','Trekking','Expeditions'],link:'/journeys/skardu-valley-tour',approximateSeason:'Spring–Autumn',x:70,y:61},
 {id:'baltoro',name:'Baltoro & Concordia',region:'Central Karakoram',short:'Legendary glaciers and the mountain world around K2.',note:'Remote glacier landscapes and demanding high-altitude approaches; proper planning is essential.',image:photos.baltoro,tags:['Glaciers','Mountains'],styles:['Trekking','Expeditions','Climbing'],link:'/trekking/k2-base-camp-trek',approximateSeason:'Summer (route-dependent)',x:79,y:31},
 {id:'nagar',name:'Nagar Valley',region:'Gilgit-Baltistan',short:'Rakaposhi views, mountain trails and quiet valleys.',note:'Explore panoramic mountain scenery in Nagar and the approaches toward Rakaposhi.',image:photos.nagar,tags:['Valleys','Mountains'],styles:['Trekking','Tours'],link:'/trekking/rakaposhi-base-camp-trek',approximateSeason:'Spring–Autumn',x:43,y:30},
 {id:'ghizer',name:'Ghizer & Phander',region:'Western Gilgit-Baltistan',short:'Emerald lakes, river valleys and open landscapes.',note:'A scenic region with remote communities, mountain roads and remarkable lake views.',image:photos.ghizer,tags:['Lakes','Valleys'],styles:['Tours','Culture'],link:'/journeys',approximateSeason:'Spring–Autumn',x:22,y:53},
 {id:'astore',name:'Astore & Deosai',region:'Western Himalayas',short:'High plateaus, alpine scenery and seasonal wildflowers.',note:'Explore the Astore region and Deosai landscapes when routes and park access permit.',image:photos.astore,tags:['Valleys','Wildlife','Mountains'],styles:['Tours','Trekking'],link:'/journeys',approximateSeason:'Mainly summer for Deosai',x:57,y:68},
 {id:'khaplu',name:'Khaplu & Hushe',region:'Eastern Baltistan',short:'Traditional villages and dramatic granite spires.',note:'A gateway to spectacular Baltistan valleys and demanding alpine climbing objectives.',image:photos.khaplu,tags:['Culture','Mountains'],styles:['Climbing','Trekking','Culture'],link:'/trekking/nangma-valley-trek',approximateSeason:'Season depends on activity',x:86,y:64},
 {id:'fairy',name:'Fairy Meadows',region:'Diamer',short:'Forests and meadows below the immense Nanga Parbat.',note:'A remarkable Himalayan viewpoint with specific access, trail and seasonal considerations.',image:photos.fairy,tags:['Mountains','Valleys'],styles:['Trekking','Tours'],link:'/trekking/fairy-meadows-trek',approximateSeason:'Late spring–Autumn',x:49,y:50}
];

const categories = [
 {name:'Mountains',Icon:Mountain},{name:'Valleys',Icon:Trees},{name:'Lakes',Icon:Waves},
 {name:'Glaciers',Icon:Snowflake},{name:'Culture',Icon:Landmark},{name:'Wildlife',Icon:Bird}
];

export default function DestinationsExperience({overrides={},pageCopy={},pageImage,all}:{all:import("@/content/indus-adventures").Adventure[];pageCopy?:Record<string,string>;pageImage?:string;overrides?:Record<string,{name?:string;region?:string;short?:string;image?:string}>}) {
 const originalCopy:Record<string,string>={"eXPLOREPAKISTAN":"EXPLORE PAKISTAN","discoverYourNext":"Discover Your Next","adventure":"Adventure.","fromLegendaryKarakoramPeaksToBeautiful":"From legendary Karakoram peaks to beautiful valleys, ancient cultures and remarkable mountain landscapes—find the part of Pakistan that calls to you.","exploreTheMap":"Explore the map","allAdventures":"All adventures","01DISCOVERTHENORTH":"01 / DISCOVER THE NORTH","sCROLLTOEXPLORE":"SCROLL TO EXPLORE","adventuresToExplore":"Adventures to explore","adventureStyles":"Adventure styles","featuredRegions":"Featured regions","tHENORTHERNLANDSCAPES":"THE NORTHERN LANDSCAPES","explore":"Explore","byMap":"by Map.","chooseARegionToRevealIts":"Choose a region to reveal its character, experiences and related adventures.","illustrativeRegionalExplorerNotANavigational":"Illustrative regional explorer; not a navigational map or an exact geographic boundary.","n":"N","sELECTEDDESTINATION":"SELECTED DESTINATION","exploreRelatedAdventure":"Explore related adventure","tHECALLOFTHEMOUNTAINS":"THE CALL OF THE MOUNTAINS","everyValleyHolds":"Every valley holds","aDifferentStory":"a different story.","fromRelaxedCulturalExplorationsToSerious":"From relaxed cultural explorations to serious high-altitude objectives, the right adventure begins with understanding the place—and your own ambitions.","discoverTrekking":"Discover trekking","exploreExpeditions":"Explore expeditions","technicalClimbing":"Technical climbing","yOURTRAVELCOMPASS":"YOUR TRAVEL COMPASS","planWithPurpose":"Plan with purpose.","travelWithConfidence":"Travel with confidence.","exploreOurPreparationResourcesBeforeMaking":"Explore our preparation resources before making an enquiry. Visa rules, mountain permits and accessibility depend on nationality, location, season and activity.","travelEssentials":"Travel Essentials","visasPermitsAndPacking":"Visas, permits and packing","frequentlyAskedQuestions":"Frequently Asked Questions","realAnswersBeforeYouBook":"Real answers before you book","theIndusJournal":"The Indus Journal","destinationAndAdventureStories":"Destination and adventure stories","yOURJOURNEYYOURWAY":"YOUR JOURNEY, YOUR WAY","somewhereExtraordinary":"Somewhere extraordinary","isWaitingForYou":"is waiting for you.","tellUsWhatInspiresYouMountains":"Tell us what inspires you—mountains, culture, remote valleys or a journey designed around your own dates.","planYourTrip":"Plan Your Trip"};
 const copy=(key:string)=>pageCopy[key]??originalCopy[key]??"";

 const destinations=useMemo(()=>originalDestinations.map(d=>({...d,...overrides[d.id]})),[overrides]);
 const [active,setActive] = useState('hunza');
 const [category,setCategory] = useState('All');
 const [query,setQuery] = useState('');
 const [style,setStyle] = useState('All experiences');
 const resultsRef = useRef<HTMLElement>(null);
 const mapRef = useRef<HTMLElement>(null);
 const selected = destinations.find(item=>item.id===active) ?? destinations[0];
 const filtered = useMemo(()=>destinations.filter(d=>{
   const text = `${d.name} ${d.region} ${d.short} ${d.tags.join(' ')} ${d.styles.join(' ')}`.toLowerCase();
   return (!query || text.includes(query.trim().toLowerCase())) && (category==='All'||d.tags.includes(category)) && (style==='All experiences'||d.styles.includes(style));
 }),[query,category,style,destinations]);
 function navigateTo(ref:RefObject<HTMLElement|null>){ref.current?.scrollIntoView({behavior:'smooth',block:'start'});}
 function chooseCategory(cat:string){setCategory(prev=>prev===cat?'All':cat);navigateTo(resultsRef);}
 return <main className={styles.page}>
   <section className={styles.hero} style={{backgroundImage:`linear-gradient(90deg,rgba(3,23,31,.86) 0%,rgba(3,23,31,.57) 43%,rgba(3,23,31,.08) 84%),url("${pageImage||photos.hero}")`}} aria-labelledby="dest-heading">
     <div className={styles.heroInner}>
       <div className={styles.eyebrow}><span className={styles.dash}/> {copy("eXPLOREPAKISTAN")}</div>
       <h1 id="dest-heading">{copy("discoverYourNext")}<br/><em>{copy("adventure")}</em></h1>
       <p>{copy("fromLegendaryKarakoramPeaksToBeautiful")}</p>
       <div className={styles.heroActions} data-indus-section-actions="true">
         <button className={styles.goldButton} onClick={()=>navigateTo(mapRef)}>{copy("exploreTheMap")} <MapPinned size={18}/></button>
         <button className={styles.outlineButton} onClick={()=>document.getElementById("destination-adventures")?.scrollIntoView({behavior:"smooth"})}>{copy("allAdventures")} <ArrowRight size={18}/></button>
       </div>
       <div className={styles.heroFoot}><span>{copy("01DISCOVERTHENORTH")}</span><span className={styles.heroRule}/><span>{copy("sCROLLTOEXPLORE")}</span></div>
     </div>
     <div className={styles.heroFacts} aria-label="Destination guide highlights">
       <div><Mountain size={27}/><strong>{all.length}</strong><span>{copy("adventuresToExplore")}</span></div>
       <div><Compass size={27}/><strong>4</strong><span>{copy("adventureStyles")}</span></div>
       <div><MapPin size={27}/><strong>8</strong><span>{copy("featuredRegions")}</span></div>
     </div>
     <div className={styles.heroCurve} aria-hidden="true"/>
   </section>

   <nav className={styles.categoryStrip} aria-label="Explore destinations by landscape">
     <div className={styles.categoryInner}>
       {categories.map(({name,Icon})=><button key={name} onClick={()=>chooseCategory(name)} aria-pressed={category===name} className={category===name?styles.categoryActive:''}><span className={styles.categoryIcon}><Icon size={25} strokeWidth={1.6}/></span><span>{name}</span></button>)}
     </div>
   </nav>

   <AdventureDirectory all={all}/>

   <section ref={mapRef} className={styles.mapArea} aria-labelledby="map-heading" data-indus-clean-section="true">
     <div className={styles.mapInner}>
       <div className={styles.mapSide}>
         <span className={styles.mapCompass}><Compass size={54} strokeWidth={1}/></span>
         
         <span className={styles.kicker}>{copy("tHENORTHERNLANDSCAPES")}</span>
<h2 id="map-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("explore")}<br/><em>{copy("byMap")}</em></h2>
         <div className={styles.goldLine}/>
         <p>{copy("chooseARegionToRevealIts")}</p>
         <p className={styles.mapDisclaimer}>{copy("illustrativeRegionalExplorerNotANavigational")}</p>
       </div>
       <div className={styles.mapGraphic} aria-label="Choose a destination region">
         <svg className={styles.mapArt} viewBox="0 0 640 440" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
           <defs>
             <linearGradient id="indus-terrain" x1="0" x2="1" y1="1" y2="0"><stop offset="0" stopColor="#244b45"/><stop offset=".5" stopColor="#54786a"/><stop offset="1" stopColor="#95a5a0"/></linearGradient>
             <pattern id="indus-ridges" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M-10 42L11 13 25 34 39 8 58 42" fill="none" stroke="#e0e6d0" strokeOpacity=".27" strokeWidth="1.8"/></pattern>
             <clipPath id="indus-outline"><path d="M60 167 101 132 141 146 176 102 216 121 248 64 297 91 336 41 381 78 413 51 451 92 494 110 550 174 534 222 588 252 549 306 503 303 472 348 419 325 386 378 326 345 274 369 236 325 184 336 155 290 99 279 72 234 36 211Z"/></clipPath>
           </defs>
           <g clipPath="url(#indus-outline)"><rect width="640" height="440" fill="url(#indus-terrain)"/><rect width="640" height="440" fill="url(#indus-ridges)"/>
             <path d="M2 355 Q170 272 282 319 T642 220" fill="none" stroke="#a3d4d2" strokeOpacity=".58" strokeWidth="5"/>
             <path d="M22 205 Q195 247 323 171 T628 120" fill="none" stroke="#d4e6df" strokeOpacity=".32" strokeWidth="3"/>
             <path d="M160 30 248 118 292 72 360 177 432 84 503 190 560 136" fill="none" stroke="#f4f6ec" strokeWidth="11" strokeOpacity=".45"/>
             <path d="M160 30 248 118 292 72 360 177 432 84 503 190 560 136" fill="none" stroke="#e7f2f4" strokeWidth="3" strokeOpacity=".8"/>
           </g>
           <path d="M60 167 101 132 141 146 176 102 216 121 248 64 297 91 336 41 381 78 413 51 451 92 494 110 550 174 534 222 588 252 549 306 503 303 472 348 419 325 386 378 326 345 274 369 236 325 184 336 155 290 99 279 72 234 36 211Z" fill="none" stroke="#d2e2cf" strokeWidth="3"/>
         </svg>
         {destinations.map(d=><button key={d.id} type="button" className={`${styles.mapPin} ${active===d.id?styles.mapPinActive:''}`} style={{left:`${d.x}%`,top:`${d.y}%`}} onClick={()=>setActive(d.id)} aria-pressed={active===d.id} aria-label={`Show ${d.name}`}><MapPin size={22} fill="currentColor"/><span>{d.name.split(' & ')[0]}</span></button>)}
         <div className={styles.mapNorth}>{copy("n")} <span>↑</span></div>
       </div>
       <div className={styles.featuredCard}>
         <DeferredDiv className={styles.featuredImage} data-indus-deferred-bg="true" style={{"--indus-deferred-bg":`linear-gradient(0deg,rgba(3,21,27,.95),rgba(3,21,27,.04) 75%),url("${selected.image}")`} as React.CSSProperties}>
           <span>{copy("sELECTEDDESTINATION")}</span>
         <Link prefetch={false} href={selected.link} aria-label={'Explore '+selected.name} data-indus-image-click="true" style={{position:'absolute',inset:0,zIndex:3,cursor:'pointer',display:'block'}} /></DeferredDiv>
         <div className={styles.featuredBody}>
           <p className={styles.featuredTag}>{selected.region}</p>
           <h3>{selected.name}</h3>
           <p>{selected.note}</p>
           <div className={styles.featuredMeta}><span><CalendarDays size={15}/> {selected.approximateSeason}</span><span><Footprints size={15}/> {selected.styles.slice(0,2).join(' · ')}</span></div>
           <Link href={selected.link} className={styles.featuredLink}>{copy("exploreRelatedAdventure")} <span><ArrowUpRight size={19}/></span></Link>
         </div>
       </div>
     </div>
   </section>

   

   <section className={styles.storyBanner} data-indus-clean-section="true">
     <DeferredDiv className={styles.storyImage} data-indus-deferred-bg="true" style={{"--indus-deferred-bg":`linear-gradient(90deg,rgba(3,25,32,.98),rgba(3,25,32,.70),rgba(3,25,32,.15)),url("${photos.baltoro}")`} as React.CSSProperties}>
       <div className={styles.storyContent}><span className={styles.kicker}>{copy("tHECALLOFTHEMOUNTAINS")}</span>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{copy("everyValleyHolds")}<br/><em>{copy("aDifferentStory")}</em></h2><p>{copy("fromRelaxedCulturalExplorationsToSerious")}</p><div className={styles.storyLinks}><Link href="/trekking">{copy("discoverTrekking")} <ArrowUpRight size={16}/></Link><Link href="/expeditions">{copy("exploreExpeditions")} <ArrowUpRight size={16}/></Link><Link href="/climbing">{copy("technicalClimbing")} <ArrowUpRight size={16}/></Link></div></div>
     </DeferredDiv>
   </section>

   <section className={styles.planningSection} data-indus-clean-section="true">
     <div className={styles.planningInner}>
       <div><span className={styles.kicker}>{copy("yOURTRAVELCOMPASS")}</span>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{copy("planWithPurpose")}<br/><em>{copy("travelWithConfidence")}</em></h2><p>{copy("exploreOurPreparationResourcesBeforeMaking")}</p></div>
       <div className={styles.planningCards}><Link href="/travel-essentials"><Globe2 size={27}/><span><strong>{copy("travelEssentials")}</strong><small>{copy("visasPermitsAndPacking")}</small></span><ArrowUpRight size={20}/></Link><Link href="/faq"><ShieldCheck size={27}/><span><strong>{copy("frequentlyAskedQuestions")}</strong><small>{copy("realAnswersBeforeYouBook")}</small></span><ArrowUpRight size={20}/></Link><Link href="/blogs"><Camera size={27}/><span><strong>{copy("theIndusJournal")}</strong><small>{copy("destinationAndAdventureStories")}</small></span><ArrowUpRight size={20}/></Link></div>
     </div>
   </section>

   <section className={styles.finalCta} data-indus-clean-section="true"><div className={styles.ctaGlow}/><span className={styles.kicker}>{copy("yOURJOURNEYYOURWAY")}</span>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{copy("somewhereExtraordinary")}<br/><em>{copy("isWaitingForYou")}</em></h2><p>{copy("tellUsWhatInspiresYouMountains")}</p><Link className={styles.tealButton} href="/journeys/custom" data-indus-section-cta="true">{copy("planYourTrip")} <ArrowUpRight size={18}/></Link><div className={styles.ctaDecoration}><Sparkles size={40}/></div></section>
 </main>;
}
