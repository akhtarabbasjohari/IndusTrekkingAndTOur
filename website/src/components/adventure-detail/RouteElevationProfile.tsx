
import {Mountain,ChartNoAxesCombined,Info} from 'lucide-react';
import {getRouteElevation} from '@/content/indus-route-elevations';
import {getAdventureIntelligence} from '@/content/indus-adventure-intelligence';
import styles from './RouteElevationProfile.module.css';

export default function RouteElevationProfile(
 {slug,days}:{slug:string;days?:readonly {title:string;to?:string;altitude?:string}[]}
){

 const saved=(days??[]).flatMap((d,i)=>{const m=/^([0-9]{1,5}|[0-9]{1,2},[0-9]{3})\s*(?:m|metres|meters)?$/i.exec(d.altitude?.trim()??'');const metres=m?Number(m[1].replace(',','')):NaN;return Number.isFinite(metres)&&metres<=9000?[{name:'Day '+(i+1)+(d.to?' · '+d.to:''),metres}]:[];});
 const profile=days?undefined:getRouteElevation(slug);
 const knowledge=getAdventureIntelligence(slug);

 if(!knowledge&&!saved.length)return null;

 const numeric=/[0-9]/.test(knowledge?.keyElevation??'');

 if(!profile&&!numeric&&!saved.length)return null;

 const points=days?saved:profile?.points||[];

 const width=760;
 const height=280;
 const left=65;
 const right=25;
 const top=25;
 const bottom=55;
 const plotHeight=height-top-bottom;

 const maximum=points.length?
  Math.max(...points.map(p=>p.metres)):0;

 const minimum=points.length?
  Math.min(...points.map(p=>p.metres)):0;

 const low=Math.floor(minimum/500)*500;
 const high=Math.max(low+500,
  Math.ceil(maximum/500)*500
 );

 const x=(i:number)=>
  left+i*(width-left-right)/
  Math.max(1,points.length-1);

 const y=(metres:number)=>
  top+(high-metres)/(high-low)*plotHeight;

 const line=points.map((p,i)=>
  (i===0?'M':'L')+x(i)+' '+y(p.metres)
 ).join(' ');

 const area=points.length?
  line+
  ' L'+x(points.length-1)+' '+(height-bottom)+
  ' L'+left+' '+(height-bottom)+' Z':'';

 const ticks=Array.from({length:5},
  (_,i)=>low+(high-low)*i/4
 );

 return (
  <section className={styles.section}
   aria-labelledby={'elevation-'+slug}>

   <p className={styles.kicker}>
    <ChartNoAxesCombined size={16}/>
    GEOGRAPHICAL INTELLIGENCE
   </p>

   <h2 id={'elevation-'+slug} data-indus-centered-title="true">
    Understand Your <em>Altitude Journey</em>
   </h2>

   {knowledge&&<div className={styles.reference}>
    <Mountain size={26}/>
    <div>
     <small>{knowledge.elevationLabel}</small>
     <strong>{knowledge.keyElevation}</strong>
    </div>
    <span>Geographical reference, not an assured
     route height or summit achievement.</span>
   </div>}

   {(profile||saved.length)&&points.length>1?(
    <>
     <h3>{(profile?.title??'Published itinerary altitude')}</h3>
     <p className={styles.description}>{profile?.scope??'Saved daily measurements in metres; missing days are omitted.'}</p>

     <div className={styles.chartScroll}>
      <svg viewBox={'0 0 '+width+' '+height}
       className={styles.chart}
       role="img"
       aria-label={
        (profile?.title??'Published itinerary altitude')+' selected landmark elevations'
       }>

       {ticks.map(value=>
        <g key={value}>
         <line x1={left} x2={width-right}
          y1={y(value)} y2={y(value)}
          stroke="#dce8e5" strokeDasharray="4 4"/>
         <text x={left-9} y={y(value)+4}
          textAnchor="end" fontSize="11"
          fill="#526b76">
          {Math.round(value).toLocaleString('en-GB')} m
         </text>
        </g>
       )}

       <path d={area} fill="#118f84" opacity=".12"/>

       <path d={line}
        stroke="#118f84" strokeWidth="3"
        strokeLinejoin="round" fill="none"/>

       {points.map((p,i)=>
        <g key={p.name}>
         <circle cx={x(i)} cy={y(p.metres)}
          r="4.5" fill="#118f84"
          stroke="white" strokeWidth="1.5"/>

         <text x={x(i)} y={y(p.metres)-12}
          textAnchor={i===0?'start':
           i===points.length-1?'end':'middle'}
          fontSize="11" fontWeight="700"
          fill="#092b3e">
          {p.metres.toLocaleString('en-GB')}
         </text>

         <text x={x(i)} y={height-bottom+20}
          fontSize="10"
          textAnchor={i===0?'start':
           i===points.length-1?'end':'middle'}
          fill="#526b76">
          {p.name}
         </text>
        </g>
       )}

       <text x={width/2} y={height-8}
        fontSize="11" textAnchor="middle"
        fill="#627984">
        Selected landmarks - not distance or time
       </text>

      </svg>
     </div>

     <div className={styles.pointGrid}>
      {points.map(p=>
       <div key={p.name}>
        <small>{p.name}</small>
        <strong>
         {p.metres.toLocaleString('en-GB')} m
        </strong>
       </div>
      )}
     </div>

     <div className={styles.disclaimer}>
      <Info size={18}/>
      <p>Published landmark elevations are approximate.
       This graph does not represent a surveyed terrain
       profile, measured trail, daily sleeping altitude
       or confirmed acclimatization schedule.</p>
     </div>

     {profile&&<a className={styles.source}
      href={profile.source.url}
      target="_blank"
      rel="noopener noreferrer">
      Source: {profile.source.title} &#8599;
     </a>}

    </>
   ):(
    <div className={styles.disclaimer}>
     <Info size={18}/>
     <p>Only the named geographical measurement is
      currently published here. A detailed elevation
      progression requires additional route-specific
      measurements. Review the research references and
      confirm the actual route with the organizer.</p>
    </div>
   )}

  </section>
 );
}
