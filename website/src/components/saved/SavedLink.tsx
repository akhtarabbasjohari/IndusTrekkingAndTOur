"use client";
import Link from '@/components/performance/NavigationLink';
import {usePathname} from 'next/navigation';
import {Bookmark} from 'lucide-react';
import {useEffect,useState} from 'react';
import {savedKeys,SAVED_EVENT} from '@/lib/saved-adventures';
import styles from './Saved.module.css';
export default function SavedLink({mobile=false,onClick}:{mobile?:boolean;onClick:()=>void}){
 const pathname = usePathname();
 const commercialPage = ["destinations", "trekking", "expeditions", "climbing", "journeys", "saved-adventures"].includes((pathname || "").split("/")[1]);
 const [count,setCount]=useState(0);
 useEffect(()=>{const sync=()=>{try{setCount(savedKeys().length)}catch{setCount(0)}};sync();window.addEventListener('storage',sync);window.addEventListener(SAVED_EVENT,sync);window.addEventListener('pageshow',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener(SAVED_EVENT,sync);window.removeEventListener('pageshow',sync)}},[]);
 if (!commercialPage || count === 0) return null;
 return <Link prefetch={false} href="/saved-adventures" onClick={onClick} className={mobile?styles.mobileLink:styles.headerLink} aria-label={`Saved adventures (${count})`} title="Saved adventures"><Bookmark size={20} aria-hidden="true"/>{mobile&&<span>Saved Adventures</span>}{count>0&&<span className={styles.count}>{count}</span>}</Link>;
}
