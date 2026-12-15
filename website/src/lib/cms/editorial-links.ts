import 'server-only';
import {cache} from 'react';
import {getPublishedCatalogue} from './adventure-catalog';
import {getJournal} from './journal';
import {isPublished} from '@/content/indus-journal';

// Only existing public destinations, published articles and known resource anchors.
const resources=new Set(['/travel-essentials','/travel-essentials#packing','/travel-essentials#altitude','/travel-essentials#permits','/travel-essentials#seasons','/travel-essentials#arrival','/travel-essentials#practical','/travel-essentials#official-resources','/travel-essentials#insurance','/travel-essentials#entry','/travel-essentials#planning-checklist','/travel-essentials#essentials-faq']);
const d=(s:string)=>'/destinations/'+s;
const stories:Record<string,string>={
 'k2 base camp':d('trekking/k2-base-camp-trek'), 'hunza valley':d('journeys/hunza-valley-tour'),
 'fairy meadows':d('trekking/fairy-meadows-trek'), 'skardu valley':d('journeys/skardu-valley-tour'),
 'deosai plateau':d('journeys/deosai-national-park-tour'), 'trango towers':d('expeditions/trango-towers-expedition'),
 'snow lake':d('trekking/snow-lake-hispar-la-trek'), 'nanga parbat':d('trekking/nanga-parbat-base-camp-trek')};
const guides:Record<string,[string,string]>={
 'k2 base camp trek':['k2-base-camp-journey-guide',d('trekking/k2-base-camp-trek')],
 'best time to visit hunza':['hunza-first-time-travel-guide','/travel-essentials#seasons'],
 'trekking packing checklist':['','/travel-essentials#packing'],
 'altitude preparation for beginners':['altitude-preparation-for-trekkers','/travel-essentials#altitude'],
 'pakistan trekking permits':['','/travel-essentials#permits'],
 'exploring skardu and deosai':['skardu-travel-planning-guide',d('journeys/deosai-national-park-tour')],
 'traveling to fairy meadows':['fairy-meadows-trek-guide',d('trekking/fairy-meadows-trek')],
 'weather in northern pakistan':['','/travel-essentials#seasons']};
const key=(s:string)=>s.trim().toLowerCase().replace(/\s+/g,' ');
export function resolveEditorialLink(kind:'story'|'guide',title:string,requested:unknown,destinations:ReadonlySet<string>,articles:ReadonlySet<string>):string {
 const allowed=(url:string)=>destinations.has(url)||url==='/destinations'||(kind==='guide'&&(articles.has(url)||url==='/blogs'||resources.has(url)));
 if(typeof requested==='string'&&allowed(requested.trim()))return requested.trim();
 const k=key(title);
 if(kind==='story'){const url=stories[k];return url&&allowed(url)?url:'/destinations';}
 const match=guides[k];if(match){const article='/blogs/'+match[0];if(match[0]&&articles.has(article))return article;if(allowed(match[1]))return match[1];}
 return '/blogs';
}
const destinationPaths=cache(async()=>new Set((await getPublishedCatalogue()).map(e=>d(e.trip.kind+'/'+e.trip.slug))));
const articlePaths=cache(async()=>new Set((await getJournal()).filter(isPublished).map(s=>'/blogs/'+s.slug)));
export async function editorialResolver(kind:'story'|'guide'){
 const [destinations,articles]=await Promise.all([destinationPaths(),kind==='guide'?articlePaths():Promise.resolve(new Set<string>())]);
 return (title:string,requested:unknown)=>resolveEditorialLink(kind,title,requested,destinations,articles);
}
