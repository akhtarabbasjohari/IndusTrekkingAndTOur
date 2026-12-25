"use client";
import {mergeOrdered} from "@/lib/cms/public-contract";
import {adventureOfferingLink} from '@/lib/cms/destination-path';
import { responsiveImageProps } from "@/lib/indus-responsive-images";
// INDUS_STABLE_DROPDOWN_V2: Dropdown stays open until explicit dismissal.

import { useEffect, useRef, useState } from "react";
import Link from '@/components/performance/NavigationLink';
import {usePathname} from "next/navigation";
import navStyles from "./HeaderNavigation.module.css";
import SavedLink from "@/components/saved/SavedLink";


type Menu = {
  label: string;
  href: string;
  items?: { label: string; href: string }[];
};

const originalMenus: Menu[] = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  {
    label: "Expeditions",
    href: "/expeditions",
    items: [
      { label: "K2 Expedition", href: "/expeditions/k2-expedition" },
      { label: "Broad Peak Expedition", href: "/expeditions/broad-peak-expedition" },
      { label: "Nanga Parbat Expedition", href: "/expeditions/nanga-parbat-expedition" },
      { label: "Gasherbrum I & II Expeditions", href: "/expeditions/gasherbrum-expeditions" },
      { label: "Spantik Expedition", href: "/expeditions/spantik-expedition" },
      { label: "Rakaposhi Expedition", href: "/expeditions/rakaposhi-expedition" },
      { label: "Laila Peak Expedition", href: "/expeditions/laila-peak-expedition" },
      { label: "Trango Towers Expedition", href: "/expeditions/trango-towers-expedition" },
    ],
  },
  {
    label: "Trekking",
    href: "/trekking",
    items: [
      { label: "K2 Base Camp Trek", href: "/trekking/k2-base-camp-trek" },
      { label: "K2 & Gondogoro La Trek", href: "/trekking/k2-gondogoro-la-trek" },
      { label: "Snow Lake – Hispar La Trek", href: "/destinations/trekking/snow-lake-hispar-la-trek" },
      { label: "Fairy Meadows Trek", href: "/trekking/fairy-meadows-trek" },
      { label: "Nanga Parbat Base Camp Trek", href: "/trekking/nanga-parbat-base-camp-trek" },
      { label: "Rakaposhi Base Camp Trek", href: "/trekking/rakaposhi-base-camp-trek" },
      { label: "Rush Lake Trek", href: "/trekking/rush-lake-trek" },
      { label: "Nangma Valley Trek", href: "/trekking/nangma-valley-trek" },
    ],
  },
  {
    label: "Climbing",
    href: "/climbing",
    items: [
      { label: "Great Trango Tower", href: "/climbing/great-trango-tower" },
      { label: "Trango (Nameless) Tower", href: "/climbing/trango-nameless-tower" },
      { label: "Shipton Spire", href: "/climbing/shipton-spire" },
      { label: "Uli Biaho Tower", href: "/climbing/uli-biaho-tower" },
      { label: "Amin Brakk", href: "/climbing/amin-brakk" },
      { label: "Latok & Ogre Peaks", href: "/climbing/latok-ogre-peaks" },
      { label: "Changi Tower", href: "/climbing/changi-tower" },
      { label: "Ladyfinger Peak", href: "/climbing/ladyfinger-peak" },
    ],
  },
  {
    label: "Tours",
    href: "/journeys",
    items: [
      { label: "Hunza Valley Tour", href: "/journeys/hunza-valley-tour" },
      { label: "Skardu Valley Tour", href: "/journeys/skardu-valley-tour" },
      { label: "Hunza & Skardu Grand Tour", href: "/journeys/hunza-skardu-grand-tour" },
      { label: "Deosai National Park Tour", href: "/journeys/deosai-national-park-tour" },
      { label: "Fairy Meadows Tour", href: "/journeys/fairy-meadows-tour" },
      { label: "Khunjerab Pass Tour", href: "/journeys/khunjerab-pass-tour" },
      { label: "Kalash Valley Cultural Tour", href: "/journeys/kalash-valley-cultural-tour" },
      { label: "Autumn & Blossom Tours", href: "/journeys/autumn-blossom-tours" },
    ],
  },
  {
    label: "Travel Essentials",
    href: "/travel-essentials",
    items: [
      { label: "Pakistan Visa & Entry Guide", href: "/travel-essentials/pakistan-visa-entry-guide" },
      { label: "Best Time to Visit Pakistan", href: "/travel-essentials/best-time-to-visit-pakistan" },
      { label: "Permits & Trekking Regulations", href: "/travel-essentials/permits-trekking-regulations" },
      { label: "Fitness & Altitude Preparation", href: "/travel-essentials/fitness-altitude-preparation" },
      { label: "Packing & Equipment Guide", href: "/travel-essentials/packing-equipment-guide" },
      { label: "Getting Here & Around", href: "/travel-essentials/getting-here-around" },
      { label: "Travel Safety & FAQs", href: "/travel-essentials/travel-safety-faqs" },
    ],
  },
  { label: "Blogs", href: "/blogs" },

  { label: "Contact Us", href: "/contact" },
];

