'use client';
import RouteElevationProfile from './RouteElevationProfile';
import {routeModel} from '@/components/maps/route-model';
import {routeGlance} from './route-glance';

import UniversalDestinationCard from "@/components/destinations/UniversalDestinationCard";
import {cardMediaOverride} from "@/lib/cms/card-media";
import AdventureCard, { CardGrid } from '@/components/cards/AdventureCard';
import {destinationQuestions} from '@/lib/cms/content-seo-model';
import JourneyRouteMap from '@/components/maps/DeferredJourneyRouteMap';
import {galleryAltFor} from '@/lib/cms/cms-content-model.js';
import type {CmsPlan} from '@/lib/cms/itinerary';
import type {AdventureItinerary} from '@/lib/cms/itinerary-seo-model';

import { responsiveImageProps } from "@/lib/indus-responsive-images";
import { highlightNote, stageNote } from '@/content/indus-stage-notes';
import {useEffect,useRef,useState} from 'react';
import type {ReactNode} from 'react';
import Link from '@/components/performance/NavigationLink';
import {ArrowUpRight,ArrowDown,ArrowLeft,ArrowRight,Bookmark,BookOpen,CalendarDays,Check,ChevronDown,ChevronRight,Compass,Copy,Footprints,Image as ImageIcon,Info,MapPin,Mountain,Route,ShieldCheck,Share2,X,Maximize2} from 'lucide-react';
import type {Adventure} from '@/content/indus-adventures';
import {categoryLabels,categoryPaths} from '@/content/indus-adventures';
import styles from './AdventureExperience.module.css';
import {notifySaved,SAVED_EVENT} from '@/lib/saved-adventures';
const generalFaq=[
 {question:'Are the dates, prices and itinerary confirmed?',answer:'Published information is a planning reference. Request written confirmation of available dates, the complete route, included services, price, payment terms and cancellation conditions.'},
 {question:'Can I customize this adventure?',answer:'You can request preferred dates, group size and specific interests through Plan Your Trip. Feasibility, route access, permits and support arrangements must be confirmed before booking.'},
 {question:'What is included in the quoted price?',answer:'Inclusions and exclusions vary by trip. Ask for the written breakdown of accommodation, meals, local transport, guides, porters, permits, personal equipment, insurance and emergency expenses.'},
 {question:'How should I prepare for the journey?',answer:'Preparation depends on the route and your experience. Review fitness, equipment, weather, visa and permit requirements, appropriate insurance and any technical qualifications before committing.'}
];
function gradientButton(label:string){return <><span>{label}</span><ArrowUpRight size={18} aria-hidden="true"/></>}
export default function AdventureExperience({trip,related,plan,itinerary,commercial=false,tripInformation,bookingInformation,destinationFacts,externalDestinationTail=false}:{trip:Adventure;related:Adventure[];plan?:CmsPlan;itinerary?:AdventureItinerary;commercial?:boolean;tripInformation?:ReactNode;bookingInformation?:ReactNode;destinationFacts?:ReactNode;externalDestinationTail?:boolean}){
 // INDUS_COMMERCIAL_SEPARATION_V1
 const chapters=commercial?[{id:'story',name:'Overview'},{id:'highlights',name:'Highlights'},{id:'dates-prices',name:'Dates & Prices'},{id:'gallery',name:'Gallery'},{id:'trip-information',name:'Trip Information'},{id:'planning',name:'Plan & Prepare'},{id:'trust',name:'Our Team'},{id:'questions',name:'FAQ'}]:[{id:'story',name:'Overview'},{id:'route',name:'Route Map'},{id:'itinerary',name:'Itinerary'},{id:'highlights',name:'Highlights'},{id:'gallery',name:'Gallery'},{id:'planning',name:'Preparation'},{id:'questions',name:'FAQ'}];
 const packageHref='/'+trip.kind+'/'+trip.slug;
 const enquiryHref=`/journeys/custom?trip=${encodeURIComponent(trip.title)}&kind=${encodeURIComponent(trip.kind)}&intent=quote`;
 const destinationItinerary='/destinations'+packageHref+'#itinerary';
 const planningLabel="Request a Quote";
 const days=itinerary?.days??plan?.days;
 const published=!!(itinerary?.cms||plan?.days);
 const glance= commercial?[]:routeGlance(routeModel("",days,trip.route,false,published));
 const stages=days?.map(d=>d.title)??trip.route;
 const [active,setActive]=useState('story');
 const [progress,setProgress]=useState(0);
 const [selectedPhoto,setSelectedPhoto]=useState<number|null>(null);
 const [expanded,setExpanded]=useState<number[]>([0]);
 const [saved,setSaved]=useState(false);
 const [saveReadyKey,setSaveReadyKey]=useState<string|null>(null);
 const [message,setMessage]=useState('');
 const dialog=useRef<HTMLDivElement>(null);
 const lastFocus=useRef<HTMLElement|null>(null);
 const coverAlt='cmsCoverAlt' in trip && typeof trip.cmsCoverAlt==='string' && trip.cmsCoverAlt.trim()?trip.cmsCoverAlt:undefined;
 const originalPhotos=[{src:trip.image,alt:coverAlt??`${trip.title} — region overview`,caption:'Region overview · illustrative gallery image'},{src:trip.secondImage,alt:galleryAltFor(undefined,trip.secondImage,'Northern Pakistan travel landscape'),caption:'Northern Pakistan · illustrative landscape'},{src:trip.thirdImage,alt:galleryAltFor(undefined,trip.thirdImage,'Pakistan mountains and rock formations'),caption:'Mountain scenery · illustrative image'}];
 const gallery='cmsGallery' in trip && Array.isArray(trip.cmsGallery)?trip.cmsGallery.filter((v):v is string=>typeof v==='string'):[];
 const photoSet=gallery.length?[...new Set([trip.image,...gallery])].map((src,i)=>({src,alt:src===trip.image&&coverAlt?coverAlt:galleryAltFor('cmsGalleryAlt' in trip?trip.cmsGalleryAlt:undefined,src,`${trip.title} — photograph ${i+1}`),caption:'Adventure photograph'})):originalPhotos;
 const storageKey='indus-saved-adventure:'+trip.kind+':'+trip.slug;
 useEffect(()=>{const sync=()=>{try{setSaved(localStorage.getItem(storageKey)==='yes')}catch{setSaved(false)}finally{setSaveReadyKey(storageKey)}};sync();window.addEventListener('storage',sync);window.addEventListener(SAVED_EVENT,sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener(SAVED_EVENT,sync)}},[storageKey]);
 useEffect(()=>{
  const update=()=>{
   const doc=document.documentElement;
   const max=doc.scrollHeight-window.innerHeight;
   setProgress(max>0?Math.min(100,Math.max(0,Math.round(window.scrollY/max*100))):100);
   let current='story';
   for(const section of chapters){const el=document.getElementById(section.id);if(el&&el.getBoundingClientRect().top<210)current=section.id;}
   setActive(current);
  };
  // Coalesce scroll/resize work into at most one layout read per animation frame.
  let frame=0;
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;update();});};
  update();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
  return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);if(frame)cancelAnimationFrame(frame);};
 },[commercial]);
 useEffect(()=>{
  if(selectedPhoto===null)return;
  lastFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
  const old=document.body.style.overflow;document.body.style.overflow='hidden';
  const key=(e:KeyboardEvent)=>{
    if(e.key==='Escape')setSelectedPhoto(null);
    if(e.key==='ArrowRight')setSelectedPhoto(x=>x===null?null:(x+1)%photoSet.length);
    if(e.key==='ArrowLeft')setSelectedPhoto(x=>x===null?null:(x+photoSet.length-1)%photoSet.length);
    if(e.key==='Tab'&&dialog.current){const focusables=Array.from(dialog.current.querySelectorAll<HTMLButtonElement>('button:not([disabled])'));if(!focusables.length)return;const first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
  };
  document.addEventListener('keydown',key);dialog.current?.querySelector('button')?.focus();
  return()=>{document.body.style.overflow=old;document.removeEventListener('keydown',key);lastFocus.current?.focus()};
 },[selectedPhoto,photoSet.length]);
 const toggleSave=()=>{if(saveReadyKey!==storageKey)return;try{const next=localStorage.getItem(storageKey)!=='yes';if(next)localStorage.setItem(storageKey,'yes');else localStorage.removeItem(storageKey);setSaved(next);notifySaved();setMessage(next?'Saved on this browser.':'Removed from saved adventures.')}catch{setMessage('Your browser does not allow saving this adventure.')}};
 const publicUrl=()=>window.location.origin+(commercial?packageHref:'/destinations'+packageHref);
 const copy=async()=>{try{await navigator.clipboard.writeText(publicUrl());setMessage('Link copied.')}catch{setMessage('Copy this link: '+publicUrl())}};
 const share=async()=>{try{if(navigator.share){await navigator.share({title:trip.title,url:publicUrl()});return}}catch(error){if(error instanceof DOMException&&error.name==='AbortError')return}await copy()};
 const toggleDay=(i:number)=>setExpanded(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i]);
 const allOpen=expanded.length===stages.length;
 const goTo=(id:string)=>{document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})};
 const baseFaq=trip.kind==='climbing'?[{question:'Is this a beginner climbing route?',answer:'Do not assume so. Specific technical route grades, experience requirements and support arrangements must be assessed before a climbing proposal is made.'},...generalFaq.slice(0,3)]:trip.kind==='expeditions'?[{question:'What high-altitude climbing experience is required?',answer:'Experience requirements are peak and route specific. Share your previous high-altitude climbs, technical background and relevant training for a suitability discussion.'},...generalFaq.slice(0,3)]:generalFaq;
 const faq=[...(commercial?[]:destinationQuestions(trip,itinerary)),...baseFaq.map(f=>({...f,href:undefined,label:undefined,guide:undefined,guideLabel:undefined}))];
 const relatedSection=(<section className={styles.relatedSection} data-indus-clean-section="true"><div className={styles.sectionHeader}><div><p className={styles.smallEyebrow}>GO FURTHER</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{commercial?<>Related <em>{categoryLabels[trip.kind]}</em></>:<>More stories. <em>More adventures.</em></>}</h2></div><Link className={styles.inlineLink} href={categoryPaths[trip.kind]}>All {categoryLabels[trip.kind]} <ArrowUpRight size={16}/></Link></div><CardGrid>{related.map(r=>commercial?<AdventureCard key={r.slug} title={r.title} category={categoryLabels[r.kind]} location={r.region} summary={r.subtitle} image={cardMediaOverride(r,'adventure')??r.image} href={categoryPaths[r.kind]+'/'+r.slug} action={`Explore ${r.title}`}/>:<UniversalDestinationCard key={r.slug} trip={r}/>)}</CardGrid></section>);
 const gallerySection=(<section id="gallery" className={styles.gallerySection}><div className={styles.sectionHeader}><div><h2 data-indus-centered-title="true">Adventure <em>Gallery</em></h2></div><p className={styles.sectionSub}>Explore imagery from northern Pakistan. Exact route photographs can be added once verified.</p></div><div className={styles.galleryGrid}>{photoSet.map((photo,i)=><button key={i} type="button" className={`${styles.photoCard} ${i===0?styles.photoLarge:''}`} onClick={()=>setSelectedPhoto(i)} aria-label={`Enlarge image ${i+1}: ${photo.alt}`} style={{cursor:'pointer'}}><img src={photo.src} {...responsiveImageProps(photo.src, "(max-width: 767px) 100vw, 720px")} alt={photo.alt} loading="lazy"/><span className={styles.photoCaption}>{photo.caption}<Maximize2 size={16}/></span></button>)}</div></section>);
 const highlightsSection=(<section id="highlights" className={styles.highlightsSection}><div className={styles.sectionHeader}><div><h2 data-indus-centered-title="true">{commercial?"Adventure":"Destination"} <em>Highlights</em></h2></div></div><div className={styles.highlightGrid}>{trip.highlights.map((text,i)=><div key={text} className={styles.highlight}><span>0{i+1}</span><div className={styles.highlightIcon}><Mountain size={23}/></div><h3>{text}</h3><p>{highlightNote(trip, text)}</p></div>)}</div></section>);
 const routeSection=(<section id="route" className={styles.routeSection}><div className={styles.routeInfo}><h2 data-indus-centered-title="true">{trip.title} Route Map</h2><p>{trip.region}</p><Link href="/travel-essentials" className={styles.inlineLink}>Travel preparation guide <ArrowUpRight size={16}/></Link></div><div style={{minWidth:0,padding:16,alignSelf:"center"}}><JourneyRouteMap slug="" region={trip.region} days={days} stops={trip.route} published={published}/></div></section>);
 const itinerarySection=(<section id="itinerary" className={styles.itinerarySection} aria-labelledby="itinerary-heading"><div className={styles.sectionHeader}><div><h2 id="itinerary-heading" data-indus-centered-title="true">{trip.title} <em>{itinerary?.stageOnly?'Itinerary Planning Stages':'Itinerary'}</em></h2></div>{stages.length>0&&<div className={styles.stageTools}><span>{itinerary?.duration??`${stages.length} planning stages`}</span><button type="button" onClick={()=>setExpanded(allOpen?[]:stages.map((_,i)=>i))}>{allOpen?'Collapse all':'Expand all'} <ChevronDown size={16}/></button></div>}</div><p className={styles.contextNotice}><Info size={18}/> {!stages.length?'A detailed itinerary has not been published for this destination. Contact the team for the current plan.':itinerary?.cms?'Published itinerary information. Confirm the final arrangements and departure before booking.':itinerary?.stageOnly?'Conditional research-based planning stages, not a fixed ascent schedule or confirmed booking.':'Illustrative planning example. The final route, timing, accommodation and booking arrangements require confirmation.'}</p>{itinerary?.intro&&<p>{itinerary.intro}</p>}<div className={styles.timeline}>{stages.map((step,i)=><div className={styles.timelineRow} key={i}><div className={styles.timelineNum}>{String(i+1).padStart(2,'0')}</div><div className={styles.timelineBody}><button type="button" onClick={()=>toggleDay(i)} aria-expanded={expanded.includes(i)} aria-controls={`itinerary-stage-${i}`}><div><small>{itinerary?.labels[i]??`Planning stage ${i+1}`}</small><h3>{step}</h3></div><ChevronDown className={expanded.includes(i)?styles.chevronUp:''}/></button><div id={`itinerary-stage-${i}`} hidden={!expanded.includes(i)}>{days?.[i]?<><p>{days[i].details}</p><p><strong>Travel:</strong> {days[i].mode} · <strong>Timing:</strong> {days[i].time} · <strong>Overnight:</strong> {days[i].overnight}</p>{([ ['Starting location',days[i].from],['Ending location',days[i].to],['Altitude',days[i].altitude],['Distance',days[i].distance],['Meals',days[i].meals],['Activities',days[i].activities] ] as const).filter(([,value])=>!!value).map(([label,value])=><p key={label}><strong>{label}:</strong> {value}</p>)}{!!days[i].gallery?.length&&<div className={styles.itineraryDayGallery}>{days[i].gallery?.map((src,n)=><img key={src} src={src} {...responsiveImageProps(src,"(max-width: 767px) 50vw, 280px")} alt={galleryAltFor(days[i].galleryAlt,src,`${step} photograph ${n+1}`)} loading="lazy" decoding="async"/>)}</div>}</>:<p>{stageNote(trip.kind, step, i, stages.length)}</p>}</div></div></div>)}</div>{itinerary?.route&&<div className={styles.itineraryReferences}><h3>Route landmarks</h3><p>{itinerary.route.stops.join(' → ')}</p><ul>{itinerary.route.facts.map(f=><li key={f}>{f}</li>)}</ul></div>}{itinerary?.elevation&&<div className={styles.itineraryReferences}><h3>Route elevations</h3><p>{itinerary.elevation.scope}</p><ul>{itinerary.elevation.points.map(p=><li key={p.name}>{p.name}: {p.metres.toLocaleString('en-US')} m</li>)}</ul></div>}{!!itinerary?.sources.length&&<div className={styles.itineraryReferences}><h3>Itinerary references</h3><p>Published route examples are not Indus booking commitments.</p><ul>{itinerary.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>)}</ul></div>}</section>);
 return <main className={styles.page} id="main-content">
   <div className={styles.readingBar} style={{width:`${progress}%`}} aria-hidden="true"/>
   <header className={styles.hero} style={{backgroundImage:`linear-gradient(90deg,rgba(3,19,30,.92),rgba(3,19,30,.57) 58%,rgba(3,19,30,.24)),url("${trip.image}")`}}>
    <div className={styles.heroInner}>
      <nav aria-label="Breadcrumb" className={styles.crumb}><Link href="/">Home</Link><ChevronRight size={13}/><Link href={categoryPaths[trip.kind]}>{categoryLabels[trip.kind]}</Link><ChevronRight size={13}/><span>{trip.title}</span></nav>
      <div className={styles.heroBottom}><p className={styles.kicker}><span className={styles.kickerRule}/> {trip.eyebrow}</p>
       <h1>{trip.title.split(' ').slice(0,-1).join(' ')} <em>{trip.title.split(' ').slice(-1)}</em></h1>
       <p className={styles.heroSummary}>{trip.subtitle}</p>
       <div className={styles.heroActions} data-indus-section-actions="true"><Link className={styles.primaryButton} href={commercial?enquiryHref:packageHref}>{gradientButton(commercial?planningLabel:'View Package')}</Link>{commercial?<Link className={styles.outlineButton} href={destinationItinerary}>View Itinerary <ArrowUpRight size={16}/></Link>:<a href="#itinerary" className={styles.outlineButton}>View Itinerary <ArrowDown size={16}/></a>}</div>
       <div className={styles.heroBottomLine}><span><MapPin size={15}/>{trip.region}</span><span><Compass size={15}/>{trip.focus}</span></div>
      </div>
    </div>
    <div className={styles.verticalStamp} aria-hidden="true">INDUS · SIGNATURE ADVENTURES</div>
   </header>
   <div className={styles.facts} aria-label="Adventure summary"><div className={styles.factsInner}>
    <div><MapPin/><span>DESTINATION</span><strong>{trip.region}</strong></div>
    <div><Mountain/><span>EXPERIENCE</span><strong>{trip.level}</strong></div>
    <div><CalendarDays/><span>SEASON</span><strong>{trip.season}</strong></div>
    {trip.altitude&&<div><Compass/><span>REFERENCE ELEVATION</span><strong>{trip.altitude}</strong></div>}{plan?.duration&&<div><CalendarDays/><span>{commercial?'PACKAGE DURATION':'PUBLISHED DURATION'}</span><strong>{plan.duration}</strong></div>}{commercial&&plan?.groupSize&&<div><Info/><span>GROUP SIZE</span><strong>{plan.groupSize}</strong></div>}
   </div></div>
   <div className={styles.chapterBar}><div className={styles.chapterInner} role="navigation" aria-label="Adventure chapters">{chapters.map((c,i)=>c.id==='itinerary'?<a key={c.id} href="#itinerary" className={active===c.id?styles.chapterActive:''} aria-current={active===c.id?'location':undefined}>{c.name}</a>:<button type="button" key={c.id} onClick={()=>goTo(c.id)} className={active===c.id?styles.chapterActive:''} aria-current={active===c.id?'location':undefined}>{c.name}</button>)}</div></div>
   <div className={styles.contentWrap}>
    <section id="story" className={styles.storySection}><div className={styles.storyCopy}><h2 data-indus-centered-title="true">{trip.title} <em>Overview</em></h2><p className={styles.lead}>{trip.subtitle}</p><p>{trip.intro}</p>
