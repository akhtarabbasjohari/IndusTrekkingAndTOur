
'use client';

import Link from '@/components/performance/NavigationLink';
import {useEffect,useState} from 'react';
import {
 Scale,ArrowLeft,ArrowUpRight,X,Plus
} from 'lucide-react';

import {
 type Adventure,categoryPaths,categoryLabels
} from '@/content/indus-adventures';

import {getAdventureIntelligence}
 from '@/content/indus-adventure-intelligence';

import {getCardData,cardResearchSlug} from './destination-card-data';
import {getSmartFacts} from './smart-card-facts';

import {
 loadComparison,saveComparison,normalizeSelection,comparisonId
} from './comparison-storage';

import styles from './DestinationCatalog.module.css';

export default function ComparisonPage({adventures}:{adventures:Adventure[]}){

 const [selected,setSelected]=useState<string[]>([]);
 const [ready,setReady]=useState(false);

 useEffect(()=>{const frame=requestAnimationFrame(()=>{
  setSelected(loadComparison(adventures));
  setReady(true);
 });return()=>cancelAnimationFrame(frame);},[adventures]);

 const trips=selected.flatMap(slug=>{
  const trip=adventures.find(t=>comparisonId(t)===slug);
  return trip?[trip]:[];
 });

 const available=adventures.filter(t=>
  !selected.includes(comparisonId(t))&&
  (!trips[0]||trips[0].kind===t.kind)
 );

 function update(next:string[]){
  const clean=normalizeSelection(next,adventures);
  setSelected(clean);
  saveComparison(clean,adventures);
 }

 const rows=[
  {
   label:'Adventure category',
   values:trips.map(t=>categoryLabels[t.kind])
  },
  {
   label:'Planning duration',
   values:trips.map(t=>getCardData(t).duration)
  },
  {
   label:'Region',
   values:trips.map(t=>t.region)
  },
  {
   label:'Experience & activity',
   values:trips.map(t=>t.level)
  },
  {
   label:'Key geographical reference',
   values:trips.map(t=>{
    const p=getAdventureIntelligence(cardResearchSlug(t)??'');
    return p?p.elevationLabel+': '+p.keyElevation:
     'Not published';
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
  },
  {
   label:'Adventure highlights',
   values:trips.map(t=>t.highlights.join(' / '))
  }
 ];

 return (
  <main className={styles.comparePage}>

   <section className={styles.compareHero}>
    <div>

     <Link href="/destinations"
      className={styles.compareBack}>
      <ArrowLeft size={17}/> Back to Destinations
     </Link>

     <p><Scale size={18}/> MAKE AN INFORMED CHOICE</p>

     <h1>Compare Your <em>Adventures.</em></h1>

     <span>
      Explore the differences in routes, terrain,
      experience requirements and travel characteristics.
     </span>

    </div>
   </section>

   <section className={styles.compareWorkspace}>

    <div className={styles.comparePageToolbar}>

     <div>
      <h2 data-indus-centered-title="true">Your Adventure Selection</h2>
      <p aria-live="polite">
       {selected.length}/6 adventures selected.
       Compare adventures from the same category.
      </p>
     </div>

     <button type="button"
      onClick={()=>update([])}
      disabled={!selected.length}>
      Clear all
     </button>

    </div>

    {!ready?(
     <p>Loading your selection...</p>
    ):(
     <>

      <div className={styles.comparePageSlots}>

       {trips.map(t=>
        <article key={comparisonId(t)}>
         <img src={t.image}
          alt={'Illustrative scenery for '+t.region}
          loading="lazy"/>

         <button type="button"
          className={styles.removeCompare}
          onClick={()=>update(
           selected.filter(s=>s!==comparisonId(t))
          )}
          aria-label={'Remove '+t.title}>
          <X size={18}/>
         </button>

         <div>
          <small>{t.region}</small>
          <h3>{t.title}</h3>
          <p>{getCardData(t).duration}</p>
         </div>

        </article>
       )}

       {selected.length<6&&
        <div className={styles.compareAddSlot}>
         <Plus size={32}/>
         <h3>Add an adventure</h3>

         <select value=""
          aria-label="Add adventure to comparison"
          onChange={e=>{
           if(e.target.value){
            update([...selected,e.target.value]);
           }
          }}>
          <option value="">Choose an adventure</option>

          {available.map(t=>
           <option key={comparisonId(t)} value={comparisonId(t)}>
            {t.title}
           </option>
          )}
         </select>

         <Link href="/destinations">
          Browse Destinations
         </Link>
        </div>
       }

      </div>

      {trips.length>=2?(
       <div className={styles.compareTableWrap}>

        <table className={styles.compareTable}
  style={{
   minWidth:Math.max(680,160+trips.length*220)
  }}>
         <thead>
          <tr>
           <th scope="col">Adventure profile</th>

           {trips.map(t=>
            <th scope="col" key={comparisonId(t)}>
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
             <td key={comparisonId(trips[i])}>{value}</td>
            )}
           </tr>
          )}

          <tr>
           <th scope="row">Specialist knowledge</th>

           {trips.map(t=>
            <td key={comparisonId(t)}>
             {getSmartFacts(t).map(f=>
              <div key={f.label}
               className={styles.compareFact}>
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
            <td key={comparisonId(t)}>
             <ul>
              {t.preparation.slice(0,4).map(p=>
               <li key={p}>{p}</li>
              )}
             </ul>
            </td>
           )}
          </tr>

          <tr>
           <th scope="row">Full adventure details</th>

           {trips.map(t=>
            <td key={comparisonId(t)}>
             <Link className={styles.compareDetails}
              href={'/destinations/'+t.kind+'/'+t.slug}>
              Explore Adventure <ArrowUpRight size={16}/>
             </Link>
            </td>
           )}
          </tr>

         </tbody>
        </table>

       </div>
      ):(
       <div className={styles.compareEmptyPage}>
        <Scale size={40}/>
        <h2 data-indus-centered-title="true">Select at least two adventures</h2>
        <p>
         Choose adventures above or return to
         Destinations to build your comparison.
        </p>
        <Link href="/destinations" data-indus-section-cta="true">
         Explore Destinations <ArrowUpRight size={17}/>
        </Link>
       </div>
      )}

      <p className={styles.compareDisclaimer}>
       Durations and routes are planning examples.
       Elevations refer to the named geographical
       objectives and may represent different measurements.
       Historical climbing grades apply to specific routes.
       Confirm final arrangements before booking.
      </p>

     </>
    )}

   </section>

  </main>
 );
}
