import PublicPageJsonLd from '@/components/seo/PublicPageJsonLd';
import { editablePage } from "@/lib/cms/editable-page";
import {getJournal} from "@/lib/cms/journal";
import {publishedMetadata} from "@/lib/indus-published";
import type { Metadata } from 'next';
import Link from '@/components/performance/NavigationLink';
import JournalExplorer from '@/components/journal/JournalExplorer';
import { ArrowUpRight, ChevronRight, BookOpen, Compass, MountainSnow, Camera, Leaf, Globe2, ShieldCheck, PenLine } from 'lucide-react';
import styles from './journal.module.css';

const fallbackMetadata:Metadata={
  title:'The Indus Journal | Stories & Travel Guides',
  description:'Explore the Indus Journal: destination inspiration, trekking and climbing topics, cultural stories and practical Pakistan travel resources.',
  alternates:{ canonical:'/blogs' }
};
export async function generateMetadata():Promise<Metadata>{return publishedMetadata("seo/page/blogs",fallbackMetadata); }


export default async function BlogsPage(){
 const [{copy,pageImage},stories]=await Promise.all([editablePage("blogs-content",{"home":"Home","theIndusJournal":"The Indus Journal","theIndusJournalStoriesTravelGuides":"THE INDUS JOURNAL · STORIES & TRAVEL GUIDES","storiesBeyond":"Stories Beyond","theSummit":"the Summit.","theLandscapesPeopleMountainJourneysAnd":"The landscapes, people, mountain journeys and essential travel knowledge behind Pakistan's extraordinary adventures.","journalStories":"#journal-stories","exploreStories":"Explore Stories","travelEssentials":"/travel-essentials","travelEssentials2":"Travel Essentials","aJournalOfPlacesPeoplePossibilities":"A JOURNAL OF PLACES, PEOPLE & POSSIBILITIES","destinationsToInspire":"DESTINATIONS TO INSPIRE","exploreBy":"Explore by","destination":"Destination","theMountainJournal":"THE MOUNTAIN JOURNAL","someStoriesDeserve":"Some Stories Deserve","moreThanAPhotograph":"More Than a Photograph.","weAreDevelopingACollectionOf":"We are developing a collection of useful travel guides, destination insights and mountain stories. When a field report or personal account is published, it should be credited to a real contributor and supported by genuine experience.","aboutUs":"/about-us","discoverOurApproach":"Discover Our Approach","image21":"/images/adventure-types/indus-trekking.jpg","travelSmarter":"TRAVEL SMARTER","practicalGuides":"Practical Guides.","betterPrepared":"Better Prepared.","exploreResource":"Explore resource","ourEditorialCommitment":"OUR EDITORIAL COMMITMENT","helpfulHonest":"Helpful, Honest,","humanStories":"Human Stories.","draftTopicsAreVisibleAsEditorial":"Draft topics are visible as editorial previews, not passed off as finished articles. We publish real dates and author names only once content has been reviewed and approved.","turnInspirationIntoAnAdventure":"TURN INSPIRATION INTO AN ADVENTURE","yourNextStory":"Your Next Story","startsHere":"Starts Here.","tellUsThePlacesYouDream":"Tell us the places you dream of exploring, your dates and your preferred travel style.","journeysCustom":"/journeys/custom","planYourAdventure":"Plan Your Adventure","contact":"/contact","contactOurTeam":"Contact Our Team","theHunzaCollection":"The Hunza Collection","valleysCulture":"VALLEYS & CULTURE","image40":"/images/adventure-types/indus-tours.jpg","theSkarduCollection":"The Skardu Collection","lakesLandscapes":"LAKES & LANDSCAPES","image43":"/images/adventure-types/indus-tours.jpg","theKarakoramCollection":"The Karakoram Collection","mountainsGlaciers":"MOUNTAINS & GLACIERS","image46":"/images/adventure-types/indus-expeditions.jpg","theHimalayanCollection":"The Himalayan Collection","trailsAlpineMeadows":"TRAILS & ALPINE MEADOWS","image49":"/images/adventure-types/indus-trekking.jpg","visaEntry":"Visa & Entry","knowWhereToVerifyPakistanEntry":"Know where to verify Pakistan entry requirements and visa categories.","altitudeSafety":"Altitude & Safety","prepareForHigherElevationsAndUnderstand":"Prepare for higher elevations and understand the importance of acclimatization.","choosingAJourney":"Choosing a Journey","exploreDifferentTrekkingCulturalExpeditionAnd":"Explore different trekking, cultural, expedition and climbing experiences.","beforeYouBook":"Before You Book","understandWrittenQuotationsInclusionsCancellationTerms":"Understand written quotations, inclusions, cancellation terms and insurance."},"/images/indus-hero-photo.jpg"),getJournal()]);
const collections=[
  {name:copy("theHunzaCollection"),tag:copy("valleysCulture"),image:copy("image40"),href:'/journeys/hunza-valley-tour'},
  {name:copy("theSkarduCollection"),tag:copy("lakesLandscapes"),image:copy("image43"),href:'/journeys/skardu-valley-tour'},
  {name:copy("theKarakoramCollection"),tag:copy("mountainsGlaciers"),image:copy("image46"),href:'/trekking'},
  {name:copy("theHimalayanCollection"),tag:copy("trailsAlpineMeadows"),image:copy("image49"),href:'/trekking'}
];
const guides=[
  {icon:Globe2,title:copy("visaEntry"),description:copy("knowWhereToVerifyPakistanEntry"),href:'/travel-essentials'},
  {icon:MountainSnow,title:copy("altitudeSafety"),description:copy("prepareForHigherElevationsAndUnderstand"),href:'/travel-essentials'},
  {icon:Compass,title:copy("choosingAJourney"),description:copy("exploreDifferentTrekkingCulturalExpeditionAnd"),href:'/faq'},
  {icon:ShieldCheck,title:copy("beforeYouBook"),description:copy("understandWrittenQuotationsInclusionsCancellationTerms"),href:'/faq'}
];

return <><main id="main-content" className={styles.page}><PublicPageJsonLd path="/blogs" metadata={await generateMetadata()} type="CollectionPage"/>
  <section className={styles.hero} style={{backgroundImage:"linear-gradient(95deg,rgba(3,23,36,.94),rgba(3,23,36,.68) 58%,rgba(3,23,36,.25)),url('"+pageImage+"')"}}><div className={styles.wrap}>
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">{copy("home")}</Link><ChevronRight size={15}/><span>{copy("theIndusJournal")}</span></nav>
    <p className={styles.heroKicker}>{copy("theIndusJournalStoriesTravelGuides")}</p>
    <h1>{copy("storiesBeyond")}<br/><span>{copy("theSummit")}</span></h1>
    <p className={styles.heroDescription}>{copy("theLandscapesPeopleMountainJourneysAnd")}</p>
    <div className={styles.heroActions} data-indus-section-actions="true"><Link className={styles.primary} href={copy("journalStories")}>{copy("exploreStories")} <ArrowUpRight size={18}/></Link><Link className={styles.outline} href={copy("travelEssentials")}>{copy("travelEssentials2")} <ArrowUpRight size={18}/></Link></div>
    <div className={styles.heroFoot}><span className={styles.heroRule}/> {copy("aJournalOfPlacesPeoplePossibilities")}</div>
  </div></section>
  <JournalExplorer stories={stories}/>
  <section className={styles.collectionsArea} aria-labelledby="collections-heading" data-indus-clean-section="true"><div className={styles.wrap}>
    <header className={styles.sectionHeading}><div><p className={styles.eyebrow}>{copy("destinationsToInspire")}</p>
<h2 id="collections-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("exploreBy")} <span>{copy("destination")}</span></h2></div></header>
    <div className={styles.collections}>{collections.map(c=><Link key={c.name} href={c.href} className={styles.collection} style={{cursor:'pointer'}}><div style={{backgroundImage:`linear-gradient(180deg,rgba(3,24,36,.04),rgba(3,24,36,.89)),url('${c.image}')`}} className={styles.collectionPhoto}/><div className={styles.collectionText}><span>{c.tag}</span><h3>{c.name} <ArrowUpRight size={19}/></h3></div></Link>)}</div>
  </div></section>
  <section className={styles.darkStory} data-indus-clean-section="true"><div className={styles.wrap}><div className={styles.darkStoryGrid}><div className={styles.darkStoryText}><p className={styles.heroKicker}>{copy("theMountainJournal")}</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{copy("someStoriesDeserve")}<br/><span>{copy("moreThanAPhotograph")}</span></h2><p>{copy("weAreDevelopingACollectionOf")}</p><Link href={copy("aboutUs")} className={styles.primary} data-indus-section-cta="true">{copy("discoverOurApproach")} <ArrowUpRight size={17}/></Link></div><div className={styles.darkStoryPhoto} style={{backgroundImage:"linear-gradient(90deg,rgba(2,22,34,.12),rgba(2,22,34,.03)),url('"+copy("image21")+"')"}} role="img" aria-label="Mountain landscape in Pakistan"/></div></div></section>
  <section className={styles.section} aria-labelledby="guides-heading" data-indus-clean-section="true"><div className={styles.wrap}>
    <header className={styles.sectionHeading}><div><p className={styles.eyebrow}>{copy("travelSmarter")}</p>
<h2 id="guides-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("practicalGuides")} <span>{copy("betterPrepared")}</span></h2></div></header>
    <div className={styles.guidesGrid}>{guides.map(g=>{const Icon=g.icon;return <Link key={g.title} href={g.href} className={styles.guide}><span className={styles.guideIcon}><Icon size={25}/></span><h3>{g.title}</h3><p>{g.description}</p><span className={styles.guideLink}>{copy("exploreResource")} <ArrowUpRight size={16}/></span></Link>})}</div>
  </div></section>
  <section className={styles.journalNote}><div className={styles.wrap}><div className={styles.noteBox}><div><p className={styles.eyebrow}>{copy("ourEditorialCommitment")}</p><h2 data-indus-centered-title="true">{copy("helpfulHonest")} <span>{copy("humanStories")}</span></h2><p>{copy("draftTopicsAreVisibleAsEditorial")}</p></div><div className={styles.noteIcons}><BookOpen size={35}/><PenLine size={35}/><Camera size={35}/><Leaf size={35}/></div></div></div></section>
  <section className={styles.finalCta} data-indus-clean-section="true"><div className={styles.wrap}><div className={styles.ctaText}><p className={styles.heroKicker}>{copy("turnInspirationIntoAnAdventure")}</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{copy("yourNextStory")} <span>{copy("startsHere")}</span></h2><p>{copy("tellUsThePlacesYouDream")}</p><div className={styles.heroActions} data-indus-section-actions="true"><Link href={copy("journeysCustom")} className={styles.primary} data-indus-section-cta="true">{copy("planYourAdventure")} <ArrowUpRight size={18}/></Link><Link href={copy("contact")} className={styles.outline} data-indus-section-cta="true">{copy("contactOurTeam")} <ArrowUpRight size={18}/></Link></div></div></div></section>
</main></>}
