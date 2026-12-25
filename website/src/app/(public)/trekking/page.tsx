import CategoryJsonLd from '@/components/seo/CategoryJsonLd';
import {getPublishedCards} from "@/lib/cms/adventure-catalog";
import { editablePage } from "@/lib/cms/editable-page";
import { categoryHero } from "@/lib/cms/category-hero";
import {publishedMetadata} from "@/lib/indus-published";
import { DeferredDiv } from '@/components/performance/DeferredBackground';
import CategoryEditorial from '@/components/editorial/CategoryEditorial';
import type { Metadata } from "next";
import Link from '@/components/performance/NavigationLink';
import { ArrowUpRight, ChevronRight, Compass, Footprints, Mountain, ShieldCheck, Tent, MapPinned, CalendarDays, ClipboardList, Radio, HeartHandshake, Backpack } from "lucide-react";
import TrekExplorer from "@/components/trekking/TrekExplorer";
import styles from "./trekking.module.css";

const fallbackMetadata:Metadata={
  title: "Trekking in Pakistan | Karakoram & Himalayan Treks | Indus Trekking & Tour",
  description: "Explore K2 Base Camp, Fairy Meadows, Rakaposhi, Nangma Valley and other Pakistan trekking ideas. Compare terrain and preparation needs, then request a tailored itinerary.",
};
export async function generateMetadata():Promise<Metadata>{return publishedMetadata("seo/page/trekking",fallbackMetadata); }





