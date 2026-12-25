import CategoryJsonLd from '@/components/seo/CategoryJsonLd';
import {getPublishedCards} from "@/lib/cms/adventure-catalog";
import { editablePage } from "@/lib/cms/editable-page";
import { categoryHero } from "@/lib/cms/category-hero";
import {publishedMetadata} from "@/lib/indus-published";
import { DeferredLink, DeferredAnchor, DeferredDiv } from '@/components/performance/DeferredBackground';
import CategoryEditorial from '@/components/editorial/CategoryEditorial';
import type { Metadata } from "next";
import Link from '@/components/performance/NavigationLink';
import { ArrowUpRight, ChevronRight, MountainSnow, Tent, ClipboardCheck, Truck, RadioTower, Users, FileCheck2, ShieldCheck, HeartPulse, MapPinned, AlertTriangle, ExternalLink } from "lucide-react";
import ExpeditionExplorer from "@/components/expeditions/ExpeditionExplorer";
import styles from "./expeditions.module.css";

const fallbackMetadata:Metadata={
  title: "Mountaineering Expeditions in Pakistan | Indus Trekking & Tour",
  description: "Explore K2, Broad Peak, Gasherbrum, Spantik and other mountaineering expedition objectives in Pakistan. Compare peaks, examine preparation topics and enquire for a written proposal.",
};
export async function generateMetadata():Promise<Metadata>{return publishedMetadata("seo/page/expeditions",fallbackMetadata); }





