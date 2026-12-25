 'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import type {PointerEvent as ReactPointerEvent} from 'react';
import {MapPin} from 'lucide-react';
import styles from './RegionMap.module.css';
import destinationStyles from './destinations.module.css';
import locations from './region-locations.json';
type XY=[number,number];
import {geographicCoordinates} from '@/lib/cms/public-contract';
type Destination={id:string;name:string;lat?:number;lng?:number};
const defaultCoords:Record<string,{lat:number;lng:number;landmark:string;source:string}>=locations;

const TILE=256,MAX_Z=15,MIN_Z=4;
const OUTLINE:XY[]=[[60, 167], [101, 132], [141, 146], [176, 102], [216, 121], [248, 64], [297, 91], [336, 41], [381, 78], [413, 51], [451, 92], [494, 110], [550, 174], [534, 222], [588, 252], [549, 306], [503, 303], [472, 348], [419, 325], [386, 378], [326, 345], [274, 369], [236, 325], [184, 336], [155, 290], [99, 279], [72, 234], [36, 211]];
function insideShape(x:number,y:number,w:number,h:number){const px=x*640/w,py=y*440/h;let inside=false;for(let i=0,j=OUTLINE.length-1;i<OUTLINE.length;j=i++){const [a,b]=OUTLINE[i],[c,d]=OUTLINE[j];if((b>py)!==(d>py)&&px<(c-a)*(py-b)/(d-b)+a)inside=!inside;}return inside;}
const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v));
function project(p:XY):XY{const r=clamp(p[1],-85,85)*Math.PI/180;return [(p[0]+180)/360,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2];}
const world=(z:number)=>TILE*2**z;

