"use client";
import {useState,type FormEvent} from "react";
import styles from "./InsidePages.module.css";
import {sendEnquiry} from "@/lib/send-enquiry";
export default function ContactForm({trip}: {trip?:string}) {
 const [name,setName]=useState("");const [email,setEmail]=useState("");const [message,setMessage]=useState(trip?`I would like information about ${trip}. Please share itinerary, dates, costs and inclusions.`:"");const [consent,setConsent]=useState(false);const [busy,setBusy]=useState(false);const [notice,setNotice]=useState("");
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;setBusy(true);try{await sendEnquiry({kind:'contact',name,email,message:trip?`General adventure enquiry: ${trip}\n${message}`:`Custom trip enquiry (contact form)\n${message}`,consent});setNotice('Thank you. Your enquiry was sent.');}catch(e){setNotice(e instanceof Error?e.message:'Unable to send.');}finally{setBusy(false);}}
 return <form onSubmit={submit} className={styles.form}><label className={styles.field}>Your name<input autoComplete="name" value={name} maxLength={120} onChange={e=>setName(e.target.value)} required/></label><label className={styles.field}>Email address<input type="email" autoComplete="email" value={email} maxLength={254} onChange={e=>setEmail(e.target.value)} required/></label><label className={styles.field}>Your enquiry<textarea value={message} maxLength={3000} onChange={e=>setMessage(e.target.value)} required/></label><label><input type="checkbox" required checked={consent} onChange={e=>setConsent(e.target.checked)}/> I agree to share my details for a response.</label><button className={styles.button} disabled={busy} type="submit">{busy?'Sending…':'Send Enquiry'}</button><p role="status">{notice}</p></form>;
}
