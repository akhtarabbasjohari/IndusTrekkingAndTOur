import CategoryJsonLd from '@/components/seo/CategoryJsonLd';
import {getPublishedCards} from "@/lib/cms/adventure-catalog";
import { editablePage } from "@/lib/cms/editable-page";
import { categoryHero } from "@/lib/cms/category-hero";
import {publishedMetadata} from "@/lib/indus-published";
import { DeferredAnchor, DeferredDiv } from '@/components/performance/DeferredBackground';
import CategoryEditorial from '@/components/editorial/CategoryEditorial';
import type { Metadata } from "next";
import Link from '@/components/performance/NavigationLink';
import { ArrowUpRight, ChevronRight, Mountain, ShieldCheck, Tent, ClipboardCheck, Backpack, Users, RadioTower, AlertTriangle, ExternalLink, Map, Clock3 } from "lucide-react";
import ClimbingExplorer from "@/components/climbing/ClimbingExplorer";
import styles from "./climbing.module.css";

export async function generateMetadata():Promise<Metadata>{return publishedMetadata("seo/page/climbing", {title:"Technical Climbing in Pakistan | Indus Trekking & Tour",description:"Explore Trango Towers, Shipton Spire, Amin Brakk and Karakoram climbing objectives. Compare styles, understand preparation and request a detailed climbing proposal."});}