export default async function TrekkingPage(){
 const [{copy,pageImage},hero,catalog]=await Promise.all([editablePage("trekking-content",{"chooseYourNextAdventure":"CHOOSE YOUR NEXT ADVENTURE","findYour":"Find Your","perfectTrek":"Perfect Trek","knowYourLevel":"KNOW YOUR LEVEL","chooseYour":"Choose Your","challenge":"Challenge","ourDifficultyGuideHelpsYouStart":"Our difficulty guide helps you start a conversation; actual suitability depends on the route, altitude, season and your preparation.","theSignatureKarakoramJourney":"THE SIGNATURE KARAKORAM JOURNEY","theRoadToK2":"THE ROAD TO K2","aJourneyTo":"A Journey to","k2BaseCamp":"K2 Base Camp","journeyTowardTheRenownedBaltoroGlacier":"Journey toward the renowned Baltoro Glacier and Concordia amid towering peaks. This remote high-altitude trek demands fitness, thoughtful acclimatization, realistic contingency planning and suitable insurance.","understandApproachRoutesAndWalkingConditions":"Understand approach routes and walking conditions","reviewAcclimatizationAndItineraryFlexibility":"Review acclimatization and itinerary flexibility","confirmPermitsGuidesAndEvacuationProvisions":"Confirm permits, guides and evacuation provisions","trekkingK2BaseCampTrek":"/trekking/k2-base-camp-trek","exploreK2BaseCamp":"Explore K2 Base Camp","beforeYouBook":"BEFORE YOU BOOK","whatTo":"What to","expectOnATrek":"Expect on a Trek","everyRouteIsDifferentTheseAre":"Every route is different. These are the details you should check in your written trip proposal.","planForTheConditions":"PLAN FOR THE CONDITIONS","trekking":"Trekking","seasons":"Seasons","conditionsTrailsAndRoadAccessDepend":"Conditions, trails and road access depend on altitude and the specific route. Always confirm your departure window.","preparedForTheMountains":"PREPARED FOR THE MOUNTAINS","safetyStarts":"Safety Starts","beforeDeparture":"Before Departure.","highAltitudeCanAffectAnyoneRegardless":"High altitude can affect anyone regardless of fitness. Discuss your route, acclimatization schedule, early descent decisions, guide arrangements, communication, rescue plans and insurance cover before committing to a trek. No mountain journey is risk-free.","faq":"/faq","readTrekkingFaqs":"Read Trekking FAQs","travelEssentials":"/travel-essentials","exploreTravelEssentials":"Explore Travel Essentials","theMountainsAreCalling":"THE MOUNTAINS ARE CALLING","momentsWorth":"Moments Worth","theJourney":"the Journey","illustrativeSitePhotographyReplaceWithApproved":"Illustrative site photography. Replace with approved, accurately captioned photographs from your own treks when available.","yourNextAdventureStartsHere":"YOUR NEXT ADVENTURE STARTS HERE","readyToExplore":"Ready to Explore","theMountains":"the Mountains?","tellUsTheRouteYouDream":"Tell us the route you dream about, your dates, group size and trekking experience. We'll help you prepare the right questions for a tailored proposal.","journeysCustom":"/journeys/custom","planYourTrek":"Plan Your Trek","contact":"/contact","contactOurTeam":"Contact Our Team","moderate":"Moderate","shorterMountainWalksUnevenTrailsAnd":"Shorter mountain walks; uneven trails and appropriate fitness still matter.","challenging":"Challenging","longerDaysSteeperPathsVariableFooting":"Longer days, steeper paths, variable footing and greater physical demands.","strenuous":"Strenuous","multiDayRemoteTrekkingWithSustained":"Multi-day remote trekking with sustained effort and potentially significant altitude.","technicalAdvanced":"Technical / Advanced","mayInvolveSnowIceRopesOr":"May involve snow, ice, ropes or a high pass requiring special experience.","whereYouStay":"Where you stay","campgroundsGuesthousesOrHotelsDependOn":"Campgrounds, guesthouses or hotels depend on the confirmed route and service plan.","whatSIncluded":"What's included","requestAWrittenBreakdownOfMeals":"Request a written breakdown of meals, accommodation, transport, staff, equipment and permits.","portersAndLuggage":"Porters and luggage","confirmPorterAvailabilityLuggageWeightLimits":"Confirm porter availability, luggage weight limits and any extra baggage fees.","routesAndPermits":"Routes and permits","someRemoteAndRestrictedRoutesRequire":"Some remote and restricted routes require permits or additional permissions.","communication":"Communication","signalAndChargingMayBeUnavailable":"Signal and charging may be unavailable for extended periods in the mountains.","emergencyPlanning":"Emergency planning","discussEvacuationArrangementsInsuranceCoverageAnd":"Discuss evacuation arrangements, insurance coverage and extra costs before departure.","spring":"Spring","marchMay":"March — May","considerSelectedLowerAltitudeAndValley":"Consider selected lower-altitude and valley hikes, subject to snow, weather and road access.","image69":"/images/adventure-types/indus-trekking.jpg","summer":"Summer","juneAugust":"June — August","aCommonPlanningPeriodForMany":"A common planning period for many remote high-altitude treks. Conditions are never guaranteed.","image73":"/images/adventure-types/indus-trekking.jpg","autumn":"Autumn","septemberNovember":"September — November","someValleyAndLowerAltitudeRoutes":"Some valley and lower-altitude routes can be attractive; temperatures and access vary.","image77":"/images/adventure-types/indus-tours.jpg"},""),categoryHero("trekking-hero"),getPublishedCards("trekking")]);
const difficulty = [
  { icon: Footprints, label: copy("moderate"), note: copy("shorterMountainWalksUnevenTrailsAnd") },
  { icon: Mountain, label: copy("challenging"), note: copy("longerDaysSteeperPathsVariableFooting") },
  { icon: Backpack, label: copy("strenuous"), note: copy("multiDayRemoteTrekkingWithSustained") },
  { icon: ShieldCheck, label: copy("technicalAdvanced"), note: copy("mayInvolveSnowIceRopesOr") },
];
const expectations = [
  { icon: Tent, label: copy("whereYouStay"), detail: copy("campgroundsGuesthousesOrHotelsDependOn") },
  { icon: ClipboardList, label: copy("whatSIncluded"), detail: copy("requestAWrittenBreakdownOfMeals") },
  { icon: Backpack, label: copy("portersAndLuggage"), detail: copy("confirmPorterAvailabilityLuggageWeightLimits") },
  { icon: MapPinned, label: copy("routesAndPermits"), detail: copy("someRemoteAndRestrictedRoutesRequire") },
  { icon: Radio, label: copy("communication"), detail: copy("signalAndChargingMayBeUnavailable") },
  { icon: HeartHandshake, label: copy("emergencyPlanning"), detail: copy("discussEvacuationArrangementsInsuranceCoverageAnd") },
];
const seasons = [
  { title: copy("spring"), period: copy("marchMay"), description: copy("considerSelectedLowerAltitudeAndValley"), image: copy("image69") },
  { title: copy("summer"), period: copy("juneAugust"), description: copy("aCommonPlanningPeriodForMany"), image: copy("image73") },
  { title: copy("autumn"), period: copy("septemberNovember"), description: copy("someValleyAndLowerAltitudeRoutes"), image: copy("image77") },
];

  return <><CategoryJsonLd path="/trekking" metadata={await generateMetadata()}/>

    <main id="main-content" className={styles.page}>
      <section className={styles.hero} style={{backgroundImage:"linear-gradient(90deg,rgba(5,26,39,.96) 0%,rgba(5,26,39,.82) 48%,rgba(5,26,39,.22) 100%),url('"+hero.image+"')"}}>
        <div className={styles.wrap}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><ChevronRight size={15}/><span>Trekking</span></nav>
          <p className={styles.eyebrowGold}>{hero.eyebrow}</p>
          <h1>{hero.heading} <span>{hero.highlight}</span></h1>
          <p className={styles.heroLead}>{hero.description}</p>
          <div className={styles.heroActions} data-indus-section-actions="true"><Link className={styles.primary} href={hero.link}>{hero.button} <ArrowUpRight size={18}/></Link><Link className={styles.outline} href={hero.secondaryLink}>{hero.secondaryButton} <ArrowUpRight size={18}/></Link></div>
          <p className={styles.heroFootnote}>{hero.note}</p>
        </div>
      </section>

      <section id="trek-explorer" className={styles.explorerSection} aria-labelledby="explorer-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.sectionHeading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("chooseYourNextAdventure")}</p>
<h2 id="explorer-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("findYour")} <span>{copy("perfectTrek")}</span></h2></header>
        <TrekExplorer catalog={catalog}/>
      </div></section>
<CategoryEditorial kind="trekking"/>


      <section className={styles.section} aria-labelledby="difficulty-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.sectionHeading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("knowYourLevel")}</p>
<h2 id="difficulty-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("chooseYour")} <span>{copy("challenge")}</span></h2><p>{copy("ourDifficultyGuideHelpsYouStart")}</p></header>
        <div className={styles.difficultyGrid}>{difficulty.map((d,i)=><article className={styles.difficultyCard} key={d.label}><div className={styles.difficultyIcon}><d.icon size={25} strokeWidth={1.9}/></div><span className={styles.difficultyNumber}>0{i+1}</span><h3>{d.label}</h3><p>{d.note}</p></article>)}</div>
      </div></section>

      <section className={styles.featureSection} data-indus-clean-section="true"><div className={styles.wrap}><div className={styles.featureGrid}>
        <div className={styles.featureImage} role="img" aria-label="Snowy mountain peaks and Karakoram trekking landscape"><span>{copy("theSignatureKarakoramJourney")}</span></div>
        <div className={styles.featureCopy}><p className={styles.eyebrow}>{copy("theRoadToK2")}</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{copy("aJourneyTo")} <span>{copy("k2BaseCamp")}</span></h2><p>{copy("journeyTowardTheRenownedBaltoroGlacier")}</p><ul><li>{copy("understandApproachRoutesAndWalkingConditions")}</li><li>{copy("reviewAcclimatizationAndItineraryFlexibility")}</li><li>{copy("confirmPermitsGuidesAndEvacuationProvisions")}</li></ul><Link href={copy("trekkingK2BaseCampTrek")} className={styles.primary}>{copy("exploreK2BaseCamp")} <ArrowUpRight size={18}/></Link></div>
      </div></div></section>

      <section className={styles.section} aria-labelledby="expect-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.sectionHeading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("beforeYouBook")}</p>
<h2 id="expect-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("whatTo")} <span>{copy("expectOnATrek")}</span></h2><p>{copy("everyRouteIsDifferentTheseAre")}</p></header>
        <div className={styles.expectGrid}>{expectations.map(item=><article className={styles.expectCard} key={item.label}><div className={styles.expectIcon}><item.icon size={23}/></div><div><h3>{item.label}</h3><p>{item.detail}</p></div></article>)}</div>
      </div></section>

      <section className={styles.seasonSection} aria-labelledby="season-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.sectionHeading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("planForTheConditions")}</p>
<h2 id="season-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("trekking")} <span>{copy("seasons")}</span></h2><p>{copy("conditionsTrailsAndRoadAccessDepend")}</p></header>
        <div className={styles.seasonGrid}>{seasons.map(s=><article className={styles.seasonCard} key={s.title}><DeferredDiv className={styles.seasonPhoto} data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+s.image+"')"} as React.CSSProperties}/><div className={styles.seasonBody}><span><CalendarDays size={15}/>{s.period}</span><h3>{s.title}</h3><p>{s.description}</p></div></article>)}</div>
      </div></section>

      <section className={styles.section} aria-labelledby="safety-heading" data-indus-clean-section="true"><div className={styles.wrap}><div className={styles.safetyBox}>
        <div className={styles.safetyIcon}><ShieldCheck size={34}/></div><div><p className={styles.eyebrowGold}>{copy("preparedForTheMountains")}</p>
