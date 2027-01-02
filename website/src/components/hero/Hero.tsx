"use client";

import {adventureOfferingLink} from '@/lib/cms/destination-path';
import type {CardEntry} from "@/lib/cms/adventure-catalog-model";
import CompactMobileSearch from "@/components/mobile/CompactMobileSearch";

import VoiceSearchButton from '@/components/mobile/VoiceSearchButton';

import { CardGrid } from "@/components/cards/AdventureCard";
import AdventureResultCard from "../adventure-results/AdventureResultCard";
import ctaStyles from "../team/TeamSection.module.css";
import { Fragment, useEffect, useId, useMemo, useRef, useState } from "react";
import Link from '@/components/performance/NavigationLink';
import { responsiveImageProps } from "@/lib/indus-responsive-images";
import {cards,str,link,type Fields,type HomeKey} from "@/lib/indus-home";
import {
  ArrowRight, ArrowUpRight, CalendarDays, Camera, Check,
  ChevronDown, CircleHelp, Compass, Footprints, ListFilter,
  MapPinned, Search, ShieldCheck, Signal,
} from "lucide-react";


type Choice = { value: string; label: string; detail?: string };
type FilterKey = "experience" | "duration" | "level";
type Filters = Record<FilterKey, string>;
type Adventure = {
  image?:string;
  title: string;
  description: string;
  type: string;
  href: string;
  length: string;
  level: string;
  region: string;
  experiences: string[];
  durations: string[];
  levels: string[];
};

const experienceChoices: Choice[] = [
  { value: "all", label: "All experiences", detail: "See everything we offer" },
  { value: "tours", label: "Scenic & Cultural Tours", detail: "Mountain views, villages and heritage" },
  { value: "trekking", label: "Hiking & Trekking", detail: "Walk through incredible mountain scenery" },
  { value: "expeditions", label: "Mountaineering Expeditions", detail: "High-altitude summit objectives" },
  { value: "climbing", label: "Rock Climbing", detail: "Technical rock and alpine objectives" },
];

// INDUS_FEATURED_TABS_V1
const homeAdventureTabs = [
  {value:"all",label:"All Adventures",href:"/#indus-adventure-results"},
  {value:"trekking",label:"Trekking",href:"/trekking"},
  {value:"expeditions",label:"Expeditions",href:"/expeditions"},
  {value:"climbing",label:"Climbing",href:"/climbing"},
  {value:"tours",label:"Tours",href:"/journeys"},
] as const;

type HomeAdventureTab = typeof homeAdventureTabs[number]["value"];
const durationChoices: Choice[] = [
  { value: "all", label: "Any duration" },
  { value: "short", label: "Up to 7 days" },
  { value: "medium", label: "8-14 days" },
  { value: "long", label: "15-21 days" },
  { value: "extended", label: "22+ days" },
];
const levelChoices: Choice[] = [
  { value: "all", label: "All experience levels" },
  { value: "beginner", label: "First-time adventurer" },
  { value: "active", label: "Active traveler" },
  { value: "trekker", label: "Experienced trekker" },
  { value: "expert", label: "Technical climber" },
];
// indus-eight-card-results-v1: initial cards match all three visible dropdown choices.
const defaults: Filters = { experience: "all", duration: "all", level: "all" };