export default async function ClimbingPage(){
 const [{copy,pageImage},hero,catalog]=await Promise.all([editablePage("climbing-content",{"findYourClimb":"FIND YOUR CLIMB","discoverYour":"Discover Your","nextClimbingObjective":"Next Climbing Objective","climbYourWay":"CLIMB YOUR WAY","explore":"Explore","climbingStyles":"Climbing Styles","technicalGradeAndCommitmentDependOn":"Technical grade and commitment depend on the individual route. Style alone does not determine difficulty.","findClimb":"#find-climb","climbing":"/ CLIMBING","exploreClimbingObjectives":"Explore climbing objectives","skillsBeforeTheSummit":"SKILLS BEFORE THE SUMMIT","knowYourSkills":"Know Your Skills.","chooseYourChallenge":"Choose Your Challenge.","experienceExpectationsBelowAreBroadLearning":"Experience expectations below are broad learning categories, never a substitute for a route-specific assessment.","intermediate":"Intermediate","outdoorClimbingExperienceSoundBelaySkills":"Outdoor climbing experience, sound belay skills and initial multi-pitch proficiency. Not an automatic qualification for remote routes.","advanced":"Advanced","demonstratedMultiPitchSystemsRappellingAnchor":"Demonstrated multi-pitch systems, rappelling, anchor skills, exposed terrain and retreat planning.","expertTechnical":"Expert / technical","independentBigWallOrDemandingAlpine":"Independent big-wall or demanding alpine systems, remote-route judgment and appropriate rescue skills.","aClimberSSelfReportedExperience":"A climber's self-reported experience level does not certify them as suitable for any particular climb.","clarityBeforeCommitment":"CLARITY BEFORE COMMITMENT","climbingSupport":"Climbing Support","logistics":"& Logistics","theseAreTopicsToConfirmIn":"These are topics to confirm in a proposal, not a list of services automatically included in an Indus booking.","image26":"/images/adventure-types/indus-climbing.jpg","technicalPreparationMatters":"TECHNICAL PREPARATION MATTERS","preparedFor":"Prepared for","everyPitch":"Every Pitch.","askAboutRockfallSteepTerrainRoute":"Ask about rockfall, steep terrain, route retreat, mountain weather, altitude and the limitations of rescue in remote terrain. Clarify who makes operational decisions and how communication works.","checkTheCurrentPermitRequirementsFor":"Check the current permit requirements for your intended objective. Make sure your insurance expressly covers the technical climbing activities and altitude you plan.","faq":"/faq","visitOurTravelFaq":"Visit our travel FAQ","gbTourismDepartment":"GB Tourism Department","fromIdeaToItinerary":"FROM IDEA TO ITINERARY","yourClimbing":"Your Climbing","planningProcess":"Planning Process","theVerticalWorld":"THE VERTICAL WORLD","aGlimpseOf":"A Glimpse of","theKarakoram":"the Karakoram","visualReferencesFromYourExistingWebsite":"Visual references from your existing website photography; replace with actual route and team images when available.","image42":"/images/adventure-types/indus-climbing.jpg","image43":"/images/adventure-types/indus-expeditions.jpg","image44":"/images/adventure-types/indus-trekking.jpg","beforeYouClimb":"BEFORE YOU CLIMB","climbing2":"Climbing","questionsAnswered":"Questions Answered","seeMoreInformationOnOur":"See more information on our","faq2":"/faq","frequentlyAskedQuestionsPage":"Frequently Asked Questions page","yourNextVerticalAdventure":"YOUR NEXT VERTICAL ADVENTURE","theNextGreatClimb":"The Next Great Climb","beginsWithAPlan":"Begins With a Plan.","shareYourClimbingObjectivePastExperience":"Share your climbing objective, past experience, proposed dates and group size to request a tailored written response.","journeysCustom":"/journeys/custom","planYourClimb":"Plan Your Climb","contact":"/contact","contactOurTeam":"Contact Our Team","rockMultiPitch":"Rock & multi-pitch","graniteLinesWhereRopeSystemsAnchors":"Granite lines where rope systems, anchors, route finding and protection placement can matter.","image61":"/images/adventure-types/indus-climbing.jpg","bigWallClimbing":"Big-wall climbing","extendedSteepRoutesRequiringAdvancedRope":"Extended steep routes requiring advanced rope techniques and logistical preparation.","image64":"/images/adventure-types/indus-expeditions.jpg","alpineClimbing":"Alpine climbing","remoteMountainObjectivesCombiningRouteFinding":"Remote mountain objectives combining route finding, altitude and changing conditions.","image67":"/images/adventure-types/indus-trekking.jpg","iceMixedTerrain":"Ice & mixed terrain","technicalObjectivesWithPotentiallyComplexSnow":"Technical objectives with potentially complex snow, ice and rock conditions.","image70":"/images/adventure-types/indus-expeditions.jpg","approachRoutePlanning":"Approach & route planning","discussTheIntendedObjectiveAccessApproach":"Discuss the intended objective, access, approach trek, realistic timing and route-specific conditions.","campLogistics":"Camp & logistics","clarifyAccommodationMealsBaseCampServices":"Clarify accommodation, meals, base-camp services and what is actually included in writing.","permitsDocumentation":"Permits & documentation","establishTheRequiredPermissionsVisaCategory":"Establish the required permissions, visa category and who is responsible for applications.","equipmentFreight":"Equipment & freight","confirmPersonalGearListsLoadLimits":"Confirm personal gear lists, load limits and whether any shared equipment is provided.","climbingTeam":"Climbing team","clarifyWhetherServicesAreLogisticsOnly":"Clarify whether services are logistics-only or include guides, and request verified qualifications.","emergencyPreparedness":"Emergency preparedness","discussCommunicationsRetreatOptionsInsuranceAnd":"Discuss communications, retreat options, insurance and the limitations of rescue access.","identifyYourClimbingObjective":"Identify your climbing objective","selectAnAreaOrSpecificRoute":"Select an area or specific route and share your expected climbing style.","shareYourClimbingBackground":"Share your climbing background","provideRelevantOutdoorClimbingAlpineAnd":"Provide relevant outdoor climbing, alpine and expedition experience, dates and group size.","reviewConditionsAndLogistics":"Review conditions and logistics","discussApproachPermitsEquipmentWeatherRisk":"Discuss approach, permits, equipment, weather, risk and staffing arrangements.","confirmAWrittenProposal":"Confirm a written proposal","reviewExactlyWhichServicesPaymentTerms":"Review exactly which services, payment terms, responsibilities and contingencies apply.","prepareAndTravelResponsibly":"Prepare and travel responsibly","finalizePersonalEquipmentRelevantInsuranceAnd":"Finalize personal equipment, relevant insurance and a route-specific climbing plan.","whatClimbingExperienceDoINeed":"What climbing experience do I need?","thatDependsOnTheSpecificRoute":"That depends on the specific route, not simply the mountain. Technical granite, big-wall and mixed routes can demand very different prior skills. Ask for a route-specific suitability discussion.","doYouSupplyClimbingGuidesOr":"Do you supply climbing guides or only logistics?","differentServiceLevelsMayBePossible":"Different service levels may be possible. Ask for a written statement of whether qualified guides, approach staff, base-camp support or other services are included. Do not assume guided climbing is included.","areClimbingRopesAndTechnicalEquipment":"Are climbing ropes and technical equipment included?","equipmentAvailabilityAndResponsibilityMustBe":"Equipment availability and responsibility must be agreed in writing, including condition, quantities, transport and any hire costs.","whatPermitsWillMyClimbingRoute":"What permits will my climbing route require?","permissionsDependOnTheObjectiveArea":"Permissions depend on the objective, area and activity. Check current requirements with the appropriate Pakistani authorities and confirm application responsibilities well in advance.","whatHappensIfWeatherPreventsThe":"What happens if weather prevents the climb?","weatherRouteConditionsAndTeamSafety":"Weather, route conditions and team safety can prevent a summit or route attempt. Ask about contingency days, extra expenses and cancellation terms before booking.","whatRescueAndInsuranceArrangementsApply":"What rescue and insurance arrangements apply?","appropriateClimbingSpecificInsuranceAndA":"Appropriate climbing-specific insurance and a documented emergency plan are important. Evacuation in remote mountain terrain may be delayed or impossible; discuss the actual arrangements and exclusions before departure."},""),categoryHero("climbing-hero"),getPublishedCards("climbing")]);
const stylesOfClimbing=[
 {title:copy("rockMultiPitch"),text:copy("graniteLinesWhereRopeSystemsAnchors"),image:copy("image61"),filter:"Rock / multi-pitch"},
 {title:copy("bigWallClimbing"),text:copy("extendedSteepRoutesRequiringAdvancedRope"),image:copy("image64"),filter:"Big wall"},
 {title:copy("alpineClimbing"),text:copy("remoteMountainObjectivesCombiningRouteFinding"),image:copy("image67"),filter:"Alpine"},
 {title:copy("iceMixedTerrain"),text:copy("technicalObjectivesWithPotentiallyComplexSnow"),image:copy("image70"),filter:"Mixed / ice"},
];
const support=[
 {icon:Map,title:copy("approachRoutePlanning"),text:copy("discussTheIntendedObjectiveAccessApproach")},
 {icon:Tent,title:copy("campLogistics"),text:copy("clarifyAccommodationMealsBaseCampServices")},
 {icon:ClipboardCheck,title:copy("permitsDocumentation"),text:copy("establishTheRequiredPermissionsVisaCategory")},
 {icon:Backpack,title:copy("equipmentFreight"),text:copy("confirmPersonalGearListsLoadLimits")},
 {icon:Users,title:copy("climbingTeam"),text:copy("clarifyWhetherServicesAreLogisticsOnly")},
 {icon:RadioTower,title:copy("emergencyPreparedness"),text:copy("discussCommunicationsRetreatOptionsInsuranceAnd")},
];
const steps=[
 [copy("identifyYourClimbingObjective"),copy("selectAnAreaOrSpecificRoute")],
 [copy("shareYourClimbingBackground"),copy("provideRelevantOutdoorClimbingAlpineAnd")],
 [copy("reviewConditionsAndLogistics"),copy("discussApproachPermitsEquipmentWeatherRisk")],
 [copy("confirmAWrittenProposal"),copy("reviewExactlyWhichServicesPaymentTerms")],
 [copy("prepareAndTravelResponsibly"),copy("finalizePersonalEquipmentRelevantInsuranceAnd")],
];
const faqs=[
 [copy("whatClimbingExperienceDoINeed"),copy("thatDependsOnTheSpecificRoute")],
 [copy("doYouSupplyClimbingGuidesOr"),copy("differentServiceLevelsMayBePossible")],
 [copy("areClimbingRopesAndTechnicalEquipment"),copy("equipmentAvailabilityAndResponsibilityMustBe")],
 [copy("whatPermitsWillMyClimbingRoute"),copy("permissionsDependOnTheObjectiveArea")],
 [copy("whatHappensIfWeatherPreventsThe"),copy("weatherRouteConditionsAndTeamSafety")],
 [copy("whatRescueAndInsuranceArrangementsApply"),copy("appropriateClimbingSpecificInsuranceAndA")],
];
 return <><CategoryJsonLd path="/climbing" metadata={await generateMetadata()}/>

 <main id="main-content" className={styles.page}>
  <section className={styles.hero} style={{backgroundImage:"linear-gradient(90deg,rgba(4,25,38,.96),rgba(4,25,38,.78) 54%,rgba(4,25,38,.24)),url('"+hero.image+"')"}}><div className={styles.wrap}>
   <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={15}/><span>Climbing</span></nav>
   <p className={styles.gold}>{hero.eyebrow}</p><h1>{hero.heading} <span>{hero.highlight}</span></h1>
   <p className={styles.heroLead}>{hero.description}</p>
   <div className={styles.heroButtons} data-indus-section-actions="true"><Link href={hero.link} className={styles.primary}>{hero.button} <ArrowUpRight size={17}/></Link><Link href={hero.secondaryLink} className={styles.ghost}>{hero.secondaryButton} <ArrowUpRight size={17}/></Link></div>
   <p className={styles.heroNote}>{hero.note}</p>
  </div></section>
  <section id="find-climb" className={styles.searchSection} aria-labelledby="climb-search-title" data-indus-clean-section="true"><div className={styles.wrap}>
   <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("findYourClimb")}</p>
