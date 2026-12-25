import {galleryAltFor} from './cms-content-model.js';
export type CmsDay={title:string;mode:string;time:string;overnight:string;details:string;gallery?:string[];galleryAlt?:Record<string,string>;from?:string;to?:string;altitude?:string;distance?:string;meals?:string;activities?:string};
export type CmsPlan={duration?:string;days?:CmsDay[];price?:string;currency?:string;included?:string[];excluded?:string[];departures?:string[];groupSize?:string;fitness?:string};
export function parsePlan(p:Record<string,unknown>|undefined):CmsPlan|undefined{
 if(!p||p.visible===false)return;
 const duration=typeof p.duration==='string'&&p.duration.trim()?p.duration.trim():undefined;
 const txt=(v:unknown)=>typeof v==='string'&&v.trim()?v.trim():undefined;
 const lines=(v:unknown)=>Array.isArray(v)?v.filter((x):x is string=>typeof x==='string'&&!!x.trim()):typeof v==='string'?v.split(/\r?\n/).map(s=>s.trim()).filter(Boolean):[];
 const result:CmsPlan={duration,price:typeof p.price==='number'&&Number.isFinite(p.price)?String(p.price):txt(p.price),currency:txt(p.currency),included:lines(p.included),excluded:lines(p.excluded),departures:lines(p.departures),groupSize:txt(p.groupSize),fitness:txt(p.fitness)};
 const value=p.itinerary;
 if(Array.isArray(value)&&value.length&&value.every(d=>d&&typeof d==='object'&&['title','mode','time','overnight','details'].every(k=>typeof d[k]==='string'&&d[k].trim())))return {...result,days:value.map(d=>({title:d.title,mode:d.mode,time:d.time,overnight:d.overnight,details:d.details,...dayExtras(d)}))};
 if(typeof value!=='string'||value.length>150000)return result;
 const separated=splitLegacyStages(value);
 return separated?{...result,days:separated}:result;
}

function dayExtras(d:Record<string,unknown>):Partial<CmsDay>{
 const out:Partial<CmsDay>={};for(const k of ['from','to','altitude','distance','meals','activities'] as const){if(typeof d[k]==='string'&&d[k].trim())out[k]=d[k].trim().slice(0,4000);}
 if(Array.isArray(d.gallery)){const photos=d.gallery.filter((v):v is string=>typeof v==='string').map(v=>/^\/api\/media\?path=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/.test(v)?v.replace('/api/media?','/api/public-media?'):/^\/(?:images|indus-optimized)\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(v)&&!v.includes('..')?v:'').filter(Boolean);if(photos.length)out.gallery=[...new Set(photos)].slice(0,20);}
 if(out.gallery){const alt=Object.fromEntries(out.gallery.flatMap(src=>{const value=galleryAltFor(d.galleryAlt,src);return value?[[src.replace('/api/public-media?','/api/media?'),value]]:[]}));if(Object.keys(alt).length)out.galleryAlt=alt;}
 return out;
}

export const COMPACT_DETAIL_UNSPECIFIED='Not separately specified';

const CONDITIONAL_OUTLINE=["Travel arrival and initial briefing","Route access and preparation","Main mountain activity, subject to conditions","Return and contingency arrangements"];

export function isConditionalOutline(value:unknown){
 if(Array.isArray(value))return value.length===CONDITIONAL_OUTLINE.length&&value.every((d,i)=>d?.title==='Stage '+(i+1)+': '+CONDITIONAL_OUTLINE[i]&&d?.details===CONDITIONAL_OUTLINE[i]);

 if(typeof value!=='string')return false;

 const lines=value.trim().split(/\r?\n/).map(x=>x.trim()).filter(Boolean);

 return lines.length===CONDITIONAL_OUTLINE.length&&lines.every((line,i)=>line===CONDITIONAL_OUTLINE[i]);
}


export function legacyStageHeadings(value:string) {
 const matches=[...value.matchAll(/(^|[\t \r\n]+)(Days?|Stages?)[ \t]+(\d+)(?:[ \t]*(?:[-\u2013\u2014]|to)[ \t]*(\d+))?[ \t]*:[ \t]*/gi)];
 return matches.map(m=>{
  const kind=/^stage/i.test(m[2])?'Stage':'Day',start=Number(m[3]),end=Number(m[4]??m[3]);
  return {kind,start,end,hasRange:!!m[4],label:kind+' '+m[3]+(m[4]?'\u2013'+m[4]:''),offset:m.index!+m[1].length,bodyStart:m.index!+m[0].length};
 });
}

function splitLegacyStages(value:string):CmsDay[]|null {
 if(isConditionalOutline(value))return CONDITIONAL_OUTLINE.map((details,i)=>({title:'Stage '+(i+1)+': '+details,mode:COMPACT_DETAIL_UNSPECIFIED,time:COMPACT_DETAIL_UNSPECIFIED,overnight:COMPACT_DETAIL_UNSPECIFIED,details}));
 const text=value.trim(),heads=legacyStageHeadings(text);
 if(!heads.length||heads.length>200||heads[0].offset!==0)return null;
 let previous=0;
 const blocks=heads.map((h,i)=>{
  const body=text.slice(h.bodyStart,heads[i+1]?.offset??text.length).trim();
  const lines=body.split(/\r?\n/).map(s=>s.trim());
  return {h,body,lines};
 });
 for(const {h,body} of blocks){
  if(!Number.isSafeInteger(h.start)||!Number.isSafeInteger(h.end)||h.start<1||h.end<h.start||h.start<=previous||!body)return null;
  previous=h.end;
 }
 const detailed=blocks.every(({lines:l})=>l.length>=5&&l[0]&&l[1]&&l[2]&&l[3]&&l.slice(4).join(' ').trim());
 return blocks.map(({h,body,lines:l},i)=>{
  if(detailed){
   const title=h.hasRange||h.start!==i+1||h.kind==='Stage'?h.label+': '+l[0]:l[0];
   return {title,mode:l[1],time:l[2],overnight:l[3],details:l.slice(4).join(' ')};
  }
  return {title:h.label+': '+l[0],mode:COMPACT_DETAIL_UNSPECIFIED,time:COMPACT_DETAIL_UNSPECIFIED,overnight:COMPACT_DETAIL_UNSPECIFIED,details:body};
 });
}
