'use client';
import {useState} from 'react';
import styles from './ImmersiveArticle.module.css';
export default function EmbeddedVideo({title,embed,thumbnail,caption}:{title:string;embed:string;thumbnail?:string;caption?:string}){
 const [playing,setPlaying]=useState(false);
 return <figure className={styles.mediaFigure}>
  <div className={styles.videoFrame}>
   {playing?<iframe src={embed+"?autoplay=1"} title={title} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:
   <button type="button" className={styles.videoPlay} onClick={()=>setPlaying(true)} aria-label={'Load video: '+title}>
    {thumbnail&&<img src={thumbnail} alt="" loading="lazy" decoding="async"/>}<span aria-hidden="true">▶</span><strong>{title}</strong><small>Load external video player</small>
   </button>}
  </div>
  {caption&&<figcaption>{caption}</figcaption>}
 </figure>;
}
