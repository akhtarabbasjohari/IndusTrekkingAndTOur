"use client";
import { whatsappLink } from "@/lib/whatsapp-link";
import {adventureOfferingLink} from '@/lib/cms/destination-path';
import { useState, type FormEvent } from "react";
import { responsiveImageProps } from "@/lib/indus-responsive-images";
import Link from '@/components/performance/NavigationLink';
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
        "href": "/destinations/trekking/snow-lake-hispar-la-trek",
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
  if(kind==="tiktok") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.11 1.11 2.68 1.62 4.21 1.79v4.03c-1.43-.05-2.86-.35-4.16-.96-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>;
  if(kind==="linkedin") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.446-2.136 2.94v5.666H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.602 0 4.267 2.37 4.267 5.455zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V9h3.564z"/></svg>;
  if(kind==="twitter") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932zm-1.29 19.49h2.039L6.488 3.24H4.3z"/></svg>;
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.9 11.9 0 0 0 1.6 17.8L0 24l6.4-1.7A12 12 0 0 0 24 12 11.9 11.9 0 0 0 20.5 3.5ZM12 22a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.3-.4A10 10 0 1 1 12 22Zm5.5-7.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7 0-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.4 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6 0-.2 0-.4-.1-.6L8.8 7c-.2-.4-.4-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.7 1.2 2.9.2.2 2.1 3.2 5.1 4.4 2.6 1 3.1.8 3.7.7.6-.1 1.8-.7 2-1.3.3-.6.3-1.2.2-1.3-.1-.1-.3-.2-.6-.4Z"/></svg>;
}
function SafeLink({label,href,ready}:{label:string,href:string,ready:boolean}){
  return ready ? <Link prefetch={false} className={styles.footerLink} href={href.startsWith('/destinations/')?href:adventureOfferingLink(href)}>{label}<span className={styles.linkArrow} aria-hidden="true">↗</span></Link> : <span className={styles.pending} title="This page has not been published yet">{label}<span className={styles.soon}>Coming soon</span></span>;
}
function ensureGuestReviewLink(group:{heading:string;links:{label:string;href:string;ready:boolean}[]}) {
  if(group.heading!=="Company & Help")return group;
  const links=[...group.links];
  if(links.some(link=>link.href.replace(/\/$/,"")==="/guest-reviews"))return group;
  const about=links.findIndex(link=>link.label.trim().toLowerCase()==="about us");
  links.splice(about>=0?about+1:0,0,{label:"Guest Reviews",href:"/guest-reviews",ready:true});
  return {...group,links};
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
    try{const r=await fetch('/api/newsletter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,consent:true})});const d=await r.json();if(!r.ok){setNotice(d.error||'Please try again.');return;}setEmail('');setNotice(d.delivery==='unknown'?'Your request was recorded, but email sending could not be confirmed. Check your inbox and spam folder before trying again.':'If confirmation is needed, check your email for the subscription link.');}catch{setNotice('Unable to subscribe. Please try again.');}finally{setBusy(false);}
  }
  const socials = [
    {kind:"facebook" as const,href:profiles.facebook??config.social.facebook,label:"Facebook"},
    {kind:"instagram" as const,href:profiles.instagram??config.social.instagram,label:"Instagram"},
    {kind:"youtube" as const,href:profiles.youtube??config.social.youtube,label:"YouTube"},
    {kind:"whatsapp" as const,href:whatsappLink(profiles.whatsapp || config.whatsapp || ""),label:"WhatsApp"},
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
            {socials.filter(s=>s.href).map(s=><a className={(styles[s.kind]??"")} href={s.href} target="_blank" rel="noopener noreferrer" key={s.kind} aria-label={config.companyName+" on "+s.label}><SocialIcon kind={s.kind}/></a>)}
          </div>}
        </div>
        <div className={styles.columns}>{columns.map(ensureGuestReviewLink).map(group=><nav data-mobile-open={!!mobileOpen[group.heading]} className={styles.column} key={group.heading} aria-label={group.heading}><h3>{group.heading}</h3><button type="button" className={styles.mobileToggle} aria-expanded={!!mobileOpen[group.heading]} onClick={()=>setMobileOpen(old=>({...old,[group.heading]:!old[group.heading]}))}>{group.heading}<span aria-hidden="true">{mobileOpen[group.heading]?"−":"+"}</span></button><span className={styles.line} aria-hidden="true"/>{group.links.map(x=><SafeLink key={x.href} {...x}/>)}{group.heading === "Company & Help" ? <><SafeLink label="Privacy Policy" href="/privacy-policy" ready={true}/><SafeLink label="Terms & Conditions" href="/terms-and-conditions" ready={true}/></> : null}</nav>)}</div>
      </div>
      <div className={styles.trust}><ShieldCheck size={19} aria-hidden="true"/><div><strong>Travel with confidence</strong><span>Learn about our company registration and available documentation.</span></div><Link prefetch={false} href="/#trust-section-title">Company Registration <ArrowUpRight size={15}/></Link></div>
      <div className={styles.bottom}><small>© {2026} {config.companyName}. All rights reserved.</small><nav aria-label="Footer quick links">{quickLinks.map(l=><SafeLink key={l.href} {...l}/>)}</nav><button type="button" className={styles.backTop} onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})} aria-label="Back to top"><ChevronUp size={18}/> Top</button></div>
    </div>
  </footer>;
}
