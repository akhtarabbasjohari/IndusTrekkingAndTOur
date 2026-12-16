'use client';
import {itineraryQuestions} from '@/lib/cms/content-seo-model';
import JourneyRouteMap from '@/components/maps/JourneyRouteMap';
import type {CmsPlan} from '@/lib/cms/itinerary';
import type {AdventureItinerary} from '@/lib/cms/itinerary-seo-model';
import {k2SampleDays} from '@/lib/chatbot/k2-example';

import {useState} from 'react';
import Link from 'next/link';
import {ArrowRight, ArrowDownToLine, CalendarDays, Check, ChevronDown, Compass, Footprints, Gauge, Globe2, Hotel, Info, MapPin, Mountain, Plane, Route, ShieldCheck, Tent, Truck, Users, Briefcase, Clock3, Mail, MessageCircle, RefreshCcw, Backpack, Home, Navigation, BedDouble} from 'lucide-react';
import type {Adventure} from '@/content/indus-adventures';
import styles from './K2JourneyExperience.module.css';
import AdventureKnowledgeProfile from './AdventureKnowledgeProfile';

// RESEARCH-BASED SAMPLE ONLY. All dates, schedules, suppliers, accommodation,
// walking times and commercial inclusions require organizer approval.
type Day={title:string;desc:string;stay:string;method:'city'|'flight'|'jeep'|'trek'|'rest';from?:string;to?:string;time?:string;photo?:string};
const sourceDays:Day[]=k2SampleDays;
const stops=[{name:'Islamabad',note:'Start / return',icon:Plane},{name:'Skardu',note:'Flight or road',icon:Plane},{name:'Askole',note:'4×4 transfer',icon:Truck},{name:'Concordia',note:'Glacier trek',icon:Footprints},{name:'K2 Base Camp',note:'Objective',icon:Mountain},{name:'Islamabad',note:'Return journey',icon:RefreshCcw}];
const landmarks=[{name:'Islamabad',x:7,y:83},{name:'Skardu',x:26,y:71},{name:'Askole',x:43,y:77},{name:'Paiju',x:56,y:65},{name:'Urdukas',x:67,y:51},{name:'Concordia',x:80,y:40},{name:'K2 Base Camp',x:92,y:17}];
const tabs=[{id:'overview',label:'Overview',icon:Info},{id:'itinerary',label:'Itinerary',icon:CalendarDays},{id:'reach',label:'How to Reach',icon:Navigation},{id:'route-map',label:'Route Map',icon:Route},{id:'accommodation',label:'Accommodation',icon:BedDouble},{id:'packing',label:'What to Pack',icon:Backpack},{id:'questions',label:'FAQs',icon:MessageCircle}];
const baseFaqs=[{q:'Is this a confirmed package?',a:'No. The schedule is a sample planning route. Indus Trekking & Tour must confirm the final itinerary, dates, pricing, hotels, camp arrangements and inclusions in writing.'},{q:'What happens if the Islamabad–Skardu flight is cancelled?',a:'Travel may be postponed or changed to a long road transfer, which can add days. The revised program depends on flight operations, road safety and the operator’s confirmed arrangements.'},{q:'Is the Gondogoro La crossing included?',a:'No. This example follows an out-and-back route via Baltoro. Gondogoro La is a separate, more technical itinerary requiring additional assessment.'},{q:'Can I book directly from this page?',a:'Please send an enquiry. A quotation is not a confirmed booking until the company provides and accepts written terms.'}];

function TransportIcon({kind}:{kind:Day['method']}){const Icon=kind==='flight'?Plane:kind==='jeep'?Truck:kind==='trek'?Footprints:kind==='rest'?Clock3:Hotel;return <Icon aria-hidden="true" size={18}/>}
function SectionTitle({eyebrow,children}:{eyebrow?:string;children:React.ReactNode}){return <div className={styles.sectionTitle} data-indus-centered-header="true">{eyebrow&&<span>{eyebrow}</span>}<h2 data-indus-centered-title="true">{children}</h2></div>}