<h2 id="climb-search-title" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("discoverYour")} <span>{copy("nextClimbingObjective")}</span></h2></header>
   <ClimbingExplorer catalog={catalog}/>
  </div></section>
<CategoryEditorial kind="climbing"/>

  <section className={styles.section} aria-labelledby="styles-heading" data-indus-clean-section="true"><div className={styles.wrap}>
   <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("climbYourWay")}</p>
<h2 id="styles-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("explore")} <span>{copy("climbingStyles")}</span></h2><p>{copy("technicalGradeAndCommitmentDependOn")}</p></header>
   <div className={styles.styleGrid}>{stylesOfClimbing.map((x,i)=><DeferredAnchor key={x.title} className={styles.styleCard} href={copy("findClimb")} data-indus-deferred-bg="true" style={{...({"--indus-deferred-bg":"linear-gradient(0deg,rgba(3,22,33,.94),rgba(3,22,33,.06) 85%),url('"+x.image+"')"} as React.CSSProperties),cursor:'pointer'}}><span>0{i+1} {copy("climbing")}</span><h3>{x.title}</h3><p>{x.text}</p><span className={styles.styleAction}>{copy("exploreClimbingObjectives")} <ArrowUpRight size={17}/></span></DeferredAnchor>)}</div>
  </div></section>
  <section className={styles.darkSection} aria-labelledby="experience-heading" data-indus-clean-section="true"><div className={styles.wrap}>
   <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.gold}>{copy("skillsBeforeTheSummit")}</p>
