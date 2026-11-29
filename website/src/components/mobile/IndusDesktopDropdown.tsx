"use client";
import {Children,cloneElement,isValidElement,useId,useRef,useState,useLayoutEffect,type ReactNode,type ReactElement,type SelectHTMLAttributes} from 'react';
import {createPortal} from 'react-dom';
import styles from './IndusDesktopDropdown.module.css';
type Props=SelectHTMLAttributes<HTMLSelectElement> & {children?:ReactNode};
function plain(n:ReactNode):string{return Children.toArray(n).map(x=>typeof x==='string'||typeof x==='number'?String(x):isValidElement<{children?:ReactNode}>(x)?plain(x.props.children):'').join('').trim()}
export function DesktopChoice({native,label,keepMobile=false}:{native:ReactElement<Props>;label:string;keepMobile?:boolean}){
 const id=useId(),trigger=useRef<HTMLButtonElement>(null),panel=useRef<HTMLDivElement>(null),select=useRef<HTMLSelectElement>(null);
 const [position,setPosition]=useState<{left:number;top?:number;bottom?:number;width:number;maxHeight:number}|null>(null),[query,setQuery]=useState('');
 const options=Children.toArray(native.props.children).filter((x):x is ReactElement<{value?:string|number;children?:ReactNode;disabled?:boolean}>=>isValidElement(x)&&x.type==='option').map(x=>({value:String(x.props.value??plain(x.props.children)),text:plain(x.props.children),disabled:x.props.disabled}));
 const value=String(native.props.value??''),selected=options.find(x=>x.value===value),filtered=options.filter(x=>x.text.toLowerCase().includes(query.toLowerCase()));
 function close(focus=false){setPosition(null);setQuery('');if(focus)trigger.current?.focus({preventScroll:true})}
 function locate(){
  const r=trigger.current?.getBoundingClientRect();if(!r)return null;
  const viewport=window.innerHeight, gap=6, edge=8;
  const below=Math.max(0,viewport-r.bottom-gap-edge),above=Math.max(0,r.top-gap-edge);
  const menu=panel.current, list=menu?.querySelector<HTMLElement>('.'+styles.options);
  const desired=menu?Math.min(280,menu.offsetHeight+Math.max(0,(list?.scrollHeight??0)-(list?.clientHeight??0))):280;
  const down=below>=desired||below>=above;
  const width=Math.min(r.width,Math.max(0,window.innerWidth-2*edge));
  return {left:Math.max(edge,Math.min(r.left,window.innerWidth-width-edge)),width,maxHeight:Math.min(280,down?below:above),...(down?{top:r.bottom+gap}:{bottom:viewport-r.top+gap})};
 }
 function show(){if(position){close();return}setPosition(locate());}
 const opened=position!==null;
 useLayoutEffect(()=>{if(!opened)return;const update=()=>{const r=trigger.current?.getBoundingClientRect();if(!r||r.bottom<=0||r.top>=window.innerHeight||window.innerWidth<768){close();return}setPosition(locate())};update();const outside=(e:PointerEvent)=>{if(!panel.current?.contains(e.target as Node)&&!trigger.current?.contains(e.target as Node))close()};const scroll=(e:Event)=>{if(!panel.current?.contains(e.target as Node))update()};document.addEventListener('pointerdown',outside);window.addEventListener('resize',update);window.addEventListener('scroll',scroll,true);const el=panel.current?.querySelector<HTMLElement>('input,button:not(:disabled)');el?.focus({preventScroll:true});return()=>{document.removeEventListener('pointerdown',outside);window.removeEventListener('resize',update);window.removeEventListener('scroll',scroll,true)}},[opened]);
 function choose(v:string){const el=select.current;if(el&&v!==value){el.value=v;el.dispatchEvent(new Event('change',{bubbles:true}));}close(true)}
 return <><span className={styles.desktop} data-indus-sort={keepMobile?"true":undefined}><button type="button" ref={trigger} className={styles.trigger} aria-label={label+': '+(selected?.text??value)} aria-expanded={!!position} aria-controls={position?id:undefined} disabled={native.props.disabled} onClick={show} onKeyDown={e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();show()}}}><span>{selected?.text??value}</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></span>{keepMobile&&<span className={styles.mobile}>{native}</span>}{position&&createPortal(<div id={id} ref={panel} className={styles.panel} style={position} role="group" aria-label={label+' options'} onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();close(true)}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const buttons=Array.from(panel.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')??[]);const i=buttons.indexOf(document.activeElement as HTMLButtonElement);buttons[e.key==='ArrowDown'?(i+1)%buttons.length:(i<=0?buttons.length-1:i-1)]?.focus()}}} onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget)&&e.relatedTarget!==trigger.current)close()}}><select {...native.props} ref={select} hidden tabIndex={-1} aria-hidden="true" id={undefined}/>{options.length>8&&<input className={styles.search} aria-label={'Search '+label} placeholder="Search options..." value={query} onChange={e=>setQuery(e.target.value)}/>}<div className={styles.options}>{filtered.map(o=><button type="button" key={o.value} disabled={o.disabled} aria-pressed={o.value===value} onClick={()=>choose(o.value)}><span>{o.text}</span>{o.value===value&&<span aria-hidden="true">✓</span>}</button>)}{!filtered.length&&<p>No matching options</p>}</div></div>,document.body)}</>;
}
export default function DesktopFilterFields({children}:{children:ReactNode}){
 function render(nodes:ReactNode,label='Filter'):ReactNode{return Children.map(nodes,node=>{if(!isValidElement<Props>(node))return node;if(node.type==='select')return <DesktopChoice native={node} label={node.props['aria-label']??label}/>;if(node.type==='label'){const title=plain(Children.toArray(node.props.children).filter(n=>!(isValidElement(n)&&n.type==='select')))||label;return cloneElement(node,undefined,render(node.props.children,title))}return node.props.children===undefined?node:cloneElement(node,undefined,render(node.props.children,label))})}return <>{render(children)}</>;
}
