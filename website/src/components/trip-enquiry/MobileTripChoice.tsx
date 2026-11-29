"use client";
import {useId,useRef,useState,useEffect,useLayoutEffect,type RefObject} from 'react';
import {Check,ChevronDown,Search} from 'lucide-react';
import styles from './MobileTripChoice.module.css';
type Option={value:string;label:string};
type Props={id:string;label:string;value:string;options:(string|Option)[];onChange:(value:string)=>void;active:string|null;setActive:(id:string|null)=>void;searchable?:boolean;freeText?:boolean;placeholder?:string;desktop?:boolean;triggerRef?:RefObject<HTMLButtonElement|null>};
export default function MobileTripChoice({id,label,value,options,onChange,active,setActive,searchable,freeText,placeholder,desktop=false,triggerRef}:Props){
 const listId=useId(),localTrigger=useRef<HTMLButtonElement>(null),trigger=triggerRef??localTrigger,field=useRef<HTMLDivElement>(null),panel=useRef<HTMLDivElement>(null),[query,setQuery]=useState('');
 const [placement,setPlacement]=useState({up:false,height:280});
 const open=active===id;
 const items=options.map(x=>typeof x==='string'?{value:x,label:x}:x);
 const selected=items.find(x=>x.value===value);
 const filtered=items.filter(x=>x.label.toLowerCase().includes(query.trim().toLowerCase()));
 const close=()=>{setActive(null);trigger.current?.focus({preventScroll:true})};
 const choose=(v:string)=>{onChange(v);close()};
 useEffect(()=>{if(!open)return;const outside=(e:PointerEvent)=>{if(!field.current?.contains(e.target as Node))setActive(null)};document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[open,setActive]);
 useLayoutEffect(()=>{if(!open||!desktop)return;
  const update=()=>{const r=trigger.current?.getBoundingClientRect(),d=field.current?.closest('[role="dialog"]')?.getBoundingClientRect();if(!r||!d)return;
   const top=Math.max(0,d.top),bottom=Math.min(window.innerHeight,d.bottom);
   if(r.bottom<=top||r.top>=bottom){setActive(null);return}
   const below=Math.max(0,bottom-r.bottom-12),above=Math.max(0,r.top-top-12);
   const p=panel.current,list=p?.querySelector<HTMLElement>('.'+styles.options);
   const desired=p?Math.min(280,p.offsetHeight+Math.max(0,(list?.scrollHeight??0)-(list?.clientHeight??0))):280;
   const up=below<desired&&above>below;
   setPlacement({up,height:Math.min(280,up?above:below)});
  };update();const scroll=(e:Event)=>{if(!panel.current?.contains(e.target as Node))update()};window.addEventListener('scroll',scroll,true);window.addEventListener('resize',update);return()=>{window.removeEventListener('scroll',scroll,true);window.removeEventListener('resize',update)};
 },[open,desktop,setActive,trigger]);
 return <div ref={field} className={styles.field} data-desktop={desktop||undefined} onKeyDown={e=>{if(e.key==='Escape'&&open){e.preventDefault();e.stopPropagation();close()}else if(open&&(e.key==='ArrowDown'||e.key==='ArrowUp')){const buttons=Array.from(panel.current?.querySelectorAll<HTMLButtonElement>('button')??[]);if(!buttons.length)return;e.preventDefault();const i=buttons.indexOf(document.activeElement as HTMLButtonElement);buttons[e.key==='ArrowDown'?(i+1)%buttons.length:(i<=0?buttons.length-1:i-1)]?.focus({preventScroll:true})}}}>
 <span className={styles.label}>{label}</span>
 <div className={styles.anchor} data-open={open}>
 <button type="button" ref={trigger} className={styles.trigger} aria-label={label+': '+(selected?.label||value||placeholder||'Select')} aria-expanded={open} aria-controls={open?listId:undefined} onClick={()=>{setQuery('');setActive(open?null:id)}}><span>{selected?.label||value||placeholder||'Select'}</span><ChevronDown size={17} aria-hidden="true"/></button>
 {open&&<div ref={panel} className={styles.panel} id={listId} data-up={desktop&&placement.up} style={desktop?{maxHeight:placement.height}:undefined}>
 {searchable&&<div className={styles.search}><Search size={16} aria-hidden="true"/><input aria-label={'Search '+label} value={query} onChange={e=>setQuery(e.target.value)} placeholder={'Search '+label.toLowerCase()+'...'} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();if(freeText&&query.trim())choose(query.trim())}}}/></div>}
 <div className={styles.options} role="group" aria-label={label+' options'}>
 {filtered.map(o=><button key={o.value} type="button" className={styles.option} aria-pressed={o.value===value} onClick={()=>choose(o.value)}><span>{o.label}</span>{o.value===value&&<Check size={17} aria-hidden="true"/>}</button>)}
 {freeText&&query.trim()&&!items.some(x=>x.value.toLowerCase()===query.trim().toLowerCase())&&<button type="button" className={styles.option} onClick={()=>choose(query.trim())}>Use “{query.trim()}”</button>}
 {!filtered.length&&!freeText&&<p className={styles.empty}>No matching options</p>}
 </div></div>}
 </div></div>
}
