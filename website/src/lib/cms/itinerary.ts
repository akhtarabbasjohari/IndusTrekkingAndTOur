export type CmsDay={title:string;mode:string;time:string;overnight:string;details:string};
export type CmsPlan={duration?:string;days?:CmsDay[];price?:string;currency?:string;included?:string[];excluded?:string[];departures?:string[];groupSize?:string;fitness?:string};
export function parsePlan(p:Record<string,unknown>|undefined):CmsPlan|undefined{
 if(!p||p.visible===false)return;
 const duration=typeof p.duration==='string'&&p.duration.trim()?p.duration.trim():undefined;
 const txt=(v:unknown)=>typeof v==='string'&&v.trim()?v.trim():undefined;
 const lines=(v:unknown)=>Array.isArray(v)?v.filter((x):x is string=>typeof x==='string'&&!!x.trim()):typeof v==='string'?v.split(/\r?\n/).map(s=>s.trim()).filter(Boolean):[];
 const result:CmsPlan={duration,price:typeof p.price==='number'&&Number.isFinite(p.price)?String(p.price):txt(p.price),currency:txt(p.currency),included:lines(p.included),excluded:lines(p.excluded),departures:lines(p.departures),groupSize:txt(p.groupSize),fitness:txt(p.fitness)};
 const value=p.itinerary;
 if(Array.isArray(value)&&value.length&&value.every(d=>d&&typeof d==='object'&&['title','mode','time','overnight','details'].every(k=>typeof d[k]==='string'&&d[k].trim())))return {...result,days:value.map(d=>({title:d.title,mode:d.mode,time:d.time,overnight:d.overnight,details:d.details}))};
 if(typeof value!=='string'||value.length>150000)return result;
 const blocks=value.trim().split(/\r?\n\s*\r?\n/);
 const days:CmsDay[]=[];
 for(const block of blocks){const lines=block.split(/\r?\n/).map(s=>s.trim());const title=/^Day\s+\d+\s*:\s*(.+)$/i.exec(lines[0]||'');if(!title||lines.length<5||!lines[1]||!lines[2]||!lines[3]||!lines.slice(4).join(' ').trim())return result;days.push({title:title[1],mode:lines[1],time:lines[2],overnight:lines[3],details:lines.slice(4).join(' ')});}
 return days.length?{...result,days}:result;
}
