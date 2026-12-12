'use client';
import {useState} from 'react';
import styles from './LocationMap.module.css';

type Place={label:string;query:string};
export default function LocationMap({places,office=false}:{places:Place[];office?:boolean}){
 const [index,setIndex]=useState(0);
 const available=places.filter(p=>p.query.trim());
 const place=available[Math.min(index,available.length-1)];
 if(!place)return null;
 const query=encodeURIComponent(place.query);
 const external='https://www.google.com/maps/search/?api=1&query='+query;
 return <div className={styles.map}>
  <div className={styles.controls}>
   {available.length>1?<label>Location<select value={Math.min(index,available.length-1)} onChange={e=>setIndex(Number(e.target.value))}>{available.map((p,i)=><option key={i} value={i}>{p.label}</option>)}</select></label>:<strong>{place.label}</strong>}
   <a href={external} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
   {office&&<a href={'https://www.google.com/maps/dir/?api=1&destination='+query} target="_blank" rel="noopener noreferrer">Get directions ↗</a>}
  </div>
  <iframe key={query} title={'Map search: '+place.label} src={'https://www.google.com/maps?q='+query+'&output=embed'} loading="lazy" referrerPolicy="no-referrer" allowFullScreen/>
  <small>{office?'Map location is based on the published office address.':'Geographic search only; not a verified trekking or climbing route.'}</small>
 </div>;
}
