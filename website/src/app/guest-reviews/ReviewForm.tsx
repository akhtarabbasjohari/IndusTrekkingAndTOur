'use client';
import {useEffect,useRef,useState,type FormEvent,type ChangeEvent} from 'react';
import styles from './ReviewForm.module.css';

const photoTypes=['image/jpeg','image/png','image/webp'];
const validPhoto=(photo:File|null):photo is File=>!!photo&&photo.size>0&&photo.size<=5*1024*1024&&photoTypes.includes(photo.type);
const adventures=['Climbing','Expedition','Tour','Trekking'];

export default function ReviewForm(){
 const [busy,setBusy]=useState(false),[done,setDone]=useState(false),[notice,setNotice]=useState('');
 const [rating,setRating]=useState(5),[preview,setPreview]=useState(''),[photoError,setPhotoError]=useState('');
 const inputRef=useRef<HTMLInputElement>(null);
 useEffect(()=>()=>{if(preview)URL.revokeObjectURL(preview);},[preview]);
 function choosePhoto(e:ChangeEvent<HTMLInputElement>){
  const photo=e.currentTarget.files?.[0]??null;
  if(!validPhoto(photo)){setPreview('');setPhotoError('Choose a JPG, PNG or WebP photo, up to 5 MB.');e.currentTarget.value='';return;}
  setPhotoError('');setPreview(URL.createObjectURL(photo));
 }
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy||done)return;
  const data=new FormData(e.currentTarget),photo=data.get('photo');
  if(!(photo instanceof File)||!validPhoto(photo)){setPhotoError('A valid profile photo is required (maximum 5 MB).');inputRef.current?.focus();return;}
  setBusy(true);setNotice('');setPhotoError('');
  try{
   const image=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>{const value=String(reader.result||'');resolve(value.slice(value.indexOf(',')+1));};reader.onerror=()=>reject(Error('Photo could not be read'));reader.readAsDataURL(photo);});
   const res=await fetch('/api/guest-reviews',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:data.get('name'),country:data.get('country'),adventure:data.get('adventure'),rating:Number(data.get('rating')),description:data.get('description'),consent:data.get('consent')==='on',website:data.get('website'),photo:image})});
   const result=await res.json();if(!res.ok||result.ok!==true){setNotice(result.error||'Please try again.');return;}
   setDone(true);setPreview('');setNotice('Thank you. Your review was submitted for moderation and is not yet public.');
  }catch{setNotice('Unable to submit your review. Please try again.');}finally{setBusy(false);}
 }
 return <section className={styles.card} id="share-review" aria-labelledby="review-title">
  <h2 id="review-title">Share Your <span>Experience</span></h2>
  {!done&&<form className={styles.form} onSubmit={submit}>
   <fieldset disabled={busy} className={styles.fields}>
    <div className={styles.photoArea}>
     <label className={styles.photoControl}>
      <span className={styles.avatar}>
       {preview?<img src={preview} alt="Selected profile photo"/>:<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg>}
      </span>
      <span className={styles.photoLabel}>{preview?'Replace profile photo':'Profile photo'} <span className={styles.required}>*</span></span>
      <input ref={inputRef} className={styles.photoInput} type="file" name="photo" accept="image/jpeg,image/png,image/webp" required onChange={choosePhoto} aria-describedby="review-photo-help"/>
     </label>
     <small id="review-photo-help">JPG, PNG or WebP · Maximum 5 MB<br/>Your photo stays private until approval.</small>
     {photoError&&<p className={styles.error} role="alert">{photoError}</p>}
    </div>
    <label className={styles.field}> <span>Guest name <span className={styles.required}>*</span></span><input name="name" autoComplete="name" minLength={2} maxLength={120} required/></label>
    <label className={styles.field}> <span>Country <span className={styles.required}>*</span></span><input name="country" autoComplete="country-name" minLength={2} maxLength={100} required/></label>
    <label className={styles.field}>Adventure (optional)<select name="adventure" defaultValue=""><option value="">Select adventure</option>{adventures.map(adventure=><option key={adventure} value={adventure}>{adventure}</option>)}</select></label>
    <label className={styles.field}> <span>Your experience <span className={styles.required}>*</span></span><textarea name="description" minLength={20} maxLength={2000} required placeholder="Tell us about your journey…" aria-describedby="review-description-help"/><small id="review-description-help">At least 20 characters. Do not include private contact details.</small></label>
    <fieldset className={styles.rating}><legend>Rating <span className={styles.required}>*</span></legend><div className={styles.stars}>{[1,2,3,4,5].map(n=><label key={n} className={styles.starOption}><input type="radio" name="rating" value={n} checked={rating===n} onChange={()=>setRating(n)} required aria-label={`${n} out of 5 stars`}/><span className={n<=rating?styles.filled:styles.empty} aria-hidden="true">★</span></label>)}</div><span className={styles.ratingText}>{rating} / 5</span></fieldset>
    <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" defaultValue=""/></div>
    <label className={styles.consent}><input type="checkbox" name="consent" required/><span>I confirm that this is my own experience and agree to publication of my review and profile photo after moderation.</span></label>
    <button type="submit" className={styles.submit} disabled={busy}>{busy?'Submitting…':'Submit Review'}</button>
   </fieldset>
  </form>}
  {notice&&<p className={done?styles.success:styles.error} role={done?'status':'alert'}>{notice}</p>}
 </section>;
}
