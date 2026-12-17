import Link from '@/components/performance/NavigationLink';
import {CalendarDays,Users,ArrowUpRight} from 'lucide-react';
import type {CmsPlan} from '@/lib/cms/itinerary';
import styles from './AdventureExperience.module.css';
export default function CommercialBooking({plan,href}:{plan?:CmsPlan;href:string}){
 const price=plan?.price?.trim();
 return <section id="dates-prices" className={styles.bookingSection} aria-labelledby="booking-heading">
 <div className={styles.sectionHeader}><h2 id="booking-heading">Dates &amp; <em>Prices</em></h2></div>
 <div className={styles.bookingGrid}>
 <div className={styles.bookingPanel}><CalendarDays size={23}/><h3>{price?'Published indicative price':'Request a quote'}</h3>{price&&<p className={styles.bookingPrice}>{[plan?.currency,price].filter(Boolean).join(' ')}</p>}<p>Confirm current dates, price, currency and exact services in your written quotation.</p>
 {!!plan?.departures?.length&&<><h4>Published departure information</h4><ul>{plan.departures.map((item,i)=><li key={i}>{item}</li>)}</ul></>}
 {!plan?.departures?.length&&<p>Ask our team about group departures and available dates.</p>}
 </div>
 <div className={styles.bookingPanel}><Users size={23}/><h3>Private or customized trip</h3><p>Share your preferred dates, group size and requirements. Feasibility and arrangements will be confirmed by the team.</p>{plan?.groupSize&&<p><strong>Group size:</strong> {plan.groupSize}</p>}</div>
 </div><div className={styles.bookingAction}><Link className={styles.primaryButton} href={`${href}&intent=availability`}>Check Dates &amp; Prices <ArrowUpRight size={16}/></Link></div></section>;
}
