'use client';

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
  ['en','English'], ['de','Deutsch (German)'], ['fr','FranÃ§ais (French)'],
  ['es','EspaÃ±ol (Spanish)'], ['it','Italiano (Italian)'], ['pt','PortuguÃªs (Portuguese)'],
  ['nl','Nederlands (Dutch)'], ['pl','Polski (Polish)'], ['sv','Svenska (Swedish)'],
  ['no','Norsk (Norwegian)'], ['da','Dansk (Danish)'], ['fi','Suomi (Finnish)'],
  ['el','Î•Î»Î»Î·Î½Î¹ÎºÎ¬ (Greek)'], ['ro','RomÃ¢nÄƒ (Romanian)'], ['cs','ÄŒeÅ¡tina (Czech)'],
  ['hu','Magyar (Hungarian)'], ['tr','TÃ¼rkÃ§e (Turkish)'], ['ar','Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© (Arabic)'],
  ['zh-CN','ä¸­æ–‡ (Chinese)'], ['ja','æ—¥æœ¬èªž (Japanese)'], ['ko','í•œêµ­ì–´ (Korean)'],
  ['ur','Ø§Ø±Ø¯Ùˆ (Urdu)'], ['hi','à¤¹à¤¿à¤¨à¥à¤¦à¥€ (Hindi)'],
] as const;
const languageFlags: Record<string,string> = {
  en:'🇺🇸',de:'🇩🇪',fr:'🇫🇷',es:'🇪🇸',it:'🇮🇹',pt:'🇵🇹',nl:'🇳🇱',pl:'🇵🇱',
  sv:'🇸🇪',no:'🇳🇴',da:'🇩🇰',fi:'🇫🇮',el:'🇬🇷',ro:'🇷🇴',cs:'🇨🇿',hu:'🇭🇺',
  tr:'🇹🇷',ar:'🇸🇦','zh-CN':'🇨🇳',ja:'🇯🇵',ko:'🇰🇷',ur:'🇵🇰',hi:'🇮🇳'
};
const initialMessage:Message = {role:'assistant', text:'Welcome! I can find adventure pages and planning notes from this website. Ask me about K2 Base Camp, trekking, climbing, expeditions or tours. For bookings and confirmed arrangements, please contact our team.'};

