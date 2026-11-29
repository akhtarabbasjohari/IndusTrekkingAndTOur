"use client";
import {useId,useRef,useState} from 'react';
import {CalendarDays,ChevronDown,ChevronLeft,ChevronRight} from 'lucide-react';
import styles from './MobileTripCalendar.module.css';
const iso=(d:Date)=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const parse=(s:string)=>new Date(s+'T00:00:00');
const pretty=(d:Date)=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
type Props={value:string;onChange:(v:string)=>void;active:string|null;setActive:(v:string|null)=>void};
export default function MobileTripCalendar({value,onChange,active,setActive}:Props){
 const id=useId(),trigger=useRef<HTMLButtonElement>(null),panel=useRef<HTMLDivElement>(null);
 const today=new Date();today.setHours(0,0,0,0);const todayKey=iso(today);
 const [view,setView]=useState(()=>new Date(today.getFullYear(),today.getMonth(),1));
 const open=active==='departure';const y=view.getFullYear(),m=view.getMonth();
 const first=new Date(y,m,1).getDay(),count=new Date(y,m+1,0).getDate();
 const close=()=>{setActive(null);trigger.current?.focus({preventScroll:true})};
 const choose=(v:string)=>{onChange(v);close()};
 const change=(yy:number,mm:number)=>{const next=new Date(yy,mm,1);const minimum=new Date(today.getFullYear(),today.getMonth(),1);setView(next<minimum?minimum:next)};
 const currentMonth=y===today.getFullYear()&&m===today.getMonth();
 return <div className={styles.field} onKeyDown={e=>{if(e.key==='Escape'&&open){e.preventDefault();e.stopPropagation();close()}}}>
 <span className={styles.label}>Departure date</span>
 <button ref={trigger} type="button" className={styles.trigger} aria-expanded={open} aria-controls={open?id:undefined} aria-label={'Departure date: '+(value?pretty(parse(value)):'Select date')} onClick={()=>{if(open){close();return}const d=value&&value>=todayKey?parse(value):today;setView(new Date(d.getFullYear(),d.getMonth(),1));setActive('departure')}}><CalendarDays size={19} aria-hidden="true"/><span>{value?pretty(parse(value)):'Select departure date'}</span><ChevronDown size={17} aria-hidden="true"/></button>
 {open&&<div ref={panel} id={id} className={styles.panel}>
 <div className={styles.nav}><button type="button" disabled={currentMonth} aria-label="Previous month" onClick={()=>change(y,m-1)}><ChevronLeft size={19}/></button><strong aria-live="polite">{view.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</strong><button type="button" aria-label="Next month" onClick={()=>change(y,m+1)}><ChevronRight size={19}/></button></div>
 <div className={styles.jump}><button type="button" disabled={y===today.getFullYear()} onClick={()=>change(y-1,m)}>Previous year</button><button type="button" onClick={()=>change(y+1,m)}>Next year</button></div>
 <div className={styles.days} role="group" aria-label="Choose departure day">{['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=><span key={d} className={styles.weekday}>{d}</span>)}{Array.from({length:first},(_,i)=><span key={'blank'+i} aria-hidden="true"/>)}{Array.from({length:count},(_,i)=>{const d=new Date(y,m,i+1),key=iso(d);return <button key={key} type="button" className={styles.day} disabled={key<todayKey} aria-label={pretty(d)} aria-pressed={value===key} aria-current={key===todayKey?'date':undefined} onClick={()=>choose(key)}>{i+1}</button>})}</div>
 <div className={styles.bottom}><button type="button" onClick={()=>choose('')}>Clear date</button><button type="button" onClick={()=>choose(todayKey)}>Today</button></div>
 </div>}
 </div>
}
