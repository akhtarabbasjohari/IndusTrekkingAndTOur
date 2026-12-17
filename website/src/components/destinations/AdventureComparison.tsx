
'use client';

import Link from '@/components/performance/NavigationLink';
import {X,ArrowUpRight,Scale} from 'lucide-react';
import {useEffect,useRef} from 'react';
import type {Adventure} from '@/content/indus-adventures';
import {categoryPaths} from '@/content/indus-adventures';
import {getAdventureIntelligence} from '@/content/indus-adventure-intelligence';
import {getCardData,cardResearchSlug} from './destination-card-data';
import {getSmartFacts} from './smart-card-facts';
import styles from './DestinationCatalog.module.css';

export default function AdventureComparison({
 trips,onClose
}:{
 trips:Adventure[];
 onClose:()=>void;
}){
 const dialog=useRef<HTMLDialogElement>(null);

 useEffect(()=>{
  const element=dialog.current;
  if(element&&!element.open)element.showModal();
  return ()=>{
   if(element?.open)element.close();
  };
 },[]);

 const rows=[
  {
   label:'Planning duration',
   values:trips.map(t=>getCardData(t).duration)
  },
  {
   label:'Experience & activity',
   values:trips.map(t=>t.level)
  },
  {
   label:'Region',
   values:trips.map(t=>t.region)
  },
  {
   label:'Key characteristics',
   values:trips.map(t=>{
    const p=getAdventureIntelligence(cardResearchSlug(t)??'');
    return p?p.elevationLabel+': '+p.keyElevation:'Not published';
   })
  },
  {
   label:'Terrain & environment',
   values:trips.map(t=>
    getAdventureIntelligence(cardResearchSlug(t)??'')?.terrain||t.focus
   )
  },
  {
   label:'Season',
   values:trips.map(t=>t.season)
  },
  {
   label:'Selected route landmarks',
   values:trips.map(t=>
    getCardData(t).preview.join(' / ')||'Custom route'
   )
  }
 ];

 return (
  <dialog ref={dialog}
   className={styles.compareDialog}
   aria-labelledby="indus-comparison-title"
   onCancel={e=>{
    e.preventDefault();
    onClose();
   }}
   onClick={e=>{
    if(e.target===e.currentTarget)onClose();
   }}>

   <div className={styles.compareContent}>

    <header className={styles.compareHeader}>
     <div>
      <small><Scale size={15}/> MAKE AN INFORMED CHOICE</small>
      <h2 id="indus-comparison-title" data-indus-clean-heading="true" data-indus-centered-title="true">
       Compare Your <em>Adventures</em>
      </h2>
      
     </div>

     <button type="button"
      onClick={onClose}
      aria-label="Close comparison">
      <X size={23}/>
     </button>
    </header>

    <div className={styles.compareTableWrap}>
     <table className={styles.compareTable}>
      <thead>
       <tr>
        <th scope="col">Adventure profile</th>
        {trips.map(t=>
         <th scope="col" key={t.slug}>
          <img src={t.image}
           alt={'Illustrative scenery for '+t.region}
           loading="lazy"/>
          <strong>{t.title}</strong>
          <span>{t.region}</span>
         </th>
        )}
       </tr>
      </thead>

      <tbody>
       {rows.map(row=>
        <tr key={row.label}>
         <th scope="row">{row.label}</th>
         {row.values.map((value,i)=>
          <td key={trips[i].slug}>{value}</td>
         )}
        </tr>
       )}

       <tr>
        <th scope="row">Specialist knowledge</th>
        {trips.map(t=>
         <td key={t.slug}>
          {getSmartFacts(t).map(f=>
           <div className={styles.compareFact}
            key={f.label}>
            <small>{f.label}</small>
            <strong>{f.value}</strong>
            {f.note&&<span>{f.note}</span>}
           </div>
          )}
         </td>
        )}
       </tr>

       <tr>
        <th scope="row">Preparation</th>
        {trips.map(t=>
         <td key={t.slug}>
          <ul>
           {(getAdventureIntelligence(cardResearchSlug(t)??'')?.preparation
             ||t.preparation).slice(0,3).map(p=>
            <li key={p}>{p}</li>
           )}
          </ul>
         </td>
        )}
       </tr>

       <tr>
        <th scope="row">Full adventure details</th>
        {trips.map(t=>
         <td key={t.slug}>
          <Link className={styles.compareDetails}
           href={'/destinations'+categoryPaths[t.kind]+'/'+t.slug}
           onClick={onClose}>
           Explore Adventure <ArrowUpRight size={15}/>
          </Link>
         </td>
        )}
       </tr>
      </tbody>
     </table>
    </div>

    <p className={styles.compareDisclaimer}>
     Durations and routes are planning references.
     Elevation figures describe the named geographical
     objectives and are not necessarily equivalent measures.
     Historical grades apply to individual climbing routes.
     Confirm final arrangements before booking.
    </p>

   </div>
  </dialog>
 );
}
