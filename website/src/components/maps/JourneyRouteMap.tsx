'use client';
import {useEffect,useId,useMemo,useRef,useState} from 'react';
import type {PointerEvent as ReactPointerEvent} from 'react';
import {routeModel,type RouteDay,type XY,type Leg,type Visit} from './route-model';
import LocationMap from './LocationMap';
import styles from './JourneyRouteMap.module.css';
const EMPTY_STOPS:readonly string[]=[];
const TILE=256,MAX_Z=15,MIN_Z=4;
const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v));
function project(p:XY):XY{const r=clamp(p[1],-85,85)*Math.PI/180;return [(p[0]+180)/360,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2];}
const world=(z:number)=>TILE*2**z;
function pointOf(v:Visit):XY|undefined{return v.coordinate?[v.coordinate.lng,v.coordinate.lat]:undefined;}
type View={center:XY;zoom:number};
function fit(points:XY[],width:number,height:number):View{
 const pp=points.map(project);if(!pp.length)return {center:project([73.0667,33.7167]),zoom:6};
 const xs=pp.map(p=>p[0]),ys=pp.map(p=>p[1]);const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 const z=Math.floor(Math.log2(Math.min(Math.max(100,width-90)/(TILE*Math.max(maxX-minX,0.00001)),Math.max(100,height-90)/(TILE*Math.max(maxY-minY,0.00001)))));
 return {center:[(minX+maxX)/2,(minY+maxY)/2],zoom:clamp(z,MIN_Z,points.length===1?12:MAX_Z)};
}
const colours:Record<Leg['mode'],string>={road:'#087eaa',trek:'#e46b17',flight:'#7555b6',transfer:'#7555b6',unspecified:'#118f84'};
const modeNames:Record<Leg['mode'],string>={road:'Road',trek:'Trekking',flight:'Flight',transfer:'Transfer / alternative',unspecified:'Route stage'};
export default function JourneyRouteMap({slug,region,days,stops=EMPTY_STOPS,specialReference=false,published=false}:{slug:string;region:string;days?:readonly RouteDay[];stops?:readonly string[];specialReference?:boolean;published?:boolean}){
 const model=useMemo(()=>routeModel(slug,days,stops,specialReference,published),[slug,days,stops,specialReference,published]);
 const points=useMemo(()=>model.visits.flatMap(v=>{const p=pointOf(v);return p?[p]:[]}),[model]);
 const [ready,setReady]=useState(false),[size,setSize]=useState({w:680,h:380}),[view,setView]=useState<View>({center:project([73.0667,33.7167]),zoom:6});
 const [selected,setSelected]=useState(-1),[activeLeg,setActiveLeg]=useState(-1),[expanded,setExpanded]=useState(false),[tileFailed,setTileFailed]=useState(false);
 const wrapper=useRef<HTMLDivElement>(null),viewport=useRef<HTMLDivElement>(null);const arrow=useId().replace(/:/g,'');
 const pointers=useRef(new Map<number,XY>());
 const pinch=useRef<{distance:number;mid:XY;view:View}|null>(null);
 const wheelSum=useRef(0),wheelTime=useRef(0);
 const lastTap=useRef<{time:number;p:XY}|null>(null),tapStart=useRef<{id:number;p:XY}|null>(null);
 const viewRef=useRef(view);viewRef.current=view;
 function localPoint(x:number,y:number):XY{const r=viewport.current?.getBoundingClientRect();return [x-(r?.left??0),y-(r?.top??0)];}
 function anchored(v:View,z:number,from:XY,to:XY=from):View{const next=clamp(z,MIN_Z,MAX_Z),r=viewport.current?.getBoundingClientRect(),w=r?.width??size.w,h=r?.height??size.h;return {zoom:next,center:[clamp(v.center[0]+(from[0]-w/2)/world(v.zoom)-(to[0]-w/2)/world(next),0,1),clamp(v.center[1]+(from[1]-h/2)/world(v.zoom)-(to[1]-h/2)/world(next),0,1)]};}
 useEffect(()=>{const el=viewport.current;if(!el)return;const wheel=(e:WheelEvent)=>{if((e.target as Element).closest('button,a,select'))return;e.preventDefault();const now=performance.now();if(now-wheelTime.current>180)wheelSum.current=0;wheelTime.current=now;wheelSum.current+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?el.clientHeight:1);if(Math.abs(wheelSum.current)<40)return;const by=wheelSum.current<0?1:-1;wheelSum.current=0;const p=localPoint(e.clientX,e.clientY);setView(v=>anchored(v,v.zoom+by,p));};el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);},[points.length]);
 useEffect(()=>{const el=wrapper.current;if(!el)return;if(!('IntersectionObserver'in window)){setReady(true);return;}const o=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setReady(true);o.disconnect();}},{rootMargin:'200px'});o.observe(el);return()=>o.disconnect();},[]);
 useEffect(()=>{const el=viewport.current;if(!el)return;const update=()=>{const r=el.getBoundingClientRect();if(r.width>0&&r.height>0)setSize(s=>Math.abs(s.w-r.width)+Math.abs(s.h-r.height)<1?s:{w:r.width,h:r.height});};update();if(!('ResizeObserver'in window))return;const ro=new ResizeObserver(update);ro.observe(el);return()=>ro.disconnect();},[ready,points.length]);
 useEffect(()=>{setSelected(-1);setActiveLeg(-1);setTileFailed(false);},[slug]);
 const allFit=()=>{setView(fit(points,size.w,size.h));setActiveLeg(-1);setSelected(-1);};
 useEffect(()=>{setView(fit(points,size.w,size.h));},[points,size.w,size.h]);
 const scale=world(view.zoom),left=view.center[0]*scale-size.w/2,top=view.center[1]*scale-size.h/2;
 function pixel(p:XY):XY{const q=project(p);return [q[0]*scale-left,q[1]*scale-top];}
 const tiles:{x:number;y:number;px:number;py:number}[]=[];const max=2**view.zoom;
 if(ready&&points.length){for(let y=Math.floor(top/TILE);y<=Math.floor((top+size.h)/TILE);y++){if(y<0||y>=max)continue;for(let x=Math.floor(left/TILE);x<=Math.floor((left+size.w)/TILE);x++){if(x<0||x>=max)continue;tiles.push({x,y,px:x*TILE-left,py:y*TILE-top});}}}
 function zoom(by:number){setView(v=>({...v,zoom:clamp(v.zoom+by,MIN_Z,MAX_Z)}));}
 function pan(dx:number,dy:number){setView(v=>({zoom:v.zoom,center:[clamp(v.center[0]+dx/world(v.zoom),0,1),clamp(v.center[1]+dy/world(v.zoom),0,1)]}));}
 function startDrag(e:ReactPointerEvent<HTMLDivElement>){if(e.button!==0||(e.target as Element).closest('button,a,select'))return;const p=localPoint(e.clientX,e.clientY);pointers.current.set(e.pointerId,p);e.currentTarget.setPointerCapture(e.pointerId);if(pointers.current.size===1)tapStart.current=e.pointerType==='touch'?{id:e.pointerId,p}:null;else{tapStart.current=null;lastTap.current=null;const [a,b]=[...pointers.current.values()];pinch.current={distance:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),mid:[(a[0]+b[0])/2,(a[1]+b[1])/2],view:viewRef.current};}}
 function moveDrag(e:ReactPointerEvent<HTMLDivElement>){const old=pointers.current.get(e.pointerId);if(!old)return;const p=localPoint(e.clientX,e.clientY);pointers.current.set(e.pointerId,p);const t=tapStart.current;if(t&&Math.hypot(p[0]-t.p[0],p[1]-t.p[1])>8){tapStart.current=null;lastTap.current=null;}if(pointers.current.size>=2&&pinch.current){const [a,b]=[...pointers.current.values()],base=pinch.current;const mid:XY=[(a[0]+b[0])/2,(a[1]+b[1])/2];const z=base.view.zoom+Math.round(Math.log2(Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))/base.distance));setView(anchored(base.view,z,base.mid,mid));}else if(pointers.current.size===1){pan(old[0]-p[0],old[1]-p[1]);}}
 function endDrag(e:ReactPointerEvent<HTMLDivElement>,cancel=false){if(!pointers.current.has(e.pointerId))return;const t=tapStart.current;if(!cancel&&t?.id===e.pointerId&&pointers.current.size===1){const p=localPoint(e.clientX,e.clientY),now=performance.now(),last=lastTap.current;if(last&&now-last.time<320&&Math.hypot(p[0]-last.p[0],p[1]-last.p[1])<25){setView(v=>anchored(v,v.zoom+1,p));lastTap.current=null;}else lastTap.current={time:now,p};}pointers.current.delete(e.pointerId);tapStart.current=null;pinch.current=null;if(pointers.current.size>=2){const [a,b]=[...pointers.current.values()];pinch.current={distance:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),mid:[(a[0]+b[0])/2,(a[1]+b[1])/2],view:viewRef.current};}}
 function focusVisit(i:number){setSelected(i);const p=pointOf(model.visits[i]);if(p)setView(v=>({center:project(p),zoom:Math.max(v.zoom,11)}));}
 function chooseLeg(i:number){setActiveLeg(i);setSelected(-1);if(i<0){allFit();return;}const l=model.legs[i];const a=pointOf(model.visits[l.from]),b=pointOf(model.visits[l.to]);if(a&&b)setView(fit(l.track??[a,b],size.w,size.h));}
 const grouped=new Map<string,{p:XY;ids:number[]}>();model.visits.forEach((v,i)=>{const p=pointOf(v);if(!p)return;const key=p.join(',');const g=grouped.get(key);if(g)g.ids.push(i);else grouped.set(key,{p,ids:[i]});});
 const verified=model.legs.filter(l=>l.track).length;const unmapped=model.visits.filter(v=>!v.coordinate).length;
 const selectedVisit=selected>=0?model.visits[selected]:undefined;
 const link=(v:Visit)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v.coordinate?`${v.coordinate.lat},${v.coordinate.lng}`:v.label+', Pakistan');
 const displayedLegs=activeLeg>=0?model.legs.filter((_,i)=>i===activeLeg):model.legs;
 return <div ref={wrapper} className={`${styles.route} ${expanded?styles.expanded:''}`}>
  <div className={styles.toolbar}><div><strong>{model.visits.length?`${model.visits[0].label} → ${model.visits[model.visits.length-1].label}`:region}</strong><small>{model.basis} · {model.visits.length} stops / visits</small></div><button type="button" onClick={()=>setExpanded(v=>!v)}>{expanded?'Close expanded map':'Expand map'}</button></div>
  {model.regional&&<small>Custom climbing objective: access landmarks only; the full journey has not been confirmed.</small>}
  {points.length>0?<>
   <div className={styles.controls}><label>Route segment <select value={activeLeg} onChange={e=>chooseLeg(Number(e.target.value))}><option value={-1}>Entire journey</option>{model.legs.map((l,i)=><option key={i} value={i}>{i+1}. {model.visits[l.from].label} → {model.visits[l.to].label}</option>)}</select></label><button type="button" onClick={allFit}>Reset View</button></div>
   <div className={styles.viewport} ref={viewport} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={e=>endDrag(e)} onPointerCancel={e=>endDrag(e,true)} onLostPointerCapture={e=>endDrag(e,true)} onDoubleClick={e=>{if((e.target as Element).closest('button,a,select'))return;const p=localPoint(e.clientX,e.clientY);setView(v=>anchored(v,v.zoom+1,p));}} tabIndex={0} aria-label="Interactive geographic route map. Drag to move, scroll or pinch to zoom. Use arrow keys and plus or minus for keyboard control." onKeyDown={e=>{if(e.target!==e.currentTarget)return;const actions:Record<string,()=>void>={ArrowLeft:()=>pan(-80,0),ArrowRight:()=>pan(80,0),ArrowUp:()=>pan(0,-80),ArrowDown:()=>pan(0,80),'+':()=>zoom(1),'=':()=>zoom(1),'-':()=>zoom(-1)};if(actions[e.key]){e.preventDefault();actions[e.key]();}}}>
    {ready&&tiles.map(t=><img key={`${view.zoom}/${t.x}/${t.y}`} className={styles.tile} src={`https://tile.openstreetmap.org/${view.zoom}/${t.x}/${t.y}.png`} alt="" draggable={false} width={256} height={256} style={{left:t.px,top:t.py}} onError={()=>setTileFailed(true)}/>)}
    {ready&&<svg className={styles.overlay} viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true"><defs>{Object.entries(colours).map(([k,c])=><marker id={`${arrow}-${k}`} key={k} markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5Z" fill={c}/></marker>)}</defs>{displayedLegs.map(l=>{const a=pointOf(model.visits[l.from]),b=pointOf(model.visits[l.to]);if(!a||!b)return null;const pp=(l.track??[a,b]).map(pixel).map(p=>p.join(',')).join(' ');return <g key={l.from}><polyline points={pp} stroke="white" strokeWidth="6" strokeLinejoin="round" fill="none" opacity=".9"/><polyline points={pp} stroke={colours[l.mode]} strokeWidth="3.5" strokeDasharray={l.track?undefined:'7 5'} strokeLinejoin="round" strokeLinecap="round" fill="none" markerEnd={`url(#${arrow}-${l.mode})`}/></g>})}</svg>}
    {ready&&[...grouped.values()].map(g=>{const p=pixel(g.p);if(p[0]<0||p[1]<0||p[0]>size.w||p[1]>size.h)return null;const first=g.ids[0],start=g.ids.includes(0),end=g.ids.includes(model.visits.length-1);return <button type="button" key={g.p.join(',')} className={`${styles.marker} ${start?styles.start:''} ${end?styles.end:''} ${g.ids.includes(selected)?styles.selected:''}`} style={{left:p[0],top:p[1]}} title={g.ids.map(i=>`${i+1}. ${model.visits[i].label}`).join(' / ')} aria-label={g.ids.map(i=>`${i+1}. ${model.visits[i].label}`).join(', ')} onClick={()=>setSelected(g.ids.includes(selected)?-1:first)}>{start&&end?'S/F':start?'S':end?'F':first+1}</button>})}
    {!ready&&<span className={styles.loading}>Map loads as you approach this section.</span>}
    {tileFailed&&<span className={styles.error}>Some map tiles could not load. Use the stop links below.</span>}
    <div className={styles.zoom}><button type="button" aria-label="Zoom in" disabled={view.zoom>=MAX_Z} onClick={()=>zoom(1)}>+</button><button type="button" aria-label="Zoom out" disabled={view.zoom<=MIN_Z} onClick={()=>zoom(-1)}>−</button></div>
    <div className={styles.pan}><button type="button" aria-label="Pan left" onClick={()=>pan(-100,0)}>←</button><button type="button" aria-label="Pan up" onClick={()=>pan(0,-100)}>↑</button><button type="button" aria-label="Pan down" onClick={()=>pan(0,100)}>↓</button><button type="button" aria-label="Pan right" onClick={()=>pan(100,0)}>→</button></div>
    <a className={styles.attribution} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>
   </div>
   <div className={styles.legend}><span>● Start / finish</span><span style={{color:colours.road}}>━━ Road</span><span style={{color:colours.trek}}>━━ Trek</span><span style={{color:colours.transfer}}>━━ Transfer</span><span style={{color:colours.unspecified}}>━━ Other stage</span></div>
   <small>{verified?`${verified} sourced track segments. `:''}Dashed lines link published stops; they are not surveyed routes. {unmapped?`${unmapped} visits have no checked coordinates. `:''}Not for navigation.</small>
  </>:<><LocationMap places={[{label:region,query:region+', Pakistan'}]}/><small>Exact route coordinates are unavailable for this itinerary.</small></>}
  {selectedVisit&&<div className={styles.selection}><strong>{selected+1}. {selectedVisit.label}</strong><a href={link(selectedVisit)} target="_blank" rel="noopener noreferrer">Open location ↗</a>{selectedVisit.coordinate&&<a href={selectedVisit.coordinate.source} target="_blank" rel="noopener noreferrer">Location source ↗</a>}<button type="button" onClick={()=>setSelected(-1)}>Close</button></div>}
  {activeLeg>=0&&model.legs[activeLeg]&&<div className={styles.selection}><strong>{modeNames[model.legs[activeLeg].mode]}</strong>{model.legs[activeLeg].source&&<a href={model.legs[activeLeg].source} target="_blank" rel="noopener noreferrer">Track source ↗</a>}{model.legs[activeLeg].mode==='road'&&model.visits[model.legs[activeLeg].from].coordinate&&model.visits[model.legs[activeLeg].to].coordinate&&!model.visits[model.legs[activeLeg].from].conditional&&!model.visits[model.legs[activeLeg].to].conditional&&<a href={'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(model.visits[model.legs[activeLeg].from].label+', Pakistan')+'&destination='+encodeURIComponent(model.visits[model.legs[activeLeg].to].label+', Pakistan')+'&travelmode=driving'} target="_blank" rel="noopener noreferrer">Check current road directions ↗</a>}</div>}
  <details className={styles.stops} open><summary>Journey stops ({model.visits.length})</summary><ol>{model.visits.map((v,i)=><li key={i}><button type="button" className={selected===i?styles.chosen:''} onClick={()=>focusVisit(i)}><span>{i+1}</span><span>{v.label}<small>{i===0?'Start':i===model.visits.length-1?'Finish':v.conditional?'Conditional stop':v.coordinate?'Mapped location':'Coordinates pending'}</small></span></button><a href={link(v)} target="_blank" rel="noopener noreferrer" aria-label={'Open '+v.label+' in Google Maps'}>↗</a></li>)}</ol></details>
 </div>;
}
