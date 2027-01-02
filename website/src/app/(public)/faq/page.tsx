import PublicPageJsonLd from '@/components/seo/PublicPageJsonLd';
import { editablePage } from "@/lib/cms/editable-page";
import {publishedMetadata} from "@/lib/indus-published";
import {readPublished} from "@/lib/cms/content";
import {faqs} from "@/lib/cms/adapters";
import {text} from "@/lib/indus-published";
import type { Metadata } from "next";
import Link from '@/components/performance/NavigationLink';
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import FAQExperience from "@/components/faq/FAQExperience";
import styles from "./faq.module.css";

const fallbackMetadata:Metadata={
  title: "Frequently Asked Questions | Indus Trekking & Tour",
  description: "Important answers about booking, visas, permits, safety, altitude, insurance, trekking logistics and custom adventure travel in Pakistan.",
};
export async function generateMetadata():Promise<Metadata>{return publishedMetadata("seo/page/faq",fallbackMetadata); }

export default async function FAQPage() {
 const [{copy,pageImage},originalRecords,extraRecords]=await Promise.all([editablePage("faq-content",{"home":"Home","faq":"FAQ","planWithConfidence":"PLAN WITH CONFIDENCE","frequentlyAsked":"Frequently Asked","questions":"Questions","straightforwardGuidanceOnBookingPermitsPreparation":"Straightforward guidance on booking, permits, preparation and life in the mountains. Find what matters before you commit to your next adventure.","officialResources":"OFFICIAL RESOURCES","checkThe":"Check the","latestRequirements":"Latest Requirements","entryRulesTravelAdvisoriesAndHealth":"Entry rules, travel advisories and health recommendations can change. Check authoritative sources applicable to your nationality, planned activity and destination.","pakistanOnlineVisaSystem":"Pakistan Online Visa System","pakistanVisaCategories":"Pakistan visa categories","gbTourismDepartment":"GB Tourism Department","cdcAltitudeTravelGuidance":"CDC altitude travel guidance","personalSupport":"PERSONAL SUPPORT","stillHave":"Still Have","questions2":"Questions?","askAboutAnItineraryRequestCurrent":"Ask about an itinerary, request current company terms or describe your ideal private adventure. An enquiry is not a confirmed booking.","journeysCustom":"/journeys/custom","planYourTrip":"Plan Your Trip","contact":"/contact","contactUs":"Contact Us","companySpecificPaymentCancellationGuideAnd":"Company-specific payment, cancellation, guide and rescue arrangements must be confirmed in your written trip proposal."},""),readPublished("faq"),readPublished("faq-extra")]);


 const records={...originalRecords,...extraRecords};const overrides=Object.fromEntries(Object.entries(records).filter(([k])=>k!=="travel/faqs").map(([k,p])=>[k.startsWith("faq/")?k.slice(4):k,{visible:p.visible!==false,title:text(p.title),questions:faqs(p.items)}]));
  return <>
    
    <main id="main-content" className={styles.page}><PublicPageJsonLd path="/faq" metadata={await generateMetadata()} type="WebPage"/>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">{copy("home")}</Link><span aria-hidden="true">/</span><span>{copy("faq")}</span></nav>
          <p className={styles.eyebrow}>{copy("planWithConfidence")}</p>
          <h1>{copy("frequentlyAsked")} <span>{copy("questions")}</span></h1>
          <p className={styles.lead}>{copy("straightforwardGuidanceOnBookingPermitsPreparation")}</p>
        </div>
      </section>
      <section className={styles.content} aria-label="Frequently asked questions"><FAQExperience overrides={overrides} /></section>
      <section className={styles.resources} aria-labelledby="faq-resources-title"><div className={styles.shell}>
        <p className={styles.gold}>{copy("officialResources")}</p><h2 id="faq-resources-title" data-indus-centered-title="true">{copy("checkThe")} <span>{copy("latestRequirements")}</span></h2>
        <p>{copy("entryRulesTravelAdvisoriesAndHealth")}</p>
        <div className={styles.resourceGrid}>
          <a href="https://visa.nadra.gov.pk/" target="_blank" rel="noopener noreferrer">{copy("pakistanOnlineVisaSystem")} <ArrowUpRight size={17}/></a>
          <a href="https://www.dgip.gov.pk/visa/categories.php" target="_blank" rel="noopener noreferrer">{copy("pakistanVisaCategories")} <ArrowUpRight size={17}/></a>
          <a href="https://dtsgb.gog.pk/" target="_blank" rel="noopener noreferrer">{copy("gbTourismDepartment")} <ArrowUpRight size={17}/></a>
          <a href="https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html" target="_blank" rel="noopener noreferrer">{copy("cdcAltitudeTravelGuidance")} <ArrowUpRight size={17}/></a>
        </div>
      </div></section>
      <section className={styles.cta} aria-labelledby="faq-help-title" data-indus-clean-section="true"><div className={styles.shell}>
        <div className={styles.ctaInner}><div><p className={styles.gold}>{copy("personalSupport")}</p>
<h2 id="faq-help-title" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("stillHave")} <span>{copy("questions2")}</span></h2><p>{copy("askAboutAnItineraryRequestCurrent")}</p></div>
        <div className={styles.ctaButtons} data-indus-section-actions="true"><Link className={styles.primary} href={copy("journeysCustom")} data-indus-section-cta="true">{copy("planYourTrip")} <ArrowUpRight size={17}/></Link><Link className={styles.secondary} href={copy("contact")} data-indus-section-cta="true">{copy("contactUs")} <ArrowUpRight size={17}/></Link></div></div>
        <p className={styles.disclaimer}><ShieldCheck size={17} aria-hidden="true"/> {copy("companySpecificPaymentCancellationGuideAnd")}</p>
      </div></section>
    </main>
    
  </>;
}
