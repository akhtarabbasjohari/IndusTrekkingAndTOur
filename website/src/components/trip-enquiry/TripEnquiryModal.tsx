"use client";

import { whatsappLink } from "@/lib/whatsapp-link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import styles from "./TripEnquiryModal.module.css";
import dynamic from "next/dynamic";
const MobileTripChoice = dynamic(()=>import("./MobileTripChoice"),{loading:()=> <p role="status">Loading choices…</p>});
const MobileTripCalendar = dynamic(()=>import("./MobileTripCalendar"),{loading:()=> <p role="status">Loading calendar…</p>});
import {validateTrip, countries} from "@/lib/trip-validation";
import {buildEnquiry} from "@/lib/trip-enquiry-message";
import {sendEnquiry} from "@/lib/send-enquiry";
import contactConfig from "../footer/footer.config.json";

type EnquiryMode = "planner" | "availability" | "quote";
type TripForm = {
  preference: string;
  activity: string; destination: string; departure: string; flexible: boolean; days: string;
  travelers: string; experience: string; accommodation: string; budget: string;
  currency: string; hotelSingle: string; tentSingle: string; needs: string;
  firstName: string; lastName: string; country: string; email: string; phone: string;
  consent: boolean;
};

function Input({name,children}: {name:string;children:ReactNode}) { return <label className={styles.field}><span>{name}</span>{children}</label>; }

const empty: TripForm = {
  preference: "Either option", activity: "Custom adventure", destination: "", departure: "", flexible: false, days: "",
  travelers: "2", experience: "", accommodation: "", budget: "", currency: "USD",
  hotelSingle: "Not sure", tentSingle: "Not sure", needs: "",
  firstName: "", lastName: "", country: "", email: "", phone: "", consent: false,
};

const destinations: Record<string, string[]> = {
  "Trekking": ["K2 Base Camp Trek", "K2 & Gondogoro La Trek", "Snow Lake - Hispar La Trek", "Fairy Meadows Trek", "Nanga Parbat Base Camp Trek", "Rakaposhi Base Camp Trek", "Rush Lake Trek", "Nangma Valley Trek"],
  "Expeditions": ["K2 Expedition", "Broad Peak Expedition", "Nanga Parbat Expedition", "Gasherbrum I & II Expeditions", "Spantik Expedition", "Rakaposhi Expedition", "Laila Peak Expedition", "Trango Towers Expedition"],
  "Climbing": ["Great Trango Tower", "Trango (Nameless) Tower", "Shipton Spire", "Uli Biaho Tower", "Amin Brakk", "Latok & Ogre Peaks", "Changi Tower", "Ladyfinger Peak"],
  "Tours": ["Hunza Valley Tour", "Skardu Valley Tour", "Deosai Plateau", "Fairy Meadows", "Khunjerab Pass", "Kalash Valley", "Autumn & Blossom Tours"],
};