type View={center:XY;zoom:number};
function fit(points:XY[],width:number,height:number):View{
 const pp=points.map(project);if(!pp.length)return {center:project([73.0667,33.7167]),zoom:6};
 const xs=pp.map(p=>p[0]),ys=pp.map(p=>p[1]);const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 const z=Math.floor(Math.log2(Math.min(Math.max(60,width*.56)/(TILE*Math.max(maxX-minX,0.00001)),Math.max(60,height*.38)/(TILE*Math.max(maxY-minY,0.00001)))));
 return {center:[(minX+maxX)/2,(minY+maxY)/2],zoom:clamp(z,MIN_Z,points.length===1?12:MAX_Z)};
}
export default function RegionMap({destinations,active,onSelect}:{destinations:Destination[];active:string;onSelect:(id:string)=>void}){
 const coords=useMemo(()=>Object.fromEntries(destinations.flatMap(d=>{const custom=geographicCoordinates(d.lat,d.lng);const c=custom?{...custom,landmark:d.name}:defaultCoords[d.id];return c?[[d.id,c] as const]:[];})),[destinations]);
 const points=useMemo<XY[]>(()=>Object.values(coords).map(c=>[c.lng,c.lat]),[coords]);
 const [ready,setReady]=useState(false),[size,setSize]=useState({w:640,h:440}),[view,setView]=useState<View>(()=>fit(points,640,440)),[tileFailed,setTileFailed]=useState(false);
 const wrapper=useRef<HTMLDivElement>(null),viewport=useRef<HTMLDivElement>(null);
 const pointers=useRef(new Map<number,XY>());
 const pinch=useRef<{distance:number;mid:XY;view:View}|null>(null);
 const wheelSum=useRef(0),wheelTime=useRef(0);
 const lastTap=useRef<{time:number;p:XY}|null>(null),tapStart=useRef<{id:number;p:XY}|null>(null);
 const viewRef=useRef(view);
 useEffect(()=>{viewRef.current=view;},[view]);
 function localPoint(x:number,y:number):XY{const r=viewport.current?.getBoundingClientRect();return [x-(r?.left??0),y-(r?.top??0)];}
 function anchored(v:View,z:number,from:XY,to:XY=from):View{const next=clamp(z,MIN_Z,MAX_Z),r=viewport.current?.getBoundingClientRect(),w=r?.width??size.w,h=r?.height??size.h;return {zoom:next,center:[clamp(v.center[0]+(from[0]-w/2)/world(v.zoom)-(to[0]-w/2)/world(next),0,1),clamp(v.center[1]+(from[1]-h/2)/world(v.zoom)-(to[1]-h/2)/world(next),0,1)]};}
 useEffect(()=>{const el=viewport.current;if(!el)return;const wheel=(e:WheelEvent)=>{if((e.target as Element).closest('button,a,select'))return;const r=el.getBoundingClientRect();if(!insideShape(e.clientX-r.left,e.clientY-r.top,r.width,r.height))return;e.preventDefault();const now=performance.now();if(now-wheelTime.current>180)wheelSum.current=0;wheelTime.current=now;wheelSum.current+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?el.clientHeight:1);if(Math.abs(wheelSum.current)<40)return;const by=wheelSum.current<0?1:-1;wheelSum.current=0;const p=localPoint(e.clientX,e.clientY);setView(v=>anchored(v,v.zoom+by,p));};el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);},[]);
 useEffect(()=>{const el=wrapper.current;if(!el)return;if(!('IntersectionObserver'in window)){const frame=requestAnimationFrame(()=>setReady(true));return()=>cancelAnimationFrame(frame);}const o=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setReady(true);o.disconnect();}},{rootMargin:'200px'});o.observe(el);return()=>o.disconnect();},[]);
 useEffect(()=>{const el=viewport.current;if(!el)return;const update=()=>{const r=el.getBoundingClientRect();if(r.width>0&&r.height>0)setSize(s=>Math.abs(s.w-r.width)+Math.abs(s.h-r.height)<1?s:{w:r.width,h:r.height});};update();if(!('ResizeObserver'in window))return;const ro=new ResizeObserver(update);ro.observe(el);return()=>ro.disconnect();},[ready]);

 const allFit=()=>setView(fit(points,size.w,size.h));
 useEffect(()=>{const frame=requestAnimationFrame(()=>setView(fit(points,size.w,size.h)));return()=>cancelAnimationFrame(frame);},[points,size.w,size.h]);
 const scale=world(view.zoom),left=view.center[0]*scale-size.w/2,top=view.center[1]*scale-size.h/2;
 function pixel(p:XY):XY{const q=project(p);return [q[0]*scale-left,q[1]*scale-top];}
 const tiles:{x:number;y:number;px:number;py:number}[]=[];const max=2**view.zoom;
 if(ready&&points.length){for(let y=Math.floor(top/TILE);y<=Math.floor((top+size.h)/TILE);y++){if(y<0||y>=max)continue;for(let x=Math.floor(left/TILE);x<=Math.floor((left+size.w)/TILE);x++){if(x<0||x>=max)continue;tiles.push({x,y,px:x*TILE-left,py:y*TILE-top});}}}
 function zoom(by:number){setView(v=>({...v,zoom:clamp(v.zoom+by,MIN_Z,MAX_Z)}));}
 function pan(dx:number,dy:number){setView(v=>({zoom:v.zoom,center:[clamp(v.center[0]+dx/world(v.zoom),0,1),clamp(v.center[1]+dy/world(v.zoom),0,1)]}));}
 function startDrag(e:ReactPointerEvent<HTMLDivElement>){if(e.button!==0||(e.target as Element).closest('button,a,select'))return;const p=localPoint(e.clientX,e.clientY);const r=e.currentTarget.getBoundingClientRect();if(!insideShape(p[0],p[1],r.width,r.height))return;pointers.current.set(e.pointerId,p);e.currentTarget.setPointerCapture(e.pointerId);if(pointers.current.size===1)tapStart.current=e.pointerType==='touch'?{id:e.pointerId,p}:null;else{tapStart.current=null;lastTap.current=null;const [a,b]=[...pointers.current.values()];pinch.current={distance:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),mid:[(a[0]+b[0])/2,(a[1]+b[1])/2],view:viewRef.current};}}
 function moveDrag(e:ReactPointerEvent<HTMLDivElement>){const old=pointers.current.get(e.pointerId);if(!old)return;const p=localPoint(e.clientX,e.clientY);pointers.current.set(e.pointerId,p);const t=tapStart.current;if(t&&Math.hypot(p[0]-t.p[0],p[1]-t.p[1])>8){tapStart.current=null;lastTap.current=null;}if(pointers.current.size>=2&&pinch.current){const [a,b]=[...pointers.current.values()],base=pinch.current;const mid:XY=[(a[0]+b[0])/2,(a[1]+b[1])/2];const z=base.view.zoom+Math.round(Math.log2(Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))/base.distance));setView(anchored(base.view,z,base.mid,mid));}else if(pointers.current.size===1){pan(old[0]-p[0],old[1]-p[1]);}}
 function endDrag(e:ReactPointerEvent<HTMLDivElement>,cancel=false){if(!pointers.current.has(e.pointerId))return;const t=tapStart.current;if(!cancel&&t?.id===e.pointerId&&pointers.current.size===1){const p=localPoint(e.clientX,e.clientY),now=performance.now(),last=lastTap.current;if(last&&now-last.time<320&&Math.hypot(p[0]-last.p[0],p[1]-last.p[1])<25){setView(v=>anchored(v,v.zoom+1,p));lastTap.current=null;}else lastTap.current={time:now,p};}pointers.current.delete(e.pointerId);tapStart.current=null;pinch.current=null;if(pointers.current.size>=2){const [a,b]=[...pointers.current.values()];pinch.current={distance:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),mid:[(a[0]+b[0])/2,(a[1]+b[1])/2],view:viewRef.current};}}
 return <div ref={wrapper} className={styles.wrapper}><div ref={viewport} className={styles.viewport} tabIndex={0} aria-label="Interactive destination map. Drag to move, scroll or pinch to zoom." onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={e=>endDrag(e)} onPointerCancel={e=>endDrag(e,true)} onLostPointerCapture={e=>endDrag(e,true)} onDoubleClick={e=>{if((e.target as Element).closest('button,a'))return;const p=localPoint(e.clientX,e.clientY);const r=e.currentTarget.getBoundingClientRect();if(!insideShape(p[0],p[1],r.width,r.height))return;setView(v=>anchored(v,v.zoom+1,p));}} onKeyDown={e=>{if(e.target!==e.currentTarget)return;const actions:Record<string,()=>void>={ArrowLeft:()=>pan(-80,0),ArrowRight:()=>pan(80,0),ArrowUp:()=>pan(0,-80),ArrowDown:()=>pan(0,80),'+':()=>zoom(1),'=':()=>zoom(1),'-':()=>zoom(-1)};if(actions[e.key]){e.preventDefault();actions[e.key]();}}}>
 <div className={styles.mapSurface} aria-hidden="true">{ready&&tiles.map(t=><img key={`${view.zoom}/${t.x}/${t.y}`} className={styles.tile} src={`https://tile.openstreetmap.org/${view.zoom}/${t.x}/${t.y}.png`} alt="" draggable={false} width={256} height={256} onError={()=>setTileFailed(true)} style={{left:t.px,top:t.py}}/>)}</div>
 <svg className={styles.outline} viewBox="0 0 640 440" preserveAspectRatio="none" aria-hidden="true"><path d="M60 167 101 132 141 146 176 102 216 121 248 64 297 91 336 41 381 78 413 51 451 92 494 110 550 174 534 222 588 252 549 306 503 303 472 348 419 325 386 378 326 345 274 369 236 325 184 336 155 290 99 279 72 234 36 211Z" fill="none" stroke="#d2e2cf" strokeWidth="3"/></svg>
 {ready&&destinations.map(d=>{const c=coords[d.id];if(!c)return null;const [x,y]=pixel([c.lng,c.lat]);if(!insideShape(x,y,size.w,size.h))return null;return <button key={d.id} className={`${destinationStyles.mapPin} ${active===d.id?destinationStyles.mapPinActive:''} ${styles.pin} ${active===d.id?styles.active:''}`} style={{left:x,top:y}} type="button" aria-pressed={active===d.id} aria-label={`Show ${d.name} (${c.landmark})`} title={`${d.name} · ${c.landmark}`} onClick={()=>onSelect(d.id)}><MapPin size={22} fill="currentColor"/><span>{d.name.split(' & ')[0]}</span></button>})}
 {!ready&&<span className={styles.notice}>Loading map…</span>}{tileFailed&&<span className={styles.notice}>Map tiles unavailable. Select a region below.</span>}
 <div className={styles.controls}><button type="button" onClick={()=>zoom(1)} aria-label="Zoom in">+</button><button type="button" onClick={()=>zoom(-1)} aria-label="Zoom out">−</button><button type="button" onClick={allFit} aria-label="Reset map">↺</button></div>
 <a className={styles.attribution} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a></div>
 <div className={styles.footer}><select aria-label="Select destination" value={active} onChange={e=>{onSelect(e.target.value);const c=coords[e.target.value];if(c)setView(v=>({...v,center:project([c.lng,c.lat])}));}}>{destinations.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select>{coords[active]&&<a href={`https://www.google.com/maps/search/?api=1&query=${coords[active].lat},${coords[active].lng}`} target="_blank" rel="noopener noreferrer">Open map ↗</a>}</div></div>;
}
