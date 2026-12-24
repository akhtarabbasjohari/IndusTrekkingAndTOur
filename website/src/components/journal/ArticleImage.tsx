'use client';
import {useRef,useState} from 'react';
import type {JournalPhoto} from '@/content/indus-journal';
import styles from './ImmersiveArticle.module.css';
export default function ArticleImage({photo}:{photo:JournalPhoto}){
 const dialog=useRef<HTMLDialogElement>(null);const [open,setOpen]=useState(false);
 return <figure className={styles.mediaFigure}>
  <button type="button" className={styles.articlePhotoButton} onClick={()=>{setOpen(true);dialog.current?.showModal();}} aria-label={'Enlarge image: '+photo.alt}>
   <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async"/>
  </button>
  {photo.caption&&<figcaption>{photo.caption}</figcaption>}
  <dialog ref={dialog} className={styles.articlePhotoDialog} aria-label={photo.alt} onClose={()=>setOpen(false)} onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
   <button type="button" onClick={()=>dialog.current?.close()} aria-label="Close enlarged image">Close ×</button>
   {open&&<img src={photo.src} alt={photo.alt} decoding="async"/>}
  </dialog>
 </figure>;
}
