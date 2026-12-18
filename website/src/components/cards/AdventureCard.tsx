"use client";
import Link from '@/components/performance/NavigationLink';
import { ArrowUpRight, Scale, CheckCircle2, CalendarDays, Gauge, MapPin } from "lucide-react";
import { responsiveImageProps } from "@/lib/indus-responsive-images";
import styles from "./AdventureCard.module.css";
import type { ReactNode } from "react";

export function CardGrid({children,live=false}:{children:ReactNode;live?:boolean}) {
 return <div className={styles.grid} data-indus-shared-grid aria-live={live?"polite":undefined}>{children}</div>;
}
export type AdventureCardProps = {
 title:string; category:string; location:string; summary:string; image?:string; href:string;
 duration?:string; difficulty?:string; durationNote?:string; action?:string; variant?:"default"|"premium";
 selected?:boolean; onCompare?:()=>void; compareDisabled?:boolean;
};
const fallback="/images/indus-hero-photo.jpg";

export default function AdventureCard({title,category,location,summary,image,href,duration,difficulty,variant="default",action="View Adventure",selected=false,onCompare,compareDisabled=false}:AdventureCardProps) {
 const photo=image||fallback;

 return <article className={styles.card} data-indus-shared-card data-indus-card-kind="adventure" data-card-variant={variant}>
  <div className={styles.photo}>
   <img src={photo} {...responsiveImageProps(photo)} alt="" loading="lazy" decoding="async" onError={e=>{const img=e.currentTarget;img.removeAttribute("srcset");if(!img.src.endsWith(fallback))img.src=fallback;}}/>
   {variant!=="premium"&&<span className={styles.category}>{category}</span>}
  </div>
  <div className={styles.body}>
   {variant==="premium"&&<div className={styles.editorialCategory}>{category}</div>}
   <h3 className={styles.title}>{title}</h3>
   {variant==="premium"&&(
     <div className={styles.editorialLocation}>
       <MapPin size={14} aria-hidden="true"/>
       <span>{location||"Location on enquiry"}</span>
     </div>
   )}
   {variant!=="premium"&&<p className={styles.summary}>{summary}</p>}
   {variant==="premium"&&(
     <div className={styles.editorialMetrics}>
       <div>
         <CalendarDays size={15} aria-hidden="true"/>
         <span>
           <small>Duration</small>
           <strong>{duration||"On enquiry"}</strong>
         </span>
       </div>
       <div>
         <Gauge size={15} aria-hidden="true"/>
         <span>
           <small>Experience</small>
           <strong>{difficulty||"On enquiry"}</strong>
         </span>
       </div>
     </div>
   )}{variant!=="premium"&&<span className={styles.enquiry}>Tailored packages · Enquire for details</span>}

   {onCompare&&<button type="button" className={styles.compare} aria-pressed={selected} disabled={compareDisabled&&!selected} onClick={onCompare}>{selected?<CheckCircle2 size={16}/>:<Scale size={16}/>}<span>{selected?"Added to Compare":"Add to Compare"}</span></button>}
   <Link prefetch={false} href={href.replace(/^\/destinations(?=\/(?:trekking|climbing|expeditions|journeys)\/)/, "")} aria-label={action+": "+title} className={styles.action}><span>{action}</span><ArrowUpRight size={17} aria-hidden="true"/></Link>
  </div>
 </article>;
}
