import PublicPageJsonLd from '@/components/seo/PublicPageJsonLd';
import type {Metadata} from 'next';
import GuestReviews from '@/components/guest-reviews/GuestReviews';
import {publishedMetadata,publishedHomepage,publishedGuestReviewImage} from '@/lib/indus-published';
import {readPublished} from '@/lib/cms/content';
import {text} from '@/lib/indus-published';
import {str} from '@/lib/indus-home';
import styles from '@/components/inside/InsidePages.module.css';
import ReviewForm from './ReviewForm';
export async function generateMetadata():Promise<Metadata>{return publishedMetadata('seo/page/guest-reviews',{title:'Guest Reviews | Indus Trekking & Tour',description:'Read published guest experiences and share feedback about your journey with Indus Trekking & Tour.',alternates:{canonical:'/guest-reviews'}});}
export default async function Page(){
 const [all,settings]=await Promise.all([publishedHomepage(),readPublished('review-settings')]);const copy=Object.entries(settings).sort(([a],[b])=>a.localeCompare(b))[0]?.[1];const reviews=Object.entries(all).filter(([,r])=>r._workspace_bucket==='Guest Reviews'&&r.visible!==false&&r.guest===true).sort(([,a],[,b])=>Number(a.guestOrder??0)-Number(b.guestOrder??0)).map(([key,r])=>({id:key,name:str(r.title),description:str(r.description),country:str(r.country),image:publishedGuestReviewImage(r.image),rating:Math.max(0,Math.min(5,Math.floor(Number(r.rating)||0)))}));
 return <><main className={styles.shell} id="main-content"><PublicPageJsonLd path="/guest-reviews" metadata={await generateMetadata()} type="WebPage"/><header className={styles.hero}><p className={styles.kicker}>Guest experiences</p><h1>{text(copy?.title)||'Share Your'} <span>{text(copy?.highlight)||'Journey'}</span></h1><p>{text(copy?.description)||'Read published reviews and tell us about your own experience.'}</p></header><div className={styles.content}>{copy?.visible!==false&&<GuestReviews reviews={reviews}/>}<ReviewForm/></div></main></>;
}