<h2 id="experience-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("knowYourSkills")} <span>{copy("chooseYourChallenge")}</span></h2><p>{copy("experienceExpectationsBelowAreBroadLearning")}</p></header>
   <div className={styles.supportGrid}>
   <article className={styles.supportCard}><Mountain size={25}/><h3>{copy("intermediate")}</h3><p>{copy("outdoorClimbingExperienceSoundBelaySkills")}</p></article>
   <article className={styles.supportCard}><ShieldCheck size={25}/><h3>{copy("advanced")}</h3><p>{copy("demonstratedMultiPitchSystemsRappellingAnchor")}</p></article>
   <article className={styles.supportCard}><AlertTriangle size={25}/><h3>{copy("expertTechnical")}</h3><p>{copy("independentBigWallOrDemandingAlpine")}</p></article>
   </div><p className={styles.darkNotice}><AlertTriangle size={18}/> {copy("aClimberSSelfReportedExperience")}</p>
  </div></section>
  <section className={styles.section} aria-labelledby="support-heading" data-indus-clean-section="true"><div className={styles.wrap}>
   <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("clarityBeforeCommitment")}</p>
<h2 id="support-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("climbingSupport")} <span>{copy("logistics")}</span></h2><p>{copy("theseAreTopicsToConfirmIn")}</p></header>
   <div className={styles.supportGrid}>{support.map(x=><article key={x.title} className={styles.lightCard}><div className={styles.iconCircle}><x.icon size={22}/></div><h3>{x.title}</h3><p>{x.text}</p></article>)}</div>
  </div></section>
  <section className={styles.softSection} aria-labelledby="safety-heading" data-indus-clean-section="true"><div className={styles.wrap}><div className={styles.safetyGrid}>
   <DeferredDiv className={styles.safetyPhoto} role="img" aria-label="Karakoram climbing landscape" data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+copy("image26")+"')"} as React.CSSProperties}/>
   <div className={styles.safetyCopy}><p className={styles.eyebrow}>{copy("technicalPreparationMatters")}</p>
