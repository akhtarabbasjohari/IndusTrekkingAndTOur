import 'server-only';
import {getPublishedCatalogue} from '@/lib/cms/adventure-catalog';
import {readPublished,type PublishedFields} from '@/lib/cms/content';
import {indexKnowledge,retrieve,card,namedAdventures,requirements,type Knowledge} from './normal';
import type {Settings} from './private';
import {searchPublicSite} from './public-site';
import {relevance,listRequest,categoryOnly,catalogueCategories,normalizeCategories,scheduleRequested,detailFieldNames,type KnowledgeResult,type RecordFact,type Source} from './sdk-core';
export type SearchInput={query:string;scope:'adventures'|'website'|'all';prefetch?:boolean;mode?:'browse'|'details'|'itinerary';recordIds?:string[];displayItinerary?:boolean;fields?:string[]};
// Keep every distinct published URL. Do not merge different packages merely because their mountain names are similar.
const identity=(k:Knowledge)=>k.kind+'/'+k.slug;
const id=(k:Knowledge)=>identity(k);
const dedupe=(items:Knowledge[])=>{const seen=new Set<string>();return items.filter(k=>{const key=id(k);if(seen.has(key))return false;seen.add(key);return true;});};
const words=(s:string)=>[...new Set(s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[])].filter(x=>x.length>=3||x==='k2');
const common=new Set('the and what how for with please about tell can you want would like information help visit travel trip trips indus company'.split(' '));
const termsFor=(s:string)=>words(s).filter(x=>!common.has(x));
function facts(k:Knowledge,query:string,detail:boolean):Record<string,unknown>{
 const stages=k.itinerary.map((x,i)=>({label:k.stageLabels?.[i]||(['climbing','expeditions'].includes(k.kind)?'Stage '+(i+1):'Day '+(i+1)),title:x.title,overnight:x.overnight,mode:x.mode,time:x.time,details:x.details,from:x.from,to:x.to,altitude:x.altitude,distance:x.distance,meals:x.meals,activities:x.activities}));
 const day=query.match(/\bday\s+(\d+)\b/i),last=query.match(/\blast\s+(\d+)\s+days?\b/i),first=query.match(/\bfirst\s+(\d+)\s+days?\b/i),range=query.match(/\bdays?\s+(\d+)\s*(?:-|\u2013|\u2014|to|through)\s*(\d+)\b/i);
 const grouped=['climbing','expeditions'].includes(k.kind);
 const totalDays=grouped?k.days:stages.length;
 const start=range?Math.min(Number(range[1]),Number(range[2])):day?Number(day[1]):first?1:last&&totalDays?Math.max(1,totalDays-Number(last[1])+1):undefined;
 const end=range?Math.max(Number(range[1]),Number(range[2])):day?Number(day[1]):first?Number(first[1]):last&&totalDays?totalDays:undefined;
 const limited=!!(day||last||first||range);
 const overlaps=(label:string)=>{if(!/^days?\b/i.test(label)||start===undefined||end===undefined)return false;const values=(label.match(/\d+/g)||[]).map(Number);return values.length>0&&values.length<=2&&Math.min(...values)<=end&&Math.max(...values)>=start;};
 const itinerary=!detail?[]:!limited?stages:grouped?stages.filter(s=>overlaps(s.label)):start!==undefined&&end!==undefined&&start>0?stages.slice(start-1,end):[];
 return {title:k.title,kind:k.kind,days:k.days||null,duration:k.duration||null,durationSource:k.durationSource,itineraryPublished:k.itineraryPublished,level:k.level,region:k.region,season:k.season,altitude:k.altitude,profileFacts:k.profile?.facts,routeFacts:k.guide?.facts,terrain:k.profile?.terrain,description:k.description,highlights:k.highlights,price:k.price||null,currency:k.currency||null,included:k.included||[],excluded:k.excluded||[],departures:k.departures,hotelVerified:k.hotelVerified,fitness:k.fitness,groupSize:k.groupSize,preparation:k.preparation,itinerary,itineraryCoverage:detail?{supplied:itinerary.length,totalStages:stages.length,grouped,requestedDay:day?Number(day[1]):undefined,requestedRange:limited&&start!==undefined&&end!==undefined?[start,end]:undefined,dayMappingUnavailable:limited&&grouped&&!itinerary.length}:undefined};
}
// One service for all read-only tool lookups. The original CMS publishing service is authoritative.
export function createKnowledgeService(settings:Settings,originalQuestion:string){
 let catalogue:Promise<Knowledge[]>|undefined;
 const load=()=>catalogue??(catalogue=getPublishedCatalogue().then(entries=>{
  const idx=indexKnowledge(entries);
  // Website getPublishedCards uses this same catalogue. Audit the full set, not ranked candidates.
  const websitePaths=new Set(entries.map(e=>'/'+e.trip.kind+'/'+e.trip.slug));
  const chatbotPaths=new Set(dedupe(idx).map(k=>k.href));
  if(process.env.NODE_ENV!=='production'){
   const categories=['trekking','climbing','expeditions','journeys'];
   const counts=categories.map(kind=>({kind,website:[...websitePaths].filter(p=>p.startsWith('/'+kind+'/')).length,chatbot:[...chatbotPaths].filter(p=>p.startsWith('/'+kind+'/')).length}));
   console.info('[INDUS chatbot coverage]',JSON.stringify({counts,missing:[...websitePaths].filter(p=>!chatbotPaths.has(p)),unexpected:[...chatbotPaths].filter(p=>!websitePaths.has(p)),itineraries:dedupe(idx).filter(k=>k.itinerary.length>0).length,totalStages:dedupe(idx).reduce((n,k)=>n+k.itinerary.length,0)}));
  }
  return idx;
 }));
 const scopes=['faq','destinations','about','travel','journal','footer'] as const;
 const routes=['/faq','/destinations','/about-us','/travel-essentials','/blogs','/contact'];
 let docsPromise:Promise<{scope:string;path:string;fields:Record<string,PublishedFields>}[]>|undefined;
 const docs=()=>docsPromise??(docsPromise=Promise.all(scopes.map(async(scope,i)=>({scope,path:routes[i],fields:await readPublished(scope).catch(()=>({}) as Record<string,PublishedFields>)}))));
 void originalQuestion;
 const search=async function search({query,scope,prefetch=false,mode,recordIds,displayItinerary,fields}:SearchInput):Promise<KnowledgeResult>{
  query=normalizeCategories(query.trim().slice(0,500));
  const empty=(notes:string):KnowledgeResult=>({records:[],docs:[],notes,constraints:{}});
  if(!query)return empty('No search text supplied.');
  const r=requirements(query);
  let records:RecordFact[]=[];const sources:Source[]=[];let catalogueOK=true;let listing=false;let itinerary=false;let exactDetails=false;let detailFields:string[]|undefined;
  if(scope!=='website'){
   try{
    const idx=await load();const found=retrieve(query,idx);
    const named=namedAdventures(query,idx);
    const ranked=idx.map(k=>({k,score:relevance(query,k.title,k.region,[k.description,...k.highlights,...k.itinerary.map(d=>d.title)].join(' '))})).filter(x=>x.score>=2).sort((a,b)=>b.score-a.score);
    const local=ranked.filter(x=>x.score>=Math.max(2,(ranked[0]?.score||0)*0.35)).map(x=>x.k);
    // Keep the published retrieval service for explicit tool searches. A fuzzy
    // candidate list supplies local context before the first AI request.
    const exact=[...found.exact,...found.related];
    const categories=catalogueCategories(query);
    const broadCategory=categoryOnly(query,categories[0]||r.category);
    // Browse requests return every distinct eligible published identity, not a ranked top-k.
    // Explicit filters still use the existing eligibility service; approximate matches are not labelled exact.
    const broadAll=listRequest(query)&&!r.category&&/^(?:please\s+)?(?:list|show|display|browse)\s+(?:me\s+)?(?:all\s+)?(?:your\s+|the\s+)?(?:published\s+)?(?:adventures|trips|packages)(?:\s+please)?[.!?]*$/i.test(query);
    const chosen=Array.isArray(recordIds)&&recordIds.length?idx.filter(k=>recordIds.includes(id(k))):[];
    if(recordIds?.length&&!chosen.length)return empty('Requested package IDs are not in the current published catalogue.');
    const matches=broadAll?idx:broadCategory?idx.filter(k=>categories.length?categories.includes(k.kind):k.kind===r.category):found.exact;
    const requestedItinerary=mode==='itinerary'||r.type==='itinerary'||/\bdays?\s+\d+\s*(?:-|\u2013|\u2014|to|through)\s*\d+\b/i.test(query)&&named.length>0;
    const detailMatches=chosen.length?chosen:named.length?named:found.exact.length===1?found.exact:[];
    listing=!requestedItinerary&&!chosen.length&&(broadAll||broadCategory||((mode==='browse'||listRequest(query)||categories.length>0&&!named.length&&r.type==='search')&&matches.length>0&&['search','recommend'].includes(r.type)));
    itinerary=requestedItinerary&&detailMatches.length>0;
    exactDetails=!listing&&!itinerary&&(chosen.length>0||named.length>0&&['search','compare','inclusions','duration','price','altitude'].includes(r.type));
    const defaults:Record<string,string[]>={duration:['duration'],price:['price','currency','departures'],altitude:['altitude','profileFacts','routeFacts'],inclusions:['included','excluded','hotelVerified'],compare:['duration','level','region','season','altitude','terrain','fitness','price','currency','included','excluded']};
    detailFields=Array.isArray(fields)&&fields.length?fields.filter(f=>(detailFieldNames as readonly string[]).includes(f)):defaults[r.type];
    const candidates=dedupe(itinerary?detailMatches:chosen.length?chosen:exactDetails?named:listing?matches:prefetch?[...exact,...local]:exact.length?exact:local);
    // Detailed queries remain ranked, but browse requests never lose cards to a detail budget.
    if(!listing&&!itinerary&&!exactDetails)candidates.splice(12);
    records=candidates.map(k=>{
     const detail=requestedItinerary;
     const data:Record<string,unknown>=listing?{title:k.title,kind:k.kind,region:k.region,days:k.days||null,duration:k.duration||null,durationSource:k.durationSource,itineraryPublished:k.itineraryPublished,level:k.level}:facts(k,query,detail);
     if(!detail&&!listing){
      const stages=k.itinerary.map((d,i)=>({label:k.stageLabels?.[i]||('Day/stage '+(i+1)),title:d.title,overnight:d.overnight,details:d.details.slice(0,220),score:relevance(query,d.title,d.overnight||'',d.details||'')})).filter(d=>d.score>=5).sort((a,b)=>b.score-a.score).slice(0,3);
      if(stages.length)data.relevantStages=stages.map(({score,...stage})=>stage);
     }
     return {id:id(k),card:card(k),facts:data,related:!listing&&!itinerary&&!exactDetails&&!found.exact.includes(k)};
    });
    // A count is computed from published identities, not the selected top results.
    if(/\b(?:how many|number of|count of|total number)\b/i.test(query)){
     const unique=dedupe(idx),counts=['trekking','climbing','expeditions','journeys'].map(kind=>kind+': '+unique.filter(k=>k.kind===kind).length).join('; ');
     sources.push({key:'published-catalogue-count',text:'Published adventure identities: '+unique.length+' ('+counts+'). Eligible matches for this search: '+dedupe(found.exact).length+'. Related alternatives: '+dedupe(found.related).length+'.'});
    }
    // Do not replace a missing named adventure with unrelated recommendations.
    if(named.length&&!candidates.length)sources.push({key:'eligibility',text:'No eligible result for the named adventure and these constraints. This does not prove the adventure is unavailable.'});
    if(!requestedItinerary&&!exactDetails&&r.type!=='compare'&&mode!=='details')for(const rec of records){
     if(!/\b(?:route|terrain|altitude|elevation|difficulty|technical|climb|summit|fitness|experience|preparation|equipment)\b/i.test(query)){delete rec.facts.routeFacts;delete rec.facts.profileFacts;delete rec.facts.preparation;}
     if(r.type!=='inclusions'&&!/\b(?:include|inclusions|exclude|accommodation|transport)\b/i.test(query)){delete rec.facts.included;delete rec.facts.excluded;}
    }
   }catch{catalogueOK=false;}
  }
  if((scope!=='adventures'&&!listing)||/\b(?:policy|permit|visa|booking|contact|office|faq|company|payment|cancellation|refund|insurance)\b/i.test(query)){
   const ranked=(await docs()).flatMap(({scope,path,fields})=>Object.entries(fields).filter(([,x])=>x.visible!==false).flatMap(([key,x])=>{
    const heading=[x.title,x.question].filter(v=>typeof v==='string').join(' ');
    const text=[x.answer,x.description,x.content,x.email,x.phone].filter(v=>typeof v==='string').join(' ').slice(0,24000);
    const chunks=text.match(/[\s\S]{1,850}/g)||[''];
    return chunks.map((part,i)=>({key:scope+':'+key+'#'+i,path,title:heading||undefined,text:(heading+' '+part).slice(0,1100),score:relevance(query,scope+' '+key+' '+heading,'',part)}));
   })).filter(x=>x.score>=2&&x.text.trim()).sort((a,b)=>b.score-a.score).slice(0,4);
   sources.push(...ranked.map(({score,...x})=>x));
   const pages=await searchPublicSite(query);sources.push(...pages.map(x=>({key:x.key,path:x.path,title:x.title,text:x.text})));
  }
  // Rank relevant approved answers; stable IDs prevent collisions across follow-ups.
  if(scope!=='adventures'&&!listing){
   const terms=termsFor(query);
   const training=settings.training.map((t,i)=>({t,i,score:relevance(query,t.question,'',t.answer)})).filter(({t,score})=>score>=12&&terms.some(w=>termsFor(t.question).includes(w))).sort((a,b)=>b.score-a.score).slice(0,3);
   sources.splice(Math.min(2,sources.length),0,...training.map(({t,i})=>({key:'approved-training:'+i,text:t.question+' '+t.answer.slice(0,800)})));
  }
  return {records,docs:sources,listing,itinerary,exactDetails,detailFields,displayItinerary:itinerary&&(displayItinerary===true||scheduleRequested(query)),notes:(!catalogueOK?'Published catalogue temporarily unavailable. Do not claim absence. ':'')+(listing?'Complete matching published catalogue; '+records.length+' records.': 'These are candidate public sources, not a complete catalogue. Never infer that omitted records do not exist.')+' Preserve official names and distinguish itinerary examples from confirmed departures.',constraints:r};
 };
 return Object.assign(search,{inventory:async()=>{const idx=dedupe(await load());return idx.map(k=>({id:id(k),title:k.title,kind:k.kind,region:k.region,days:k.days||null}));}});
}