// Illustration-only catalog. Replace durations and skill assessments with verified itinerary data.
const originalAdventures: Adventure[] = [
  { title: "Hunza Valley Tour", type: "Scenic & Cultural Tours", href: "/destinations/journeys/hunza-valley-tour", description: "Discover mountain villages, dramatic valleys, and the northern region's living culture.", region: "Hunza Valley", length: "About 1-2 weeks", level: "Scenic travel", experiences: ["tours"], durations: ["short", "medium"], levels: ["beginner", "active"] },
  { title: "Skardu Valley Tour", type: "Scenic & Cultural Tours", href: "/destinations/journeys/skardu-valley-tour", description: "Explore Baltistan's remarkable lakes, landscapes, and cultural landmarks.", region: "Baltistan", length: "About 1-2 weeks", level: "Scenic travel", experiences: ["tours"], durations: ["short", "medium"], levels: ["beginner", "active"] },
  { title: "Fairy Meadows Trek", type: "Hiking & Trekking", href: "/trekking/fairy-meadows-trek", description: "Iconic Nanga Parbat views with walking and challenging mountain-road access.", region: "Nanga Parbat", length: "Sample: up to 7 days", level: "Active traveler", experiences: ["trekking"], durations: ["short"], levels: ["active", "trekker"] },
  { title: "Nangma Valley Trek", type: "Hiking & Trekking", href: "/trekking/nangma-valley-trek", description: "A spectacular mountain valley framed by soaring granite walls and remote trails.", region: "Baltistan", length: "Sample: 8-14 days", level: "Active hiking", experiences: ["trekking"], durations: ["medium"], levels: ["active", "trekker"] },
  { title: "K2 Base Camp Trek", type: "Hiking & Trekking", href: "/destinations/trekking/k2-base-camp-trek", description: "An iconic, demanding high-altitude journey through the Karakoram.", region: "Baltoro Glacier", length: "Sample: 15-21 days", level: "Experienced trekker", experiences: ["trekking"], durations: ["long", "extended"], levels: ["trekker"] },
  { title: "Spantik Expedition", type: "Mountaineering Expeditions", href: "/expeditions/spantik-expedition", description: "A serious high-altitude climbing objective that calls for mountaineering experience.", region: "Karakoram", length: "Sample: 22+ days", level: "Experienced climber", experiences: ["expeditions"], durations: ["extended"], levels: ["expert"] },
  { title: "K2 Expedition", type: "Mountaineering Expeditions", href: "/expeditions/k2-expedition", description: "One of the world's most demanding 8,000-meter mountaineering objectives.", region: "Karakoram", length: "Sample: 22+ days", level: "Expert expedition", experiences: ["expeditions"], durations: ["extended"], levels: ["expert"] },
  { title: "Great Trango Tower", type: "Rock Climbing", href: "/climbing/great-trango-tower", description: "A celebrated granite big-wall objective for experienced technical climbers.", region: "Trango Towers", length: "Sample: 22+ days", level: "Expert technical", experiences: ["climbing"], durations: ["extended"], levels: ["expert"] },
];

