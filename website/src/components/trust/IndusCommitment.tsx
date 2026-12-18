import {ShieldCheck, MountainSnow, ClipboardCheck, Headset} from 'lucide-react';
import type {CompanyProfile} from '@/lib/cms/company-profile-model';
import styles from './IndusCommitment.module.css';
const icons={'shield-check':ShieldCheck,'mountain-snow':MountainSnow,'clipboard-check':ClipboardCheck,headset:Headset};
export default function IndusCommitment({profile,footer=false}:{profile:CompanyProfile;footer?:boolean}){
 if(footer?!profile.showFooter:!profile.showAbout)return null;
 const facts=[['Registered company name',profile.legalName],['Business category',profile.category],['Based in',profile.country],['Established',profile.establishedYear],['Operating regions',profile.regions]].filter(([,v])=>v);
 if(footer&&!profile.items.length)return null;
 return <section className={`${styles.section} ${footer?styles.dark:styles.light}`} aria-label="The Indus Commitment">
 <div className={styles.inner}><header className={styles.header}><p className={styles.eyebrow}>{profile.eyebrow}</p><h2>{profile.heading}</h2><p>{profile.description}</p></header>
 {false&&<div className={styles.profile}><h3>Company at a glance</h3>{profile.companyDescription&&<p>{profile.companyDescription}</p>}<dl>{facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>}
 {profile.items.length>0&&<div className={styles.grid}>{profile.items.map((item,i)=>{const Icon=icons[item.icon];return <article className={styles.card} key={i}><Icon size={32} strokeWidth={1.7} aria-hidden="true"/><h3>{item.title}</h3><p>{item.description}</p></article>})}</div>}
 </div></section>;
}
