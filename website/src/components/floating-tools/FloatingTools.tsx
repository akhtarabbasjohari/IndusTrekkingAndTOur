'use client';


import IndusLintLink from "next/link";
import { whatsappLink, whatsappPageMessage } from "@/lib/whatsapp-link";
import {destinationLink} from '@/lib/cms/destination-path';
import { useEffect, useRef, useState } from 'react';
import { Languages, Bot, Globe2, MessageCircle, X, Send, ChevronDown, ExternalLink, ArrowUpRight } from 'lucide-react';
import type { GuideMessage } from './guide-search';
type Message=GuideMessage & {actions?:{title:string;href:string}[]};
import config from './floating-tools.config.json';
import styles from './FloatingTools.module.css';

type ToolName = 'whatsapp' | 'assistant' | 'language';
const tools: { key: ToolName; text: string }[] = [
  { key: 'whatsapp', text: 'Chat with Our Team' },
  { key: 'assistant', text: 'Ask the Indus Guide' },
  { key: 'language', text: 'Choose Your Language' },
];
const langs = [
  [
    "en",
    "English"
  ],
  [
    "zh-CN",
    "Chinese"
  ],
  [
    "es",
    "Spanish"
  ],
  [
    "pl",
    "Polish"
  ],
  [
    "fr",
    "French"
  ],
  [
    "it",
    "Italian"
  ],
  [
    "ja",
    "Japanese"
  ],
  [
    "de",
    "German"
  ],
  [
    "ru",
    "Russian"
  ],
  [
    "ne",
    "Nepali"
  ],
  [
    "ko",
    "Korean"
  ],
  [
    "nl",
    "Dutch"
  ],
  [
    "pt",
    "Portuguese"
  ],
  [
    "sv",
    "Swedish"
  ],
  [
    "no",
    "Norwegian"
  ],
  [
    "da",
    "Danish"
  ],
  [
    "fi",
    "Finnish"
  ],
  [
    "cs",
    "Czech"
  ],
  [
    "el",
    "Greek"
  ],
  [
    "tr",
    "Turkish"
  ],
  [
    "ar",
    "Arabic"
  ],
  [
    "fa",
    "Persian"
  ],
  [
    "ms",
    "Malay"
  ],
  [
    "th",
    "Thai"
  ],

  ] as const;
const initialMessage:Message = {role:'assistant', text:'Welcome! I can find adventure pages and planning notes from this website. Ask me about K2 Base Camp, trekking, climbing, expeditions or tours. For bookings and confirmed arrangements, please contact our team.'};