function FilterDropdown({ label, id, value, choices, icon: Icon, open, onToggle, onPick }: {
  label: string; id: string; value: string; choices: Choice[];
  icon: typeof Camera; open: boolean; onToggle: () => void; onPick: (value: string) => void;
}) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const selected = choices.find(item => item.value === value) ?? choices[0];
  const selectedIndex = choices.findIndex(item => item.value === value);
  const focusOption = (index: number) => optionsRef.current[(index + choices.length) % choices.length]?.focus();
  return (
    <div className={`${"indus-field [position:relative] [min-width:0] [@media(max-width:700px)]:[z-index:auto]"} ${open ? "indus-fieldOpen [&_.indus-trigger]:[background:#effaf7] [&_.indus-trigger]:[border-color:#13aa9e] [&_.indus-trigger]:[box-shadow:0_0_0_3px_#16b7a723] [&_.indus-chevron]:[transform:rotate(180deg)] [&_.indus-menu]:[opacity:1] [&_.indus-menu]:[visibility:visible] [&_.indus-menu]:[pointer-events:auto] [&_.indus-menu]:[transform:translateY(0)_scale(1)] [@media(max-width:700px)]:[z-index:35]" : ""}`}>
      <button ref={triggerRef} type="button" className={"indus-trigger [display:flex] [align-items:center] [gap:12px] [text-align:left] [padding:12px_13px] [width:100%] [min-height:72px] [border-radius:12px] [border:1px_solid_#d7e4e3] [background:#f8fbfa] [transition:background_.2s,border-color_.2s,transform_.2s,box-shadow_.2s] [cursor:pointer] [color:#0b2635] [&:hover]:[background:#eff9f6] [&:hover]:[border-color:#69cbbb]  [@media(prefers-reduced-motion:reduce)]:[transition:none]"} aria-expanded={open} aria-haspopup="listbox" aria-controls={`${id}-choices`} onClick={onToggle}
        onKeyDown={event => { if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") { if (!open) { event.preventDefault(); onToggle(); requestAnimationFrame(() => focusOption(Math.max(0, selectedIndex))); } } }}>
        <span className={"indus-fieldIcon [width:42px] [height:42px] [display:grid] [place-items:center] [background:#e5f5f1] [border-radius:10px] [flex-shrink:0] [color:#118c82]"}><Icon size={23} strokeWidth={1.9} /></span>
        <span className={"indus-fieldCopy [display:flex] [min-width:0] [flex:1] [flex-direction:column] [gap:5px]"}><span className={"indus-fieldLabel [color:#617985] [font-size:10px] [letter-spacing:.08em] [font-weight:800]"}>{label}</span><strong className={"indus-fieldValue [font-size:13px] [font-weight:750] [line-height:1.3]"}>{selected.label}</strong></span>
        <ChevronDown size={18} className={"indus-chevron [color:#158e84] [flex-shrink:0] [transition:transform_.23s] [@media(prefers-reduced-motion:reduce)]:[transition:none]"} />
      </button>
      <div className={"indus-menu [position:absolute] [top:calc(100%_+_7px)] [left:0] [width:max(100%,260px)] [max-width:360px] [z-index:30] [padding:7px] [border-radius:12px] [border:1px_solid_#d8e7e4] [background:#fff] [box-shadow:0_20px_40px_#071c293b] [opacity:0] [visibility:hidden] [pointer-events:none] [transform:translateY(-9px)_scale(.97)] [transform-origin:top_left] [transition:opacity_.22s,visibility_.22s,transform_.3s_cubic-bezier(.2,.8,.22,1.16)] [@media(max-width:700px)]:[width:100%] [@media(max-width:700px)]:[max-width:none] [@media(prefers-reduced-motion:reduce)]:[transition:none]"} role="listbox" id={`${id}-choices`} aria-label={label} aria-hidden={!open}>
        {choices.map((item, index) => (
          <button key={item.value} ref={el => { optionsRef.current[index] = el; }} type="button" role="option" tabIndex={open ? 0 : -1}
            aria-selected={value === item.value} className={`${"indus-option [width:100%] [display:flex] [justify-content:space-between] [align-items:center] [gap:12px] [text-align:left] [padding:12px] [border:0] [border-radius:8px] [background:#fff] [color:#193946] [cursor:pointer] [font-size:13px] [transition:background_.15s,transform_.15s] [&:hover]:[background:#eaf8f4]  [&:focus-visible]:[background:#eaf8f4] [&:focus-visible]:[transform:translateX(2px)] [&_small]:[display:block] [&_small]:[font-size:11px] [&_small]:[color:#6c8089] [&_small]:[margin-top:3px] [&_small]:[line-height:1.4] [&_svg]:[flex-shrink:0] [&_svg]:[color:#119b8b] [@media(prefers-reduced-motion:reduce)]:[transition:none]"} ${value === item.value ? "indus-optionSelected [background:#e3f5f0] [color:#047e73]" : ""}`}
            onClick={() => { onPick(item.value); triggerRef.current?.focus(); }}
            onKeyDown={event => {
              if (event.key === "ArrowDown") { event.preventDefault(); focusOption(index + 1); }
              if (event.key === "ArrowUp") { event.preventDefault(); focusOption(index - 1); }
              if (event.key === "Home") { event.preventDefault(); focusOption(0); }
              if (event.key === "End") { event.preventDefault(); focusOption(choices.length - 1); }
              if (event.key === "Escape") { event.preventDefault(); onToggle(); triggerRef.current?.focus(); }
            }}>
            <span><span className={"indus-optionName [font-weight:700]"}>{item.label}</span>{item.detail && <small>{item.detail}</small>}</span>
            {value === item.value && <Check size={16} aria-hidden="true" />}
          </button>
        ))}
      </div>
    </div>
  );
}

type HeroContent = Partial<Record<"title"|"highlight"|"description"|"eyebrow"|"button"|"link"|"secondaryButton"|"secondaryLink"|"image"|"alt", string>>;
export default function Hero({ slots, content, sectionOrder, results, catalog }: { catalog:CardEntry[]; content?: HeroContent; slots: Partial<Record<HomeKey, React.ReactNode>>; sectionOrder?:HomeKey[]; results?:Fields }) {
  // Hero sizing is owned by the shared responsive CSS, before hydration.
  const [filters, setFilters] = useState<Filters>(defaults);
  const [mobileQuery,setMobileQuery]=useState("");
  useEffect(()=>{const mq=window.matchMedia("(max-width:767px)");const reset=()=>{if(!mq.matches)setMobileQuery("")};mq.addEventListener("change",reset);return()=>mq.removeEventListener("change",reset)},[]);
  const [applied, setApplied] = useState<Filters>(defaults);
  const [homeCategory,setHomeCategory] = useState<HomeAdventureTab>("all");
  const [open, setOpen] = useState<FilterKey | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLElement>(null);
  const uid = useId().replace(/:/g, "");
  useEffect(() => {
    function handlePointer(event: PointerEvent) { if (containerRef.current && !containerRef.current.contains(event.target as Node)) setOpen(null); }
    function handleKey(event: KeyboardEvent) { if (event.key === "Escape") setOpen(null); }
    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => { document.removeEventListener("pointerdown", handlePointer); document.removeEventListener("keydown", handleKey); };
  }, []);
  const curated = useMemo(()=>cards<Adventure>(results,originalAdventures,r=>({title:str(r.title),description:str(r.description),type:str(r.type),href:link(r.href,"/journeys"),length:str(r.length),level:str(r.level),region:str(r.region),experiences:Array.isArray(r.experiences)?r.experiences.filter((v):v is string=>typeof v==="string"):[],durations:Array.isArray(r.durations)?r.durations.filter((v):v is string=>typeof v==="string"):[],levels:Array.isArray(r.levels)?r.levels.filter((v):v is string=>typeof v==="string"):[]})),[results]);
  const adventures=useMemo(()=>{const selected=new Map(curated.map(c=>[c.href,c]));const list=catalog.map(c=>{const original=selected.get(c.href),o=c.overrides;const kind=c.href.split('/')[1],experience=kind==='journeys'?'tours':kind;
   const dayCount=Number(c.durationText?.match(/^\d+/)?.[0]);const durations=dayCount>0?[dayCount<=7?'short':dayCount<=14?'medium':dayCount<=21?'long':'extended']:original?.durations??[];
   const difficulty=(o.level??c.level).toLowerCase();const inferred=/technical|expert|advanced|strenuous/.test(difficulty)?['expert']:/challenging|experienced/.test(difficulty)?['trekker']:/moderate|active/.test(difficulty)?['active']:/beginner|easy/.test(difficulty)?['beginner']:[];
   const levels=o.level?inferred:original?.levels??inferred;
   const item:Adventure={title:o.title??original?.title??c.title,description:o.description??original?.description??c.description,type:original?.type??(experienceChoices.find(x=>x.value===experience)?.label??'Adventure'),href:adventureOfferingLink(c.href),length:c.durationText??original?.length??'Confirm duration',level:o.level??original?.level??c.level,region:o.region??original?.region??c.region,experiences:[experience],durations,levels,image:o.image??(!original?c.image:undefined)};
   return {item,cmsFeatured:c.featured,featured:c.featured||!!original,rank:original?curated.indexOf(original):curated.length};});return list.sort((a,b)=>a.rank-b.rank);},[catalog,curated]);
  const matches = useMemo(() => adventures.filter(({item,featured}) =>
    (featured||!!mobileQuery.trim()||applied.experience!=="all"||applied.duration!=="all"||applied.level!=="all") &&
    (!mobileQuery.trim() || mobileQuery.toLowerCase().trim().split(/\s+/).every(word=>`${item.title} ${item.region} ${item.description} ${item.type}`.toLowerCase().includes(word))) &&
    (applied.experience === "all" || item.experiences.includes(applied.experience)) &&
    (applied.duration === "all" || item.durations.includes(applied.duration)) &&
    (applied.level === "all" || item.levels.includes(applied.level))
  ).map(x=>x.item), [applied,mobileQuery,adventures]);
  const select = (key: FilterKey, value: string) => { setFilters(prev => ({ ...prev, [key]: value })); setOpen(null); };
  function search() {
    setOpen(null);
    setApplied({ ...filters });
    window.requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }));
  }
  const hasFilters = !!mobileQuery.trim() || applied.experience !== "all" || applied.duration !== "all" || applied.level !== "all";

  const featuredCards = useMemo(() => {
    const unique = new Map<string,typeof adventures[number]>();

    const ranked = [...adventures].sort((a,b) =>
      Number(b.cmsFeatured)-Number(a.cmsFeatured) ||
      a.rank-b.rank ||
      a.item.title.localeCompare(b.item.title)
    );

    for (const entry of ranked) {
      if (!unique.has(entry.item.href)) {
        unique.set(entry.item.href,entry);
      }
    }

    const available = [...unique.values()];

    if (homeCategory !== "all") {
      return available
        .filter(x=>x.item.experiences.includes(homeCategory))
        .slice(0,4)
        .map(x=>x.item);
    }

    const chosen:typeof available = [];

    for (const category of ["trekking","expeditions","climbing","tours"]) {
      const entry = available.find(x =>
        x.item.experiences.includes(category) &&
        !chosen.some(y=>y.item.href===x.item.href)
      );

      if (entry) chosen.push(entry);
    }

    for (const entry of available) {
      if (chosen.length >= 4) break;
      if (!chosen.some(x=>x.item.href===entry.item.href)) {
        chosen.push(entry);
      }
    }

    return chosen.slice(0,4).map(x=>x.item);
  },[adventures,homeCategory]);



  const [showAllAdventures,setShowAllAdventures] = useState(false);

  const visibleCards = hasFilters
    ? matches
    : showAllAdventures && homeCategory==="all"
      ? [...new Map(adventures.map(x=>[x.item.href,x.item])).values()]
      : featuredCards;

  function selectHomeCategory(value:HomeAdventureTab) {
    setHomeCategory(value); setShowAllAdventures(false);
    setFilters(defaults);
    setApplied(defaults);
    setMobileQuery("");
    setOpen(null);
  }
