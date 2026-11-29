"use client";
import { ArrowUp, Printer } from "lucide-react";
import styles from "./terms.module.css";
export default function TermsTools(){
 return <div className={styles.toolButtons}>
  <button type="button" onClick={()=>window.print()}><Printer size={16}/> Print / Save PDF</button>
  <button type="button" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}><ArrowUp size={16}/> Back to top</button>
 </div>;
}
