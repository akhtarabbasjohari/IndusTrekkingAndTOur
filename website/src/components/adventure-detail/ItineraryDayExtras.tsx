import {galleryAltFor} from '@/lib/cms/cms-content-model.js';
import type {CmsDay} from '@/lib/cms/itinerary';
import {responsiveImageProps} from '@/lib/indus-responsive-images';
import styles from './K2JourneyExperience.module.css';
// Only fields/photos stored on this exact day. No inferred values or stock photos.
export default function ItineraryDayExtras({day,showEndpoints=true}:{day?:CmsDay;showEndpoints?:boolean}){
 if(!day)return null;
 const facts=([['From',showEndpoints?day.from:undefined],['To',showEndpoints?day.to:undefined],['Altitude',day.altitude],['Distance',day.distance],['Meals',day.meals],['Activities',day.activities]] as const).filter(([,v])=>!!v);
 return <>{facts.length>0&&<dl className={styles.dayExtraFacts}>{facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}{!!day.gallery?.length&&<div className={styles.dayExtraGallery}>{day.gallery.map((src,i)=><img key={src} src={src} {...responsiveImageProps(src,'(max-width: 767px) 100vw, 340px')} alt={galleryAltFor(day.galleryAlt,src,day.title+' — itinerary photograph '+(i+1))} loading="lazy" decoding="async"/>)}</div>}</>;
}
