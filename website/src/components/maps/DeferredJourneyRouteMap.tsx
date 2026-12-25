'use client';
import {lazy,Suspense,useEffect,useRef,useState,type ComponentProps} from 'react';
import {observeNearViewport} from '@/components/performance/near-viewport';
import type JourneyRouteMap from './JourneyRouteMap';
import styles from './JourneyRouteMap.module.css';

const InteractiveMap=lazy(()=>import('./JourneyRouteMap'));
export default function DeferredJourneyRouteMap(props:ComponentProps<typeof JourneyRouteMap>){
 const ref=useRef<HTMLDivElement>(null);
 const [ready,setReady]=useState(false);
 useEffect(()=>{const el=ref.current;if(el&&!ready)return observeNearViewport(el,()=>setReady(true));},[ready]);
 const placeholder=<div className={styles.route}><div className={styles.viewport} style={{display:'grid',placeItems:'center',cursor:'auto',touchAction:'auto'}}><span>{ready?'Loading route map…':<button type="button" onClick={()=>setReady(true)}>Load route map</button>}</span></div></div>;
 return <div ref={ref}>{ready?<Suspense fallback={placeholder}><InteractiveMap {...props}/></Suspense>:placeholder}</div>;
}
