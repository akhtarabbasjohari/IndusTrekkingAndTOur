"use client";
import {useEffect,useRef,useState,type ReactNode} from 'react';
import {Search,SlidersHorizontal,X} from 'lucide-react';
import VoiceSearchButton from './VoiceSearchButton';
import MobileFilterFields from "./MobileFilterSelect";
import firstPaint from './SearchFirstPaint.module.css';
import DesktopFilterFields from './IndusDesktopDropdown';
export default function CompactMobileSearch({value,onText,placeholder,onReset,onApply,onEnter,children,mobileFilters,categories,responsiveFirstPaint=false}:{value:string;onText:(v:string)=>void;placeholder:string;onReset:()=>void;onApply?:()=>void;onEnter?:()=>void;children:ReactNode;mobileFilters?:ReactNode;categories?:ReactNode;responsiveFirstPaint?:boolean}){
 const [mobile,setMobile]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const [filterSession,setFilterSession]=useState(0);
 useEffect(()=>{const mq=window.matchMedia('(max-width:767px)');const update=()=>{setMobile(mq.matches);if(!mq.matches&&dialog.current?.open)dialog.current.close()};update();mq.addEventListener('change',update);return()=>mq.removeEventListener('change',update)},[]);
 if(!mobile&&!responsiveFirstPaint)return <>{children}</>;
 const mobileSearch = <div className={"indus-compact-search"+(responsiveFirstPaint?" "+firstPaint.mobile:"")}><div className="indus-compact-row"><Search size={20} aria-hidden="true"/><input type="search" aria-label={placeholder.replace(/\.\.\.$/,'')} placeholder={placeholder} value={value} onChange={e=>onText(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();onEnter?.();e.currentTarget.blur()}}}/>{value&&<button type="button" className="indus-compact-clear" aria-label="Clear search" onClick={()=>onText('')}><X size={15}/></button>}<VoiceSearchButton onText={onText}/><button type="button" className="indus-compact-filter" aria-label="Open filters" onClick={()=>dialog.current?.showModal()}><SlidersHorizontal size={20}/></button></div>{categories}<dialog ref={dialog} onClose={()=>setFilterSession(n=>n+1)} className="indus-filter-sheet" aria-label="Filter adventures" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><div className="indus-sheet-inner"><header><h2>Filter adventures</h2><button type="button" aria-label="Close filters" onClick={()=>dialog.current?.close()}><X size={22}/></button></header><div className="indus-sheet-scroll"><MobileFilterFields key={filterSession}>{mobileFilters??children}</MobileFilterFields></div><div className="indus-sheet-actions"><button type="button" onClick={onReset}>Reset all</button><button type="button" onClick={()=>{dialog.current?.close();onApply?.()}}>Apply filters</button></div></div></dialog></div>;
 return responsiveFirstPaint ? <><div className={firstPaint.desktop}><DesktopFilterFields>{children}</DesktopFilterFields></div>{mobileSearch}</> : mobileSearch;
}
