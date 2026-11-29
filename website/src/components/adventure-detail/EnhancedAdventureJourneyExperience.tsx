'use client';
import type {CmsPlan} from '@/lib/cms/itinerary';

import {useState} from 'react';
import Link from 'next/link';
import {ArrowRight, ArrowDownToLine, CalendarDays, Check, ChevronDown, Clock3, Footprints, Gauge, Info, MapPin, Mountain, Plane, Route, BedDouble, MessageCircle, RefreshCcw, Navigation, Backpack, Users, Compass, ShieldCheck, Hotel} from 'lucide-react';
import type {Adventure} from '@/content/indus-adventures';
import {categoryLabels,categoryPaths} from '@/content/indus-adventures';
import {verifiedRouteGuides} from '@/content/indus-verified-route-guides';
import {publishedItineraries,itinerarySources,itineraryRouteStops,expeditionSchedules} from '@/content/indus-itineraries';
import styles from './K2JourneyExperience.module.css';
import AdventureKnowledgeProfile from './AdventureKnowledgeProfile';

// This intentionally reuses the exact approved K2 design. Route stages are based on the
// existing trip record; neither daily durations nor supplier arrangements are invented.
const tabs=[{id:'overview',label:'Overview',icon:Info},{id:'itinerary',label:'Itinerary',icon:CalendarDays},{id:'reach',label:'How to Reach',icon:Navigation},{id:'route-map',label:'Route Map',icon:Route},{id:'accommodation',label:'Accommodation',icon:BedDouble},{id:'packing',label:'Preparation',icon:Backpack},{id:'questions',label:'FAQs',icon:MessageCircle}];
// INDUS_FAIRY_MEADOWS_PUBLISHED_5_DAY_V1
// The example below follows a published 5-day commercial itinerary by another operator.
// It is not a confirmed package, reservation, or service promise by Indus Trekking & Tour.
const fairyMeadowsPublishedExample = [
 {title:'Islamabad to Chilas',mode:'Road journey',time:'Road journey — variable',overnight:'Chilas — hotel (example)',details:'Leave Islamabad and travel north toward Chilas. Published itineraries use the Karakoram Highway or a seasonally accessible route via Babusar Pass. The precise road is chosen according to current conditions.'},
 {title:'Chilas → Raikot Bridge → Tattu → Fairy Meadows',mode:'Road + local 4×4 + uphill trek',time:'Jeep about 1.5–2 hours; uphill walk about 2–3 hours',overnight:'Fairy Meadows — hut/cabin or tent (example)',details:'Drive to Raikot Bridge, take a locally operated jeep toward Tattu (Tato), then walk uphill through the forest to Fairy Meadows. The official GB Tourism guide identifies this jeep-plus-walk approach. Road and walking durations vary.'},
 {title:'Fairy Meadows → Beyal area → Fairy Meadows',mode:'Optional day hike',time:'Depends on walking objective and conditions',overnight:'Fairy Meadows — hut/cabin or tent (example)',details:'Explore Fairy Meadows and, if appropriate for your group, hike toward Beyal Camp and viewpoints of Nanga Parbat. Extending toward Nanga Parbat Base Camp is a separate, longer option and is not assumed.'},
 {title:'Fairy Meadows → Tattu → Raikot → Besham/Naran',mode:'Downhill trek + jeep + road',time:'Full transfer day — variable',overnight:'Besham or Naran — hotel (example; route-dependent)',details:'Walk back down to Tattu, return to Raikot Bridge using the local jeep service, then drive toward Besham or Naran. The actual overnight town depends on the selected safe road route.'},
 {title:'Besham/Naran to Islamabad',mode:'Return by road',time:'Variable road journey',overnight:'Trip ends in Islamabad',details:'Continue the return drive to Islamabad. Allow flexibility for mountain-road traffic, weather and closures.'}
] as const;
const start='Islamabad';
function categoryName(t:Adventure){return categoryLabels[t.kind]}
function journeyStyle(t:Adventure){return t.kind==='journeys'?'Scenic & cultural journey':t.kind==='climbing'?'Technical climbing':t.kind==='expeditions'?'High-altitude expedition':'Mountain trekking'}
function accommodations(t:Adventure){return t.kind==='journeys'?'Hotels or local stays depend on the confirmed tour proposal.':t.kind==='climbing'||t.kind==='expeditions'?'Base camp and higher-camp arrangements depend on the objective and climbing strategy.':'Hotels during transfers and camps where required, subject to written confirmation.'}
function stageLabel(t:Adventure){return t.kind==='journeys'?'TRAVEL STAGE':t.kind==='climbing'?'CLIMBING STAGE':t.kind==='expeditions'?'EXPEDITION STAGE':'TREKKING STAGE'}
function stopName(s:string){const piece=s.split(':')[0].trim();return piece.length>34?piece.slice(0,31)+'…':piece}
function SectionTitle({children}:{children:React.ReactNode}){return <div className={styles.sectionTitle} data-indus-centered-header="true"><h2 data-indus-centered-title="true">{children}</h2></div>}
export default function AdventureJourneyExperience({trip,plan}:{trip:Adventure;plan?:CmsPlan}){
 // SOURCE_BACKED_TIMELINE_V1: route stops are NOT itinerary days.
 const verified=verifiedRouteGuides[trip.slug];
 const isFairy=trip.slug==='fairy-meadows-trek';
 const sourceSchedule=expeditionSchedules[trip.slug];
 const useCmsDays=!!plan?.days&&!sourceSchedule;
 const fairyExample=useCmsDays?plan!.days!:(isFairy?fairyMeadowsPublishedExample:(publishedItineraries[trip.slug]||null));
 const expeditionSchedule=sourceSchedule;
 const customClimbingObjective=['latok-ogre-peaks','changi-tower'].includes(trip.slug);
 const durationText=useCmsDays&&plan?.duration?plan.duration:customClimbingObjective?'Custom expedition duration':trip.slug==='naisa-brakk'?'31 days (regional example)':expeditionSchedule?`${expeditionSchedule.days} days (published example)`:fairyExample?`${fairyExample.length} days (example)`:'Custom itinerary duration';
 const stages=fairyExample?fairyExample.map(d=>d.title):(verified?.stops?.length?verified.stops:(trip.route.length?trip.route:[trip.region+' route assessment']));
 // INDUS_DISPLAY_AUDIT_V1
 const regionalEndpoints:Record<string,[string,string]>={
  'cultural-heritage-tour':['Islamabad','Karachi'],
  'deosai-astore-tour':['Gilgit','Gilgit'],
  'deosai-national-park-tour':['Skardu','Skardu'],
  'ghizer-phander-tour':['Gilgit','Gilgit']
 };
 const endpoints=regionalEndpoints[trip.slug]||['Islamabad','Islamabad'];
 const journeyStart=endpoints[0];
 const journeyEnd=endpoints[1];
 const journeyEndpoints=customClimbingObjective?'Custom access arrangements':journeyStart+' to '+journeyEnd;
 const unavailable=(value:string)=>/not published|not specified|not confirmed|to be confirmed/i.test(value);
 const hasTravelTime=(value:string)=>Boolean(value.trim())&&!unavailable(value);
 const hasOvernight=(value:string)=>Boolean(value.trim())&&!unavailable(value);
 const [openStages,setOpenStages]=useState<number[]>([0]);
 const [openFaq,setOpenFaq]=useState<number|null>(null);
 const [activeTab,setActiveTab]=useState('overview');
 const allOpen=openStages.length===stages.length;
 const switchStage=(i:number)=>setOpenStages(prev=>prev.includes(i)?prev.filter(x=>x!==i):[...prev,i]);
 const selectTab=(id:string)=>{setActiveTab(id);document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'})};
 const photo=trip.secondImage||trip.image;
 const sourceStops=itineraryRouteStops[trip.slug]||verified?.stops||[];
 const routePreview=sourceStops.filter((s,i,a)=>i===0||s!==a[i-1]);
 const routeSummary=routePreview.length?routePreview:stages;
 const reachPoints=isFairy?['Islamabad','Chilas','Raikot Bridge','Tattu','Fairy Meadows','Return to Islamabad']:routeSummary;
 const flowNames=isFairy?['Islamabad','Chilas','Raikot Bridge','Fairy Meadows','Islamabad']:routeSummary;
 const mapNames=routeSummary.length>2?[routeSummary[0],routeSummary[Math.floor((routeSummary.length-1)/2)],routeSummary[routeSummary.length-1]]:routeSummary;
 const flow=flowNames.map((name,i)=>({name,note:customClimbingObjective?'Regional route reference':i===0?'First route point':i===flowNames.length-1?'Final route point':'Route landmark',icon:i===0?Plane:i===flowNames.length-1?MapPin:Navigation}));
 const land=mapNames.map((name,i)=>({name,x:9+(77*i/Math.max(1,mapNames.length-1)),y:83-(62*i/Math.max(1,mapNames.length-1))}));
 const faqs=[
  {q:`How many days does ${trip.title} take?`,a:fairyExample?`The reference program is ${durationText}. Final duration and arrangements depend on the approved proposal, weather and availability.`:'Duration depends on the selected climbing objective, approach and technical expedition arrangements.'},
  {q:'Where will we stay overnight?',a:accommodations(trip)+' Specific overnight locations, room/camp standards and the number of nights must be confirmed in the final itinerary.'},
  {q:'Are the route stages confirmed?',a:fairyExample?'The itinerary is a published planning example, not a confirmed Indus booking. Final stages, transport, accommodation and safety arrangements require approval.':'The listed route landmarks are geographical references, not a confirmed day-by-day expedition.'},
  {q:'What is included in the price?',a:'A written quotation should specify transfers, accommodation, meals, guiding, equipment and permits as applicable. No price or inclusion is guaranteed by this page.'}
 ];
 return <main className={styles.page}>
  <section className={styles.hero} style={{backgroundImage:`linear-gradient(90deg,rgba(4,28,43,.88) 0%,rgba(4,28,43,.45) 52%,rgba(4,28,43,.1) 100%),url('${trip.image}')`}}>
   <div className={styles.heroContent}>
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="/destinations">Destinations</Link><span>›</span><Link href={categoryPaths[trip.kind]}>{categoryName(trip)}</Link><span>›</span><span>{trip.title}</span></nav>
    <p className={styles.kicker}>{categoryName(trip).toUpperCase()} <b>|</b> PAKISTAN</p><h1>{trip.title.split(" ").slice(0,-1).join(" ")} <em>{trip.title.split(" ").slice(-1)[0]}</em></h1>
    <p className={styles.heroDesc}>{trip.subtitle}</p>
    <div className={styles.heroActions} data-indus-section-actions="true"><Link href="/journeys/custom" className={styles.primaryButton}>Request a Quote <ArrowRight size={17}/></Link><button className={styles.outlineButton} type="button" onClick={()=>window.print()}>Print Journey Guide <ArrowDownToLine size={17}/></button></div>
    <p className={styles.sampleHero}><Info size={14}/> {fairyExample?'Published planning example · not a confirmed Indus package':'Destination guide · exact days, logistics and accommodation to be confirmed'}</p>
   </div>
  </section>
  <div className={styles.statsStrip}><div className={styles.statsInner}>
   <div><CalendarDays/><p>Total Duration <strong>{durationText}</strong><small>{journeyEndpoints}</small></p></div>
   <div><Mountain/><p>{trip.altitude?'Peak elevation':'Region'} <strong>{trip.altitude||trip.region.split('·')[0].trim()}</strong><small>{trip.altitude?'Summit elevation, not an assured ascent':'Route-dependent'}</small></p></div>
   <div><Gauge/><p>Difficulty <strong>{trip.level}</strong><small>Route-specific assessment</small></p></div>
   <div><Footprints/><p>Experience <strong>{journeyStyle(trip)}</strong><small>{trip.focus}</small></p></div>
   <div><CalendarDays/><p>Season <strong>{trip.season}</strong><small>Conditions must be checked</small></p></div>
  </div></div>
  <div className={styles.navWrap}><nav className={styles.tabNav} aria-label="Trip details navigation">{tabs.map(t=>{const Icon=t.icon;return <button key={t.id} className={activeTab===t.id?styles.tabActive:''} type="button" onClick={()=>selectTab(t.id)}><Icon size={15}/>{t.label}</button>})}</nav></div>
  <div className={styles.layout}><div className={styles.mainCol}>
   <section id="overview" className={styles.overview}><div className={styles.introText}><SectionTitle>Overview</SectionTitle><p>{trip.subtitle}</p><p>{trip.intro}</p><p className={styles.note}><Info size={16}/> {fairyExample?'Example itinerary researched from public sources. Indus Trekking & Tour has not confirmed these nights, transfers or accommodation.':'Route milestones are introductory guidance—not a confirmed day-by-day package.'}</p></div><div className={styles.overviewPhoto} style={{backgroundImage:`url('${photo}')`}}><span>Illustrative Pakistan travel photography</span></div></section>
   <section className={styles.glanceSection}><SectionTitle>Journey at a Glance</SectionTitle><div className={styles.journeyFlow}>{flow.map((s,i)=>{const Icon=s.icon;return <div key={i} className={styles.flowPiece}><div className={styles.flowStop}><span className={styles.flowIcon}><Icon size={22}/></span><strong>{s.name}</strong><small>{s.note}</small></div>{i!==flow.length-1&&<ArrowRight className={styles.flowArrow} size={17}/>}</div>})}</div></section>
   <section className={styles.researchSection} aria-label="Public route research"><div className={styles.researchHeader} data-indus-centered-header="true"><h2 data-indus-centered-title="true">Research-backed route information</h2><span className={styles.researchBadge}>{verified?'Published route references':'Detailed verification pending'}</span></div>{verified?<><p className={styles.researchIntro}>The following geographical route points come from public tourism or expedition sources. They describe the destination, not a booked Indus Trekking & Tour itinerary.</p><ol className={styles.researchStops}>{verified.stops.map((stop,i)=><li key={i}>{stop}</li>)}</ol><ul className={styles.researchFacts}>{verified.facts.map((fact,i)=><li key={i}>{fact}</li>)}</ul><div className={styles.researchSources}><strong>Check original sources:</strong>{verified.sources.map((s,i)=><a href={s.url} target="_blank" rel="noopener noreferrer" key={i}>{s.title} ↗</a>)}</div><p className={styles.researchWarning}>Important: This is verified public destination information, not verified commercial arrangements. Day counts, overnight camps, transfers, guides, access permits and weather alternatives must be confirmed in the written proposal.</p></>:<p className={styles.researchPending}>A route-specific published source has not yet been established for this exact objective. We have deliberately not added day numbers, camp names or travel times. Please request a confirmed technical route and logistics plan.</p>}</section>
   <AdventureKnowledgeProfile slug={trip.slug}/>
    <section id="route-map" className={styles.mapCard}><div className={styles.mapLegend}><SectionTitle>Route Map</SectionTitle><p>{journeyEndpoints}</p><span><i className={styles.flightLine}/>Illustrative transfer</span><span><i className={styles.walkLine}/>Destination approach</span><span><MapPin size={15}/>Major region / objective</span><small>Schematic overview only: not GPS navigation, a verified path or a confirmed driving route.</small></div><div className={styles.routeArtwork} role="img" aria-label={`Illustrative route overview for ${trip.title}`}><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M 9 83 Q 23 61 35 67 T 86 21" stroke="#1b91bf" strokeWidth="1.3" strokeDasharray="2.5 2" fill="none"/></svg>{land.map((p,i)=><span key={i} className={`${styles.mapPin} ${i===land.length-1?styles.mapPinLast:''}`} style={{left:`${p.x}%`,top:`${p.y}%`}}><i/><b>{p.name}</b></span>)}</div></section>
   <section id="itinerary" className={styles.itinerary}><div className={styles.itineraryHeader}><SectionTitle>{trip.slug==='naisa-brakk'?'Published Regional Climbing Program':expeditionSchedule?'Published Expedition Schedule':fairyExample?'Day-by-Day Published Example':(verified?'Published Route Stops':'Journey Stages')} <em>({expeditionSchedule?expeditionSchedule.days:stages.length} {fairyExample?'days':(verified?'route locations':'planning stages')})</em></SectionTitle><button type="button" onClick={()=>setOpenStages(allOpen?[]:stages.map((_,i)=>i))}>{allOpen?'Collapse All':'Expand All'} <ChevronDown size={17}/></button></div><p className={styles.itineraryCaution}>{fairyExample?'Published itinerary example (not an Indus Trekking & Tour booking). Route, nights, travel times, accommodation and optional activities are illustrative and depend on season, weather and availability.':(verified?'These place names are sourced route landmarks, NOT numbered travel days or a confirmed itinerary. The complete expedition plan, route transport, times and overnight locations remain subject to a company-approved proposal.':'These are destination-specific planning stages, NOT numbered travel days. Exact duration, intermediate stops, daily activity and overnight accommodation require verification and company approval.')}</p>{itinerarySources[trip.slug]&&<p className={styles.itineraryCaution}><a href={itinerarySources[trip.slug]} target="_blank" rel="noopener noreferrer">View published itinerary reference</a></p>}<div className={styles.timeline}>{stages.map((stage,i)=><div key={i} className={`${styles.dayRow} ${openStages.includes(i)?styles.expandedRow:''}`}><span className={styles.railDot}/><button className={styles.dayButton} type="button" onClick={()=>switchStage(i)} aria-expanded={openStages.includes(i)}><span className={styles.dayPill}>{expeditionSchedule?expeditionSchedule.labels[i]:`${fairyExample?'Day':'Stage'} ${i+1}`}</span><strong>{stage}</strong><Compass size={18}/><span className={styles.shortDescription}>{expeditionSchedule?(expeditionSchedule.labels[i].startsWith('Days')?'MULTI-DAY EXPEDITION PHASE':'PUBLISHED EXAMPLE DAY'):fairyExample?'PUBLISHED EXAMPLE DAY':(verified?'PUBLISHED ROUTE LOCATION':stageLabel(trip)+' · plan required')}</span><ChevronDown size={18} className={openStages.includes(i)?styles.chevronUp:''}/></button>{openStages.includes(i)&&<div className={styles.dayDetail}><div className={styles.dayPhoto} role="img" aria-label="Illustrative regional photo" style={{backgroundImage:`url('${trip.image}')`}}/><div><div className={styles.detailFacts}><p><MapPin size={16}/>Journey <b>{trip.title}</b></p><p><Navigation size={16}/>Milestone <b>{stopName(stage)}</b></p>{fairyExample&&hasTravelTime(fairyExample[i].time)&&<p><Clock3 size={16}/>Travel duration <b>{fairyExample[i].time}</b></p>}{fairyExample&&<p><BedDouble size={16}/>Overnight <b>{hasOvernight(fairyExample[i].overnight)?fairyExample[i].overnight:'See final trip proposal'}</b></p>}</div>{fairyExample?<p><strong>{fairyExample[i].mode}:</strong> {fairyExample[i].details}</p>:verified?<><p><strong>Published route location:</strong> {stage}. The listed locations describe the geographical approach, not a verified order of overnight camps or day-by-day travel arrangements.</p>{i===0&&verified.facts.map((fact,j)=><p key={j}>{fact}</p>)}</>:<p>{stage}. The exact approach, time required, support, accommodation and next stage depend on the final approved travel plan and conditions.</p>}</div></div>}</div>)}</div></section>
    <section id="reach" className={styles.reachMobile}><SectionTitle>How to Reach</SectionTitle><p>Route overview. See the itinerary for daily activities and transfers.</p><div className={styles.reachSteps}>{reachPoints.map((name,i)=><p key={i}><b>{i+1}</b>{name}<small>{customClimbingObjective?'Regional route reference':'Route landmark'}</small></p>)}</div></section>
   <section id="packing" className={styles.packing}><SectionTitle>Plan &amp; Prepare</SectionTitle><div className={styles.packingGrid}>{[...trip.preparation,'Request an itemized quotation, complete daily itinerary and emergency arrangements.','Confirm the final route, starting point, finishing point and total duration.'].map((item,i)=><p key={i}><Check/>{item}</p>)}</div><Link href="/travel-essentials">Travel Essentials <ArrowRight size={16}/></Link></section>
   <section id="questions" className={styles.faq}><SectionTitle>Frequently Asked Questions</SectionTitle>{faqs.map((f,i)=><div className={styles.faqRow} key={f.q}><button type="button" onClick={()=>setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}>{f.q}<ChevronDown size={18}/></button>{openFaq===i&&<p>{f.a}</p>}</div>)}</section>
  </div><aside className={styles.sidebar} aria-label="Adventure summary">
   <div className={styles.asideCard}><h3><Mountain/> At a Glance</h3>{([[MapPin,'Start / End',journeyEndpoints],[CalendarDays,'Total duration',durationText],[Footprints,'Activity',journeyStyle(trip)],[Mountain,trip.altitude?'Peak elevation':'Destination',trip.altitude||trip.region],[Gauge,'Difficulty',trip.level],[Users,'Group size','Confirm with organizer']] as const).map(([Icon,label,value])=><div className={styles.asideFact} key={label}><Icon size={19}/><p><small>{label}</small><strong>{value}</strong></p></div>)}<Link className={styles.asideCta} href="/journeys/custom" data-indus-section-cta="true">Plan This Adventure <ArrowRight size={18}/></Link><Link className={styles.asideOutline} href="/contact" data-indus-section-cta="true"><MessageCircle size={18}/> Contact Our Team</Link></div>
   <div id="accommodation" className={styles.asideCard}><h3><BedDouble/> Accommodation</h3><div className={styles.stayMini}><div className={styles.stayImg} style={{backgroundImage:`url('${photo}')`}}/><p><b>During transfers</b><small>{isFairy?'Example: Chilas hotel and Besham/Naran hotel, one night each':fairyExample?'See overnight locations in the published daily itinerary.': 'Hotel or local stays, subject to quotation'}</small></p></div><div className={styles.stayMini}><div className={styles.stayImg} style={{backgroundImage:`url('${trip.image}')`}}/><p><b>During the adventure</b><small>{isFairy?'Example: two nights at Fairy Meadows in cabins/huts or tents; actual supplier not verified':fairyExample?([...new Set(fairyExample.filter(d=>hasOvernight(d.overnight)).filter(d=>trip.kind==='journeys'?/hotel|lodging|karimabad|hunza|gilgit|chilas|islamabad/i.test(d.overnight):/camp/i.test(d.overnight)).map(d=>d.overnight))].join(' / ')||accommodations(trip)):accommodations(trip)}</small></p></div></div>
    <div className={styles.asideCard}><h3><Navigation/> How to Reach</h3><div className={styles.reachSteps}>{reachPoints.map((name,i)=><p key={i}><b>{i+1}</b>{name}<small>{customClimbingObjective?'Regional route reference':'Route landmark'}</small></p>)}</div></div>
   <div className={styles.asideCard}><h3><CalendarDays/> Season &amp; Conditions</h3><div className={styles.seasonImg} style={{backgroundImage:`url('${trip.thirdImage}')`}}/><h4>{trip.season}</h4><p>Weather, safety and local route access must be assessed for your specific dates.</p></div>
  </aside></div>
  <section className={styles.bottomCta}><h2 data-indus-centered-title="true">Plan {trip.title} with confidence.</h2><p>Request an approved itinerary with confirmed day count, transport, accommodation, pricing and safety details.</p><Link href="/journeys/custom">Request Your Trip Proposal <ArrowRight size={18}/></Link></section>
 </main>;
}
