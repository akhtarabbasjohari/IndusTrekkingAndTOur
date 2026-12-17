"use client";
import Link from '@/components/performance/NavigationLink';
import { ArrowUpRight, CalendarDays, Gauge, MapPin, Scale, CheckCircle2 } from "lucide-react";
import { responsiveImageProps } from "@/lib/indus-responsive-images";
import { useNearImage } from "@/components/performance/useNearImage";
import styles from "./AdventureCard.module.css";
import { Children, createContext, useContext, type ReactNode } from "react";
const EarlyCardImage = createContext(false);

export function CardGrid({children,live=false}:{children:ReactNode;live?:boolean}) {
 return <div className={styles.grid} data-indus-shared-grid aria-live={live?"polite":undefined}>{Children.map(children,(child,index)=><EarlyCardImage.Provider value={live&&index<4}>{child}</EarlyCardImage.Provider>)}</div>;
}
export type AdventureCardProps = {
 title:string; category:string; location:string; summary:string; image?:string; href:string;
 duration?:string; difficulty?:string; durationNote?:string; action?:string;
 selected?:boolean; onCompare?:()=>void; compareDisabled?:boolean;
};
const fallback="/images/indus-hero-photo.jpg";
function compactLevel(value:string) {
 if (/expert/i.test(value)) return "Expert";
 if (/technical|advanced/i.test(value)) return "Technical / advanced";
 if (/strenuous/i.test(value)) return "Strenuous";
 if (/challenging/i.test(value)) return "Challenging";
 if (/moderate/i.test(value)) return "Moderate";
 return value || "On enquiry";
}
export default function DestinationCard({title,category,location,summary,image,href,duration,difficulty,durationNote,action="View Trip Details",selected=false,onCompare,compareDisabled=false}:AdventureCardProps) {
 const early=useContext(EarlyCardImage);
 const imageLoading=useNearImage(early);
 const photo=image||fallback;
 const level=compactLevel(difficulty||"");
 return <article className={styles.card} data-indus-shared-card data-indus-card-kind="destination">
  <div className={styles.photo}>
   <img src={photo} {...responsiveImageProps(photo, "(max-width: 767px) 46vw, (max-width: 1100px) 31vw, (max-width: 1600px) 23vw, 440px")} alt="" {...imageLoading} decoding="async" onError={e=>{const img=e.currentTarget;img.removeAttribute("srcset");if(!img.src.endsWith(fallback))img.src=fallback;}}/>
   <span className={styles.category}>{category}</span>
  </div>
  <div className={styles.body}>
   <div className={styles.location} title={location}><MapPin size={14} aria-hidden="true"/><span>{location||"Location on enquiry"}</span></div>
   <h3 className={styles.title}>{title}</h3>
   <p className={styles.summary}>{summary}</p>
   <div className={styles.metrics}>
    <div title={durationNote||duration||"Duration on enquiry"}><CalendarDays size={15} aria-hidden="true"/><span><small>{durationNote?"Duration (indicative)":"Duration"}</small><strong>{durationNote&&duration&&/\d/.test(duration)?"Est. ":""}{duration||"On enquiry"}</strong></span></div>
    <div title={difficulty||"Requirements on enquiry"}><Gauge size={15} aria-hidden="true"/><span><small>Experience</small><strong>{level}</strong></span></div>
   </div>
   {onCompare&&<button type="button" className={styles.compare} aria-pressed={selected} disabled={compareDisabled&&!selected} onClick={onCompare}>{selected?<CheckCircle2 size={16}/>:<Scale size={16}/>}<span>{selected?"Added to Compare":"Add to Compare"}</span></button>}
   <Link prefetch={false} href={href} aria-label={action+": "+title} className={styles.action}><span>{action}</span><ArrowUpRight size={17} aria-hidden="true"/></Link>
  </div>
 </article>;
}