export default function TripEnquiryModal({whatsappNumber}:{whatsappNumber?:string}={}) {
  const [mode,setMode]=useState<EnquiryMode>("planner");
  const [submitted,setSubmitted]=useState(false);
  const lock=useRef(false);
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [step, setStep] = useState(0);
  const [activeChoice,setActiveChoice]=useState<string|null>(null);
  useEffect(()=>{const frame=requestAnimationFrame(()=>setActiveChoice(null));return()=>cancelAnimationFrame(frame);},[step,open,mobile]);
  const mobileForm = useRef<HTMLFormElement>(null);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(query.matches);
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => { if (open && mobile) stepHeading.current?.focus(); }, [open, mobile, step]);
  const [form, setForm] = useState<TripForm>(empty);
  const [notice, setNotice] = useState("");
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const initialRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const [sending,setSending]=useState(false);
  const [catalog,setCatalog]=useState<Record<string,string[]>|null>(null);
  useEffect(()=>{if(!open)return;const c=new AbortController();fetch("/api/enquiry-options",{signal:c.signal}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(setCatalog).catch(()=>{});return ()=>c.abort();},[open]);
  const configuredWhatsapp=whatsappNumber??contactConfig.whatsapp??"";
  const whatsapp = whatsappLink(configuredWhatsapp) ? configuredWhatsapp : "";
  const set = <K extends keyof TripForm>(key: K, value: TripForm[K]) => setForm(prev => ({ ...prev, [key]: value }));

  useEffect(() => {
    const frame=requestAnimationFrame(()=>setMounted(true));
    const handleLink = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;
      let url: URL;
      try { url = new URL(anchor.href, window.location.href); } catch { return; }
      if (url.origin !== window.location.origin || url.pathname.replace(/\/$/, "") !== "/journeys/custom") return;
      event.preventDefault();
      event.stopPropagation();
      lastTrigger.current = anchor;
      const trip = url.searchParams.get("trip") || "";

      const intent=url.searchParams.get("intent");
      setMode(trip && (intent === "availability" || intent === "quote") ? intent : "planner");
      setSubmitted(false);
      let activity = "Custom adventure";
      for (const [kind, names] of Object.entries(destinations)) {
        if (names.some(name => name.toLowerCase() === trip.toLowerCase())) { activity = kind; break; }
      }
      const kind = url.searchParams.get("kind");
      const mapped: Record<string,string> = {trekking:"Trekking", expeditions:"Expeditions", climbing:"Climbing", journeys:"Tours"};
      if (trip && kind && Object.hasOwn(mapped,kind)) activity=mapped[kind];
      setForm({ ...empty, activity, destination: trip });
      setNotice("");
      setStep(0);
      const menuToggle = document.querySelector<HTMLButtonElement>('button[aria-controls="indus-mobile-navigation"][aria-expanded="true"]');
      if (menuToggle) { lastTrigger.current = menuToggle; menuToggle.click(); }
      setOpen(true);
    };
    document.addEventListener("click", handleLink, true);
    return () => {cancelAnimationFrame(frame);document.removeEventListener("click", handleLink, true);};
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focus = window.setTimeout(() => (stepHeading.current || initialRef.current)?.focus(), 0);
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.key === "Escape") { event.preventDefault(); setOpen(false); return; }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusables = [...dialogRef.current.querySelectorAll<HTMLElement>('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),a[href]')];
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; clearTimeout(focus); document.removeEventListener("keydown", onKey); lastTrigger.current?.focus(); };
  }, [open]);

  const copyRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();if(lock.current||submitted)return;const error=validateTrip(form,mode);if(error){setNotice(error);return;}lock.current=true;setSending(true);setNotice("");
    try{const result=await sendEnquiry({trip:{...form,mode},kind:mode==="planner"?"trip_plan":"adventure",name:form.firstName+" "+form.lastName,email:form.email,message:buildEnquiry(form,mode),consent:form.consent});setSubmitted(true);setNotice("Thank you. Your enquiry was received. Reference: "+result.reference);}
    catch(error){setNotice(error instanceof Error?error.message:"Unable to send. Please try again.");}finally{lock.current=false;setSending(false);}
  };

  if (!mounted || !open) return null;
  const options = [...new Set([...((catalog??destinations)[form.activity] || []), ...(form.destination ? [form.destination] : [])])];
  const advance = () => { if (mobileForm.current?.reportValidity()) setStep(n => Math.min(3,n+1)); };
  const validContact = () => mobileForm.current?.reportValidity() === true;
  const stepNames = ["Choose your adventure", "Where and when?", "Travel preferences", "Review and contact"];
  if (mode !== "planner") return createPortal(
    <div className={styles.overlay} onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false);}}>
      <div className={`${styles.modal} ${styles.intentModal}`} role="dialog" aria-modal="true" aria-labelledby="indus-intent-title" ref={dialogRef}>
        <button type="button" ref={initialRef} className={styles.close} aria-label="Close enquiry" onClick={()=>setOpen(false)}><X size={23}/></button>
        <header className={styles.heading}><h2 id="indus-intent-title">{mode==="availability"?<>Check Dates &amp; <span>Prices</span></>:<>Request a <span>Quote</span></>}</h2><p>{form.destination}</p></header>
        <form className={styles.form} onSubmit={copyRequest}>
          <div className={styles.grid}>
            <Input name="First name *"><input required maxLength={100} autoComplete="given-name" value={form.firstName} onChange={e=>set("firstName",e.target.value)}/></Input>
            <Input name="Last name *"><input required maxLength={100} autoComplete="family-name" value={form.lastName} onChange={e=>set("lastName",e.target.value)}/></Input>
            <Input name="Email *"><input required type="email" autoComplete="email" value={form.email} onChange={e=>set("email",e.target.value)}/></Input>
            <MobileTripChoice desktop={!mobile} id="v2-preference" label={"Trip preference *"} value={form.preference} options={["Either option","Group departure","Private trip",...(mode==="quote"?["Customized trip"]:[])]} onChange={v=>set("preference",v)} active={activeChoice} setActive={setActiveChoice}/>
            <Input name={mode==="availability"?"Preferred travel month":"Preferred start date"}><input type={mode==="availability"?"month":"date"} min={new Date().toISOString().slice(0,mode==="availability"?7:10)} value={form.departure} onChange={e=>set("departure",e.target.value)}/></Input>
            <Input name="Number of travelers *"><input required type="number" min="1" max="100" value={form.travelers} onChange={e=>set("travelers",e.target.value)}/></Input>
            {mode==="quote"&&<><MobileTripChoice desktop={!mobile} id="v2-country" label={"Country *"} value={form.country} options={countries} onChange={v=>set("country",v)} active={activeChoice} setActive={setActiveChoice} searchable/><Input name="Phone / WhatsApp"><input type="tel" autoComplete="tel" maxLength={60} value={form.phone} onChange={e=>set("phone",e.target.value)}/></Input>
            {form.activity!=="Tours"&&<MobileTripChoice desktop={!mobile} id="v2-experience" label={"Adventure experience *"} value={form.experience} options={["First-time adventurer","Active traveler","Experienced trekker","Technical climber","Not sure"]} onChange={v=>set("experience",v)} active={activeChoice} setActive={setActiveChoice}/>}
            <MobileTripChoice desktop={!mobile} id="v2-currency" label={"Budget currency"} value={form.currency} options={["USD","EUR","GBP","PKR","AED"]} onChange={v=>set("currency",v)} active={activeChoice} setActive={setActiveChoice}/><Input name="Budget per person (optional)"><input type="number" min="0" value={form.budget} onChange={e=>set("budget",e.target.value)}/></Input></>}
          </div>
          <label className={styles.inlineCheck}><input type="checkbox" checked={form.flexible} onChange={e=>set("flexible",e.target.checked)}/> Flexible dates / month</label>
          {mode==="quote"&&<Input name="Additional requirements (optional)"><textarea rows={3} maxLength={2000} value={form.needs} onChange={e=>set("needs",e.target.value)} placeholder="Accommodation, equipment, guides or travel preferences"/><small>Please do not include passport, payment or medical information.</small></Input>}
          <label className={styles.inlineCheck}><input type="checkbox" required checked={form.consent} onChange={e=>set("consent",e.target.checked)}/> I agree to share these details for a response to my enquiry. *</label>
          <p className={styles.disclaimer}>This is an enquiry, not a confirmed booking.</p>
          <div className={styles.actions}><button type="submit" className={styles.primary} disabled={sending||submitted}>{submitted?"Request sent":sending?"Sending…":mode==="availability"?"Send Availability Enquiry":"Request Personalized Quote"}<ArrowUpRight size={17}/></button></div>
          <p className={styles.notice} role="status">{notice}</p>
        </form>
      </div>
    </div>,document.body);
  if (mobile) return createPortal(
    <div className={styles.mobileOverlay} data-indus-trip-planner="true">
      <div className={styles.mobilePlanner} role="dialog" aria-modal="true" aria-labelledby="indus-mobile-trip-title" ref={dialogRef}>
        <header className={styles.mobileHeader}>
          <button type="button" className={styles.close} aria-label="Close trip planner" onClick={()=>setOpen(false)}><X size={23}/></button>
          <p className={styles.kicker}>INDUS · TRIP PLANNER</p>
          <h2 id="indus-mobile-trip-title">Your Adventure. <span>Your Way.</span></h2>
          <p>Step {step+1} of 4 · {stepNames[step]}</p>
          <div className={styles.mobileProgress} aria-hidden="true">{[0,1,2,3].map(i=><span key={i} data-active={i<=step}/>)}</div>
        </header>
        <form ref={mobileForm} className={styles.mobileForm} onSubmit={event=>{if(step<3){event.preventDefault();advance();}else void copyRequest(event);}}>
          <div className={styles.mobileContent} key={step}>
            <h3 ref={stepHeading} tabIndex={-1}>{stepNames[step]}</h3>
            {step===0 && <><p>Choose the experience that inspires you.</p><div className={styles.mobileChoices}>{[["Trekking","🥾"],["Expeditions","⛰"],["Climbing","🧗"],["Tours","🧭"],["Custom adventure","🗺"],["Not sure yet","?"]].map(([kind,icon])=><button key={kind} type="button" aria-pressed={form.activity===kind} onClick={()=>{if(form.activity!==kind){set("activity",kind);set("destination","");}}}><span aria-hidden="true">{icon}</span>{kind}</button>)}</div></>}
            {step===1 && <>
              <MobileTripChoice id="destination" label="Preferred destination" value={form.destination} options={[{value:"",label:"Open to suggestions"},...options]} onChange={v=>set("destination",v)} searchable freeText placeholder="Choose or type destination" active={activeChoice} setActive={setActiveChoice}/>
              <MobileTripCalendar value={form.departure} onChange={v=>set("departure",v)} active={activeChoice} setActive={setActiveChoice}/>
              <label className={styles.inlineCheck}><input type="checkbox" checked={form.flexible} onChange={e=>set("flexible",e.target.checked)}/> My departure dates are flexible</label>
              <Input name="Trip length (days)"><input type="number" min="1" max="120" value={form.days} placeholder="Flexible / e.g. 12" onChange={e=>set("days",e.target.value)}/></Input>
            </>}
            {step===2 && <>
              <MobileTripChoice desktop={!mobile} id="v2-preference" label={"Trip preference *"} value={form.preference} options={["Either option","Group departure","Private trip","Customized trip"]} onChange={v=>set("preference",v)} active={activeChoice} setActive={setActiveChoice}/><Input name="Number of travelers *"><input type="number" min="1" max="100" required value={form.travelers} onChange={e=>set("travelers",e.target.value)}/></Input>
              <MobileTripChoice id="experience" label="Experience level" value={form.experience} options={[{value:"",label:"Not sure"},...["First-time adventurer","Active traveler","Experienced trekker","Technical climber"]]} onChange={v=>set("experience",v)} active={activeChoice} setActive={setActiveChoice}/>
              <MobileTripChoice id="accommodation" label="Accommodation" value={form.accommodation} options={[{value:"",label:"Please recommend"},...["Budget","Standard","Premium","Camping and trekking tents","Mix of hotel and tents"]]} onChange={v=>set("accommodation",v)} active={activeChoice} setActive={setActiveChoice}/>
              <details className={styles.mobileOptional}><summary>Budget and private accommodation (optional)</summary><MobileTripChoice id="currency" label="Budget currency" value={form.currency} options={["USD","PKR","EUR","GBP","AED"]} onChange={v=>set("currency",v)} active={activeChoice} setActive={setActiveChoice}/><Input name="Budget per person"><input type="number" min="0" value={form.budget} onChange={e=>set("budget",e.target.value)}/></Input>{([ ["hotelSingle","Private hotel room"],["tentSingle","Private tent"] ] as const).map(([key,label])=><MobileTripChoice key={key} id={key} label={label} value={form[key]} options={["Not sure","Yes","No"]} onChange={v=>set(key,v)} active={activeChoice} setActive={setActiveChoice}/>)}</details>
              <Input name="Additional requests (optional)"><textarea rows={3} maxLength={2000} value={form.needs} onChange={e=>set("needs",e.target.value)} placeholder="Tell us what you would like to arrange."/><small>Please do not include passport, payment or medical information.</small></Input>
            </>}
            {step===3 && <>
              <dl className={styles.mobileSummary}>{[["Adventure",form.activity],["Destination",form.destination||"Open to suggestions"],["Departure",form.departure||"Flexible"],["Duration",form.days?form.days+" days":"Flexible"],["Travelers",form.travelers],["Experience",form.experience||"To be discussed"]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              <Input name="First name *"><input required autoComplete="given-name" value={form.firstName} onChange={e=>set("firstName",e.target.value)}/></Input>
              <Input name="Last name *"><input required autoComplete="family-name" value={form.lastName} onChange={e=>set("lastName",e.target.value)}/></Input>
              <MobileTripChoice desktop={!mobile} id="v2-country" label={"Country *"} value={form.country} options={countries} onChange={v=>set("country",v)} active={activeChoice} setActive={setActiveChoice} searchable/>
              <Input name="Email *"><input required type="email" autoComplete="email" value={form.email} onChange={e=>set("email",e.target.value)}/></Input>
              <Input name="Phone / WhatsApp"><input type="tel" autoComplete="tel" value={form.phone} onChange={e=>set("phone",e.target.value)}/></Input>
              <label className={styles.inlineCheck}><input type="checkbox" required checked={form.consent} onChange={e=>set("consent",e.target.checked)}/> I agree to share these details for a response to my trip enquiry. *</label>
              <p className={styles.disclaimer}>An enquiry is not a confirmed booking. Your request is saved for our team.</p>
              {whatsapp && <a className={styles.secondary} target="_blank" rel="noopener noreferrer" href={whatsappLink(whatsapp, buildEnquiry(form))} onClick={e=>{if(!validContact())e.preventDefault();}}>Open WhatsApp</a>}
              <p className={styles.notice} role="status">{notice}</p>
            </>}
          </div>
          <div className={styles.mobileActions}>{step>0&&<button type="button" className={styles.secondary} onClick={()=>setStep(n=>n-1)}>Back</button>}<button type="submit" className={styles.primary} disabled={sending||submitted}>{step===3?(sending?"Sending…":"Send Your Request"):"Continue"}<ArrowUpRight size={17}/></button></div>
        </form>
      </div>
    </div>,document.body);
  return createPortal(
    <div className={styles.overlay} onMouseDown={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="indus-trip-modal-title" ref={dialogRef}>
        <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Close trip enquiry"><X size={23}/></button>
        <header className={styles.heading}>
          <p className={styles.kicker}>CREATE YOUR OWN JOURNEY</p>
          <h2 id="indus-trip-modal-title">Plan Your <span>Adventure</span></h2>
          
        </header>
        <form className={styles.form} onSubmit={copyRequest}>
          <h3>01 <span>Adventure preferences</span></h3>
          <div className={styles.grid}>
            <MobileTripChoice desktop id="desktop-activity" label="Adventure type *" value={form.activity} options={["Custom adventure", "Trekking", "Expeditions", "Climbing", "Tours"]} onChange={v=>{set("activity",v);set("destination","")}} active={activeChoice} setActive={setActiveChoice} triggerRef={initialRef}/>
            <MobileTripChoice desktop id="desktop-destination" label="Preferred destination or trip" value={options.includes(form.destination) ? form.destination : (form.destination ? "custom" : "")} options={[{value:"",label:"Open to suggestions"},...options,{value:"custom",label:"Other / custom destination"}]} onChange={v=>set("destination",v==="custom"?"Other destination (details below)":v)} active={activeChoice} setActive={setActiveChoice} searchable={options.length>8}/>
            <Input name="Departure date"><input type="date" value={form.departure} onChange={e => set("departure",e.target.value)}/></Input>
            <Input name="Trip length (days)"><input type="number" min="1" max="120" placeholder="e.g. 12" value={form.days} onChange={e => set("days", e.target.value)}/></Input>
            <MobileTripChoice desktop={!mobile} id="v2-preference" label={"Trip preference *"} value={form.preference} options={["Either option","Group departure","Private trip","Customized trip"]} onChange={v=>set("preference",v)} active={activeChoice} setActive={setActiveChoice}/><Input name="Number of travelers *"><input type="number" min="1" max="100" required value={form.travelers} onChange={e => set("travelers", e.target.value)}/></Input>
            <MobileTripChoice desktop id="desktop-experience" label="Experience level" value={form.experience} options={[{value:"",label:"Select experience level"},... ["First-time adventurer","Active traveler","Experienced trekker","Technical climber"]]} onChange={v=>set("experience",v)} active={activeChoice} setActive={setActiveChoice}/>
          </div>
          <p className={styles.tinyHelp}>For any other destination, describe the location in the detailed request below.</p>
          <label className={styles.inlineCheck}><input type="checkbox" checked={form.flexible} onChange={e=>set("flexible",e.target.checked)}/> My departure dates are flexible</label>
          <h3>02 <span>Travel preferences</span></h3>
          <div className={styles.grid}>
            <MobileTripChoice desktop id="desktop-accommodation" label="Accommodation" value={form.accommodation} options={[{value:"",label:"Please recommend"},... ["Budget","Standard","Premium","Camping and trekking tents","Mix of hotel and tents"]]} onChange={v=>set("accommodation",v)} active={activeChoice} setActive={setActiveChoice}/>
            <MobileTripChoice desktop id="desktop-currency" label="Budget currency" value={form.currency} options={["USD","PKR","EUR","GBP","AED"]} onChange={v=>set("currency",v)} active={activeChoice} setActive={setActiveChoice}/>
            <Input name="Approximate budget per person"><input type="number" min="0" placeholder="Optional" value={form.budget} onChange={e=>set("budget",e.target.value)}/></Input>
            <MobileTripChoice desktop id="desktop-hotelSingle" label="Private hotel room" value={form.hotelSingle} options={["Not sure","Yes","No"]} onChange={v=>set("hotelSingle",v)} active={activeChoice} setActive={setActiveChoice}/>
            <MobileTripChoice desktop id="desktop-tentSingle" label="Private tent" value={form.tentSingle} options={["Not sure","Yes","No"]} onChange={v=>set("tentSingle",v)} active={activeChoice} setActive={setActiveChoice}/>
          </div>
          <h3>03 <span>Describe your ideal trip</span></h3>
          <label className={styles.field}><span>What exactly would you like us to arrange? (Optional)</span><textarea maxLength={2000} rows={5} value={form.needs} onChange={e=>set("needs",e.target.value)} placeholder="Tell us about the places you want to visit, activities, transportation, hotel or tent preferences, special requirements, food preferences and anything else important to you."/><small>Optional. Please don&apos;t include passport numbers, health records or payment information.</small></label>
          <h3>04 <span>Your contact details</span></h3>
          <div className={styles.grid}>
            <Input name="First name *"><input required autoComplete="given-name" value={form.firstName} onChange={e=>set("firstName",e.target.value)}/></Input>
            <Input name="Last name *"><input required autoComplete="family-name" value={form.lastName} onChange={e=>set("lastName",e.target.value)}/></Input>
            <MobileTripChoice desktop={!mobile} id="v2-country" label={"Country *"} value={form.country} options={countries} onChange={v=>set("country",v)} active={activeChoice} setActive={setActiveChoice} searchable/>
            <Input name="Email *"><input required type="email" autoComplete="email" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="name@example.com"/></Input>
            <Input name="Phone / WhatsApp"><input type="tel" autoComplete="tel" value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="+ country code"/></Input>
          </div>
          <label className={styles.inlineCheck}><input type="checkbox" required checked={form.consent} onChange={e=>set("consent",e.target.checked)}/> I agree to share these details for a response to my trip enquiry. *</label>
          
          <div className={styles.actions}>
            <button type="submit" className={styles.primary} disabled={sending||submitted}>{sending?"Sending…":"Send Your Request"} <ArrowUpRight size={17}/></button>
            {whatsapp && <a className={styles.secondary} target="_blank" rel="noopener noreferrer" href={whatsappLink(whatsapp, buildEnquiry(form))}>Open WhatsApp</a>}
          </div>
          <p className={styles.notice} role="status" style={notice ? undefined : { margin: 0, padding: 0, minHeight: 0 }}>{notice}</p>
        </form>
      </div>
    </div>, document.body);
}