function Chevron() {
  return <span className={"indus-chevron [display:inline-block] [color:#27c4b3] [font-size:16px] [line-height:1] [transition:transform_280ms_ease] [@media(prefers-reduced-motion:reduce)]:[transition:none]!"} aria-hidden="true">⌄</span>;
}

function BrandMark({logo}:{logo:string}) {
  return (
    <span className={"indus-brandCircle [width:92px] [height:92px] [min-width:92px] [flex-shrink:0] [display:flex] [align-items:center] [justify-content:center] [padding:11px] [box-sizing:border-box] [background:#ffffff] [border-radius:50%] [box-shadow:0_3px_12px_rgba(0,_0,_0,_0.12)] [&_.indus-brandMark]:[display:block] [&_.indus-brandMark]:[width:100%] [&_.indus-brandMark]:[height:100%] [&_.indus-brandMark]:[min-width:0] [&_.indus-brandMark]:[padding:0] [&_.indus-brandMark]:[margin:0] [&_.indus-brandMark]:[background:transparent] [&_.indus-brandMark]:[border-radius:0] [&_.indus-brandMark]:[object-fit:contain] [&_.indus-brandMark]:[object-position:center] [&_.indus-brandMark]:[flex-shrink:1] [&_.indus-brandMark]:[box-shadow:none] [@media(max-width:480px)]:[width:64px] [@media(max-width:480px)]:[height:64px] [@media(max-width:480px)]:[min-width:64px] [@media(max-width:480px)]:[padding:8px]"}>
      <img
      src={logo} {...responsiveImageProps(logo, "92px")}
      alt=""
      className={"indus-brandMark [width:66px] [height:67px] [flex-shrink:0] [@media(max-width:1440px)]:[width:50px] [@media(max-width:1440px)]:[height:54px] [@media(max-width:480px)]:[width:43px] [@media(max-width:480px)]:[height:48px]"}
      width={70}
      height={65}
      decoding="async"
    />
    </span>
  );
}