export default async function ExpeditionsPage(){
 const [{copy,pageImage},hero,catalog]=await Promise.all([editablePage("expeditions-content",{"findYourMountain":"FIND YOUR MOUNTAIN","findYour":"Find Your","nextExpedition":"Next Expedition","chooseYourElevation":"CHOOSE YOUR ELEVATION","below6000mPeaks":"Below 6,000m Peaks","below6000mLabel":"LOWER ALTITUDE","below6000mDescription":"Route-specific climbing objectives at lower elevations","below6000mAction":"Discuss an objective","below6000mLink":"/journeys/custom","below6000mImage":"/images/adventure-types/indus-climbing.jpg","exploreBy":"Explore by","peakClass":"Peak Class","elevationIsOnlyOneFactorA":"Elevation is only one factor. A lower mountain can require greater technical skill than a taller one.","journeysCustom":"/journeys/custom","image9":"/images/adventure-types/indus-climbing.jpg","01Mountaineering":"01 / MOUNTAINEERING","6000mPeaks":"6,000m Peaks","differentTechnicalChallengesAndLearningObjectives":"Different technical challenges and learning objectives","requestACustomObjective":"Request a custom objective","expeditionSearch":"#expedition-search","image15":"/images/adventure-types/indus-expeditions.jpg","02HighAltitude":"02 / HIGH ALTITUDE","7000mPeaks":"7,000m Peaks","seriousObjectivesRequiringEstablishedSkills":"Serious objectives requiring established skills","exploreObjectives":"Explore objectives","expeditionSearch2":"#expedition-search","image21":"/images/adventure-types/indus-trekking.jpg","03ExtremeAltitude":"03 / EXTREME ALTITUDE","8000mPeaks":"8,000m Peaks","extremeAltitudeComplexityAndExposure":"Extreme altitude, complexity and exposure","exploreObjectives2":"Explore objectives","beforeYouCommit":"BEFORE YOU COMMIT","understand":"Understand","expeditionSupport":"Expedition Support","useTheseSixAreasToCompare":"Use these six areas to compare expedition proposals. Ask what is actually included in the services offered to you.","theExamplesAboveArePlanningTopics":"The examples above are planning topics, not claims that Indus currently provides every listed service.","image31":"/images/adventure-types/indus-climbing.jpg","preparationMakesADifference":"PREPARATION MAKES A DIFFERENCE","highAltitudeReadiness":"HIGH-ALTITUDE READINESS","respectTheMountain":"Respect the Mountain.","prepareForTheRisks":"Prepare for the Risks.","mountaineeringCanInvolveLifeThreateningAltitude":"Mountaineering can involve life-threatening altitude illness, severe weather, technical hazards and limited rescue access. A responsible enquiry should establish the proposed acclimatization strategy, technical prerequisites, communication arrangements and evacuation limitations.","routeSpecificFitnessAndClimbingSkill":"Route-specific fitness and climbing skill requirements","acclimatizationDescentTriggersAndWeatherDecisions":"Acclimatization, descent triggers and weather decisions","appropriateInsuranceEvacuationLimitsAndFinancial":"Appropriate insurance, evacuation limits and financial responsibilities","permitsRestrictedAreasAndApprovedRoutes":"Permits, restricted areas and approved routes","cdcHighAltitudeGuidance":"CDC high-altitude guidance","faq":"/faq","readOurTravelFaq":"Read our travel FAQ","yourClimbingObjective":"YOUR CLIMBING OBJECTIVE","fromFirstEnquiry":"From First Enquiry","toExpeditionPlanning":"to Expedition Planning","aPracticalFrameworkForUnderstandingThe":"A practical framework for understanding the steps before departure. Specific arrangements depend on the agreed proposal.","theKarakoram":"THE KARAKORAM","whereAmbition":"Where Ambition","meetsAltitude":"Meets Altitude","scenicImageryOfNorthernPakistanReplace":"Scenic imagery of northern Pakistan. Replace these category photographs with verified expedition and team photographs when available.","image52":"/images/adventure-types/indus-expeditions.jpg","image53":"/images/adventure-types/indus-climbing.jpg","image54":"/images/adventure-types/indus-trekking.jpg","questionsWorthAsking":"QUESTIONS WORTH ASKING","expedition":"Expedition","essentials":"Essentials","importantDetailsToClarifyBeforeYou":"Important details to clarify before you transfer a deposit or commit to a climbing itinerary.","moreOnVisasInsurancePaymentsAnd":"More on visas, insurance, payments and trekking:","faq2":"/faq","exploreTheCompleteFaq":"Explore the complete FAQ","yourMountainYourObjective":"YOUR MOUNTAIN. YOUR OBJECTIVE.","everyGreatExpedition":"Every Great Expedition","startsWithAPlan":"Starts With a Plan.","shareYourChosenPeakTargetSeason":"Share your chosen peak, target season, climbing background and group size. Request the specific route information and expedition services you need.","journeysCustom2":"/journeys/custom","planYourExpedition":"Plan Your Expedition","contact":"/contact","contactOurTeam":"Contact Our Team","planningDocumentation":"Planning & documentation","discussObjectivesTravelDocumentsRouteRequirements":"Discuss objectives, travel documents, route requirements, permit responsibilities and the proposed schedule.","baseCampLogistics":"Base camp logistics","confirmTheExactCampingFoodEquipment":"Confirm the exact camping, food, equipment, staff and operational arrangements included in your quotation.","climbingTeam":"Climbing team","askWhichStaffRolesGuideQualifications":"Ask which staff roles, guide qualifications, experience and support ratios will apply to your expedition.","transportPorterage":"Transport & porterage","reviewAirportTransfersRoadTransportTrek":"Review airport transfers, road transport, trek-in support, load allowances and extra costs.","communications":"Communications","checkWhichCommunicationSystemsAreAvailable":"Check which communication systems are available at base camp and higher on the mountain.","detailedQuotation":"Detailed quotation","obtainAnItemizedWrittenBreakdownCovering":"Obtain an itemized written breakdown covering inclusions, exclusions, payments and contingency costs.","discussYourObjective":"Discuss your objective","tellUsYourChosenMountainPreferred":"Tell us your chosen mountain, preferred route, team size, target dates and previous climbing experience.","reviewTheWrittenProposal":"Review the written proposal","examineTheItinerarySupportLevelResponsibilities":"Examine the itinerary, support level, responsibilities, proposed services, pricing and contractual terms.","prepareYourDocumentation":"Prepare your documentation","checkPassportVisaCategoryPermitsInsurance":"Check passport, visa category, permits, insurance and any health or entry requirements.","planTrainingAndEquipment":"Plan training and equipment","reviewClimbingSkillsAcclimatizationPersonalGear":"Review climbing skills, acclimatization, personal gear and any equipment availability.","proceedUnderMountainConditions":"Proceed under mountain conditions","operationalAndSummitDecisionsMustAccount":"Operational and summit decisions must account for weather, terrain, team condition and safety.","whatPreviousClimbingExperienceDoI":"What previous climbing experience do I need?","requirementsVaryByMountainAndRoute":"Requirements vary by mountain and route. Ask for a route-specific assessment of technical skills, altitude exposure and prior expedition experience before booking.","whatIsTheDifferenceBetweenLogistics":"What is the difference between logistics-only and fully supported expeditions?","logisticsOnlyPackagesMayCoverApproach":"Logistics-only packages may cover approach transport and base-camp services, while a supported proposal may include additional climbing staff and resources. Never assume services are included without a written breakdown.","areOxygenHighAltitudePortersOr":"Are oxygen, high-altitude porters or fixed ropes included?","theseAreExpeditionAndRouteDependent":"These are expedition- and route-dependent arrangements. Confirm availability, quantity, responsibilities, prices and exclusions in the quotation.","whoArrangesPermitsAndEvacuationInsurance":"Who arranges permits and evacuation insurance?","applicablePermissionsAndInsuranceMustBe":"Applicable permissions and insurance must be confirmed for the actual peak, route, altitude and activity. Clarify who applies for permits and who carries the financial responsibility for evacuation.","whatHappensIfBadWeatherStops":"What happens if bad weather stops the summit attempt?","weatherAndTeamSafetyCanPrevent":"Weather and team safety can prevent a summit attempt. Ask about contingency days, itinerary changes, costs and cancellation or refund terms before paying.","howAreEmergenciesAndAltitudeIllness":"How are emergencies and altitude illness managed?","requestADocumentedCommunicationDescentAnd":"Request a documented communication, descent and emergency plan. Rescue access can be delayed or unavailable and high-altitude travel carries serious risk."},""),categoryHero("expeditions-hero"),getPublishedCards("expeditions")]);
const support = [
  { icon: ClipboardCheck, title: copy("planningDocumentation"), text: copy("discussObjectivesTravelDocumentsRouteRequirements") },
  { icon: Tent, title: copy("baseCampLogistics"), text: copy("confirmTheExactCampingFoodEquipment") },
  { icon: Users, title: copy("climbingTeam"), text: copy("askWhichStaffRolesGuideQualifications") },
  { icon: Truck, title: copy("transportPorterage"), text: copy("reviewAirportTransfersRoadTransportTrek") },
  { icon: RadioTower, title: copy("communications"), text: copy("checkWhichCommunicationSystemsAreAvailable") },
  { icon: FileCheck2, title: copy("detailedQuotation"), text: copy("obtainAnItemizedWrittenBreakdownCovering") },
];
const steps = [
  [copy("discussYourObjective"), copy("tellUsYourChosenMountainPreferred")],
  [copy("reviewTheWrittenProposal"), copy("examineTheItinerarySupportLevelResponsibilities")],
  [copy("prepareYourDocumentation"), copy("checkPassportVisaCategoryPermitsInsurance")],
  [copy("planTrainingAndEquipment"), copy("reviewClimbingSkillsAcclimatizationPersonalGear")],
  [copy("proceedUnderMountainConditions"), copy("operationalAndSummitDecisionsMustAccount")],
];
const questions = [
  [copy("whatPreviousClimbingExperienceDoI"), copy("requirementsVaryByMountainAndRoute")],
  [copy("whatIsTheDifferenceBetweenLogistics"), copy("logisticsOnlyPackagesMayCoverApproach")],
  [copy("areOxygenHighAltitudePortersOr"), copy("theseAreExpeditionAndRouteDependent")],
  [copy("whoArrangesPermitsAndEvacuationInsurance"), copy("applicablePermissionsAndInsuranceMustBe")],
  [copy("whatHappensIfBadWeatherStops"), copy("weatherAndTeamSafetyCanPrevent")],
  [copy("howAreEmergenciesAndAltitudeIllness"), copy("requestADocumentedCommunicationDescentAnd")],
];

  return <><CategoryJsonLd path="/expeditions" metadata={await generateMetadata()}/>

    <main id="main-content" className={styles.page}>
      <section className={styles.hero} style={{backgroundImage:"linear-gradient(90deg,rgba(5,25,38,.97),rgba(5,25,38,.78) 52%,rgba(5,25,38,.30)),url('"+hero.image+"')"}}>
        <div className={styles.wrap}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={15}/><span>Expeditions</span></nav>
          <p className={styles.gold}>{hero.eyebrow}</p>
          <h1>{hero.heading} <span>{hero.highlight}</span></h1>
          <p className={styles.heroLead}>{hero.description}</p>
          <div className={styles.heroButtons} data-indus-section-actions="true"><Link className={styles.primary} href={hero.link}>{hero.button} <ArrowUpRight size={17}/></Link><Link className={styles.ghost} href={hero.secondaryLink} data-indus-section-cta="true">{hero.secondaryButton} <ArrowUpRight size={17}/></Link></div>
          <p className={styles.heroNote}>{hero.note}</p>
        </div>
      </section>

      <section id="expedition-search" className={styles.searchSection} aria-labelledby="search-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("findYourMountain")}</p>
<h2 id="search-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("findYour")} <span>{copy("nextExpedition")}</span></h2></header>
        <ExpeditionExplorer catalog={catalog}/>
      </div></section>
<CategoryEditorial kind="expeditions"/>


      <section className={styles.section} aria-labelledby="categories-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("chooseYourElevation")}</p>
<h2 id="categories-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("exploreBy")} <span>{copy("peakClass")}</span></h2><p>{copy("elevationIsOnlyOneFactorA")}</p></header>
        <div className={styles.classGrid}>
          <DeferredLink href={copy("below6000mLink")} className={styles.classCard} data-indus-deferred-bg="true" style={{...({"--indus-deferred-bg":"linear-gradient(0deg,rgba(3,22,33,.9),transparent 76%),url('"+copy("below6000mImage")+"')"} as React.CSSProperties),cursor:'pointer'}}><span>{copy("below6000mLabel")}</span><h3>{copy("below6000mPeaks")}</h3><p>{copy("below6000mDescription")}</p><span className={styles.classAction}>{copy("below6000mAction")} <ArrowUpRight size={17}/></span></DeferredLink>
          <DeferredLink href={copy("journeysCustom")} className={styles.classCard} data-indus-deferred-bg="true" style={{...({"--indus-deferred-bg":"linear-gradient(0deg,rgba(3,22,33,.9),transparent 76%),url('"+copy("image9")+"')"} as React.CSSProperties),cursor:'pointer'}}><span>{copy("01Mountaineering")}</span><h3>{copy("6000mPeaks")}</h3><p>{copy("differentTechnicalChallengesAndLearningObjectives")}</p><span className={styles.classAction}>{copy("requestACustomObjective")} <ArrowUpRight size={17}/></span></DeferredLink>
          <DeferredAnchor href={copy("expeditionSearch")} className={styles.classCard} data-indus-deferred-bg="true" style={{...({"--indus-deferred-bg":"linear-gradient(0deg,rgba(3,22,33,.9),transparent 76%),url('"+copy("image15")+"')"} as React.CSSProperties),cursor:'pointer'}}><span>{copy("02HighAltitude")}</span><h3>{copy("7000mPeaks")}</h3><p>{copy("seriousObjectivesRequiringEstablishedSkills")}</p><span className={styles.classAction}>{copy("exploreObjectives")} <ArrowUpRight size={17}/></span></DeferredAnchor>
          <DeferredAnchor href={copy("expeditionSearch2")} className={styles.classCard} data-indus-deferred-bg="true" style={{...({"--indus-deferred-bg":"linear-gradient(0deg,rgba(3,22,33,.9),transparent 76%),url('"+copy("image21")+"')"} as React.CSSProperties),cursor:'pointer'}}><span>{copy("03ExtremeAltitude")}</span><h3>{copy("8000mPeaks")}</h3><p>{copy("extremeAltitudeComplexityAndExposure")}</p><span className={styles.classAction}>{copy("exploreObjectives2")} <ArrowUpRight size={17}/></span></DeferredAnchor>
        </div>
      </div></section>

      <section className={styles.darkSection} aria-labelledby="support-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.gold}>{copy("beforeYouCommit")}</p>
<h2 id="support-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("understand")} <span>{copy("expeditionSupport")}</span></h2><p>{copy("useTheseSixAreasToCompare")}</p></header>
        <div className={styles.supportGrid}>{support.map((item)=><article key={item.title} className={styles.supportCard}><div className={styles.iconCircle}><item.icon size={24}/></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        <p className={styles.darkNotice}><AlertTriangle size={18}/> {copy("theExamplesAboveArePlanningTopics")}</p>
      </div></section>

      <section className={styles.section} aria-labelledby="safety-heading" data-indus-clean-section="true"><div className={styles.wrap}><div className={styles.safetyGrid}>
        <DeferredDiv className={styles.safetyPhoto} role="img" aria-label="Mountain expedition terrain in Pakistan" data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+copy("image31")+"')"} as React.CSSProperties}><span>{copy("preparationMakesADifference")}</span></DeferredDiv>
        <div className={styles.safetyCopy}><p className={styles.eyebrow}>{copy("highAltitudeReadiness")}</p>
<h2 id="safety-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("respectTheMountain")} <span>{copy("prepareForTheRisks")}</span></h2><p>{copy("mountaineeringCanInvolveLifeThreateningAltitude")}</p>
          <ul><li><HeartPulse size={18}/> {copy("routeSpecificFitnessAndClimbingSkill")}</li><li><MountainSnow size={18}/> {copy("acclimatizationDescentTriggersAndWeatherDecisions")}</li><li><ShieldCheck size={18}/> {copy("appropriateInsuranceEvacuationLimitsAndFinancial")}</li><li><MapPinned size={18}/> {copy("permitsRestrictedAreasAndApprovedRoutes")}</li></ul>
          <div className={styles.resourceLinks} data-indus-section-actions="true"><a href="https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html" target="_blank" rel="noopener noreferrer">{copy("cdcHighAltitudeGuidance")} <ExternalLink size={15}/></a><Link href={copy("faq")}>{copy("readOurTravelFaq")} <ArrowUpRight size={16}/></Link></div>
        </div>
      </div></div></section>

      <section className={styles.softSection} aria-labelledby="process-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("yourClimbingObjective")}</p>
<h2 id="process-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("fromFirstEnquiry")} <span>{copy("toExpeditionPlanning")}</span></h2><p>{copy("aPracticalFrameworkForUnderstandingThe")}</p></header>
        <ol className={styles.process}>{steps.map(([title,text],i)=><li key={title}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
      </div></section>

      <section className={styles.section} aria-labelledby="gallery-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("theKarakoram")}</p>
<h2 id="gallery-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("whereAmbition")} <span>{copy("meetsAltitude")}</span></h2><p>{copy("scenicImageryOfNorthernPakistanReplace")}</p></header>
        <div className={styles.gallery}><DeferredDiv data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+copy("image52")+"')"} as React.CSSProperties} role="img" aria-label="Karakoram mountain peaks"/><DeferredDiv data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+copy("image53")+"')"} as React.CSSProperties} role="img" aria-label="Climbing region mountain landscape"/><DeferredDiv data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+copy("image54")+"')"} as React.CSSProperties} role="img" aria-label="Northern Pakistan mountain landscape"/></div>
      </div></section>

      <section className={styles.faqSection} aria-labelledby="exp-faq-heading" data-indus-clean-section="true"><div className={styles.wrap}>
        <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("questionsWorthAsking")}</p>
