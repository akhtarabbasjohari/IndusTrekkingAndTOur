import {journeyStops} from '@/lib/cms/journey-stops';
import reference from './route-reference.json';
import trackData from './route-tracks.json';
export type RouteDay={title:string;mode:string;time?:string;overnight?:string;details?:string;from?:string;to?:string};
export type Coordinate={lat:number;lng:number;source:string};
export type XY=[number,number]; // longitude, latitude (GeoJSON order)
export type Visit={label:string;coordinate?:Coordinate;conditional:boolean};
export type Leg={from:number;to:number;mode:'road'|'trek'|'flight'|'transfer'|'unspecified';track?:XY[];source?:string};
export type RouteModel={visits:Visit[];legs:Leg[];basis:string;regional:boolean;days:RouteDay[]};
type Ref={stops:string[];days:RouteDay[];regional:boolean};
const refs:Record<string,Ref>=reference.routes;
const points:Record<string,Coordinate>=reference.coordinates;
const aliases:Record<string,string>={'paiyu':'Paiju','paju':'Paiju','goro':'Goro II','gore ii':'Goro II','goro 2':'Goro II','gore 2':'Goro II','tattu village':'Tattu','tato':'Tattu','beyal area':'Beyal Camp','raikot':'Raikot Bridge','askole access region':'Askole','deosai':'Deosai National Park','tagafari':'Tagaphari','hoper':'Hopar','hispar':'Hispar Village'};
const normalize=(s:string)=>s.trim().replace(/\s+/g,' ').toLowerCase();
const canonicalLabel=(s:string)=>Object.prototype.hasOwnProperty.call(aliases,normalize(s))?aliases[normalize(s)]:s;
const strip=(s:string)=>s.replace(/\s*\((optional|seasonal|conditional)\)\s*$/i,'').trim();
export function coordinateFor(label:string):Coordinate|undefined{const clean=strip(label);return (Object.prototype.hasOwnProperty.call(points,clean)?points[clean]:undefined)??(Object.prototype.hasOwnProperty.call(points,aliases[normalize(clean)])?points[aliases[normalize(clean)]]:undefined)??Object.entries(points).find(([k])=>normalize(k)===normalize(clean))?.[1];}
const stageKey=(d:RouteDay)=>[d.title,d.mode,d.time??'',d.overnight??'',d.details??''].map(normalize).join('\u001f');
export const signature=(days:readonly RouteDay[])=>days.map(stageKey).join('\u001e');
const sameDays=(a:readonly RouteDay[],b:readonly RouteDay[])=>signature(a)===signature(b);
const names=[...new Set([...Object.keys(points),...Object.keys(aliases),...Object.values(refs).flatMap(r=>r.stops.map(strip))])].filter(n=>n.length>2&&!/\bor\b|\/|access region|objective-specific|selected |approach region/i.test(n)).sort((a,b)=>b.length-a.length);
const escapeReg=(s:string)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const tokenPattern=new RegExp('(?<![a-zA-Z])(?:'+names.map(escapeReg).join('|')+')(?![a-zA-Z])','gi');
function fromTitles(days:readonly RouteDay[]):string[]{
 const result:string[]=[];
 for(const d of days){
  // Keep unresolved alternatives together instead of treating them as a confirmed stop order.
  if(d.from?.trim()||d.to?.trim()){
   for(const label of [d.from,d.to])if(label?.trim()&&result[result.length-1]!==label.trim())result.push(label.trim());
   continue;
  }
  const t=d.title; const routeText=t.replace(/\b(?:camp|hotel|guesthouse|lodge|cottage)\s+(?:or|\/)\s+(?:camp|hotel|guesthouse|lodge|cottage)\b/gi,''); if(/\bor\b|\//i.test(routeText)){result.push(t+' (route option unresolved)');continue;}
  const matches=[...t.matchAll(tokenPattern)].map(m=>({label:canonicalLabel(names.find(n=>normalize(n)===normalize(m[0]))??m[0]),index:m.index??0}));
  const via=t.search(/\bvia\b/i), to=t.search(/\bto\b/i);
  if(via>=0&&to>=0&&to<via){const before=matches.filter(m=>m.index<to),dest=matches.filter(m=>m.index>to&&m.index<via),through=matches.filter(m=>m.index>via);matches.splice(0,matches.length,...before,...through,...dest);}
  if(!matches.length){if(/\bto\b|\btransfer\b|\bdrive\b|\btrek\b|\bflight\b/i.test(t)&&!/\brest\b|preparation|briefing|subject to conditions/i.test(t))result.push(t+' (location unresolved)');continue;}
  for(const m of matches){if(result[result.length-1]!==m.label)result.push(m.label);}
  // A one-place excursion has no reliable return point in the title; do not invent one.
 }
 return result.filter((s,i)=>i===0||s!==result[i-1]);
}
function inferMode(a:string,b:string,slug:string,days:readonly RouteDay[]):Leg['mode']{
 const s=strip(a),t=strip(b);if((s==='Islamabad'&&t==='Skardu'||s==='Skardu'&&t==='Islamabad')&&/k2|trango|spantik|brakk|climbing|expedition/i.test(slug))return 'transfer';
 const baltoro=['Askole','Jhola','Paiju','Khoburtse','Urdukas','Goro II','Concordia','K2 Base Camp','Broad Peak Base Camp','Ali Camp','Gondogoro La','Khuspang','Saicho','Hushe'];
 if(/k2|broad-peak|gasherbrum|trango|shipton|nameless|uli-biaho/.test(slug)&&baltoro.includes(s)&&baltoro.includes(t))return 'trek';
 if(/fairy-meadows|nanga-parbat-base-camp/.test(slug)){const hike=['Tattu','Fairy Meadows','Beyal Camp','Nanga Parbat Base Camp viewpoint','Nanga Parbat viewpoint'];if(hike.includes(s)&&hike.includes(t))return 'trek';if([s,t].includes('Raikot Bridge')&&[s,t].includes('Tattu'))return 'road';}
 const matches=days.filter(d=>d.title.toLowerCase().includes(s.toLowerCase())&&d.title.toLowerCase().includes(t.toLowerCase()));
 if(matches.length){const m=matches.map(d=>d.mode).join(' ').toLowerCase();const road=/road|jeep|drive|vehicle/.test(m),trek=/trek|walk|hike|climb/.test(m),flight=/flight|air/.test(m);if(Number(road)+Number(trek)+Number(flight)>1)return 'transfer';if(road)return 'road';if(trek)return 'trek';if(flight)return 'flight';}
 return 'unspecified';
}
function validPoint(v:unknown):v is XY{return Array.isArray(v)&&v.length===2&&typeof v[0]==='number'&&typeof v[1]==='number'&&Number.isFinite(v[0])&&Number.isFinite(v[1])&&v[0]>=60&&v[0]<=82&&v[1]>=22&&v[1]<=40;}
function safeSource(v:unknown):v is string{if(typeof v!=='string'||v.length>500)return false;try{return new URL(v).protocol==='https:';}catch{return false;}}
function near(p:XY,c:Coordinate){return Math.hypot((p[0]-c.lng)*Math.cos(c.lat*Math.PI/180),p[1]-c.lat)<0.02;}
// Approved data must match the complete itinerary and the ordered visits. Never use stale tracks.
function approved(raw:unknown,days:readonly RouteDay[],visits:Visit[]):Map<number,{track:XY[];source:string;mode:Leg['mode']}>{
 const out=new Map<number,{track:XY[];source:string;mode:Leg['mode']}>();if(!raw||typeof raw!=='object'||!days.length)return out;
 const r=raw as {signature?:unknown;stops?:unknown;legs?:unknown};if(r.signature!==signature(days)||!Array.isArray(r.stops)||r.stops.length!==visits.length||r.stops.some((s,i)=>s!==visits[i].label)||!Array.isArray(r.legs))return out;
 for(const item of r.legs.slice(0,300)){if(!item||typeof item!=='object')continue;const l=item as {from:unknown;to:unknown;coordinates:unknown;source:unknown;mode:unknown};
 if(typeof l.from!=='number'||!Number.isInteger(l.from)||l.from<0||l.to!==l.from+1||!Array.isArray(l.coordinates)||l.coordinates.length<2||l.coordinates.length>10000||!l.coordinates.every(validPoint)||!safeSource(l.source)||!['road','trek','flight','transfer','unspecified'].includes(String(l.mode)))continue;
 const a=visits[l.from]?.coordinate,b=visits[l.from+1]?.coordinate;if(!a||!b||!near(l.coordinates[0],a)||!near(l.coordinates[l.coordinates.length-1],b))continue;
 out.set(l.from,{track:l.coordinates,source:l.source,mode:l.mode as Leg['mode']});
 }
 return out;
}
export function routeModel(slug:string,days:readonly RouteDay[]|undefined,fallback:readonly string[],specialReference=false,published=false):RouteModel{
 const ref=Object.prototype.hasOwnProperty.call(refs,slug)?refs[slug]:undefined;const current=days??ref?.days??[];const explicit=!!days?.some(d=>d.from?.trim()||d.to?.trim());const match=!published&&!!ref&&!explicit&&(!days||sameDays(days,ref.days)||specialReference);
 // Prefer explicit endpoints on each day; compact legacy days still carry named places in their titles.
 // Never borrow stops from the archived example for a published itinerary.
 const structured:{name:string;mode:string}[]=[];
 for(const day of days??[]){
  const endpoints=journeyStops([day]);
  const candidates=endpoints.length?endpoints:fromTitles([day]).map(name=>({name,mode:day.mode}));
  for(const stop of candidates){
   const name=canonicalLabel(stop.name);
   if(normalize(structured.at(-1)?.name??'')!==normalize(name))structured.push({...stop,name});
  }
 }
 const rawStops=published||explicit?structured.map(s=>s.name):match?ref.stops:days?fromTitles(days):fallback.filter(s=>!!coordinateFor(s));
 const visits=rawStops.filter((s,i)=>i===0||s!==rawStops[i-1]).slice(0,250).map(label=>({label,coordinate:coordinateFor(label),conditional:/optional|seasonal|conditional|\bor\b|unresolved/i.test(label)}));
 const tracks=published||explicit?new Map<number,{track:XY[];source:string;mode:Leg['mode']}>():approved((trackData as Record<string,unknown>)[slug],current,visits);
 const legs:Leg[]=visits.slice(1).map((v,i)=>({from:i,to:i+1,mode:published||explicit?modeFromText(structured[i+1]?.mode??''):inferMode(visits[i].label,v.label,slug,current),...tracks.get(i)}));
 return {visits,legs,basis:match?(ref.regional?'Regional access reference':'Published itinerary reference'):days?'Current itinerary — identified stops only':'Published route landmarks',regional:!!ref?.regional,days:[...current]};
}

function modeFromText(m:string):Leg['mode']{const a=/road|jeep|drive|vehicle|truck/i.test(m),b=/trek|walk|hike|climb/i.test(m),c=/flight|air/i.test(m);return Number(a)+Number(b)+Number(c)>1?'transfer':a?'road':b?'trek':c?'flight':'unspecified';}
