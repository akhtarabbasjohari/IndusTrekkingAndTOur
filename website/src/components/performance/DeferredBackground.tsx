"use client";
import Link from '@/components/performance/NavigationLink';
import {useEffect,useRef,useState,type CSSProperties,type ComponentPropsWithoutRef} from 'react';
import imageManifest from '@/content/indus-image-manifest.json';
import {observeNearViewport} from './near-viewport';
type DeferredProps = {'data-indus-deferred-bg'?: string; style?: CSSProperties};
type BackgroundStyle = CSSProperties & {'--indus-deferred-bg'?: string};
const manifest=imageManifest as unknown as Record<string,{variants:{url:string;width:number}[]}>;
function useDeferred<T extends HTMLElement>(props:DeferredProps){
 const ref=useRef<T>(null);
 const [width,setWidth]=useState(0);
 const [cssValue,setCssValue]=useState('');
 const enabled=Boolean(props['data-indus-deferred-bg']);
 useEffect(()=>{
  const el=ref.current;if(!el||!enabled)return;
  const activate=()=>{if(!el.getClientRects().length)return;setCssValue(getComputedStyle(el).getPropertyValue('--indus-deferred-bg'));setWidth(Math.max(1,el.getBoundingClientRect().width)*Math.min(window.devicePixelRatio||1,2));};
  return observeNearViewport(el,activate);
 },[enabled]);
 const ready=enabled&&width>0;
 const value=(props.style as BackgroundStyle|undefined)?.['--indus-deferred-bg']||cssValue;
 const optimized=ready&&value?value.replace(/url\(["']?(\/images\/[^"')]+)["']?\)/g,(original,src:string)=>{const variants=manifest[src]?.variants;if(!variants?.length)return original;const chosen=variants.find(v=>v.width>=width)||variants[variants.length-1];return 'url("'+chosen.url+'")';}):undefined;
 const style:BackgroundStyle|undefined=optimized?{...props.style,'--indus-deferred-bg':optimized}:props.style;
 return {ref,style,'data-indus-bg-ready':ready?'true':undefined};
}
export function DeferredDiv(props:ComponentPropsWithoutRef<'div'>&DeferredProps){const deferred=useDeferred<HTMLDivElement>(props);return <div {...props} {...deferred}/>;}
export function DeferredAnchor(props:ComponentPropsWithoutRef<'a'>&DeferredProps){const deferred=useDeferred<HTMLAnchorElement>(props);const {href,...rest}=props;return href&&(/^\/(?!\/)/.test(href)||href.startsWith('#'))&&!props.download?<Link {...rest} href={href} {...deferred}/>:<a {...props} {...deferred}/>;}
export function DeferredLink(props:ComponentPropsWithoutRef<typeof Link>&DeferredProps){const deferred=useDeferred<HTMLAnchorElement>(props);return <Link {...props} {...deferred}/>;}
