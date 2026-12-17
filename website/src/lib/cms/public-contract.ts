// Pure public CMS contract. No credentials, database writes or server dependencies.
export const socialPlatforms=['facebook','instagram','youtube','tiktok','linkedin','whatsapp','twitter'] as const;
export type SocialPlatform=typeof socialPlatforms[number];
export type SocialProfiles=Partial<Record<SocialPlatform,string>>;
type Fields=Record<string,unknown>;
export function asObject(value:unknown):Fields|undefined{return value!==null&&typeof value==='object'&&!Array.isArray(value)?value as Fields:undefined;}
export function asRows(value:unknown):unknown[]|undefined{if(Array.isArray(value))return value;if(typeof value!=='string')return;if(!value.trim())return [];try{const parsed=JSON.parse(value);if(Array.isArray(parsed))return parsed;}catch{}try{return value.split(/\r?\n/).filter(x=>x.trim()).map(x=>JSON.parse(x));}catch{return;}}
export function socialUrl(value:unknown):string|undefined{if(typeof value!=='string')return;const s=value.trim();if(!s)return '';try{const url=new URL(s);if(url.protocol==='https:'&&!url.username&&!url.password)return url.href;}catch{}}
export function parseSocial(record:Fields|undefined):SocialProfiles{const result:SocialProfiles={};if(!record)return result;const set=(name:unknown,value:unknown)=>{const raw=String(name??'').trim().toLowerCase();const key=(['x','x / twitter','x/twitter','twitter / x'].includes(raw)?'twitter':raw==='linked in'?'linkedin':raw) as SocialPlatform;if(!socialPlatforms.includes(key))return;const url=socialUrl(value);if(url!==undefined)result[key]=url;};for(const item of asRows(record.items)??[]){if(Array.isArray(item))set(item[0],item[1]);else{const row=asObject(item);if(row)set(row.platform??row.name??row.label,row.url??row.href??row.link??row.value);}}for(const [key,value] of Object.entries(asObject(record.social)??{}))set(key,value);return result;}
export function selectSocial(records:Record<string,Fields>):{visible:boolean;profiles:SocialProfiles}{
 const canonical=records['header/social'];const legacy=Object.entries(records).filter(([k,p])=>k!=='header/social'&&p._workspace_bucket==='Header & Footer/Social Media Links').sort(([a],[b])=>a.localeCompare(b));
 const canonicalProfiles=parseSocial(canonical);
 // A complete canonical record is authoritative, including deliberate blank URLs and hidden state.
 if(canonical&&(canonical.visible===false||socialPlatforms.every(k=>Object.hasOwn(canonicalProfiles,k))||Object.values(canonicalProfiles).some(Boolean)))return {visible:canonical.visible!==false,profiles:canonicalProfiles};
 const candidate=legacy.find(([,p])=>p.visible!==false&&Object.values(parseSocial(p)).some(Boolean));
 if(!canonical&&!candidate&&legacy.length)return {visible:legacy[0][1].visible!==false,profiles:parseSocial(legacy[0][1])};
 return candidate?{visible:true,profiles:parseSocial(candidate[1])}:{visible:canonical?.visible!==false,profiles:canonicalProfiles};
}
export function companyContacts(records:Record<string,Fields>):Record<string,string>{
 const out:Record<string,string>={};const company=records['site/footer-config'];
 const candidates=(bucket:string)=>Object.entries(records).filter(([,r])=>r._workspace_bucket===bucket&&r.visible!==false).sort(([a],[b])=>a.localeCompare(b)).map(([,r])=>r);
 const details=records['contact/details'],office=records['contact/office'];
 const valid=(v:unknown,key:string)=>typeof v==='string'&&v.trim()&&(key==='address'||!/[\r\n]/.test(v))?v.trim():undefined;
 for(const key of ['email','phone','whatsapp','address'] as const){
  const primary=key==='address'?[office,details]:[details];
  if(primary[0]?.visible===false){out[key]='';continue;}
  const fallback=key==='address'?[...candidates('Contact Us/Office Address'),...candidates('Contact Us/Contact Details')]:candidates('Contact Us/Contact Details');
  const rows=[...primary,...fallback,company].filter(r=>r&&r.visible!==false);
  for(const r of rows){const chosen=valid(r?.[key],key);if(chosen){out[key]=chosen;break;}}
 }
 return out;
}
export function mergeVisible<T extends object>(defaults:Record<string,T>,overrides:Record<string,Partial<T>&{visible?:boolean}>,create?:(key:string,record:Partial<T>&{visible?:boolean})=>T|undefined):T[]{const output:T[]=[];for(const [key,base] of Object.entries(defaults)){const patch=overrides[key];if(patch?.visible!==false)output.push({...base,...patch});}if(create)for(const [key,patch] of Object.entries(overrides).sort(([a],[b])=>a.localeCompare(b,undefined,{numeric:true}))){if(Object.hasOwn(defaults,key)||patch.visible===false)continue;const item=create(key,patch);if(item)output.push(item);}return output;}

export function publicBrand(records:Record<string,Fields>):{name?:string;image?:unknown}{const brand=records['header/branding'],company=records['site/footer-config'];const valid=(v:unknown)=>typeof v==='string'&&v.trim()?v:undefined;const title=valid(brand?.companyName)??(brand?.title==='Logo & Branding'?undefined:valid(brand?.title));return {name:(brand?.visible!==false?title:undefined)??(company?.visible!==false?valid(company?.companyName)??valid(company?.title):undefined),image:(brand?.visible!==false?(valid(brand?.logo)??valid(brand?.image)):undefined)??(company?.visible!==false?valid(company?.logo):undefined)};}

// Explicit positions are zero-based; missing positions preserve the original slot.
export function displayPosition(value:unknown):number|undefined{if(typeof value!=="number"&&typeof value!=="string"||typeof value==="string"&&!value.trim())return;const n=Number(value);if(Number.isInteger(n)&&n>=0&&n<=10000)return n;}
export function mergeOrdered<T extends object>(defaults:Record<string,T>,overrides:Record<string,Partial<T>&{visible?:boolean;position?:number}>,create?:(key:string,record:Partial<T>&{visible?:boolean;position?:number})=>T|undefined):T[]{const result:{value:T;position:number;index:number;explicit:boolean}[]=[];const keys=[...Object.keys(defaults),...Object.keys(overrides).filter(k=>!Object.hasOwn(defaults,k)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))];keys.forEach((key,index)=>{const patch=overrides[key];if(patch?.visible===false)return;const value=Object.hasOwn(defaults,key)?{...defaults[key],...patch}:patch&&create?.(key,patch);if(value){const pos=displayPosition(patch?.position);result.push({value,position:pos??index,index,explicit:pos!==undefined});}});return result.sort((a,b)=>a.position-b.position||Number(b.explicit)-Number(a.explicit)||a.index-b.index).map(r=>r.value);}
export function geographicCoordinates(lat:unknown,lng:unknown):{lat:number;lng:number}|undefined{const valid=(v:unknown)=>typeof v==='number'||typeof v==='string'&&v.trim()!=='';if(!valid(lat)||!valid(lng))return;const a=Number(lat),b=Number(lng);if(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a)<=85&&Math.abs(b)<=180)return {lat:a,lng:b};}