export default function K2JourneyExperience({trip,plan,itinerary}:{trip:Adventure;plan?:CmsPlan;itinerary?:AdventureItinerary}){
 const days:Day[]=itinerary?.cms?itinerary.days.map(d=>({title:d.title,desc:d.mode+": "+d.details,stay:d.overnight,time:d.time,method:"city"})):itinerary?sourceDays:[];
 const duration=itinerary?.duration??plan?.duration??"Custom itinerary duration";
 const [openDays,setOpenDays]=useState<number[]>(days.length?[Math.min(10,days.length-1)]:[]);
 const [openFaq,setOpenFaq]=useState<number|null>(null);
 const [activeTab,setActiveTab]=useState('overview');
 const allOpen=openDays.length===days.length;
 const changeDay=(n:number)=>setOpenDays(prev=>prev.includes(n)?prev.filter(x=>x!==n):[...prev,n]);
 const selectTab=(id:string)=>{setActiveTab(id);document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'})};
 const faqs=[...itineraryQuestions(trip,itinerary).map(f=>({q:f.question,a:f.answer,href:f.href,label:f.label,guide:f.guide,guideLabel:f.guideLabel})),...baseFaqs.filter(f=>!itinerary?.cms||!['Is this a confirmed package?','Is the Gondogoro La crossing included?'].includes(f.q)).map(f=>({...f,href:undefined,label:undefined,guide:undefined,guideLabel:undefined}))];
 const printItinerary=()=>window.print();
 return <main className={styles.page}>
  <section className={styles.hero} style={{backgroundImage:`linear-gradient(90deg,rgba(4,28,43,.88) 0%,rgba(4,28,43,.45) 52%,rgba(4,28,43,.1) 100%),url('${trip.image}')`}}>
   <div className={styles.heroContent}>
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/destinations">Destinations</Link><span>›</span><Link href="/trekking">Trekking</Link><span>›</span><span>K2 Base Camp Trek</span></nav>
    <p className={styles.kicker}>TREKKING <b>|</b> PAKISTAN</p><h1>K2 Base Camp <em>Trek</em></h1>
    <p className={styles.heroDesc}>A remarkable journey through the Baltoro Glacier toward Concordia and the foot of K2, the world&apos;s second-highest mountain.</p>
    <div className={styles.heroActions} data-indus-section-actions="true"><Link className={styles.primaryButton} href={`/journeys/custom?trip=${encodeURIComponent(trip.title)}&kind=${encodeURIComponent(trip.kind)}`}>Request a Quote <ArrowRight size={17}/></Link><button className={styles.outlineButton} type="button" onClick={printItinerary}>Print Itinerary <ArrowDownToLine size={17}/></button></div>
    <p className={styles.sampleHero}><Info size={14}/> Research-based example · final itinerary subject to written confirmation</p>
   </div>
  </section>
  <div className={styles.statsStrip}><div className={styles.statsInner}>
   <div><CalendarDays/><p>Total Duration <strong>{duration}</strong><small>Example · Islamabad to Islamabad</small></p></div>
   <div><Mountain/><p>Highest point <strong>~5,150 m</strong><small>K2 Base Camp area</small></p></div>
   <div><Gauge/><p>Difficulty <strong>Challenging</strong><small>High-altitude experience helpful</small></p></div>
   <div><Footprints/><p>Travel Style <strong>Flight · Jeep · Trek</strong><small>Remote glacier terrain</small></p></div>
   <div><CalendarDays/><p>Typical Season <strong>Summer</strong><small>Conditions vary by year</small></p></div>
  </div></div>
  <div className={styles.navWrap}><nav className={styles.tabNav} aria-label="Trip details navigation">{tabs.map(t=>{const Icon=t.icon;return t.id==='itinerary'?<a key={t.id} href="#itinerary" className={activeTab===t.id?styles.tabActive:''} onClick={()=>setActiveTab(t.id)}><Icon size={15}/>{t.label}</a>:<button key={t.id} className={activeTab===t.id?styles.tabActive:''} onClick={()=>selectTab(t.id)} type="button"><Icon size={15}/>{t.label}</button>})}</nav></div>
  <div className={styles.layout}>
   <div className={styles.mainCol}><div className={styles.detailUpper}>
    <section id="overview" className={styles.overview}><div className={styles.introText}><SectionTitle>K2 Base Camp Trek <em>Overview</em></SectionTitle><p>The classic K2 Base Camp approach follows the Braldu valley and the Baltoro Glacier, passing glacier camps before reaching Concordia and the upper glacier. The journey starts and finishes in Islamabad.</p><p className={styles.note}><Info size={16}/> {itinerary?.cms?'Published itinerary information. Confirm the final arrangements and departure before booking.':'This is an illustrative planning program, not an approved commercial itinerary or guaranteed departure.'}</p></div><div className={styles.overviewPhoto} style={{backgroundImage:`url('${trip.secondImage}')`}}><span>Illustrative Northern Pakistan scenery</span></div></section>
    <section className={styles.glanceSection}><SectionTitle>Journey at a Glance</SectionTitle><div className={styles.journeyFlow}>{stops.map((s,i)=>{const Icon=s.icon;return <div className={styles.flowPiece} key={i}><div className={styles.flowStop}><span className={styles.flowIcon}><Icon size={22}/></span><strong>{s.name}</strong><small>{s.note}</small></div>{i!==stops.length-1&&<ArrowRight className={styles.flowArrow} size={17}/>}</div>})}</div></section>
    <AdventureKnowledgeProfile slug={trip.slug}/>
    </div><div className={styles.detailLower}><section id="route-map" className={styles.mapCard}><div className={styles.mapLegend}><SectionTitle>Route Map</SectionTitle><p>Explore the itinerary and its return journey.</p></div><JourneyRouteMap slug={trip.slug} region={trip.region} days={plan?.days} specialReference={!plan?.days}/></section>
    <section id="itinerary" className={styles.itinerary}><div className={styles.itineraryHeader}><SectionTitle>{trip.title} <em>Itinerary ({duration})</em></SectionTitle><button type="button" onClick={()=>setOpenDays(allOpen?[]:days.map((_,i)=>i))}>{allOpen?'Collapse All':'Expand All'} <ChevronDown size={17}/></button></div><p className={styles.itineraryCaution}>{days.length?"Daily stages, overnight locations, walking times and contingency days must be confirmed before booking.":"Request the current itinerary. A detailed published schedule is not available."}</p><div className={styles.timeline}>{days.map((day,i)=><div className={`${styles.dayRow} ${openDays.includes(i)?styles.expandedRow:''}`} key={i}><span className={styles.railDot}/><button type="button" className={styles.dayButton} onClick={()=>changeDay(i)} aria-expanded={openDays.includes(i)} aria-controls={`itinerary-stage-${i}`}><span className={styles.dayPill}>Day {i+1}</span><strong>{day.title}</strong><TransportIcon kind={day.method}/><span className={styles.shortDescription}>{day.stay}</span><ChevronDown className={openDays.includes(i)?styles.chevronUp:''} size={18}/></button><div className={styles.dayDetail} hidden={!openDays.includes(i)} id={`itinerary-stage-${i}`}>{openDays.includes(i)&&<div className={styles.dayPhoto} style={{backgroundImage:`url('${day.photo||trip.image}')`}} role="img" aria-label="Illustrative mountain scenery"/>}<div><div className={styles.detailFacts}>{day.from&&<p><MapPin size={16}/>From <b>{day.from}</b></p>}{day.to&&<p><Navigation size={16}/>To <b>{day.to}</b></p>}{day.time&&<p><Clock3 size={16}/>Travel time <b>{day.time}</b></p>}<p><BedDouble size={16}/>Overnight <b>{day.stay}</b></p></div><p>{day.desc}</p></div></div></div>)}</div></section>
    <section id="reach" className={styles.reachMobile}><SectionTitle>How to Reach</SectionTitle><div className={styles.reachSteps}><p><b>1</b> Islamabad → Skardu <small>Flight if operating; otherwise a road alternative may be required</small></p><p><b>2</b> Skardu → Askole <small>4×4 mountain-road journey, access dependent</small></p><p><b>3</b> Askole → Concordia → K2 Base Camp <small>Multi-day trek across remote trails, moraine and glacial terrain</small></p><p><b>4</b> Return to Islamabad <small>Retrace the Baltoro route, then drive and fly or travel by road</small></p></div></section>
    <section id="packing" className={styles.packing}><SectionTitle>What to Pack</SectionTitle><div className={styles.packingGrid}><p><Check/>Broken-in trekking boots and suitable layers</p><p><Check/>Warm down or insulated clothing</p><p><Check/>Weatherproof jacket and trousers</p><p><Check/>Sleeping bag suitable for expected conditions</p><p><Check/>Sun protection, hydration and personal medical kit</p><p><Check/>Insurance appropriate for remote high-altitude trekking</p></div><Link href="/travel-essentials">Read our travel preparation guide <ArrowRight size={16}/></Link></section>
    <section id="questions" className={styles.faq}><SectionTitle>Frequently Asked Questions</SectionTitle>{faqs.map((f,i)=><div key={f.q} className={styles.faqRow}><button type="button" onClick={()=>setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}>{f.q}<ChevronDown size={18}/></button><p hidden={openFaq!==i}>{f.a}{f.href&&<> <a href={f.href}>{f.label}</a> · <Link href={f.guide!}>{f.guideLabel}</Link></>}</p></div>)}</section>
   </div></div>
   <aside className={styles.sidebar} aria-label="Trip at a glance"><div className={styles.asideCard}><h3><Mountain/> At a Glance</h3>{([[MapPin,'Start / End','Islamabad, Pakistan'],[CalendarDays,'Total duration',duration],[Footprints,'Trip type','High-altitude trekking'],[Mountain,'Highest point','K2 Base Camp area · ~5,150 m'],[Gauge,'Difficulty','Challenging'],[Users,'Group size','Confirm with organizer']] as const).map(([Pict,label,value])=>{return <div className={styles.asideFact} key={label}><Pict size={19}/><p><small>{label}</small><strong>{value}</strong></p></div>})}<Link className={styles.asideCta} href={`/journeys/custom?trip=${encodeURIComponent(trip.title)}&kind=${encodeURIComponent(trip.kind)}`}>Plan This Trek <ArrowRight size={18}/></Link><Link className={styles.asideOutline} href="/contact" data-indus-section-cta="true"><MessageCircle size={18}/> Contact Our Team</Link></div>
    <div id="accommodation" className={styles.asideCard}><h3><BedDouble/> Accommodation</h3><div className={styles.stayMini}><div className={styles.stayImg} style={{backgroundImage:`url('${trip.secondImage}')`}}/><p><b>Hotels</b><small>Islamabad & Skardu · exact properties and room standards unconfirmed</small></p></div><div className={styles.stayMini}><div className={styles.stayImg} style={{backgroundImage:`url('${trip.image}')`}}/><p><b>Tent camps</b><small>Glacier approach · tent type and services subject to proposal</small></p></div></div>
    <div className={styles.asideCard}><h3><Plane/> How to Reach</h3><div className={styles.reachSteps}><p><b>1</b> Islamabad → Skardu <small>Flight or road contingency</small></p><p><b>2</b> Skardu → Askole <small>4×4 road transfer</small></p><p><b>3</b> Askole → K2 Base Camp <small>Multi-day trek via Baltoro</small></p></div></div>
    <div className={styles.asideCard}><h3><CalendarDays/> Typical Season</h3><div className={styles.seasonImg} style={{backgroundImage:`url('${trip.thirdImage}')`}}/><h4>Summer months</h4><p>Route suitability, weather and access must be reviewed for each departure.</p></div>
   </aside>
  </div>
  <section className={styles.bottomCta}><h2 data-indus-centered-title="true">Your Karakoram adventure begins with a clear plan.</h2><p>Ask for a written, customized itinerary with verified logistics, pricing and travel conditions.</p><Link href={`/journeys/custom?trip=${encodeURIComponent(trip.title)}&kind=${encodeURIComponent(trip.kind)}`}>Request Your Trip Proposal <ArrowRight size={18}/></Link></section>
 </main>;
}