<h2 id="safety-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("preparedFor")} <span>{copy("everyPitch")}</span></h2><p>{copy("askAboutRockfallSteepTerrainRoute")}</p><p>{copy("checkTheCurrentPermitRequirementsFor")}</p><div className={styles.resourceLinks} data-indus-section-actions="true"><Link href={copy("faq")}>{copy("visitOurTravelFaq")} <ArrowUpRight size={16}/></Link><a target="_blank" rel="noopener noreferrer" href="https://dtsgb.gog.pk/">{copy("gbTourismDepartment")} <ExternalLink size={15}/></a></div></div>
  </div></div></section>
  <section className={styles.section} aria-labelledby="planning-heading" data-indus-clean-section="true"><div className={styles.wrap}>
   <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("fromIdeaToItinerary")}</p>
<h2 id="planning-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("yourClimbing")} <span>{copy("planningProcess")}</span></h2></header>
   <div className={styles.process}>{steps.map((s,i)=><article key={s[0]}><span>0{i+1}</span><h3>{s[0]}</h3><p>{s[1]}</p></article>)}</div>
  </div></section>
  <section className={styles.softSection} aria-labelledby="gallery-heading" data-indus-clean-section="true"><div className={styles.wrap}>
   <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("theVerticalWorld")}</p>
<h2 id="gallery-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("aGlimpseOf")} <span>{copy("theKarakoram")}</span></h2><p>{copy("visualReferencesFromYourExistingWebsite")}</p></header>
   <div className={styles.gallery}><DeferredDiv data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+copy("image42")+"')"} as React.CSSProperties} role="img" aria-label="Climbing scenery"/><DeferredDiv data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+copy("image43")+"')"} as React.CSSProperties} role="img" aria-label="Karakoram mountain landscape"/><DeferredDiv data-indus-deferred-bg="true" style={{"--indus-deferred-bg":"url('"+copy("image44")+"')"} as React.CSSProperties} role="img" aria-label="Mountain trekking landscape"/></div>
  </div></section>
  <section className={styles.faqSection} aria-labelledby="faq-heading" data-indus-clean-section="true"><div className={styles.wrap}>
   <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>{copy("beforeYouClimb")}</p>
<h2 id="faq-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("climbing2")} <span>{copy("questionsAnswered")}</span></h2></header>
   <div className={styles.faqList}>{faqs.map(x=><details key={x[0]} className={styles.faqItem}><summary>{x[0]}</summary><p>{x[1]}</p></details>)}</div>
   <p className={styles.faqMore}>{copy("seeMoreInformationOnOur")} <Link href={copy("faq2")}>{copy("frequentlyAskedQuestionsPage")} <ArrowUpRight size={15}/></Link>.</p>
  </div></section>
  <section className={styles.ctaSection} data-indus-clean-section="true"><div className={styles.wrap}><div className={styles.cta}><p className={styles.gold}>{copy("yourNextVerticalAdventure")}</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{copy("theNextGreatClimb")} <span>{copy("beginsWithAPlan")}</span></h2><p>{copy("shareYourClimbingObjectivePastExperience")}</p><div className={styles.ctaButtons} data-indus-section-actions="true"><Link className={styles.primary} href={copy("journeysCustom")} data-indus-section-cta="true">{copy("planYourClimb")} <ArrowUpRight size={18}/></Link><Link className={styles.ghost} href={copy("contact")} data-indus-section-cta="true">{copy("contactOurTeam")} <ArrowUpRight size={18}/></Link></div></div></div></section>
 </main>
 </>}