<h2 id="exp-faq-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("expedition")} <span>{copy("essentials")}</span></h2><p>{copy("importantDetailsToClarifyBeforeYou")}</p></header>
        <div className={styles.faqList}>{questions.map(([q,a])=><details key={q} className={styles.faqItem}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
        <p className={styles.faqMore}>{copy("moreOnVisasInsurancePaymentsAnd")} <Link href={copy("faq2")} data-indus-section-cta="true">{copy("exploreTheCompleteFaq")} <ArrowUpRight size={16}/></Link></p>
      </div></section>

      <section className={styles.ctaSection} data-indus-clean-section="true"><div className={styles.wrap}><div className={styles.cta}>
        <div><p className={styles.gold}>{copy("yourMountainYourObjective")}</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{copy("everyGreatExpedition")} <span>{copy("startsWithAPlan")}</span></h2><p>{copy("shareYourChosenPeakTargetSeason")}</p></div>
        <div className={styles.ctaButtons} data-indus-section-actions="true"><Link href={copy("journeysCustom2")} className={styles.primary} data-indus-section-cta="true">{copy("planYourExpedition")} <ArrowUpRight size={18}/></Link><Link href={copy("contact")} className={styles.ghost} data-indus-section-cta="true">{copy("contactOurTeam")} <ArrowUpRight size={18}/></Link></div>
      </div></div></section>
    </main>

  </>;
}
