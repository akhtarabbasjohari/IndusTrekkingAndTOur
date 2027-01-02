import PublicPageJsonLd from '@/components/seo/PublicPageJsonLd';

import IndusLintLink from "next/link";
import {publishedMetadata} from '@/lib/indus-published';
import {getGuides} from '@/lib/cms/knowledge';
import styles from './guide.module.css';
export async function generateMetadata(){return publishedMetadata('seo/page/travel-guides',{title:'Travel Knowledge Centre | Indus Trekking & Tour',description:'Practical Pakistan travel guides and preparation resources.',alternates:{canonical:'/travel-guides'}});}
export default async function Page(){const guides=await getGuides();return <main className={styles.page}><PublicPageJsonLd path="/travel-guides" metadata={await generateMetadata()} type="CollectionPage"/><div className={styles.shell}><h1>Travel Knowledge Centre</h1><p>Prepare for your journey with practical travel information.</p><div className={styles.cards}>{guides.map(g=><a key={g.slug} href={g.href}><img src={g.img} alt="Illustrative travel landscape"/><h2>{g.heading}</h2><p>{g.description}</p>Explore guide ↗</a>)}</div><p><IndusLintLink href="/blogs">Explore existing travel articles</IndusLintLink></p></div></main>}