export default function Header({overrides={},logo="/images/indus-trekking-logo-header.png",namelessTarget,companyName="Indus Trekking & Tour",cta={label:"PLAN YOUR TRIP",href:"/journeys/custom",visible:true}}:{overrides?:Record<string,Partial<Menu>&{visible?:boolean;position?:number}>;logo?:string;namelessTarget?:string;companyName?:string;cta?:{label:string;href:string;visible:boolean}}) {
 const canonical=(href:string)=>adventureOfferingLink(href==='/about'?'/about-us':adventureOfferingLink(href)==='/climbing/trango-nameless-tower'&&namelessTarget?namelessTarget:href);
 const menus=mergeOrdered(Object.fromEntries(originalMenus.map((m,i)=>["navigation/"+i,m])),overrides,(_,p)=>p.label&&p.href?{label:p.label,href:p.href,items:p.items}:undefined).map(menu=>{const seen=new Set<string>();return {...menu,href:canonical(menu.href),items:menu.items?.map(item=>({...item,href:canonical(item.href)})).filter(item=>{if(seen.has(item.href))return false;seen.add(item.href);return true;})};});
  // INDUS_ACTIVE_NAV_V1
  const pathname = usePathname() || "/";

  function isActive(href: string) {
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");
  }
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  function clearTimers() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (openTimer.current) clearTimeout(openTimer.current);
  }

  function scheduleOpen(label: string) {
    clearTimers();
    openTimer.current = setTimeout(() => setOpenMenu(label), 140);
  }


  function closeAll() {
    clearTimers();
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSubmenu(null);
  }

  useEffect(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (openTimer.current) clearTimeout(openTimer.current);
    // Layout stays mounted, so recalculate after every committed route.
    const frame=requestAnimationFrame(()=>{
      setOpenMenu(null);setMobileOpen(false);setMobileSubmenu(null);
      setScrolled(window.scrollY>16);
      const max=document.documentElement.scrollHeight-window.innerHeight;
      if(progressRef.current)progressRef.current.style.transform=`scaleX(${max>0?Math.max(0,Math.min(1,window.scrollY/max)):0})`;
    });
    return ()=>cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    let frame = 0;
    let lastScrolled: boolean | undefined;
    const handleScroll = () => { if(frame) return; frame=requestAnimationFrame(()=>{frame=0;const nextScrolled=window.scrollY > 16;if(nextScrolled!==lastScrolled){lastScrolled=nextScrolled;setScrolled(nextScrolled);} const max=document.documentElement.scrollHeight-window.innerHeight; if(progressRef.current) progressRef.current.style.transform=`scaleX(${max>0?Math.max(0,Math.min(1,window.scrollY/max)):0})`;}); };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearTimers();
        setOpenMenu(null);
        setMobileOpen(false);
        setMobileSubmenu(null);
      }
    };

    const handleOutsideClick = (event: PointerEvent) => {
      const header = headerRef.current;
      const path = event.composedPath();
      const insideNavigation = path.some(
        (target) =>
          target instanceof HTMLElement &&
          (target.hasAttribute("data-nav-menu") ||
            target.id === "indus-mobile-navigation")
      );

      if (!header || !path.includes(header) || !insideNavigation) {
        clearTimers();
        setOpenMenu(null);
        setMobileOpen(false);
        setMobileSubmenu(null);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);
    document.addEventListener("pointerdown", handleOutsideClick, true);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if(frame) cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("pointerdown", handleOutsideClick, true);
      clearTimers();
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`${"indus-header [--navy:#081f2d] [--teal:#1bb8a8] [position:sticky] [top:0] [z-index:100] [width:100%] [background:var(--navy)] [color:#f4f8f9] [border-bottom:1px_solid_rgba(255,_255,_255,_0.12)] [transition:background-color_220ms_ease,_box-shadow_220ms_ease] [@media(prefers-reduced-motion:reduce)]:[transition:none]!"} ${scrolled ? "indus-scrolled [background:#071b28] [box-shadow:0_8px_28px_rgba(0,_15,_24,_0.16)]" : ""}`}
      /* INDUS_NAV_HOVER_BRIDGE: keep dropdown open across trigger-to-panel movement */
      onMouseEnter={() => {
        if (closeTimer.current) {
          clearTimeout(closeTimer.current);
          closeTimer.current = null;
        }
      }}
      onMouseLeave={(event) => {
        const nextTarget = event.relatedTarget as Node | null;
        if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) return;
        if (closeTimer.current) clearTimeout(closeTimer.current);
        closeTimer.current = setTimeout(() => {
          setOpenMenu(null);
          closeTimer.current = null;
        }, 320);
      }}
      onBlurCapture={(event) => {
        const next = event.relatedTarget as Node | null;
        if (mobileOpen && window.innerWidth < 1024) return;
        if (!next || !event.currentTarget.contains(next)) closeAll();
      }}
    >
      <div className={"indus-inner [width:calc(100%_-_var(--indus-content-gutter)_*_2)] [max-width:var(--indus-content-width)] [min-height:104px] [padding:15px_0] [margin:0_auto] [display:flex] [align-items:center] [justify-content:space-between] [gap:12px] [@media(max-width:1440px)]:[gap:9px] [@media(max-width:1440px)]:[padding:14px_0] [@media(max-width:1023px)]:[min-height:78px] [@media(max-width:1023px)]:[padding:12px_0]"}>
        <Link prefetch={false} className={"indus-brand [flex-shrink:0] [display:flex] [align-items:center] [color:white] [text-decoration:none] [gap:16px] [@media(max-width:480px)]:[gap:10px]"} href="/" onClick={closeAll}>
          <BrandMark logo={logo} />
          <div className="flex flex-col justify-center">
            <span className="leading-[1.07] tracking-[-0.5px] font-[850] text-[15px] max-[480px]:text-[13px]">
              {companyName==="Indus Trekking & Tour"?<>INDUS TREKKING<br />&amp; TOUR</>:companyName}
            </span>
            <span className="mt-[8px] whitespace-nowrap font-[750] text-[#54cfc3] text-[7px] tracking-[1.2px] max-[480px]:text-[6px] max-[480px]:tracking-[1px]">EXPLORE THE EXTRAORDINARY</span>
          </div>
        </Link>

        <nav className="flex shrink-0 items-center justify-center gap-[3px] max-[1023px]:hidden" aria-label="Main navigation">
          {menus.map((menu) => (
            <div
              className="relative flex shrink-0 items-center"
              data-nav-menu="true"
              key={menu.label}
              onMouseEnter={() => {
                if (menu.items) {
                  clearTimers();
                  setOpenMenu(menu.label);
                } else {
                  clearTimers();
                  setOpenMenu(null);
                }
              }}
            >
              {menu.items ? (
                <button
                  type="button"
                  className={`${navStyles.desktop} ${isActive(menu.href) ? navStyles.active : ""} ${"indus-navLink [position:relative] [display:inline-flex] [align-items:center] [justify-content:center] [gap:6px] [padding:17px_5px] [border:0] [background:transparent] [color:#eef5f7] [white-space:nowrap] [text-decoration:none] [font-size:11px] [font-weight:700] [cursor:pointer] [transition:color_200ms_ease] [&::after]:[content:\"\"] [&::after]:[position:absolute] [&::after]:[left:9px] [&::after]:[right:9px] [&::after]:[bottom:8px] [&::after]:[height:2px] [&::after]:[background:var(--teal)] [&::after]:[border-radius:4px] [&::after]:[transform:scaleX(0)] [&::after]:[transform-origin:center] [&::after]:[transition:transform_240ms_ease] [&:hover]:[color:#65e9da] [&.indus-active]:[color:#65e9da] [&:hover::after]:[transform:scaleX(1)] [&.indus-active::after]:[transform:scaleX(1)] [&:focus-visible::after]:[transform:scaleX(1)] [font-size:11px] [@media(max-width:1440px)]:[padding-left:6px] [@media(max-width:1440px)]:[padding-right:6px] [@media(prefers-reduced-motion:reduce)]:[transition:none]! [@media(prefers-reduced-motion:reduce)]:[&::after]:[transition:none]!"} ${
                    (isActive(menu.href) ? "indus-active" : "") + (openMenu === menu.label ? " [&_.indus-chevron]:[transform:rotate(180deg)]" : "")
                  }`}
                  aria-expanded={openMenu === menu.label}
                  aria-haspopup="true"
                  onClick={() => {
                    clearTimers();
                    setOpenMenu(
                      openMenu === menu.label ? null : menu.label
                    );
                  }}
                  
                >
                  {menu.label}
                  <Chevron />
                </button>
              ) : (
                <Link prefetch={false} data-indus-route-warm="true"
                  className={navStyles.desktop + " " + (isActive(menu.href) ? navStyles.active : "") + " " + (menu.href === "/destinations" ? navStyles.destination : "") + " " + "indus-navLink [position:relative] [display:inline-flex] [align-items:center] [justify-content:center] [gap:6px] [padding:17px_5px] [border:0] [background:transparent] [color:#eef5f7] [white-space:nowrap] [text-decoration:none] [font-size:11px] [font-weight:700] [cursor:pointer] [transition:color_200ms_ease] [&::after]:[content:\"\"] [&::after]:[position:absolute] [&::after]:[left:9px] [&::after]:[right:9px] [&::after]:[bottom:8px] [&::after]:[height:2px] [&::after]:[background:var(--teal)] [&::after]:[border-radius:4px] [&::after]:[transform:scaleX(0)] [&::after]:[transform-origin:center] [&::after]:[transition:transform_240ms_ease] [&:hover]:[color:#65e9da] [&.indus-active]:[color:#65e9da] [&:hover::after]:[transform:scaleX(1)] [&.indus-active::after]:[transform:scaleX(1)] [&:focus-visible::after]:[transform:scaleX(1)] [font-size:11px] [@media(max-width:1440px)]:[padding-left:6px] [@media(max-width:1440px)]:[padding-right:6px] [@media(prefers-reduced-motion:reduce)]:[transition:none]! [@media(prefers-reduced-motion:reduce)]:[&::after]:[transition:none]!"}
                  href={menu.href}
                  aria-current={pathname === menu.href ? "page" : undefined}
                  onClick={closeAll}
                >
                  {menu.href === "/destinations" ? <span className={navStyles.destinationText}>{menu.label}</span> : menu.label}
                </Link>
              )}

              {menu.items && (
                <div
                  className={`${"indus-dropdown [position:absolute] [top:calc(100%_-_10px)] [left:50%] [width:270px] [padding-top:10px] [transform:translateX(-50%)] [opacity:0] [visibility:hidden] [pointer-events:none] [transition:opacity_320ms_ease,_visibility_320ms] [z-index:110] [@media(prefers-reduced-motion:reduce)]:[transition:none]!"} ${
                    openMenu === menu.label ? "indus-dropdownOpen [opacity:1] [visibility:visible] [pointer-events:auto] [&_.indus-dropdownTriangle]:[border-top-width:8px] [&_.indus-dropdownList]:[background:#f5faf9] [&_.indus-dropdownList]:[padding:12px_0] [&_.indus-dropdownList]:[box-shadow:0_22px_45px_rgba(0,_15,_25,_0.3)] [&_.indus-dropdownItem]:[height:45px] [&_.indus-dropdownItem]:[padding:3px_10px] [&_.indus-dropdownItem]:[opacity:1] [&_.indus-dropdownItem]:[visibility:visible] [&_.indus-dropdownItem]:[transform:translateY(0)] [&_.indus-dropdownItem:nth-child(2)]:[transition-delay:35ms] [&_.indus-dropdownItem:nth-child(3)]:[transition-delay:65ms] [&_.indus-dropdownItem:nth-child(4)]:[transition-delay:95ms] [&_.indus-dropdownItem:nth-child(5)]:[transition-delay:125ms]" : ""
                  }`}
                  onMouseEnter={clearTimers}
                >
                  
                  <ul className={"indus-dropdownList [list-style:none] [margin:0] [padding:4px_0] [background:#dce8e6] [border-radius:0_0_10px_10px] [box-shadow:0_18px_35px_rgba(0,_15,_25,_0.18)] [transition:padding_480ms_ease,_background-color_480ms_ease,_box-shadow_480ms_ease] [@media(prefers-reduced-motion:reduce)]:[transition:none]!"}>
                    {menu.items.map((item) => (
                      <li className={"indus-dropdownItem [height:0] [padding:0_10px] [opacity:0] [overflow:hidden] [visibility:hidden] [transform:translateY(-8px)] [transition:height_480ms_cubic-bezier(.73,_.32,_.34,_1.35),_padding_480ms_ease,_opacity_320ms_ease,_transform_480ms_cubic-bezier(.73,_.32,_.34,_1.35),_visibility_480ms] [&_a]:[display:flex] [&_a]:[align-items:center] [&_a]:[justify-content:space-between] [&_a]:[width:100%] [&_a]:[height:100%] [&_a]:[gap:12px] [&_a]:[padding:0_12px] [&_a]:[border-radius:5px] [&_a]:[background:transparent] [&_a]:[color:#193a48] [&_a]:[font-size:12px] [&_a]:[font-weight:650] [&_a]:[white-space:nowrap] [&_a]:[text-decoration:none] [&_a]:[transition:background-color_200ms_ease,_color_200ms_ease,_padding-left_200ms_ease] [&_a:hover]:[background:#d9f4ec] [&_a:hover]:[color:#068c80] [&_a:hover]:[padding-left:17px] [&_a:focus-visible]:[background:#d9f4ec] [&_a:focus-visible]:[color:#068c80] [&_a:focus-visible]:[padding-left:17px] [@media(prefers-reduced-motion:reduce)]:[transition:none]! [@media(prefers-reduced-motion:reduce)]:[&_a]:[transition:none]!"} key={item.href}>
                        <Link prefetch={false} href={item.href} onClick={closeAll} className={pathname === item.href ? navStyles.selectedDropdown : undefined} aria-current={pathname === item.href ? "page" : undefined}>
                          <span>{item.label}</span>
                          <span className={"indus-itemArrow [color:#129f91] [font-size:15px]"}>↗</span>
                        </Link>
                      </li>
                    ))}
                    <li className={"indus-dropdownItem [height:0] [padding:0_10px] [opacity:0] [overflow:hidden] [visibility:hidden] [transform:translateY(-8px)] [transition:height_480ms_cubic-bezier(.73,_.32,_.34,_1.35),_padding_480ms_ease,_opacity_320ms_ease,_transform_480ms_cubic-bezier(.73,_.32,_.34,_1.35),_visibility_480ms] [&_a]:[display:flex] [&_a]:[align-items:center] [&_a]:[justify-content:space-between] [&_a]:[width:100%] [&_a]:[height:100%] [&_a]:[gap:12px] [&_a]:[padding:0_12px] [&_a]:[border-radius:5px] [&_a]:[background:transparent] [&_a]:[color:#193a48] [&_a]:[font-size:12px] [&_a]:[font-weight:650] [&_a]:[white-space:nowrap] [&_a]:[text-decoration:none] [&_a]:[transition:background-color_200ms_ease,_color_200ms_ease,_padding-left_200ms_ease] [&_a:hover]:[background:#d9f4ec] [&_a:hover]:[color:#068c80] [&_a:hover]:[padding-left:17px] [&_a:focus-visible]:[background:#d9f4ec] [&_a:focus-visible]:[color:#068c80] [&_a:focus-visible]:[padding-left:17px] [@media(prefers-reduced-motion:reduce)]:[transition:none]! [@media(prefers-reduced-motion:reduce)]:[&_a]:[transition:none]!"}>
                      <Link prefetch={false} href={menu.href}
                  aria-current={pathname === menu.href ? "page" : undefined} onClick={closeAll}>
                        <span>View All {menu.label}</span>
                        <span className={"indus-itemArrow [color:#129f91] [font-size:15px]"}>↗</span>
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>
        <SavedLink onClick={closeAll}/>

        {cta.visible&&<Link prefetch={false}
          href={cta.href}
          className="group inline-flex items-center justify-center gap-[10px] rounded-[7px] bg-[linear-gradient(to_right,#087b78_50%,#14a797_50%)] bg-[length:200%_100%] bg-right font-extrabold whitespace-nowrap text-white no-underline transition-[background-position,transform] duration-[420ms] hover:bg-left  motion-reduce:transition-none shrink-0 px-[13px] py-[13px] text-[10px] max-[1023px]:hidden"
          onClick={closeAll}
        >
          {cta.label} <span aria-hidden="true" className="inline-block transition-transform duration-[250ms] group-hover:translate-x-[3px] group-hover:-translate-y-[3px] motion-reduce:transition-none">↗</span>
        </Link>}

        <button
          type="button"
          className={"indus-mobileToggle [display:none] [align-items:center] [justify-content:center] [width:44px] [height:44px] [flex-shrink:0] [border:1px_solid_rgba(255,255,255,0.3)] [border-radius:8px] [background:transparent] [color:white] [font-size:23px] [cursor:pointer] [@media(max-width:1023px)]:[display:flex]"}
          data-nav-menu="true"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="indus-mobile-navigation"
          onClick={() => {
            clearTimers();
            setOpenMenu(null);
            setMobileOpen(previous => !previous);
          }}
        >
          <span>{mobileOpen ? "×" : "☰"}</span>
        </button>
      </div>

      <div
        id="indus-mobile-navigation"
        className={`${"indus-mobileNav [display:none] [@media(max-width:1023px)]:[display:block] [@media(max-width:1023px)]:[max-height:0] [@media(max-width:1023px)]:[overflow:hidden] [@media(max-width:1023px)]:[visibility:hidden] [@media(max-width:1023px)]:[padding:0_20px] [@media(max-width:1023px)]:[background:#0b2838] [@media(max-width:1023px)]:[transition:max-height_400ms_ease,_padding_300ms_ease,_visibility_400ms] [@media(prefers-reduced-motion:reduce)]:[transition:none]!"} ${
          mobileOpen ? "indus-mobileNavOpen [@media(max-width:1023px)]:[max-height:min(78vh,_760px)] [@media(max-width:1023px)]:[overflow-y:auto] [@media(max-width:1023px)]:[visibility:visible] [@media(max-width:1023px)]:[padding:10px_20px_24px]" : ""
        }`}
        inert={!mobileOpen}
      >
        {menus.map((menu) => (
          <div className={"indus-mobileItem"} key={menu.label}>
            {menu.items ? (
              <>
                <button
                  type="button"
                  className={navStyles.mobile + " " + (isActive(menu.href) ? navStyles.mobileActive : "") + " " + (menu.href === "/destinations" ? navStyles.mobileDestination : "") + " " + "indus-mobileLink [@media(max-width:1023px)]:[width:100%] [@media(max-width:1023px)]:[display:flex] [@media(max-width:1023px)]:[justify-content:space-between] [@media(max-width:1023px)]:[align-items:center] [@media(max-width:1023px)]:[padding:15px_4px] [@media(max-width:1023px)]:[border:0] [@media(max-width:1023px)]:[border-bottom:1px_solid_rgba(255,255,255,0.13)] [@media(max-width:1023px)]:[background:transparent] [@media(max-width:1023px)]:[color:white] [@media(max-width:1023px)]:[font-size:14px] [@media(max-width:1023px)]:[font-weight:650] [@media(max-width:1023px)]:[text-decoration:none] [@media(max-width:1023px)]:[text-align:left] [@media(max-width:1023px)]:[cursor:pointer]"}
                  aria-expanded={mobileSubmenu === menu.label}
                  onClick={() =>
                    setMobileSubmenu(
                      mobileSubmenu === menu.label ? null : menu.label
                    )
                  }
                >
                  <span>{menu.label}</span>
                  <Chevron />
                </button>
                <div
                  className={`${"indus-mobileSubmenu [@media(max-width:1023px)]:[display:grid] [@media(max-width:1023px)]:[grid-template-rows:0fr] [@media(max-width:1023px)]:[background:rgba(255,255,255,0.035)] [@media(max-width:1023px)]:[overflow:hidden] [@media(max-width:1023px)]:[&_a]:[display:none] [@media(max-width:1023px)]:[&_a]:[padding:12px_16px] [@media(max-width:1023px)]:[&_a]:[color:#cae6e4] [@media(max-width:1023px)]:[&_a]:[font-size:13px] [@media(max-width:1023px)]:[&_a]:[text-decoration:none] [@media(prefers-reduced-motion:reduce)]:[transition:none]!"} ${
                    mobileSubmenu === menu.label
                      ? "indus-mobileSubmenuOpen [@media(max-width:1023px)]:[grid-template-rows:1fr] [@media(max-width:1023px)]:[&_a]:[display:block]"
                      : ""
                  }`}
                >
                  {menu.items.map((item) => (
                    <Link prefetch={false}
                      href={item.href}
                      className={pathname === item.href ? navStyles.selectedMobileSubmenu : undefined}
                      aria-current={pathname === item.href ? "page" : undefined}
                      key={item.href}
                      onClick={closeAll}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link prefetch={false} href={menu.href}
                  aria-current={pathname === menu.href ? "page" : undefined} onClick={closeAll}>
                    View All {menu.label}
                  </Link>
                </div>
              </>
            ) : (
              <Link prefetch={false}
                href={menu.href}
                className={navStyles.mobile + " " + (isActive(menu.href) ? navStyles.mobileActive : "") + " " + (menu.href === "/destinations" ? navStyles.mobileDestination : "") + " " + "indus-mobileLink [@media(max-width:1023px)]:[width:100%] [@media(max-width:1023px)]:[display:flex] [@media(max-width:1023px)]:[justify-content:space-between] [@media(max-width:1023px)]:[align-items:center] [@media(max-width:1023px)]:[padding:15px_4px] [@media(max-width:1023px)]:[border:0] [@media(max-width:1023px)]:[border-bottom:1px_solid_rgba(255,255,255,0.13)] [@media(max-width:1023px)]:[background:transparent] [@media(max-width:1023px)]:[color:white] [@media(max-width:1023px)]:[font-size:14px] [@media(max-width:1023px)]:[font-weight:650] [@media(max-width:1023px)]:[text-decoration:none] [@media(max-width:1023px)]:[text-align:left] [@media(max-width:1023px)]:[cursor:pointer]"}
                onClick={closeAll}
              >
                {menu.href === "/destinations" ? (
                  <span className={navStyles.destinationText}>{menu.label}</span>
                ) : menu.label}
              </Link>
            )}
          </div>
        ))}
        <SavedLink mobile onClick={closeAll}/>

        {cta.visible&&<Link prefetch={false}
          className="group inline-flex items-center justify-center gap-[10px] rounded-[7px] bg-[linear-gradient(to_right,#087b78_50%,#14a797_50%)] bg-[length:200%_100%] bg-right px-[18px] py-[15px] text-[12px] font-extrabold whitespace-nowrap text-white no-underline transition-[background-position,transform] duration-[420ms] hover:bg-left  motion-reduce:transition-none mt-[18px] flex"
          href={cta.href}
          onClick={closeAll}
        >
          {cta.label} ↗
        </Link>}
      </div>
      <div ref={progressRef} aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, width: "100%", transform:"scaleX(0)", transformOrigin:"left center", height: 3, background: "linear-gradient(90deg, #1bb8a8, #65e7d9)", boxShadow: "0 0 7px rgba(38,205,190,.35)", transition: "transform 100ms linear", pointerEvents: "none", zIndex: 1 }} />
    </header>
  );
}



























