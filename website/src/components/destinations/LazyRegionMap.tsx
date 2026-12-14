"use client";
import { useEffect, useRef, useState, type ComponentType } from 'react';
import { observeNearViewport } from '@/components/performance/near-viewport';
import styles from './RegionMap.module.css';
type Props = { destinations: {id:string;name:string;lat?:number;lng?:number}[]; active:string; onSelect:(id:string)=>void };
export default function LazyRegionMap(props: Props) {
 const wrapper = useRef<HTMLDivElement>(null);
 const [MapComponent, setMap] = useState<ComponentType<Props> | null>(null);
 const [failed, setFailed] = useState(false);
 const [attempt, setAttempt] = useState(0);
 useEffect(() => {
  const element=wrapper.current;if(!element)return;
  let active=true;
  const release=observeNearViewport(element,()=>{void import('./RegionMap').then(module=>{if(active)setMap(()=>module.default);},()=>{if(active)setFailed(true);});});
  return ()=>{active=false;release();};
 },[attempt]);
 if(MapComponent)return <MapComponent {...props}/>;
 return <div ref={wrapper} className={styles.wrapper} aria-busy={!failed}>
  <div className={styles.viewport}><div className={styles.mapSurface} aria-hidden="true"/>
   <svg className={styles.outline} viewBox="0 0 640 440" preserveAspectRatio="none" aria-hidden="true"><path d="M60 167 101 132 141 146 176 102 216 121 248 64 297 91 336 41 381 78 413 51 451 92 494 110 550 174 534 222 588 252 549 306 503 303 472 348 419 325 386 378 326 345 274 369 236 325 184 336 155 290 99 279 72 234 36 211Z" fill="none" stroke="#d2e2cf" strokeWidth="3"/></svg>
   {failed?<div className={styles.notice} style={{pointerEvents:'auto'}}><button type="button" onClick={()=>{setFailed(false);setAttempt(n=>n+1);}}>Retry map</button></div>:<span role="status" className={styles.notice}>Loading map…</span>}
  </div>
  <div className={styles.footer}><select aria-label="Select destination" value={props.active} onChange={e=>props.onSelect(e.target.value)}>{props.destinations.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></div>
 </div>;
}
