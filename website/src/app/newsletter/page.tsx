'use client';

import IndusLintLink from "next/link";
import {useEffect,useState} from 'react';
export default function Newsletter(){const [action,setAction]=useState('');const [token,setToken]=useState('');const [notice,setNotice]=useState('');const [busy,setBusy]=useState(false);const [done,setDone]=useState(false);
useEffect(()=>{const frame=requestAnimationFrame(()=>{const m=location.hash.match(/^#(confirm|unsubscribe)=([a-f0-9]{64})$/);if(m){setAction(m[1]);setToken(m[2]);history.replaceState(null,'',location.pathname);}else setNotice('Invalid subscription link.');});return()=>cancelAnimationFrame(frame);},[]);
async function submit(){setBusy(true);try{const r=await fetch('/api/newsletter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,token})});const d=await r.json();if(!r.ok){setNotice(d.error||'Please try again.');return;}setDone(true);setNotice(action==='confirm'?'Your subscription is confirmed.':'You have unsubscribed.');}catch{setNotice('Please try again.');}finally{setBusy(false);}}
return <main style={{maxWidth:560,margin:'80px auto',padding:24,color:'#102b40'}}><h1>Indus Newsletter</h1>{action&&!done&&<><p>{action==='confirm'?'Confirm that you want to receive our travel updates.':'Confirm that you want to stop receiving our newsletter.'}</p><button style={{background:'#087b78',color:'white',padding:'12px 20px',borderRadius:8}} disabled={busy} onClick={submit}>{busy?'Please wait…':action==='confirm'?'Confirm subscription':'Unsubscribe'}</button></>}<p role="status">{notice}</p><IndusLintLink href="/">Return to website</IndusLintLink></main>;
}
