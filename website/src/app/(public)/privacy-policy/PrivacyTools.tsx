"use client";
import { Printer, ArrowUp } from "lucide-react";
import styles from "./privacy.module.css";
export default function PrivacyTools(){return <div className={styles.docTools}><button type="button" onClick={()=>window.print()}><Printer size={16}/> Print / Save PDF</button><button type="button" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}><ArrowUp size={16}/> Back to top</button></div>}
