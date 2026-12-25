"use client";
import {useEffect,useRef,useState} from "react";
import {Mic,Square} from "lucide-react";
type SpeechInstance={lang:string;continuous:boolean;interimResults:boolean;start:()=>void;stop:()=>void;abort:()=>void;onresult:((e:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;onerror:((e:{error:string})=>void)|null;onend:(()=>void)|null};
type SpeechBrowser=Window&{SpeechRecognition?:new()=>SpeechInstance;webkitSpeechRecognition?:new()=>SpeechInstance};
export default function VoiceSearchButton({onText}:{onText:(text:string)=>void}){
 const [supported,setSupported]=useState(false);const [listening,setListening]=useState(false);const [message,setMessage]=useState("");const active=useRef<SpeechInstance|null>(null);
 useEffect(()=>{const w=window as SpeechBrowser;const frame=requestAnimationFrame(()=>setSupported(!!(w.SpeechRecognition||w.webkitSpeechRecognition)));return()=>{cancelAnimationFrame(frame);const r=active.current;if(r){r.onend=null;r.onerror=null;r.onresult=null;r.abort()}}},[]);
 function toggle(){if(active.current){active.current.stop();return}const w=window as SpeechBrowser;const Speech=w.SpeechRecognition||w.webkitSpeechRecognition;if(!Speech)return;try{const r=new Speech();active.current=r;r.lang="en-US";r.continuous=false;r.interimResults=false;r.onresult=e=>{const text=e.results[0]?.[0]?.transcript?.trim();if(text)onText(text);setMessage("")};r.onerror=e=>{setMessage(e.error==="not-allowed"?"Microphone permission denied. Type to search.":"Voice unavailable. Type to search.");setListening(false);active.current=null};r.onend=()=>{setListening(false);active.current=null;setMessage(m=>m==="Listening..."?"":m)};setListening(true);setMessage("Listening...");r.start()}catch{active.current=null;setListening(false);setMessage("Voice unavailable. Type to search.")}}
 if(!supported)return null;
 return <span className="indus-mobile-voice"><button type="button" aria-label={listening?"Stop voice search":"Voice search"} aria-pressed={listening} onClick={e=>{e.preventDefault();e.stopPropagation();toggle()}}>{listening?<Square size={17}/>:<Mic size={19}/>}</button>{message&&<span className="indus-mobile-voice-status" role="status">{message}</span>}</span>
}
