'use strict';
// Read-only diagnostics. Never changes records or resolves one trip from another.
function auditRecords(records){
 if(!records || typeof records!=='object'||Array.isArray(records))throw Error('Expected a map of published adventure keys to payloads');
 const findings=[], paths=new Map(), descriptions=new Map();
 const add=(key,code,detail)=>findings.push({key,code,detail});
 const text=v=>typeof v==='string'?v.trim():'';
 for(const [key,p] of Object.entries(records)){
  if(!p||typeof p!=='object'||Array.isArray(p)){add(key,'INVALID_RECORD','Expected object');continue;}
  if(p.visible===false)continue;
  const match=/^\/(trekking|expeditions|climbing|journeys)\/([a-z0-9-]+)$/.exec(key);
  const kind=match?.[1]||text(p.category||p.kind).toLowerCase();
  const slug=text(p.urlSlug)||match?.[2]||text(p.slug);
  if(kind&&slug){const path=`/${kind}/${slug}`;if(paths.has(path))add(key,'DUPLICATE_PATH',`Also used by ${paths.get(path)}`);else paths.set(path,key);}
  const desc=text(p.description).replace(/\s+/g,' ').toLowerCase();
  if(desc.length>=40){if(descriptions.has(desc))add(key,'DUPLICATE_DESCRIPTION',`Also used by ${descriptions.get(desc)}`);else descriptions.set(desc,key);}
  const value=p.itinerary;
  if(typeof value==='string'&&value.trim()){
   const blocks=value.trim().split(/\r?\n\s*\r?\n/);
   const heads=[...value.matchAll(/^\s*Day\s+(\d+)\s*:/gim)].map(m=>Number(m[1]));
   if(heads.length>blocks.length)add(key,'MERGED_DAY_RISK',`${heads.length} day headings in ${blocks.length} legacy blocks`);
   if(heads.some((n,i)=>n!==i+1))add(key,'DAY_SEQUENCE_REVIEW','Day headings are not consecutive from 1');
   if(!heads.length)add(key,'UNRECOGNIZED_ITINERARY','Legacy text needs editorial review');
  }else if(Array.isArray(value)){
   value.forEach((d,i)=>{if(!d||typeof d!=='object'||['title','mode','time','overnight','details'].some(k=>!text(d[k])))add(key,'INCOMPLETE_STAGE',`Stage ${i+1} needs review`);});
  }else if(value!=null&&value!=='')add(key,'INVALID_ITINERARY','Unsupported itinerary format');
  const a=text(p.duration),b=text(p.commercialDuration);
  if(a&&b&&a.toLowerCase()!==b.toLowerCase())add(key,'DURATION_REVIEW','Itinerary and commercial duration differ; verify meaning');
 }
 return findings;
}
module.exports={auditRecords};