const defaultHero = "/images/indus-hero-photo.jpg";
  const heroPhoto = content?.image || defaultHero;
  const nodes:Partial<Record<HomeKey,React.ReactNode>> = {...slots,Hero:(<section className={"indus-hero [position:relative] [isolation:isolate] [min-height:740px] [background:#081f2d] [color:#fff] [overflow:visible]"} aria-labelledby="indus-hero-title">
        <div className={"indus-background [position:absolute] [inset:0] [pointer-events:none] [z-index:-2] [background-color:#284556] [opacity:0.88] [filter:blur(2px)] [transform:none] [clip-path:inset(0)]"} aria-hidden="true">
          <img src={heroPhoto} {...(heroPhoto===defaultHero?responsiveImageProps(heroPhoto,"100vw"): {})} alt={content?.alt ?? ""} loading="eager" fetchPriority="high" decoding="async" style={{display:"block",width:"100%",height:"100%",objectFit:"cover",objectPosition:"center"}} onError={event=>{const img=event.currentTarget;img.alt="";img.removeAttribute("srcset");img.removeAttribute("sizes");if(!img.src.endsWith(defaultHero)&&!img.src.endsWith("/images/indus-hero-fallback.svg"))img.src=defaultHero;else if(!img.src.endsWith("/images/indus-hero-fallback.svg"))img.src="/images/indus-hero-fallback.svg";}}/>
        </div>
        <div className={"indus-overlay [position:absolute] [inset:0] [pointer-events:none] [z-index:-1] [background:linear-gradient(90deg,rgba(4,18,29,.89)_0%,rgba(4,18,29,.68)_45%,rgba(4,18,29,.14)_100%),linear-gradient(0deg,rgba(3,18,29,.52),transparent_58%)]"} aria-hidden="true" />
        <div className={"indus-heroInner [width:calc(100%_-_2_*_var(--indus-content-gutter))] [max-width:var(--indus-content-width)] [margin:auto] [padding:70px_0_85px] [@media(max-width:1100px)]:[padding:55px_0_85px] [@media(max-width:700px)]:[padding:45px_0_75px]"}>
          <div className={"indus-intro [max-width:1010px] [animation:rise_.7s_both] [@media(prefers-reduced-motion:reduce)]:[animation:none]"}>
            <p className={"indus-eyebrow [display:flex] [align-items:center] [gap:16px] [font-size:12px] [font-weight:800] [letter-spacing:.26em] [margin:0_0_28px] [color:#e7fcfb] [&_span]:[color:#33c9bc] [@media(max-width:700px)]:[font-size:9px] [@media(max-width:700px)]:[letter-spacing:.13em] [@media(max-width:700px)]:[gap:9px] [@media(max-width:700px)]:[flex-wrap:wrap]"}>{content?.eyebrow && content.eyebrow !== "PAKISTAN • KARAKORAM • HIMALAYA" ? content.eyebrow : <>PAKISTAN <span>&bull;</span> KARAKORAM <span>&bull;</span> HIMALAYA</>}</p>
            <h1 id="indus-hero-title" className="indus-glass-title"><span>{content?.title ?? "Discover"} <span className="indus-glass-accent">{content?.highlight ?? "Pakistan."}</span></span><span aria-hidden="true" className="indus-glass-shine">{content?.title ?? "Discover"} {content?.highlight ?? "Pakistan."}</span></h1>
            <p className={"indus-description [font-size:clamp(14px,1.25vw,19px)] [line-height:1.65] [max-width:730px] [margin:20px_0_0] [color:#eaf6f5] [@media(max-width:700px)]:[font-size:14px]"}>{content?.description ?? "Expert-led treks, expeditions, climbing and cultural journeys across Pakistan."}</p>
          </div>
<div data-indus-intent-card data-hero-cta="true" className="mt-7 flex flex-wrap gap-3 max-[700px]:flex-col"><Link prefetch={false} data-indus-route-warm="true" href={content?.link ?? "#indus-adventure-results"} className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[linear-gradient(to_right,#087b78_50%,#14a797_50%)] bg-[length:200%_100%] bg-right px-6 py-3 font-bold text-white transition-[background-position,transform,box-shadow] duration-[420ms] hover:bg-left  hover:shadow-xl active:scale-95">{content?.button ?? "Explore Adventures"} <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"/></Link><Link prefetch={false} href={content?.secondaryLink ?? "/journeys/custom"} className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/70 bg-white/10 px-6 py-3 font-bold text-white transition-all duration-300  hover:bg-white hover:text-[#0b2635] hover:shadow-xl active:scale-95" data-indus-section-cta="true">{content?.secondaryButton ?? "Plan Your Trip"} <ArrowUpRight size={18}/></Link></div>

        </div>
      </section>),AdventureResults:(<section className={"indus-results [background:#f4f8f7] [color:#102e3a] [scroll-margin-top:100px] [padding:48px_max(var(--indus-content-gutter),calc((100%_-_var(--indus-content-width))/2))_48px] [@media(max-width:700px)]:[padding:32px_var(--indus-content-gutter)_32px]"} id="indus-adventure-results" ref={resultsRef} aria-labelledby="indus-results-title">
        <div className={"indus-resultsTop [display:flex] [justify-content:space-between] [align-items:end] [gap:20px] [&_h2]:[font-family:Georgia,serif] [&_h2]:[font-size:clamp(28px,3.3vw,43px)] [&_h2]:[font-weight:500] [&_h2]:[letter-spacing:-.03em] [&_h2]:[margin:7px_0] [@media(max-width:700px)]:[align-items:flex-start] [@media(max-width:700px)]:[flex-direction:column]"}>
          <div><p className={"indus-resultsEyebrow [display:flex] [gap:7px] [align-items:center] [color:#09968b] [font-size:11px] [letter-spacing:.12em] [font-weight:800]"}><ListFilter size={16}/> {str(results?.eyebrow,"EXPLORE YOUR OPTIONS")}</p><h2 id="indus-results-title">{hasFilters ? <>Adventures matching your <span style={{ color: "#118f84" }}>search</span></> : <>{str(results?.title,"Discover your next")} <span style={{ color: "#118f84" }}>{str(results?.highlight,"adventure")}</span></>}</h2></div>
          {hasFilters && <button type="button" className={"indus-clear [background:#fff] [border:1px_solid_#cedfdb] [border-radius:8px] [padding:11px_14px] [display:inline-flex] [align-items:center] [gap:8px] [color:#194552] [font-weight:700] [cursor:pointer] [&:hover]:[border-color:#17a99a] [&:hover]:[color:#078e81]"} onClick={() => { setFilters(defaults); setApplied(defaults); setMobileQuery(""); }}>Clear filters <ArrowRight size={15}/></button>}
        </div>

        {!hasFilters&&(
          <div className="indus-featured-navigation">
            <p className="indus-featured-subtitle">
              Remarkable journeys. Unforgettable experiences.
            </p>

            <div className="indus-featured-tabs"
                 role="group"
                 aria-label="Adventure categories">

              {homeAdventureTabs.map(tab=>(
                <button
                  key={tab.value}
                  type="button"
                  aria-pressed={homeCategory===tab.value}
                  onClick={()=>selectHomeCategory(tab.value)}
                >
                  {tab.label}
                </button>
              ))}

            </div>
          </div>
        )}

        <div style={{marginTop:22}}><CardGrid live>
          {visibleCards.length ? visibleCards.map(item => <AdventureResultCard key={item.href} item={item} selectedLevel={applied.level} />) : <div className={"indus-empty [grid-column:1/-1] [background:#fff] [padding:40px_25px] [text-align:center] [border-radius:14px] [&_svg]:[color:#149f93] [&_h3]:[font-size:23px] [&_h3]:[margin:10px_0] [&_p]:[color:#607682] [&_button]:[background:#149f93] [&_button]:[color:#fff] [&_button]:[border:0] [&_button]:[border-radius:7px] [&_button]:[padding:11px_18px] [&_button]:[cursor:pointer]"}><Compass size={26}/><h3>No exact matches in this sample</h3><p>Try a broader duration or experience level. You can also ask for a custom plan.</p><button type="button" onClick={() => { setFilters(defaults); setApplied(defaults); setMobileQuery(""); }}>Show all ideas</button></div>}

        </CardGrid></div>

        {/* INDUS_SINGLE_ADVENTURE_CTA */}
        {!hasFilters && (
          <div className="mt-8 flex justify-center">
            {homeCategory==="all" ? (
              <button
                type="button"
                aria-expanded={showAllAdventures}
                onClick={()=>setShowAllAdventures(v=>!v)}
                className={ctaStyles.cta} data-indus-section-cta="true"
              >
                {showAllAdventures
                  ? "Show Featured Adventures"
                  : "Explore All Adventures"}
                <ArrowUpRight size={18} aria-hidden="true"/>
              </button>
            ) : (
              <Link
                prefetch={false}
                href={homeAdventureTabs.find(t=>t.value===homeCategory)!.href}
                className={ctaStyles.cta} data-indus-section-cta="true"
              >
                Explore All {homeAdventureTabs.find(t=>t.value===homeCategory)?.label}
                <ArrowUpRight size={18} aria-hidden="true"/>
              </Link>
            )}
          </div>
        )}





      </section>)};
  return <>{(sectionOrder??["Hero","TrustSection","AdventureTypes","AdventureResults","TeamSection","GallerySection","TravelerExperiences","TravelGuides"]).map(k=><Fragment key={k}>{nodes[k]}</Fragment>)}</>;
}












