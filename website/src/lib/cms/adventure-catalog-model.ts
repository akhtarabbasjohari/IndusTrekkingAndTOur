import type {Adventure,AdventureKind} from '@/content/indus-adventures-original';
import type {PublishedFields} from './content';
import {commercialCopy,commercialText} from './commercial-content';
import {resolveCardMedia,type CardMedia} from './card-media';
import {galleryAltFor} from './cms-content-model.js';
export type PublicTrip=Adventure&CardMedia&{cmsResearchSlug?:string|null;cmsDuration?:string;cmsGallery?:string[];cmsGalleryAlt?:Record<string,string>;cmsCoverAlt?:string};
export type CatalogEntry={key:string;trip:PublicTrip;fields:PublishedFields;legacy:boolean};
export const categories=['trekking','expeditions','climbing','journeys'] as const;
export const slugPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const reserved=new Set(['custom','compare','preview','api']);
export function textValue(v:unknown):string|undefined{return typeof v==='string'&&v.trim()?v.trim():undefined;}
export function kindOf(v:unknown):AdventureKind|undefined{const x=textValue(v)?.toLowerCase();return x==='tours'||x==='tour'||x==='journey'?'journeys':x==='expedition'?'expeditions':x&&categories.includes(x as AdventureKind)?x as AdventureKind:undefined;}
export function strings(v:unknown):string[]{return Array.isArray(v)?v.filter((x):x is string=>typeof x==='string'&&!!x.trim()):typeof v==='string'?v.split(/\r?\n/).map(x=>x.trim()).filter(Boolean):[];}
export function durationBucket(v:unknown):string|undefined{const n=Number(textValue(v)?.match(/\d+/)?.[0]);return n>0?(n<=5?'1–5':n<=10?'6–10':n<=15?'11–15':'16+'):undefined;}
export function altitudeMeters(v:unknown):number|undefined{const a=textValue(v)?.replace(/,/g,'');const n=Number(a?.match(/^\s*(\d+(?:\.\d+)?)\s*(?:m|metres|meters)?\s*$/i)?.[1]);return Number.isFinite(n)&&n>0&&n<10000?n:undefined;}
const categoryImages:Record<AdventureKind,string>={trekking:'/images/adventure-types/indus-trekking.jpg',expeditions:'/images/adventure-types/indus-expeditions.jpg',climbing:'/images/adventure-types/indus-climbing.jpg',journeys:'/images/adventure-types/indus-tours.jpg'};
export function buildCatalogue(records:Record<string,PublishedFields>,originals:Adventure[],image:(v:unknown)=>string|undefined):CatalogEntry[]{
 const source=new Map(originals.map(t=>[`/${t.kind}/${t.slug}`,t]));const result=new Map<string,CatalogEntry>();
 for(const [key,p] of Object.entries(records).sort(([a],[b])=>a.startsWith('/')===b.startsWith('/')?a.localeCompare(b):a.startsWith('/')?-1:1)){
  if(p.visible===false)continue;
  const base=source.get(key);const legacyPath=/^\/(trekking|expeditions|climbing|journeys)\/([a-z0-9-]+)$/.exec(key);
  const kind=base?.kind??kindOf(legacyPath?.[1])??kindOf(p.category)??kindOf(p.kind);
  const slug=textValue(p.urlSlug)??base?.slug??legacyPath?.[2]??textValue(p.slug);if(!kind||!slug||slug.length>120||!slugPattern.test(slug)||reserved.has(slug))continue;
  const path=`/${kind}/${slug}`;if(result.has(path)||(!base&&!legacyPath&&source.has(path)))continue;
  const title=textValue(p.title)??base?.title;if(!title)continue;
  const description=textValue(p.description);const cover=image(p.image)??base?.image??categoryImages[kind];const gallery=Array.isArray(p.gallery)?p.gallery.map(image).filter((x):x is string=>!!x):[];
  const list=(v:unknown,fallback:string[])=>strings(v).length?strings(v):fallback;
  const trip:PublicTrip={...resolveCardMedia(p,image),kind,slug,title,cmsResearchSlug:base?.slug??null,cmsDuration:textValue(p.duration),cmsCoverAlt:(textValue(p.coverAlt)??textValue(p.alt))?.slice(0,300),cmsGallery:gallery.length?gallery:undefined,cmsGalleryAlt:gallery.length?Object.fromEntries(gallery.flatMap(src=>{const alt=galleryAltFor(p.galleryAlt,src);return alt?[[src.replace('/api/public-media?','/api/media?'),alt]]:[]})):undefined,eyebrow:base?.eyebrow??kind.toUpperCase()+' · PAKISTAN',subtitle:textValue(p.subtitle)??description??base?.subtitle??'',intro:description??base?.intro??'',region:textValue(p.location)??base?.region??'Pakistan',level:textValue(p.difficulty)??base?.level??'Confirm with organizer',focus:textValue(p.focus)??base?.focus??'Adventure planning',season:textValue(p.season)??base?.season??'Confirm with organizer',altitude:textValue(p.altitude)??base?.altitude,image:cover,secondImage:gallery[0]??base?.secondImage??cover,thirdImage:gallery[1]??base?.thirdImage??cover,highlights:list(p.highlights,base?.highlights??[]),route:base?.route??[],preparation:list(p.fitness,base?.preparation??[])};
  result.set(path,{key,trip,fields:p,legacy:!!base});
 }
 // Consolidate only when both published records exist; never revive a hidden record.
 const preferred=result.get("/climbing/nameless-tower");
 const alias=result.get("/climbing/trango-nameless-tower");
 if(preferred?.legacy&&alias?.legacy&&preferred.fields.index!==false&&preferred.fields.sitemap!==false&&preferred.fields.canonicalAuto!==false&&alias.fields.index!==false&&alias.fields.sitemap!==false&&alias.fields.canonicalAuto!==false&&['itinerary','duration','price','currency','departures','included','excluded','groupSize','fitness','altitude','gallery','image','description','subtitle','highlights','location','difficulty','focus','season'].every(k=>{
  const a=preferred.fields[k],b=alias.fields[k];
  const present=(v:unknown)=>v!==undefined&&v!==null&&v!==''&&!(Array.isArray(v)&&!v.length);
  return !present(b)||(present(a)&&JSON.stringify(a)===JSON.stringify(b));
 }))result.delete("/climbing/trango-nameless-tower");
 return [...result.values()];
}
// Only the minimal card data crosses the client boundary, never the whole database payload.
export type CardEntry={slug:string;href:string;title:string;region:string;level:string;season:string;description:string;image:string;highlights:string[];duration?:string;durationText?:string;featured:boolean;meters?:number;focus:string;legacy:boolean;overrides:{title?:string;region?:string;level?:string;season?:string;description?:string;image?:string;duration?:string;meters?:number;focus?:string}};
export function cardEntry(e:CatalogEntry):CardEntry{const {trip:t,fields:p}=e;const copy=commercialCopy(t.title,p);return {slug:t.slug,href:`/${t.kind}/${t.slug}`,title:t.title,region:t.region,level:t.level,season:t.season,description:copy.description,image:t.cmsAdventureCardImage??t.image,highlights:t.highlights,duration:durationBucket(commercialText(p.commercialDuration,200)??p.duration),durationText:commercialText(p.commercialDuration,200)??textValue(p.duration),featured:p.featured===true,meters:altitudeMeters(t.altitude),focus:t.focus,legacy:e.legacy,overrides:{title:textValue(p.title),region:textValue(p.location),level:textValue(p.difficulty),season:textValue(p.season),description:copy.description,image:t.cmsAdventureCardImage??(typeof p.image==='string'?t.image:undefined),duration:durationBucket(commercialText(p.commercialDuration,200)??p.duration),meters:altitudeMeters(p.altitude),focus:textValue(p.focus)}};}

// Resolve only unambiguous historical slugs to an existing, visible catalogue entry.
export function historicalAdventurePath(entries:CatalogEntry[],kind:string,slug:string):string|undefined {
 if(!slugPattern.test(slug)||slug.length>120||reserved.has(slug)||entries.some(e=>e.trip.kind===kind&&e.trip.slug===slug))return;
 if(kind==='climbing'&&slug==='trango-nameless-tower'&&entries.some(e=>e.legacy&&e.trip.kind===kind&&e.trip.slug==='nameless-tower'))return '/climbing/nameless-tower';
 const matches=entries.filter(e=>e.trip.kind===kind&&Array.isArray(e.fields.slugHistory)&&e.fields.slugHistory.includes(slug));
 if(matches.length!==1)return;
 const {trip}=matches[0];return `/${trip.kind}/${trip.slug}`;
}
