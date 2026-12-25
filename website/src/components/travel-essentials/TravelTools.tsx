'use client';
import {useMemo,useState} from 'react';
import { CheckCircle2, ClipboardCopy, Printer, RotateCcw, ShieldCheck, LockKeyhole, Backpack } from 'lucide-react';
import styles from '@/app/(public)/travel-essentials/travel-essentials.module.css';

type Category='Tours'|'Trekking'|'Expeditions'|'Climbing';
const common=[
 'Passport and official visa / entry approvals',
 'Trip itinerary and written booking information',
 'Applicable permits or confirmation of who arranges them',
 'Suitable insurance policy and emergency contact details',
 'Personal medications and basic hygiene supplies',
 'Phone, power bank, charging cable and offline travel details',
];
const packing: Record<Category,string[]>={
 Tours:['Comfortable walking shoes','Weather-appropriate layers and rain protection','Sun protection and sunglasses','Reusable water bottle','Appropriate clothing for cultural and religious sites'],
 Trekking:['Broken-in trekking boots','Waterproof shell and insulating layers','Trekking pack and appropriate luggage','Headlamp with spare batteries','Water treatment method appropriate to the route','Sleeping gear as specified by the operator','Trekking poles if appropriate'],
 Expeditions:['Technical mountaineering boots suitable for the objective','Layered extreme-cold clothing and gloves','Helmet, harness and technical hardware per the approved gear list','High-altitude sleeping and camp equipment per itinerary','Appropriate glacier equipment and navigation arrangements','Route-specific personal equipment and medical planning'],
 Climbing:['Climbing helmet, harness and climbing shoes or boots','Route-appropriate ropes and protection equipment','Belay and rappel devices and personal safety systems','Weatherproof alpine layers and gloves','Appropriate footwear for the approach','Team-agreed technical gear and rescue equipment'],
};
const tasks=[
 'Check the official visa requirements for my nationality',
 'Confirm the actual route and any permit requirements',
 'Review the written itinerary, inclusions and exclusions',
 'Read deposit, cancellation and refund terms',
 'Verify insurance coverage for activity, region and altitude',
 'Discuss altitude and relevant health concerns with a qualified clinician',
 'Check expected weather, access and contingency days',
 'Confirm arrival city, transfers and meeting arrangements',
 'Finalize the route-specific packing and equipment list',
 'Save verified emergency contacts and key documents offline',
];

export default function TravelTools({preparationOnly=false}:{preparationOnly?:boolean}){
 const [category,setCategory]=useState<Category>('Trekking');
 const [checked,setChecked]=useState<string[]>([]);
 const [tasksChecked,setTasksChecked]=useState<string[]>([]);
 const [status,setStatus]=useState('');
 const items=useMemo(()=>[...common,...packing[category]],[category]);
 const active=preparationOnly?tasksChecked:checked;
 const options=preparationOnly?tasks:items;
 const count=options.filter(x=>active.includes(x)).length;
 const change=(text:string,value:boolean)=>{const update=preparationOnly?setTasksChecked:setChecked;update(old=>value?[...old.filter(x=>x!==text),text]:old.filter(x=>x!==text));setStatus('');};
 const copy=async()=>{const title=preparationOnly?'Indus Travel Preparation Checklist':`Indus ${category} Packing Checklist`;const content=[title,'',...options.map(x=>(active.includes(x)?'[x] ':'[ ] ')+x),'','Personal planning list — verify itinerary and official requirements.'].join('\n');try{await navigator.clipboard.writeText(content);setStatus('Checklist copied to your clipboard. No data was submitted.')}catch{setStatus('Clipboard access was unavailable. You can print or manually copy the checklist instead.')}};
 return <div className={styles.toolCard}>
  <div className={styles.toolHeader}><div className={styles.toolIcon}>{preparationOnly?<ShieldCheck size={25}/>:<Backpack size={25}/>}</div><div><h3>{preparationOnly?'Your confidential preparation list':'Personalized packing checklist'}</h3><p>{preparationOnly?'A private, practical list to review before departure.':'Select your activity and check items as you prepare.'}</p></div></div>
  {!preparationOnly&&<div className={styles.tripTabs} role="group" aria-label="Packing list activity">{(['Tours','Trekking','Expeditions','Climbing'] as Category[]).map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>{setCategory(c);setStatus('')}} className={category===c?styles.activeTab:undefined}>{c}</button>)}</div>}
  <div className={styles.progressTop}><strong>{count} of {options.length} completed</strong><span>{Math.round(count/options.length*100)}%</span></div>
  <div className={styles.progressTrack} role="progressbar" aria-label="Checklist completion" aria-valuemin={0} aria-valuemax={options.length} aria-valuenow={count}><div style={{width:`${count/options.length*100}%`}} /></div>
  <div className={styles.toolItems}>{options.map(item=><label className={styles.toolItem} key={item}><input type="checkbox" checked={active.includes(item)} onChange={e=>change(item,e.target.checked)}/><span className={styles.checkSquare}><CheckCircle2 size={17}/></span><span>{item}</span></label>)}</div>
  <div className={styles.toolActions}><button type="button" onClick={copy} className={styles.toolPrimary}><ClipboardCopy size={17}/> Copy checklist</button><button type="button" onClick={()=>window.print()} className={styles.toolSecondary}><Printer size={17}/> Print</button><button type="button" onClick={()=>{preparationOnly?setTasksChecked([]):setChecked([]);setStatus('Checklist reset.')}} className={styles.toolSecondary}><RotateCcw size={16}/> Reset</button></div>
  {status&&<p role="status" className={styles.status}>{status}</p>}
  <p className={styles.privacyNote}><LockKeyhole size={16}/>{' '}This checklist stays in this browser tab&apos;s memory only; it is not uploaded or saved to an account. Your selections reset when you reload the page.</p>
  {!preparationOnly&&<p className={styles.toolDisclaimer}>This is a general packing starting point, not a verified route-specific gear list. Confirm with your actual operator before departure.</p>}
 </div>
}