<div className={styles.storyBottom}><p>Designed for curiosity.<br/><strong>Planned with clarity.</strong></p></div></div><div className={styles.storyVisual}><img src={trip.secondImage} {...responsiveImageProps(trip.secondImage, "(max-width: 767px) 100vw, 720px")} alt="Illustrative northern Pakistan travel landscape" loading="lazy"/><div className={styles.photoLabel}><span>FIELD NOTES / {trip.region.toUpperCase()}</span><small>Travel imagery · route details pending confirmation</small></div></div></section>
    {!commercial&&<>{glance.length>=2&&<section className={styles.itinerarySection}><h2>{published?"Journey at a Glance":"Reference Route at a Glance"}</h2><div style={{display:"flex",flexWrap:"wrap",gap:16}}>{glance.map((v,i)=><div key={i} style={{display:"grid",gap:4}}><v.icon size={22}/><strong>{v.name}</strong><small>{v.note}</small></div>)}</div></section>}{routeSection}<RouteElevationProfile slug="" days={published?days:undefined}/>{itinerarySection}</>}
    {highlightsSection}
    {commercial&&bookingInformation}
    {gallerySection}
    {commercial&&<div id="trip-information" className={styles.tripInformation}>{tripInformation}</div>}

    
    
   </div>
   <section className={styles.darkChapter} data-indus-clean-section="true"><div className={styles.darkInner}><div><p className={styles.goldEyebrow}>THE INDUS PERSPECTIVE</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">Beyond the route.<br/><em>Into the extraordinary.</em></h2><p>The most rewarding adventures are thoughtfully prepared. Explore the place, understand its challenges, and ask the right questions before you travel.</p><Link className={styles.textLink} href="/about-us" data-indus-section-cta="true">Discover our approach <ArrowUpRight size={17}/></Link></div><div className={styles.darkPicture} style={{backgroundImage:`url("${trip.thirdImage}")`}} aria-label="Illustrative mountain landscape" role="img"/></div></section>
   <div className={styles.contentWrap}>
    
    <section id="planning" className={styles.planningSection}><div className={styles.sectionHeader}><div><h2 data-indus-centered-title="true">Plan &amp; <em>Prepare</em></h2></div></div><div className={styles.planningGrid}><div className={styles.prepareCard}><span className={styles.cardSymbol}><ShieldCheck size={23}/></span><h3>What you should confirm</h3><ul>{['The final route, dates and trip duration','Itemized inclusions, exclusions and price','Cancellation, payment and change terms','Guide or staff roles and permits','Appropriate insurance and emergency arrangements'].map(x=><li key={x}><Check size={16}/>{x}</li>)}</ul></div><div className={styles.prepareCard}><span className={styles.cardSymbol}><Footprints size={23}/></span><h3>How to prepare</h3><ul>{trip.preparation.map(x=><li key={x}><Check size={16}/>{x}</li>)}</ul><Link href="/travel-essentials" className={styles.inlineLink}>Open Travel Essentials <ArrowUpRight size={16}/></Link></div></div>{commercial?<p className={styles.planningNotice}>Dates, prices, included services and booking terms must be confirmed in writing before booking.</p>:!externalDestinationTail?<div className={styles.priceBanner}><div><p>PRICES, DATES & AVAILABILITY</p><h3>Tailored to your adventure.</h3><span>We do not advertise unverified departures, booking inclusions or prices. Ask for the complete written proposal.</span></div><Link href={`/journeys/custom?trip=${encodeURIComponent(trip.title)}&kind=${encodeURIComponent(trip.kind)}`} className={styles.primaryButton}>{gradientButton('Request a Quote')}</Link></div>:null}</section>
    {commercial&&<section id="trust" className={styles.trustSection}><div className={styles.sectionHeader}><h2>Travel with <em>Indus</em></h2></div><div className={styles.bookingGrid}><div className={styles.bookingPanel}><h3>Meet our local team</h3><p>Learn about the company and discuss the guide and support arrangements for your chosen adventure.</p><Link className={styles.inlineLink} href="/about-us">About our team <ArrowUpRight size={16}/></Link></div><div className={styles.bookingPanel}><h3>Guest reviews</h3><p>Read published company-wide guest feedback. Reviews are not presented as testimonials for this particular trip.</p><Link className={styles.inlineLink} href="/guest-reviews">Read guest reviews <ArrowUpRight size={16}/></Link></div></div><p className={styles.planningNotice}>Ask for the approved trip-specific booking and cancellation conditions. <Link href="/terms-and-conditions" className={styles.inlineLink}>General terms framework <ArrowUpRight size={16}/></Link></p></section>}
    {!commercial&&destinationFacts}
    <section id="questions" className={styles.faqSection}><div className={styles.sectionHeader}><div><h2 data-indus-centered-title="true">{commercial?<>Frequently asked <em>questions</em></>:<>Before you <em>set out.</em></>}</h2></div><Link href="/faq" className={styles.inlineLink}>All FAQs <ArrowUpRight size={17}/></Link></div><div className={styles.faqList}>{faq.map(f=><details key={f.question}><summary>{f.question}<ChevronDown size={17}/></summary><p>{f.answer}{f.href&&<> <a href={f.href}>{f.label}</a> · <Link href={f.guide!}>{f.guideLabel}</Link></>}</p></details>)}</div></section>
    {!commercial&&!externalDestinationTail&&relatedSection}
   </div>
   {(commercial||!externalDestinationTail)&&<section className={styles.finalCta} data-indus-clean-section="true"><div><p className={styles.goldEyebrow}>YOUR NEXT CHAPTER STARTS HERE</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{commercial?<>Plan <em>{trip.title}</em></>:<>Curiosity brought you here.<br/><em>Let the journey begin.</em></>}</h2><p>Tell us your preferred dates, experience and expectations. A detailed trip enquiry is the first step—not a confirmed booking.</p><Link className={styles.primaryButton} href={commercial?enquiryHref:`/journeys/custom?trip=${encodeURIComponent(trip.title)}&kind=${encodeURIComponent(trip.kind)}`}>{gradientButton(commercial?planningLabel:'Plan Your Adventure')}</Link></div></section>}
   {commercial&&related.length>0&&<div className={styles.contentWrap}>{relatedSection}</div>}
   <div className={styles.actionDock} aria-label="Page tools">{commercial&&<div className={styles.dockPrice}><small>{plan?.price?"Indicative price":"Trip enquiry"}</small><strong>{plan?.price?[plan.currency,plan.price].filter(Boolean).join(" "):"Request a quote"}</strong></div>}<button type="button" onClick={toggleSave} disabled={saveReadyKey!==storageKey} aria-pressed={saved}><Bookmark size={17} fill={saved?'currentColor':'none'}/><span>{saved?'Saved':'Save'}</span></button><button type="button" onClick={share}><Share2 size={17}/><span>Share</span></button><button type="button" onClick={copy}><Copy size={17}/><span>Copy link</span></button><span className={styles.actionDockDivider}/><Link href={commercial?enquiryHref:packageHref} data-indus-section-cta="true">{commercial?planningLabel:'View Package'} <ArrowUpRight size={16}/></Link></div>
   {message&&<div role="status" className={styles.toast}><span>{message}</span><button type="button" onClick={()=>setMessage('')} aria-label="Dismiss notice"><X size={15}/></button></div>}
   {selectedPhoto!==null&&<div className={styles.lightbox} role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setSelectedPhoto(null)}}><div className={styles.lightboxDialog} role="dialog" aria-modal="true" aria-label="Adventure photograph viewer" ref={dialog}><button type="button" className={styles.lightboxClose} onClick={()=>setSelectedPhoto(null)} aria-label="Close gallery"><X/></button><button type="button" className={styles.lightboxPrev} onClick={()=>setSelectedPhoto((selectedPhoto+photoSet.length-1)%photoSet.length)} aria-label="Previous image"><ArrowLeft/></button><figure><img src={photoSet[selectedPhoto].src} alt={photoSet[selectedPhoto].alt}/><figcaption>{photoSet[selectedPhoto].caption} · {selectedPhoto+1} of {photoSet.length}</figcaption></figure><button type="button" className={styles.lightboxNext} onClick={()=>setSelectedPhoto((selectedPhoto+1)%photoSet.length)} aria-label="Next image"><ArrowRight/></button></div></div>}
  </main>;
}
