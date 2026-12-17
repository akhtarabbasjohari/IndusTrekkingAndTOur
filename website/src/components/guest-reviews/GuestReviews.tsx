'use client';

import Link from '@/components/performance/NavigationLink';
import {useEffect, useRef, useState} from 'react';
import styles from './GuestReviews.module.css';

export type GuestReview = {id:string; name:string; description:string; country:string; rating:number; image?:string};

function ReviewAvatar({image,name}:{image?:string;name:string}) {
  const [failed,setFailed]=useState(false);
  const initials=name.trim().split(/\s+/).slice(0,2).map(word=>Array.from(word)[0]??'').join('').toUpperCase()||'?';
  return <span className={styles.avatar} aria-hidden="true">
    {image&&!failed ? <img src={image} alt="" width={52} height={52} loading="lazy" decoding="async" onError={()=>setFailed(true)}/> : initials}
  </span>;
}

function ReviewCard({review}:{review:GuestReview}) {
  return <article className={styles.card}>
    <div className={styles.identity}>
      <ReviewAvatar key={review.image??''} image={review.image} name={review.name}/>
      <h3 className={styles.name}>{review.name}</h3>
    </div>
    <p className={styles.rating} aria-label={`${review.rating} out of 5 stars`}>
      <span aria-hidden="true">{'★'.repeat(review.rating)}<span className={styles.emptyStars}>{'☆'.repeat(5-review.rating)}</span></span>
    </p>
    <p className={styles.description}>{review.description}</p>
    {review.country && <p className={styles.country}>{review.country}</p>}
  </article>;
}

export default function GuestReviews({reviews,showActions=false}:{reviews:GuestReview[];showActions?:boolean}) {
  const section=useRef<HTMLElement>(null);
  const viewport=useRef<HTMLDivElement>(null);
  const group=useRef<HTMLDivElement>(null);
  const [overflow,setOverflow]=useState(false);
  const [canAnimate,setCanAnimate]=useState(false);

  useEffect(()=>{
    const el=viewport.current, list=group.current;
    if(!el||!list)return;
    const measure=()=>setOverflow(list.getBoundingClientRect().width>el.clientWidth-8+1);
    measure();
    const observer=new ResizeObserver(measure);
    observer.observe(el); observer.observe(list);
    return ()=>observer.disconnect();
  },[reviews.length]);

  useEffect(()=>{
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer=window.matchMedia('(hover: hover) and (pointer: fine)');
    const update=()=>setCanAnimate(!preference.matches&&pointer.matches);
    update();
    preference.addEventListener('change',update); pointer.addEventListener('change',update);
    return ()=>{preference.removeEventListener('change',update);pointer.removeEventListener('change',update);};
  },[]);

  useEffect(()=>{
    const el=viewport.current, list=group.current, root=section.current;
    if(!el||!list||!root||!overflow||!canAnimate)return;
    let frame=0, last=0, fraction=0, visible=false, hovered=false, focused=false;
    let cycle=0;
    const measureCycle=()=>{cycle=list.getBoundingClientRect().width+(parseFloat(getComputedStyle(list.parentElement!).columnGap)||0);};
    measureCycle();
    const resize=new ResizeObserver(measureCycle);resize.observe(list);
    const stop=()=>{cancelAnimationFrame(frame);frame=0;last=0;fraction=0;};
    const tick=(now:number)=>{
      if(last){fraction+=Math.min(now-last,50)*0.022;const step=Math.floor(fraction);fraction-=step;
        if(step&&cycle>0){el.scrollLeft=(el.scrollLeft+step)%cycle;}
      }
      last=now;frame=requestAnimationFrame(tick);
    };
    const sync=()=>{if(visible&&!hovered&&!focused&&!document.hidden){if(!frame)frame=requestAnimationFrame(tick);}else stop();};
    const enter=()=>{hovered=true;sync();}, leave=()=>{hovered=false;sync();};
    const focus=()=>{focused=true;sync();}, blur=(event:FocusEvent)=>{if(!el.contains(event.relatedTarget as Node|null)){focused=false;sync();}};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
    observer.observe(root);
    hovered=el.matches(':hover');focused=el.contains(document.activeElement);
    el.addEventListener('mouseenter',enter);el.addEventListener('mouseleave',leave);
    el.addEventListener('focusin',focus);el.addEventListener('focusout',blur);
    document.addEventListener('visibilitychange',sync);
    return ()=>{stop();observer.disconnect();resize.disconnect();el.removeEventListener('mouseenter',enter);el.removeEventListener('mouseleave',leave);el.removeEventListener('focusin',focus);el.removeEventListener('focusout',blur);document.removeEventListener('visibilitychange',sync);};
  },[overflow,canAnimate,reviews.length]);

  if(!reviews.length&&!showActions)return null;
  const loop=overflow&&canAnimate;
  return <section ref={section} className={styles.section} aria-labelledby="indus-guest-reviews-heading">
    <h2 id="indus-guest-reviews-heading" className={styles.heading}>Guest <span>Reviews</span></h2>
    {reviews.length>0&&<div ref={viewport} className={`${styles.viewport} ${overflow?styles.overflow:styles.centered}`} tabIndex={overflow?0:undefined} aria-label="Published guest reviews">
      <div className={styles.track}>
        <div ref={group} className={styles.group}>{reviews.map(review=><ReviewCard key={review.id} review={review}/>)}</div>
        {loop&&<div className={styles.group} aria-hidden="true" inert>{reviews.map(review=><ReviewCard key={review.id} review={review}/>)}</div>}
      </div>
    </div>}
    {showActions&&<div className={styles.reviewActions}>
      <Link className={styles.reviewSecondary} href="/guest-reviews">View All Reviews</Link>
      <Link className={styles.reviewPrimary} href="/guest-reviews#share-review">Share Your Experience</Link>
    </div>}
  </section>;
}
