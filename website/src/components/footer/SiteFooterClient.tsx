"use client";
import {destinationLink} from '@/lib/cms/destination-path';
import { useState, type FormEvent } from "react";
import { responsiveImageProps } from "@/lib/indus-responsive-images";
import Link from "next/link";
import { ArrowUpRight, ChevronUp, Mail, MapPin, Phone, ShieldCheck, ExternalLink } from "lucide-react";
import {mergeOrdered,type SocialPlatform,type SocialProfiles} from "@/lib/cms/public-contract";
import originalConfig from "./footer.config.json";
import styles from "./SiteFooter.module.css";

// Generated from locally available App Router routes; missing pages are visibly marked Coming soon.
const originalColumns = [
  {
    "heading": "Expeditions",
    "links": [
      {
        "label": "K2 Expedition",
        "href": "/expeditions/k2-expedition",
        "ready": true
      },
      {
        "label": "Broad Peak Expedition",
        "href": "/expeditions/broad-peak-expedition",
        "ready": true
      },
      {
        "label": "Nanga Parbat Expedition",
        "href": "/expeditions/nanga-parbat-expedition",
        "ready": true
      },
      {
        "label": "Spantik Expedition",
        "href": "/expeditions/spantik-expedition",
        "ready": true
      },
      {
        "label": "View All Expeditions",
        "href": "/expeditions",
        "ready": true
      }
    ]
  },
  {
    "heading": "Trekking",
    "links": [
      {
        "label": "K2 Base Camp Trek",
        "href": "/trekking/k2-base-camp-trek",
        "ready": true
      },
      {
        "label": "Gondogoro La Trek",
        "href": "/trekking/k2-gondogoro-la-trek",
        "ready": true
      },
      {
        "label": "Snow Lake - Hispar La",
        "href": "/trekking/snow-lake-hispar-la-trek",
        "ready": true
      },
      {
        "label": "Fairy Meadows Trek",
        "href": "/trekking/fairy-meadows-trek",
        "ready": true
      },
      {
        "label": "View All Trekking",
        "href": "/trekking",
        "ready": true
      }
    ]
  },
  {
    "heading": "Climbing & Tours",
    "links": [
      {
        "label": "Great Trango Tower",
        "href": "/climbing/great-trango-tower",
        "ready": true
      },
      {
        "label": "Shipton Spire",
        "href": "/climbing/shipton-spire",
        "ready": true
      },
      {
        "label": "Hunza Valley Tours",
        "href": "/journeys/hunza-valley-tour",
        "ready": true
      },
      {
        "label": "Skardu Valley Tours",
        "href": "/journeys/skardu-valley-tour",
        "ready": true
      },
      {
        "label": "View All Tours",
        "href": "/journeys",
        "ready": true
      }
    ]
  },
  {
    "heading": "Company & Help",
    "links": [
      {
        "label": "About Us",
        "href": "/about",
        "ready": true
      },
      {
        "label": "Contact Us",
        "href": "/contact",
        "ready": true
      },
      {
        "label": "Blogs",
        "href": "/blogs",
        "ready": true
      },
      {
        "label": "Travel Essentials",
        "href": "/travel-essentials",
        "ready": true
      },
      {
        "label": "FAQ",
        "href": "/faq",
        "ready": true
      },
      {
        "label": "Sitemap",
        "href": "/sitemap",
        "ready": true
      }
    ]
  }
];
/* INDUS_FOOTER_LEGAL_LINKS_V1 */
const quickLinks = [
  {label:"Home",href:"/",ready:true},
  {label:"Company Registration",href:"/#trust-section-title",ready:true},
  {label:"Explore Adventures",href:"/#explore-adventure-types",ready:true},
  {label:"Adventure Finder",href:"/#indus-adventure-results",ready:true},
  {label:"Meet Our Team",href:"/#meet-our-team",ready:true},
  {label:"Sitemap",href:"/sitemap",ready:true},
  {label:"Privacy Policy",href:"/privacy-policy",ready:true},
  {label:"Terms & Conditions",href:"/terms-and-conditions",ready:true},
];
function SocialIcon({kind}:{kind:SocialPlatform}) {
  if(kind==="facebook") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z"/></svg>;
  if(kind==="instagram") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
  if(kind==="youtube") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 8.3a2.9 2.9 0 0 0-2-2C18.2 5.8 12 5.8 12 5.8s-6.2 0-8 .5a2.9 2.9 0 0 0-2 2 30 30 0 0 0 0 7.4 2.9 2.9 0 0 0 2 2c1.8.5 8 .5 8 .5s6.2 0 8-.5a2.9 2.9 0 0 0 2-2 30 30 0 0 0 0-7.4ZM10 15.5v-7l6 3.5-6 3.5Z"/></svg>;
  if(kind==="linkedin"||kind==="tiktok"||kind==="twitter")return <svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="17" textAnchor="middle" fontSize="15" fontWeight="bold" fill="currentColor">{kind==="linkedin"?"in":kind==="tiktok"?"♪":"𝕏"}</text></svg>;
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.9 11.9 0 0 0 1.6 17.8L0 24l6.4-1.7A12 12 0 0 0 24 12 11.9 11.9 0 0 0 20.5 3.5ZM12 22a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.3-.4A10 10 0 1 1 12 22Zm5.5-7.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7 0-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.4 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6 0-.2 0-.4-.1-.6L8.8 7c-.2-.4-.4-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.7 1.2 2.9.2.2 2.1 3.2 5.1 4.4 2.6 1 3.1.8 3.7.7.6-.1 1.8-.7 2-1.3.3-.6.3-1.2.2-1.3-.1-.1-.3-.2-.6-.4Z"/></svg>;
}
function SafeLink({label,href,ready}:{label:string,href:string,ready:boolean}){
  return ready ? <Link prefetch={false} className={styles.footerLink} href={destinationLink(href)}>{label}<span className={styles.linkArrow} aria-hidden="true">↗</span></Link> : <span className={styles.pending} title="This page has not been published yet">{label}<span className={styles.soon}>Coming soon</span></span>;
}
export default function SiteFooter({overrides={},settings={},profiles={},socialVisible=true}:{overrides?:Record<string,{visible?:boolean;position?:number;heading?:string;links?:{label:string;href:string;ready:boolean}[]}>;settings?:Partial<typeof originalConfig>;profiles?:SocialProfiles;socialVisible?:boolean}){
 const columns=mergeOrdered(Object.fromEntries(originalColumns.map((c,i)=>["footer/column/"+i,c])),overrides,(_,p)=>p.heading&&p.links?{heading:p.heading,links:p.links}:undefined);
 const config={...originalConfig,...settings};
  const [email,setEmail]=useState("");
  const [mobileOpen,setMobileOpen]=useState<Record<string,boolean>>({});
  const [notice,setNotice]=useState("");
  const [busy,setBusy]=useState(false);
  async function subscribe(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(busy)return;setBusy(true);setNotice('');
    try{const r=await fetch('/api/newsletter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,consent:true})});const d=await r.json();if(!r.ok){setNotice(d.error||'Please try again.');return;}setEmail('');setNotice('If confirmation is needed, check your email for the subscription link.');}catch{setNotice('Unable to subscribe. Please try again.');}finally{setBusy(false);}
  }
  const socials = [
    {kind:"facebook" as const,href:profiles.facebook??config.social.facebook,label:"Facebook"},
    {kind:"instagram" as const,href:profiles.instagram??config.social.instagram,label:"Instagram"},
    {kind:"youtube" as const,href:profiles.youtube??config.social.youtube,label:"YouTube"},
    {kind:"whatsapp" as const,href:profiles.whatsapp||(config.whatsapp ? "https://wa.me/"+config.whatsapp.replace(/\D/g,"") : ""),label:"WhatsApp"},
    ...([{kind:"tiktok",label:"TikTok"},{kind:"linkedin",label:"LinkedIn"},{kind:"twitter",label:"X / Twitter"}] as const).flatMap(s=>profiles[s.kind]?[{...s,href:profiles[s.kind]}]:[]),
  ];
  return <footer className={styles.footer} id="indus-site-footer" aria-label="Indus Trekking and Tour footer">
    <div className={styles.inner}>
      <div className={styles.newsletter}>
        <div className={styles.newsletterCopy}><p className={styles.kicker}>STAY CONNECTED</p><h2>Stay Inspired. <span>Explore More.</span></h2><p>Travel inspiration, mountain stories and planning tips for your next journey.</p></div>
        <form className={styles.newsForm} onSubmit={subscribe}>
          <div className={styles.formLine}><label className={styles.visuallyHidden} htmlFor="indus-footer-email">Email address</label><input id="indus-footer-email" type="email" autoComplete="email" required placeholder="Enter your email address" value={email} disabled={busy} onChange={e=>setEmail(e.target.value)} /><button type="submit" disabled={busy}>{busy?"Subscribing…":"Subscribe"} <ArrowUpRight size={17} aria-hidden="true" /></button></div>
          <p className={styles.formNote} role="status">{notice || <>By subscribing, you agree to receive travel updates by email. <Link href="/privacy-policy">Privacy Policy</Link>. Unsubscribe anytime.</>}</p>
        </form>
      </div>
      <div className={styles.mainGrid}>
        <div className={styles.brandCol}>
          <Link prefetch={false} className={styles.brand} href="/">{config.logo ? <img src={config.logo} {...responsiveImageProps(config.logo, "62px")} loading="lazy" decoding="async" width="62" height="62" alt={config.companyName+" logo"}/> : null}<strong>{config.companyName==="Indus Trekking & Tour"?<>INDUS TREKKING <span>& TOUR</span></>:config.companyName}</strong></Link>
          <p className={styles.about}>Thoughtfully planned trekking, climbing, expeditions and cultural journeys across Pakistan&apos;s spectacular mountain regions.</p>
          <div className={styles.contacts}>
            {config.email ? <a href={"mailto:"+config.email}><Mail size={16}/>{config.email}</a> : null}
            {config.phone ? <a href={"tel:"+config.phone.replace(/[^+\d]/g,"")}><Phone size={16}/>{config.phone}</a> : null}
            {config.address ? <p><MapPin size={16}/>{config.address}</p> : null}
          </div>
          {socialVisible&&<div className={styles.socials} aria-label="Social media">
            {socials.map(s=>s.href ? <a className={(styles[s.kind]??"")} href={s.href} target="_blank" rel="noopener noreferrer" key={s.kind} aria-label={config.companyName+" on "+s.label}><SocialIcon kind={s.kind}/></a> : <span className={styles[s.kind]+" "+styles.socialUnavailable} key={s.kind} title={"Official "+s.label+" link not configured"} aria-label={s.label+" not yet connected"}><SocialIcon kind={s.kind}/></span>)}
          </div>}
        </div>
        <div className={styles.columns}>{columns.map(group=><nav data-mobile-open={!!mobileOpen[group.heading]} className={styles.column} key={group.heading} aria-label={group.heading}><h3>{group.heading}</h3><button type="button" className={styles.mobileToggle} aria-expanded={!!mobileOpen[group.heading]} onClick={()=>setMobileOpen(old=>({...old,[group.heading]:!old[group.heading]}))}>{group.heading}<span aria-hidden="true">{mobileOpen[group.heading]?"−":"+"}</span></button><span className={styles.line} aria-hidden="true"/>{group.links.map(x=><SafeLink key={x.href} {...x}/>)}{group.heading === "Company & Help" ? <><SafeLink label="Privacy Policy" href="/privacy-policy" ready={true}/><SafeLink label="Terms & Conditions" href="/terms-and-conditions" ready={true}/></> : null}</nav>)}</div>
      </div>
      <div className={styles.trust}><ShieldCheck size={19} aria-hidden="true"/><div><strong>Travel with confidence</strong><span>Learn about our company registration and available documentation.</span></div><Link prefetch={false} href="/#trust-section-title">Company Registration <ArrowUpRight size={15}/></Link></div>
      <div className={styles.bottom}><small>© {2026} {config.companyName}. All rights reserved.</small><nav aria-label="Footer quick links">{quickLinks.map(l=><SafeLink key={l.href} {...l}/>)}</nav><button type="button" className={styles.backTop} onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})} aria-label="Back to top"><ChevronUp size={18}/> Top</button></div>
    </div>
  </footer>;
}
