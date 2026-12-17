"use client";
import { whatsappLink } from "@/lib/whatsapp-link";
import LocationMap from "@/components/maps/LocationMap";

import { useState, type FormEvent } from "react";
import Link from '@/components/performance/NavigationLink';
import {sendEnquiry} from "@/lib/send-enquiry";
import { ArrowUpRight, CheckCircle2, ClipboardCopy, Clock3, Mail, MapPin, MessageCircle, Phone, Send, ShieldCheck } from "lucide-react";
import config from "@/components/footer/footer.config.json";
import styles from "./ContactPageContent.module.css";

type FormData = { name: string; email: string; phone: string; country: string; category: string; message: string; consent: boolean };
const blank: FormData = { name: "", email: "", phone: "", country: "", category: "General question", message: "", consent: false };
const defaultCategories = ["General question", "Expeditions", "Trekking", "Climbing", "Tours", "Custom adventure", "Existing booking enquiry"];

export default function ContactPageContent({pageCopy={},contactDetails,formSettings,mapSettings}:{mapSettings?:{visible:boolean;query?:string};pageCopy?:Record<string,string>;contactDetails?:{email?:string;phone?:string;address?:string;whatsapp?:string};formSettings?:{visible:boolean;title?:string;description?:string;categories?:string[]}}={}) {
 const originalCopy:Record<string,string>={"lETSTALK":"LET'S TALK","weReHereFor":"We're here for","yourJourney":"your journey.","needAdviceOnAnAdventureDestination":"Need advice on an adventure, destination or itinerary? Choose the contact option that works best for you.","email":"Email","phone":"Phone","whatsApp":"WhatsApp","chatWithOurTeam":"Chat with our team","office":"Office","responseTimesDependOnTeamAvailability":"Response times depend on team availability. We'll confirm details when you get in touch.","planACustomAdventure":"Plan a Custom Adventure","sENDANENQUIRY":"SEND AN ENQUIRY","sendUsA":"Send Us a","message":"Message","fullName":"Full name *","emailAddress":"Email address *","phoneWhatsApp":"Phone / WhatsApp","country":"Country","iMInterestedIn":"I'm interested in","yourMessage":"Your message *","preferAQuickConversation":"Prefer a quick conversation?","discussYourRouteTravelDatesAnd":"Discuss your route, travel dates and requirements with the team through an official contact channel.","chatOnWhatsApp":"Chat on WhatsApp","fINDUS":"FIND US","our":"Our","location":"Location","seeOurOfficeLocationWhenThe":"See our office location when the verified address is available.","openLocationInGoogleMaps":"Open location in Google Maps","officeMapWillAppearHere":"Office map will appear here","addTheVerifiedAddressTo":"Add the verified address to","srcComponentsFooterFooterConfigJson":"src/components/footer/footer.config.json","toActivateTheLocationMap":"to activate the location map."};
 const copy=(key:string)=>pageCopy[key]??originalCopy[key]??"";

  const categories=formSettings?.categories?.length?formSettings.categories:defaultCategories;
  const [values, setValues] = useState<FormData>(()=>({...blank,category:categories[0]}));
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const email = (contactDetails?.email ?? config.email ?? "").trim();
  const phone = (contactDetails?.phone ?? config.phone ?? "").trim();
  const office = (contactDetails?.address ?? config.address ?? "").trim();
  const whatsappNumber = contactDetails?.whatsapp ?? config.whatsapp ?? "";
  const whatsappHref = whatsappLink(whatsappNumber);
  const update = (key: keyof FormData, value: string | boolean) => setValues(previous => ({ ...previous, [key]: value }));
  function messageText() {
    return [
      "Indus Trekking & Tour — Contact Enquiry",
      "Name: " + values.name.trim(),
      "Email: " + values.email.trim(),
      "Phone / WhatsApp: " + (values.phone.trim() || "Not provided"),
      "Country: " + (values.country.trim() || "Not provided"),
      "Interested in: " + values.category,
      "Message: " + values.message.trim(),
    ].join("\n");
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setNotice("");
    try {
      await sendEnquiry({kind:"contact",name:values.name,email:values.email,message:messageText(),consent:values.consent});
      setNotice("Thank you. Your enquiry was sent to our team.");setValues({...blank,category:categories[0]});
    } catch (error) {
      setNotice(error instanceof Error?error.message:"Unable to send. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return <div className={styles.page}>
    <div className={styles.columns}>
      <aside className={styles.contactCard} aria-label="Company contact information">
        
        <span className={styles.eyebrow}>{copy("lETSTALK")}</span>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">{copy("weReHereFor")} <span>{copy("yourJourney")}</span></h2>
        <p className={styles.muted}>{copy("needAdviceOnAnAdventureDestination")}</p>
        <div className={styles.details}>
          <div className={styles.detail}><span className={styles.icon}><Mail size={19}/></span><div><strong>{copy("email")}</strong>{email ? <a href={"mailto:" + email}>{email}</a> : <small>Official email not yet configured</small>}</div></div>
          <div className={styles.detail}><span className={styles.icon}><Phone size={19}/></span><div><strong>{copy("phone")}</strong>{phone ? <a href={"tel:" + phone.replace(/[^+\d]/g, "")}>{phone}</a> : <small>Official phone not yet configured</small>}</div></div>
          <div className={styles.detail}><span className={styles.icon}><MessageCircle size={19}/></span><div><strong>{copy("whatsApp")}</strong>{whatsappHref ? <a href={whatsappHref} target="_blank" rel="noopener noreferrer">{copy("chatWithOurTeam")} <ArrowUpRight size={14}/></a> : <small>Official WhatsApp not yet configured</small>}</div></div>
          <div className={styles.detail}><span className={styles.icon}><MapPin size={19}/></span><div><strong>{copy("office")}</strong>{office ? <span>{office}</span> : <small>Office address not yet configured</small>}</div></div>
        </div>
        <div className={styles.smallNote}><Clock3 size={17}/><span>{copy("responseTimesDependOnTeamAvailability")}</span></div>
        <Link className={styles.outlineLink} href="/journeys/custom">{copy("planACustomAdventure")} <ArrowUpRight size={17}/></Link>
      </aside>
      {formSettings?.visible!==false&&<section className={styles.formCard} aria-labelledby="indus-contact-form-title" data-indus-clean-section="true">
        
        <span className={styles.eyebrow}>{copy("sENDANENQUIRY")}</span>
<h2 id="indus-contact-form-title" data-indus-clean-heading="true" data-indus-centered-title="true">{formSettings?.title??<>{copy("sendUsA")} <span>{copy("message")}</span></>}</h2>
        <p className={styles.muted}>{formSettings?.description||"Tell us what you have in mind. Required fields are marked with *."}</p>
        <form onSubmit={submit} className={styles.form}>
          <div className={styles.formGrid}>
            <label>{copy("fullName")}<input required autoComplete="name" maxLength={120} value={values.name} placeholder="Your full name" onChange={event => update("name", event.target.value)}/></label>
            <label>{copy("emailAddress")}<input required type="email" autoComplete="email" maxLength={254} value={values.email} placeholder="name@example.com" onChange={event => update("email", event.target.value)}/></label>
            <label>{copy("phoneWhatsApp")}<input type="tel" autoComplete="tel" maxLength={40} value={values.phone} placeholder="+ country code" onChange={event => update("phone", event.target.value)}/></label>
            <label>{copy("country")}<input autoComplete="country-name" maxLength={90} value={values.country} placeholder="Your country" onChange={event => update("country", event.target.value)}/></label>
            <label className={styles.full}>{copy("iMInterestedIn")}<select value={values.category} onChange={event => update("category", event.target.value)}>{categories.map(category => <option key={category} value={category}>{category}</option>)}</select></label>
            <label className={styles.full}>{copy("yourMessage")}<textarea required minLength={5} maxLength={3000} rows={5} placeholder="Tell us about the trip, destination or questions you have..." value={values.message} onChange={event => update("message", event.target.value)}/></label>
          </div>
          <label className={styles.consent}><input type="checkbox" checked={values.consent} required onChange={event => update("consent", event.target.checked)}/><span>I agree to share these details so Indus Trekking & Tour can respond to my enquiry. *</span></label>
          <p className={styles.privacy}><ShieldCheck size={16}/> Do not include passport numbers, payment information or sensitive medical details.</p>
          <div className={styles.submitRow}><button type="submit" disabled={busy} className={styles.submit}><Send size={17}/>{busy ? "Sending enquiry..." : "Send Enquiry"}<ArrowUpRight size={17}/></button></div>
          {notice && <p role="status" className={styles.notice}>{notice}</p>}
          <p className={styles.deliveryNote}>Your enquiry will be emailed directly to our team.</p>
        </form>
      </section>}
    </div>
    <section className={styles.whatsapp} aria-label="WhatsApp contact option">
      <MessageCircle size={25} aria-hidden="true"/>
      <div><h2 data-indus-centered-title="true">{copy("preferAQuickConversation")}</h2><p>{copy("discussYourRouteTravelDatesAnd")}</p></div>
      {whatsappHref ? <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.whatsappLink}>{copy("chatOnWhatsApp")} <ArrowUpRight size={17}/></a> : <span className={styles.unavailable}>WhatsApp details coming soon</span>}
    </section>
    {mapSettings?.visible!==false&&<section className={styles.mapSection} aria-labelledby="indus-office-location-title" data-indus-clean-section="true">
      <div className={styles.mapHeader} data-indus-centered-header="true"><span className={styles.eyebrow}>{copy("fINDUS")}</span>
<h2 id="indus-office-location-title" data-indus-clean-heading="true" data-indus-centered-title="true">{copy("our")} <span>{copy("location")}</span></h2><p>{copy("seeOurOfficeLocationWhenThe")}</p></div>
      {(mapSettings?.query?.trim()||office) ? <LocationMap office places={[{label:"Our office",query:mapSettings?.query?.trim()||office}]}/> : <p className={styles.mapPending}>Office location is not yet available. Please contact our team.</p>}
    </section>}
  </div>;
}