export default function FloatingTools(){
 const [open,setOpen]=useState<ToolName|null>(null);
 const [messages,setMessages]=useState<Message[]>([initialMessage]);
 const [draft,setDraft]=useState('');
 const [lang,setLang]=useState('en');
 const [translationStatus,setTranslationStatus]=useState('');
 const scrollRef=useRef<HTMLDivElement>(null);
 const whatsapp=String(config.whatsappNumber||'').replace(/\D/g,'');
 const whatsUrl=whatsapp?`https://wa.me/${whatsapp}?text=${encodeURIComponent('Hello Indus Trekking & Tour, I would like information about a trip to Pakistan.')}`:'/contact';
 useEffect(()=>{try{setLang(localStorage.getItem('indus-preferred-language')||'en')}catch{}},[]);
 useEffect(()=>{scrollRef.current?.scrollTo({top:scrollRef.current.scrollHeight,behavior:'smooth'})},[messages,open]);
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(null)};window.addEventListener('keydown',close);return ()=>window.removeEventListener('keydown',close)},[]);
 const [searching,setSearching]=useState(false);
 const [chatSettings,setChatSettings]=useState({name:'Indus Website Guide',welcome:initialMessage.text,mode:'normal'});
 useEffect(()=>{fetch('/api/chatbot',{cache:'no-store'}).then(r=>r.json()).then(x=>{if(typeof x.name==='string'){setChatSettings(x);setMessages(m=>m.length===1?[{role:'assistant',text:x.welcome}]:m)}}).catch(()=>{})},[]);
 const send=async()=>{const text=draft.trim();if(!text||searching)return;setDraft('');setSearching(true);setMessages(prev=>[...prev,{role:'user' as const,text}].slice(-29));try{const response=await fetch('/api/chatbot',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:text,history:messages.slice(-12).map(m=>({role:m.role,text:m.text.slice(0,m.role==='user'?600:1800)}))}),signal:AbortSignal.timeout(35000)});if(!response.ok)throw new Error('Chat unavailable');const reply:Message=await response.json();setMessages(prev=>[...prev,reply].slice(-30));}catch{setMessages(prev=>[...prev,{role:'assistant' as const,text:'The trip search could not load. Please try again or contact our team.'}].slice(-30));}finally{setSearching(false)}};
 const selectLanguage=(code:string)=>{
   setLang(code);
   try{localStorage.setItem('indus-preferred-language',code)}catch{}
   if(code==='en'){
     setTranslationStatus('English is the original website language. Return to the original website to read English.');
     return;
   }
   // Google Translate fetches public pages from its own servers. Local/private URLs are not fetchable.
   const host=window.location.hostname.toLowerCase();
   const isLocal=host==='localhost'||host==='127.0.0.1'||host==='0.0.0.0'||host.endsWith('.local');
   if(isLocal){
     setTranslationStatus('The website is running locally, so Google cannot access it to translate it. To test now, use Chrome’s Translate this page option. On the published website, choose a language to open a translated version.');
     return;
   }
   const originalUrl=window.location.href;
   const translatedUrl='https://translate.google.com/translate?sl=en&tl='+encodeURIComponent(code)+'&u='+encodeURIComponent(originalUrl);
   setTranslationStatus('Opening the translated website. Google Translate is a third-party service and translation quality or availability is not guaranteed.');
   window.location.assign(translatedUrl);
 };
 return <>
  <aside className={styles.rail} data-indus-tool-panel={open ? "open" : "closed"} aria-label="Quick contact and accessibility tools">
    {tools.filter(item=>item.key!=='assistant'||chatSettings.mode!=='disabled').map((item)=>{
      const icon=item.key==='whatsapp'?<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" fill="currentColor"><path d="M16.01 2.67A13.18 13.18 0 0 0 4.61 22.48L2.7 29.33l7.03-1.84A13.32 13.32 0 1 0 16.01 2.67Zm0 24.06a10.85 10.85 0 0 1-5.54-1.52l-.4-.24-4.17 1.1 1.11-4.06-.27-.42A10.83 10.83 0 1 1 16 26.73Zm5.95-8.12c-.33-.16-1.94-.96-2.24-1.07-.3-.11-.52-.16-.74.17-.22.32-.85 1.07-1.04 1.29-.2.22-.38.24-.7.08-.33-.16-1.39-.51-2.65-1.64-.98-.87-1.64-1.94-1.84-2.27-.19-.32-.02-.49.15-.65.15-.15.33-.38.49-.57.16-.19.21-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.02-2.44-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.52 5.58 4.94.78.34 1.38.54 1.85.69.78.25 1.49.21 2.05.13.62-.09 1.94-.79 2.21-1.56.27-.77.27-1.43.19-1.56-.08-.14-.3-.22-.62-.38Z"/></svg>:item.key==='assistant'?<Bot size={27}/>:<Languages size={27} strokeWidth={2.3}/>;
      return <div className={styles.toolRow} key={item.key}>
        <span className={styles.typingLabel} data-indus-tool-label="true" aria-hidden="true">{item.text}</span>
        {item.key==='whatsapp'?<a className={`${styles.circle} ${styles.whatsapp}`} href={whatsUrl} target={whatsapp?'_blank':undefined} rel={whatsapp?'noopener noreferrer':undefined} aria-label={whatsapp?'Chat with Indus Trekking & Tour on WhatsApp':'Open contact page (WhatsApp number not configured)'} title={whatsapp?'Contact us on WhatsApp':'Contact us'}>{icon}</a>:<button className={`${styles.circle} ${item.key==='assistant'?styles.assistant:styles.language} ${open===item.key?styles.active:''}`} aria-expanded={open===item.key} aria-label={item.text} title={item.text} type="button" onClick={()=>setOpen(open===item.key?null:item.key)}>{icon}</button>}
      </div>
    })}
  </aside>
  {open&&<section className={`${styles.panel} ${open==='language'?styles.languagePanel:''}`} aria-label={open==='assistant'?'Indus website guide':'Choose site language'}>
    <header className={styles.panelHeader}><div className={styles.panelBrand}><span className={styles.panelIcon}>{open==='assistant'?<Bot size={21}/>:<Languages size={21}/>}</span><div><strong>{open==='assistant'?chatSettings.name:'Website Language'}</strong><small>{open==='assistant'?'Adventure planning assistant':'Optional third-party translation'}</small></div></div><button type="button" onClick={()=>setOpen(null)} aria-label="Close panel" className={styles.close}><X size={21}/></button></header>
    {open==='assistant'?<>
      <div className={styles.chatNotice}>Confirm prices, dates, permits and safety with our team.</div>
      <div className={styles.messages} ref={scrollRef} aria-live="polite" aria-busy={searching}>{messages.map((m,i)=><div className={`${styles.message} ${m.role==='user'?styles.fromUser:styles.fromAssistant}`} key={i}><div className={styles.answerText}>{m.text.split(/\r?\n/).map((line,j)=><div key={j}>{line.split(/(\*\*[^*]+\*\*)/g).map((part,k)=>part.startsWith('**')&&part.endsWith('**')?<strong key={k}>{part.slice(2,-2)}</strong>:part)}</div>)}</div>{m.matches&&<div className={styles.matchList}>{m.matches.map(a=><a key={a.kind+':'+a.slug} href={a.href}><span>{a.title}<small>{a.region}</small></span><ArrowUpRight size={15}/></a>)}</div>}{m.actions?.length?<div className={styles.matchList}>{m.actions.filter(a=>['/journeys/custom','/contact','/travel-essentials','/faq','/about-us','/trekking','/expeditions','/climbing','/journeys','/destinations','/blogs'].includes(a.href)).map(a=><a key={a.href} href={a.href}><span>{a.title}</span><ArrowUpRight size={15}/></a>)}</div>:null}</div>)}{searching&&<p role="status">Finding an answer…</p>}</div>
      <form className={styles.chatForm} onSubmit={e=>{e.preventDefault();send()}}><input value={draft} onChange={e=>setDraft(e.target.value)} maxLength={600} aria-label="Ask about trips" placeholder="Ask about K2, Hunza, trekking..."/><button type="submit" aria-label="Send question" disabled={!draft.trim()||searching}><Send size={18}/></button></form>
      <button type="button" disabled={searching} className={styles.panelFooterLink} style={{background:"transparent",border:0,cursor:searching?"default":"pointer"}} onClick={()=>{setMessages([{role:'assistant',text:chatSettings.welcome}]);setDraft('')}}>New conversation</button>
      <a className={styles.panelFooterLink} href="/contact">Need a person? Contact our team <ExternalLink size={14}/></a>
    </>:<>
      <div className={styles.langIntro}>Choose a language below. On the public website, this opens a Google-translated version. On localhost, use your browser’s Translate page feature.</div>
      <p className={styles.langLabel}>Select a language</p>
      <div className={styles.langOptions} role="group" aria-label="Available languages">{langs.map(([code,label])=><button className={`indus-language-option ${styles.langOption} ${lang===code?styles.langSelected:''}`} type="button" key={code} aria-pressed={lang===code} onClick={()=>selectLanguage(code)}><span className={styles.languageName}><span className={styles.languageFlag} aria-hidden="true">{languageFlags[code]||"🌐"}</span><span>{label}</span></span>{lang===code&&<span className={styles.languageCheck} aria-hidden="true">✓</span>}</button>)}</div>
      
      {translationStatus&&<p className={styles.translationStatus} role="status">{translationStatus}</p>}
      <p className={styles.langFootnote}>Translated pages are provided by Google, not Indus. Some menus, forms or interactive features may not work within the translated view. Check important travel and legal information in the original English.</p>
    </>}
  </section>}
 </>;
}