<h2 id="safety-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("safetyStarts")} <span>{copy("beforeDeparture")}</span></h2><p>{copy("highAltitudeCanAffectAnyoneRegardless")}</p><div className={styles.safetyLinks}><Link href={copy("faq")}>{copy("readTrekkingFaqs")} <ArrowUpRight size={17}/></Link><Link href={copy("travelEssentials")} data-indus-section-cta="true">{copy("exploreTravelEssentials")} <ArrowUpRight size={17}/></Link></div></div>
      </div></div></section>

      <section className={styles.gallerySection} aria-labelledby="gallery-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.sectionHeading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("theMountainsAreCalling")}</p>
<h2 id="gallery-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("momentsWorth")} <span>{copy("theJourney")}</span></h2></header>
        <div className={styles.gallery}><div className={styles.galleryOne} role="img" aria-label="Karakoram trekking landscape"/><div className={styles.galleryTwo} role="img" aria-label="Mountain trails of northern Pakistan"/><div className={styles.galleryThree} role="img" aria-label="Himalayan mountain scenery"/></div>
        <p className={styles.galleryNote}>{copy("illustrativeSitePhotographyReplaceWithApproved")}</p>
      </div></section>

      <section className={styles.finalSection} data-indus-clean-section="true"><div className={styles.wrap}><div className={styles.finalBox}><Compass size={30}/><p className={styles.eyebrowGold}>{copy("yourNextAdventureStartsHere")}</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{copy("readyToExplore")} <span>{copy("theMountains")}</span></h2><p>{copy("tellUsTheRouteYouDream")}</p><div className={styles.heroActions} data-indus-section-actions="true"><Link href={copy("journeysCustom")} className={styles.primary}>{copy("planYourTrek")} <ArrowUpRight size={18}/></Link><Link href={copy("contact")} className={styles.outline} data-indus-section-cta="true">{copy("contactOurTeam")} <ArrowUpRight size={18}/></Link></div></div></div></section>
    </main>

  </>;
}
