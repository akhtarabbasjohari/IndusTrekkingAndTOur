import {validGalleryAlts} from './cms-content-model.js';
export const dayKeys=['title','mode','time','overnight','details'];
export const extraKeys=['from','to','altitude','distance','meals','activities'];
export const blankDay=()=>({title:'',mode:'',time:'',overnight:'',details:'',gallery:[]});
export function validDay(d){return d&&typeof d==='object'&&!Array.isArray(d)&&dayKeys.every(k=>typeof d[k]==='string'&&d[k].trim());}
export function readDays(value){
 if(Array.isArray(value)&&value.length&&value.every(validDay))return structuredClone(value);
 if(typeof value!=='string'||!value.trim()||value.length>150000)return null;
 return splitLegacyStages(value);
}
export const validPhoto=s=>typeof s==='string'&&(/^\/api\/media\?path=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/.test(s)||(/^\/(?:images|indus-optimized)\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(s)&&!s.includes('..')));
export function validateDays(a){if(!Array.isArray(a)||!a.length||a.length>200)return 'Add 1–200 itinerary days or stages.';for(let i=0;i<a.length;i++){const d=a[i];if(!validDay(d))return `Day ${i+1}: complete title, travel method, timing, overnight and description.`;if(d.gallery!==undefined&&(!Array.isArray(d.gallery)||d.gallery.length>20||d.gallery.some(s=>!validPhoto(s))))return `Day ${i+1}: choose up to 20 valid photos.`;if(!validGalleryAlts(d.galleryAlt,d.gallery))return `Day ${i+1}: photo ALT descriptions must be up to 300 characters.`;if(extraKeys.some(k=>d[k]!==undefined&&typeof d[k]!=='string'))return `Day ${i+1}: optional details must be text.`;for(const k of ['from','to'])if(d[k]?.trim()&&d[k].trim().length>160)return `Day ${i+1}: ${k} must be a location name (maximum 160 characters).`;}return '';}
export function assignPhoto(days,indices,photo){if(!validPhoto(photo))throw Error('Invalid photo');return days.map((d,i)=>{if(!indices.includes(i))return d;const g=[...new Set([...(d.gallery||[]),photo])];if(g.length>20)throw Error('A day can have at most 20 photos.');return {...d,gallery:g};});}

export const COMPACT_DETAIL_UNSPECIFIED='Not separately specified';

const CONDITIONAL_OUTLINE=["Travel arrival and initial briefing","Route access and preparation","Main mountain activity, subject to conditions","Return and contingency arrangements"];

export function isConditionalOutline(value){
 if(Array.isArray(value))return value.length===CONDITIONAL_OUTLINE.length&&value.every((d,i)=>d?.title==='Stage '+(i+1)+': '+CONDITIONAL_OUTLINE[i]&&d?.details===CONDITIONAL_OUTLINE[i]);

 if(typeof value!=='string')return false;

 const lines=value.trim().split(/\r?\n/).map(x=>x.trim()).filter(Boolean);

 return lines.length===CONDITIONAL_OUTLINE.length&&lines.every((line,i)=>line===CONDITIONAL_OUTLINE[i]);
}


export function legacyStageHeadings(value) {
 const matches=[...value.matchAll(/(^|[\t \r\n]+)(Days?|Stages?)[ \t]+(\d+)(?:[ \t]*(?:[-\u2013\u2014]|to)[ \t]*(\d+))?[ \t]*:[ \t]*/gi)];
 return matches.map(m=>{
  const kind=/^stage/i.test(m[2])?'Stage':'Day',start=Number(m[3]),end=Number(m[4]??m[3]);
  return {kind,start,end,hasRange:!!m[4],label:kind+' '+m[3]+(m[4]?'\u2013'+m[4]:''),offset:m.index+m[1].length,bodyStart:m.index+m[0].length};
 });
}

function splitLegacyStages(value) {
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
