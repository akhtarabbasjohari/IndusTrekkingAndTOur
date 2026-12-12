// Process-local provider cooldown. No credentials or customer data are stored.
type ProviderIdentity={url:string;model:string};
const globals=globalThis as typeof globalThis & {__indusProviderCooldownV6?:Map<string,number>};
const cooldowns=globals.__indusProviderCooldownV6??(globals.__indusProviderCooldownV6=new Map());
const key=(p:ProviderIdentity)=>new URL(p.url).hostname.toLowerCase()+'|'+p.model;
export function parseReset(value:string|null):number{
 if(!value)return 0;
 const s=value.trim();if(/^\d+(?:\.\d+)?$/.test(s))return Number(s)*1000;
 if(!/^(?:\d+(?:\.\d+)?(?:ms|s|m|h|d))+$/.test(s))return 0;
 const factors:Record<string,number>={ms:1,s:1000,m:60000,h:3600000,d:86400000};
 return [...s.matchAll(/(\d+(?:\.\d+)?)(ms|s|m|h|d)/g)].reduce((n,m)=>n+Number(m[1])*factors[m[2]],0);
}
export function retryDelay(value:string|null,now:number):number{
 if(!value)return 0;
 if(/^\d+(?:\.\d+)?$/.test(value.trim()))return Number(value)*1000;
 const date=Date.parse(value);return Number.isFinite(date)?Math.max(0,date-now):0;
}
export function blockedUntil(p:ProviderIdentity,now=Date.now()):number{
 const k=key(p),until=cooldowns.get(k)||0;if(until<=now){cooldowns.delete(k);return 0;}return until;
}
function block(p:ProviderIdentity,delay:number,now:number){
 if(!Number.isFinite(delay)||delay<=0)return;
 const k=key(p);cooldowns.set(k,Math.max(cooldowns.get(k)||0,now+Math.max(1000,delay)));
}
export function observeRateLimit(p:ProviderIdentity,status:number,headers:Headers,now=Date.now()){
 const retry=retryDelay(headers.get('retry-after'),now);
 const remaining=(name:string)=>{const v=headers.get(name);return v!==null&&/^\d+$/.test(v.trim())&&Number(v)===0;};
 const resets=Math.max(remaining('x-ratelimit-remaining-requests')?parseReset(headers.get('x-ratelimit-reset-requests')):0,remaining('x-ratelimit-remaining-tokens')?parseReset(headers.get('x-ratelimit-reset-tokens')):0);
 if(status===429)block(p,Math.max(retry,resets)||60000,now);
 else if(status>=200&&status<300&&resets)block(p,resets,now);
}
// A mocked or alternate provider may throw a 429 without returning headers.
export function markRateLimited(p:ProviderIdentity,now=Date.now()){
 if(!blockedUntil(p,now))block(p,60000,now);
}