export default function FloatingTools({whatsappNumber}:{whatsappNumber?:string}={}){
 const [open,setOpen]=useState<ToolName|null>(null);
 const [messages,setMessages]=useState<Message[]>([initialMessage]);
 const chatStateRef=useRef<unknown>(null);
 const [draft,setDraft]=useState('');
 const [lang,setLang]=useState('en');
 const [translationStatus,setTranslationStatus]=useState('');
 const scrollRef=useRef<HTMLDivElement>(null);
 const whatsapp=String(whatsappNumber??config.whatsappNumber??'');
 const whatsUrl=whatsappLink(whatsapp)||'/contact';
 useEffect(()=>{
   const frame=requestAnimationFrame(()=>{const u = new URL(window.location.href);
   const active = u.hostname.endsWith('.translate.goog')
     ? u.searchParams.get('_x_tr_tl') || 'en'
     : 'en';
   setLang(langs.some(([c])=>c===active)?active:'en');
 });return()=>cancelAnimationFrame(frame);},[]);
 useEffect(()=>{if(open==='assistant'&&!document.hidden){const el=scrollRef.current;el?.scrollTo({top:el.scrollHeight,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}},[messages,open]);
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(null)};window.addEventListener('keydown',close);return ()=>window.removeEventListener('keydown',close)},[]);
 const [searching,setSearching]=useState(false);
 const [chatSettings,setChatSettings]=useState({name:'Indus Website Guide',welcome:initialMessage.text,mode:'normal'});
 useEffect(()=>{fetch('/api/chatbot',{cache:'no-store'}).then(r=>r.json()).then(x=>{if(typeof x.name==='string'){setChatSettings(x);setMessages(m=>m.length===1?[{role:'assistant',text:x.welcome}]:m)}}).catch(()=>{})},[]);
 const send=async()=>{const text=draft.trim();if(!text||searching)return;setDraft('');setSearching(true);setMessages(prev=>[...prev,{role:'user' as const,text}].slice(-29));try{const response=await fetch('/api/chatbot',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:text,chatState:chatStateRef.current,history:messages.slice(-12).map(m=>({role:m.role,text:m.text.slice(0,m.role==='user'?600:1800)}))}),signal:AbortSignal.timeout(35000)});if(!response.ok)throw new Error('Chat unavailable');const reply:Message & {chatState?:unknown}=await response.json();if(reply.chatState)chatStateRef.current=reply.chatState;setMessages(prev=>[...prev,reply].slice(-30));}catch{setMessages(prev=>[...prev,{role:'assistant' as const,text:'The trip search could not load. Please try again or contact our team.'}].slice(-30));}finally{setSearching(false)}};
 const selectLanguage=(code:string)=>{
   if(!langs.some(([c])=>c===code)) return;

   const u = new URL(window.location.href);
   const translated = u.hostname.endsWith('.translate.goog');

   if(translated){
     u.protocol='https:';
     u.hostname='industrekking.com';
     u.port='';
     Array.from(u.searchParams.keys()).forEach(k=>{
       if(k.startsWith('_x_tr_')) u.searchParams.delete(k);
     });
   }

   setTranslationStatus('');

   if(code==='en'){
     setLang('en');
     setOpen(null);
     if(translated) window.location.assign(u.href);
     return;
   }

   if(['localhost','127.0.0.1','0.0.0.0','[::1]'].includes(u.hostname)){
     setTranslationStatus('Translation is available on the published website.');
     return;
   }

   if(translated && code===lang){
     setOpen(null);
     return;
   }

   setOpen(null);
   window.location.assign(
     'https://translate.google.com/translate?sl=en&tl='
     +encodeURIComponent(code)+'&u='+encodeURIComponent(u.href)
   );
 };
 return <>
  <aside className={styles.rail} data-indus-tool-panel={open ? "open" : "closed"} aria-label="Quick contact and accessibility tools">
    {tools.filter(item=>item.key!=='assistant'||chatSettings.mode!=='disabled').map((item)=>{
      const icon=item.key==='whatsapp'?<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" fill="currentColor"><path d="M16.01 2.67A13.18 13.18 0 0 0 4.61 22.48L2.7 29.33l7.03-1.84A13.32 13.32 0 1 0 16.01 2.67Zm0 24.06a10.85 10.85 0 0 1-5.54-1.52l-.4-.24-4.17 1.1 1.11-4.06-.27-.42A10.83 10.83 0 1 1 16 26.73Zm5.95-8.12c-.33-.16-1.94-.96-2.24-1.07-.3-.11-.52-.16-.74.17-.22.32-.85 1.07-1.04 1.29-.2.22-.38.24-.7.08-.33-.16-1.39-.51-2.65-1.64-.98-.87-1.64-1.94-1.84-2.27-.19-.32-.02-.49.15-.65.15-.15.33-.38.49-.57.16-.19.21-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.02-2.44-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.52 5.58 4.94.78.34 1.38.54 1.85.69.78.25 1.49.21 2.05.13.62-.09 1.94-.79 2.21-1.56.27-.77.27-1.43.19-1.56-.08-.14-.3-.22-.62-.38Z"/></svg>:item.key==='assistant'?<Bot size={27}/>:<Languages size={27} strokeWidth={2.3}/>;
      return <div className={styles.toolRow} key={item.key}>
        <span className={styles.typingLabel} data-indus-tool-label="true" aria-hidden="true">{item.text}</span>
        {item.key==='whatsapp'?<a className={`${styles.circle} ${styles.whatsapp}`} href={whatsUrl} onClick={e=>{if(whatsUrl!=='/contact')e.currentTarget.href=whatsappLink(whatsapp,whatsappPageMessage(window.location.pathname,document.querySelector('main h1, h1')?.textContent||undefined));}} target={whatsUrl!=='/contact'?'_blank':undefined} rel={whatsUrl!=='/contact'?'noopener noreferrer':undefined} aria-label={whatsUrl!=='/contact'?'Chat with Indus Trekking & Tour on WhatsApp':'Open contact page (WhatsApp number not configured)'} title={whatsUrl!=='/contact'?'Contact us on WhatsApp':'Contact us'}>{icon}</a>:<button className={`${styles.circle} ${item.key==='assistant'?styles.assistant:styles.language} ${open===item.key?styles.active:''}`} aria-expanded={open===item.key} aria-label={item.text} title={item.text} type="button" onClick={()=>setOpen(open===item.key?null:item.key)}>{icon}</button>}
      </div>
    })}
  </aside>
  {open&&<section translate={open==="language"?"no":undefined} lang={open==="language"?"en":undefined} dir={open==="language"?"ltr":undefined} className={`${styles.panel} ${open==="language"?styles.languagePanel+" notranslate":""}`} aria-label={open==='assistant'?'Indus website guide':'Choose site language'}>
    <header className={styles.panelHeader}><div className={styles.panelBrand}>{open==="assistant"&&<span className={styles.panelIcon}><Bot size={21}/></span>}<div><strong>{open==='assistant'?chatSettings.name:'Choose Your Language'}</strong><small>{open==='assistant'?'Adventure planning assistant':'Website translation'}</small></div></div><button type="button" onClick={()=>setOpen(null)} aria-label="Close panel" className={styles.close}><X size={21}/></button></header>
    {open==='assistant'?<>
      <div className={styles.chatNotice}>Confirm prices, dates, permits and safety with our team.</div>
      <div className={styles.messages} ref={scrollRef} aria-live="polite" aria-busy={searching}>{messages.map((m,i)=><div className={`${styles.message} ${m.role==='user'?styles.fromUser:styles.fromAssistant}`} key={i}><div className={styles.answerText}>{m.text.split(/\r?\n/).map((line,j)=><div key={j}>{line.split(/(\*\*[^*]+\*\*)/g).map((part,k)=>part.startsWith('**')&&part.endsWith('**')?<strong key={k}>{part.slice(2,-2)}</strong>:part)}</div>)}</div>{m.matches&&<div className={styles.matchList}>{m.matches.map(a=><a key={a.kind+':'+a.slug} href={destinationLink(a.href)}><span>{a.title}<small>{a.region}</small></span><ArrowUpRight size={15}/></a>)}</div>}{m.actions?.length?<div className={styles.matchList}>{m.actions.filter(a=>['/journeys/custom','/contact','/travel-essentials','/faq','/about-us','/trekking','/expeditions','/climbing','/journeys','/destinations','/blogs'].includes(a.href)).map(a=><a key={a.href} href={destinationLink(a.href)}><span>{a.title}</span><ArrowUpRight size={15}/></a>)}</div>:null}</div>)}{searching&&<p role="status">Finding an answer…</p>}</div>
      <form className={styles.chatForm} onSubmit={e=>{e.preventDefault();send()}}><input value={draft} onChange={e=>setDraft(e.target.value)} maxLength={600} aria-label="Ask about trips" placeholder="Ask about K2, Hunza, trekking..."/><button type="submit" aria-label="Send question" disabled={!draft.trim()||searching}><Send size={18}/></button></form>
      <button type="button" disabled={searching} className={styles.panelFooterLink} style={{background:"transparent",border:0,cursor:searching?"default":"pointer"}} onClick={()=>{setMessages([{role:'assistant',text:chatSettings.welcome}]);setDraft('')}}>New conversation</button>
      <IndusLintLink className={styles.panelFooterLink} href="/contact">Need a person? Contact our team <ExternalLink size={14}/></IndusLintLink>
    </>:<>
      <div className={styles.langIntro}>Select your preferred website language.</div>
      <p className={styles.langLabel}>Select a language</p>
      <div className={styles.langOptions} role="group" aria-label="Available languages">{langs.map(([code,label])=><button className={`indus-language-option ${styles.langOption} ${lang===code?styles.langSelected:''}`} type="button" key={code} aria-pressed={lang===code} onClick={()=>selectLanguage(code)}><span className={styles.languageName}>{label}</span></button>)}</div>

      {translationStatus&&<p className={styles.translationStatus} role="status">{translationStatus}</p>}
      <p className={styles.langFootnote}>Translations are provided by Google. Verify important travel information in the original English.</p>
    </>}
  </section>}
 </>;
}
