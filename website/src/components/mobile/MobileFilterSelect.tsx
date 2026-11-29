"use client";
import {Children,cloneElement,isValidElement,useId,useRef,useState,type ReactNode,type ReactElement,type SelectHTMLAttributes} from 'react';
import {Check,ChevronDown} from 'lucide-react';
type Props={children?:ReactNode;className?:string;value?:string|number;disabled?:boolean;label?:string;['aria-label']?:string};
type SelectProps=SelectHTMLAttributes<HTMLSelectElement>;
function plain(node:ReactNode):string{return Children.toArray(node).map(n=>typeof n==='string'||typeof n==='number'?String(n):isValidElement<Props>(n)?plain(n.props.children):'').join('').trim()}
function Choice({native,label,open,toggle,close}:{native:ReactElement<SelectProps>;label:string;open:boolean;toggle:()=>void;close:()=>void}){
 const id=useId();const trigger=useRef<HTMLButtonElement>(null);const select=useRef<HTMLSelectElement>(null);
 const options=Children.toArray(native.props.children).filter((n):n is ReactElement<Props>=>isValidElement<Props>(n)&&n.type==='option').map(n=>({value:String(n.props.value??plain(n.props.children)),text:plain(n.props.children),disabled:n.props.disabled}));
 const value=String(native.props.value??'');const selected=options.find(o=>o.value===value);
 function choose(v:string){const el=select.current;if(el&&v!==value){el.value=v;el.dispatchEvent(new Event('change',{bubbles:true}));}close();trigger.current?.focus();}
 return <div className="indus-v9-choice" onKeyDown={e=>{if(e.key==='Escape'&&open){e.preventDefault();e.stopPropagation();close();trigger.current?.focus()}}}>
 <span hidden aria-hidden="true"><select {...native.props} ref={select} tabIndex={-1} aria-hidden="true" id={undefined}/></span>
 <button ref={trigger} type="button" className="indus-v9-trigger" aria-label={label+': '+(selected?.text??value)} aria-expanded={open} aria-controls={open?id:undefined} disabled={native.props.disabled} onClick={toggle}><span>{selected?.text??value}</span><ChevronDown size={17} aria-hidden="true"/></button>
 {open&&<div id={id} className="indus-v9-options" role="group" aria-label={label+' options'}>{options.map(o=><button key={o.value} type="button" className="indus-v9-option" aria-pressed={o.value===value} disabled={o.disabled} onClick={()=>choose(o.value)}><span>{o.text}</span>{o.value===value&&<Check size={17} aria-hidden="true"/>}</button>)}</div>}
 </div>
}
export default function MobileFilterFields({children}:{children:ReactNode}){
 const [active,setActive]=useState<string|null>(null);
 function render(nodes:ReactNode,prefix:string,label='Filter'):ReactNode{return Children.map(nodes,(node,i)=>{
  if(!isValidElement<Props>(node))return node;
  const key=prefix+'.'+i;
  if(node.type==='select')return <Choice key={key} native={node as ReactElement<SelectProps>} label={node.props['aria-label']??label} open={active===key} toggle={()=>setActive(a=>a===key?null:key)} close={()=>setActive(null)}/>;
  if(node.type==='label'){
   const title=plain(Children.toArray(node.props.children).filter(n=>!(isValidElement(n)&&n.type==='select')))||label;
   return <div className={(node.props.className??'')+' indus-v9-field'}>{render(node.props.children,key,title)}</div>;
  }
  return node.props.children===undefined?node:cloneElement(node,undefined,render(node.props.children,key,label));
 })}
 return <>{render(children,'filter')}</>;
}
