import 'server-only';
import {getPublishedCatalogue} from '@/lib/cms/adventure-catalog';
import {readPublished,type PublishedFields} from '@/lib/cms/content';
import {indexKnowledge,retrieve,card,namedAdventures,requirements,restricted,type Knowledge} from './normal';
import {ask,reserve,type Settings} from './private';
import {createProviderRunner} from './provider-failover';
import {converse,type Turn,type Lookup,type Evidence} from './ai-native-core';
import {searchPublicSite} from './public-site';
const clean=(s:string)=>s.replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi,'[email removed]').replace(/(?:\+?\d[\d ()-]{7,}\d)/g,'[number removed]');
// Only explicitly verified duplicate identities are merged; no CMS records are deleted.
const identity=(k:Knowledge)=>k.kind+'/'+(['nameless-tower','trango-nameless-tower'].includes(k.original)&&k.kind==='climbing'?'nameless-tower':k.slug);
const id=(k:Knowledge)=>identity(k);
const dedupe=(items:Knowledge[])=>{const seen=new Set<string>();return items.filter(k=>{const key=id(k);if(seen.has(key))return false;seen.add(key);return true;});};
const nav=[{id:'plan',title:'Plan Your Trip',href:'/journeys/custom'},{id:'contact',title:'Contact Us',href:'/contact'},{id:'trekking',title:'Trekking',href:'/trekking'},{id:'climbing',title:'Climbing',href:'/climbing'},{id:'expeditions',title:'Expeditions',href:'/expeditions'},{id:'tours',title:'Tours',href:'/journeys'},{id:'destinations',title:'Destinations',href:'/destinations'},{id:'faq',title:'FAQs',href:'/faq'},{id:'essentials',title:'Travel Essentials',href:'/travel-essentials'},{id:'about',title:'About Us',href:'/about-us'},{id:'blogs',title:'Travel Blog',href:'/blogs'}];
const words=(s:string)=>[...new Set(s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[])].filter(x=>x.length>=3||x==='k2');
const common=new Set('the and what how for with please about tell can you want would like information help visit travel trip trips'.split(' '));
const termsFor=(s:string)=>words(s).filter(x=>!common.has(x));
function facts(k:Knowledge,query:string,detail:boolean):Record<string,unknown>{
 const stages=k.itinerary.map((x,i)=>({label:k.stageLabels?.[i]||(['climbing','expeditions'].includes(k.kind)?'Stage '+(i+1):'Day '+(i+1)),title:x.title,overnight:x.overnight,mode:x.mode,time:x.time,details:x.details.slice(0,180)}));
 const day=query.match(/\bday\s+(\d+)\b/i),last=query.match(/\blast\s+(\d+)\s+days?\b/i),first=query.match(/\bfirst\s+(\d+)\s+days?\b/i);
 const grouped=['climbing','expeditions'].includes(k.kind);
 const itinerary=!detail?[]:day&&!grouped?stages.slice(Math.max(0,Number(day[1])-1),Number(day[1])):last&&!grouped?stages.slice(-Math.min(24,Math.max(1,Number(last[1])))):stages.slice(0,first&&!grouped?Math.min(24,Number(first[1])):24);
 return {title:k.title,kind:k.kind,days:k.days||null,duration:k.duration||null,durationSource:k.durationSource,itineraryPublished:k.itineraryPublished,level:k.level,region:k.region,season:k.season,altitude:k.altitude,profileFacts:k.profile?.facts.slice(0,8),routeFacts:k.guide?.facts.slice(0,5),terrain:k.profile?.terrain,description:k.description.slice(0,360),highlights:k.highlights.slice(0,4),price:k.price||null,currency:k.currency||null,included:k.included||[],excluded:k.excluded||[],departures:k.departures?.slice(0,3),hotelVerified:k.hotelVerified,fitness:k.fitness,groupSize:k.groupSize,preparation:k.preparation.slice(0,4),itinerary,itineraryCoverage:detail?{supplied:itinerary.length,totalStages:stages.length,grouped}:undefined};
}
export async function runNativeChat(s:Settings,question:string,history:Turn[],previous:unknown,started:number){
 let catalogueOK=true;const entries=await getPublishedCatalogue().catch(()=>{catalogueOK=false;return [];});const idx=indexKnowledge(entries);
 const runner=createProviderRunner(s,process.env.INDUS_CHATBOT_BACKUP_PROVIDER_ID,{ask,reserve},started,2);
 const raw=requirements(question),explicit=namedAdventures(question,idx);
 const rawTerms=termsFor(question);
 const previousTerms=termsFor(history.filter(h=>h.role==='user').slice(-4).map(h=>h.text).join(' '));
 const hints=dedupe(idx).map(k=>({k,score:rawTerms.reduce((n,w)=>n+(words(k.title).includes(w)?6:words(k.region+' '+k.kind).includes(w)?2:0),0)+(rawTerms.some(w=>words(k.title+' '+k.region+' '+k.kind).includes(w))?previousTerms.reduce((n,w)=>n+(words(k.title+' '+k.kind).includes(w)?1:0),0):0)+(explicit.includes(k)?100:0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,12).map(({k})=>({title:k.title,kind:k.kind,region:k.region}));
 // Reuse only within this request; published catalogue/CMS revalidation remains authoritative.
 const memo=new Map<string,Promise<Lookup>>();
 let scopePromise:Promise<Record<string,PublishedFields>[]>|undefined;
 const scopes=()=>scopePromise??(scopePromise=Promise.all((['faq','destinations','about','travel','journal','footer'] as const).map(x=>readPublished(x).catch(():Record<string,PublishedFields>=>({})))));
 const build=async(query:string,prefetchOnly=false):Promise<Lookup>=>{
  const r=requirements(query);
  // Do not allow normalization to erase explicit safety restrictions or duration caps.
  const lost=(raw.noClimb&&!r.noClimb)||(raw.noCamping&&!r.noCamping)||(raw.noSteep&&!r.noSteep)||(raw.lowAltitude&&!r.lowAltitude)||(raw.easy&&!r.easy)||(raw.maxAltitude>0&&raw.maxAltitude!==r.maxAltitude)||raw.excluded.some(x=>!r.excluded.includes(x))||(raw.days>0&&raw.budgetMode&&(!r.budgetMode||r.days!==raw.days))||(raw.minDays>0&&(raw.minDays!==r.minDays||raw.maxDays!==r.maxDays));
  const found=retrieve(query,idx);
  const candidates=lost?[]:dedupe(prefetchOnly?found.exact.filter(k=>explicit.includes(k)):[...found.exact,...found.related]).slice(0,prefetchOnly?2:r.type==='compare'?4:3);
  const records:Evidence[]=candidates.map(k=>({id:id(k),card:card(k),facts:facts(k,query,r.type==='itinerary'&&!prefetchOnly),related:!found.exact.includes(k)}));
  // Keep core facts and requested details; avoid sending unrelated large route profiles.
  if(r.type!=='itinerary'&&r.type!=='compare')for(const rec of records){
   if(!/\b(?:route|terrain|altitude|elevation|difficulty|technical|climb|summit|fitness|experience|preparation|equipment)\b/i.test(query)){delete rec.facts.routeFacts;delete rec.facts.profileFacts;delete rec.facts.preparation;}
   if(r.type!=='inclusions'&&!/\b(?:include|inclusions|exclude|accommodation|transport)\b/i.test(query)){delete rec.facts.included;delete rec.facts.excluded;}
  }
  // Bound context without silently dropping a requested single-day itinerary row.
  for(const rec of records){const rows=rec.facts.itinerary;if(Array.isArray(rows)&&JSON.stringify(records).length>12000&&rows.length>1){rec.facts.itinerary=rows.map(x=>({...x,details:String(x.details||'').slice(0,60)}));}}
  for(const rec of records){const rows=rec.facts.itinerary;if(Array.isArray(rows)&&JSON.stringify(records).length>16000&&rows.length>1){rec.facts.itinerary=rows.slice(0,10);rec.facts.itineraryCoverage={supplied:10,partial:true};}}
  for(const rec of records){if(JSON.stringify(records).length>16000){delete rec.facts.profileFacts;delete rec.facts.routeFacts;delete rec.facts.highlights;delete rec.facts.preparation;}}
  const terms=termsFor(query);
  // Direct named trip facts already have authoritative catalogue evidence. Other questions may need CMS documents.
  const needDocs=!prefetchOnly&&(!found.named.length||!records.length||/\b(?:policy|permit|visa|booking|contact|office|faq|company|payment|cancellation|refund)\b/i.test(query));
  const published=needDocs?await scopes():[];
  const docs=published.flatMap(x=>Object.entries(x)).filter(([,x])=>x.visible!==false).flatMap(([key,x])=>{const heading=[x.title,x.question].filter(y=>typeof y==='string').join(' ');const body=[x.answer,x.description,x.content,x.email,x.phone].filter(y=>typeof y==='string').join(' ').slice(0,24000);const chunks=body.match(/[\s\S]{1,750}/g)||[''];return chunks.map((text,i)=>({key:key+'#'+i,text:(heading+' '+text).slice(0,1050)}));}).map(x=>({...x,score:terms.filter(t=>x.text.toLowerCase().includes(t)).length})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(({key,text})=>({key,text}));
  const pageDocs=needDocs?await searchPublicSite(query):[];
  const catalogueSummary=catalogueOK&&/\b(?:how many|number of|total number|count of)\b/i.test(query)?[{key:'published-catalogue-count',text:(()=>{const unique=dedupe(idx);const counts=['trekking','climbing','expeditions','journeys'].map(kind=>kind+': '+unique.filter(k=>k.kind===kind).length).join('; ');return 'Distinct published adventure identities: '+unique.length+' ('+counts+'). Exact eligible search results: '+dedupe(found.exact).length+'. Related alternatives: '+dedupe(found.related).length+'.';})()}]:[];
  const pageNav=pageDocs.map(x=>({id:'public-page:'+x.path,title:x.title.slice(0,120),href:x.path}));
  const training=prefetchOnly?[]:s.training.filter(t=>terms.some(w=>t.question.toLowerCase().includes(w))).slice(0,1).map(t=>({approvedQuestion:t.question,approvedAnswer:t.answer.slice(0,800)}));
  const constraints={type:r.type,days:r.days,minDays:r.minDays,maxDays:r.maxDays,category:r.category,easy:r.easy,noClimb:r.noClimb,noCamping:r.noCamping,noSteep:r.noSteep,lowAltitude:r.lowAltitude,maxAltitude:r.maxAltitude,hotelOnly:r.hotelOnly,excluded:r.excluded,travelSeason:r.travelSeason,budgetMode:r.budgetMode,strictUnder:r.strictUnder,greater:r.greater};
  return {records,docs:[...docs,...pageDocs,...training,...catalogueSummary],constraints,notes:lost?'The search rewrite omitted a safety constraint. Ask for clarification; do not recommend adventures.':!catalogueOK?'Public catalogue retrieval failed. Do not claim that no such trip exists.':r.type==='budget'?'Price basis is not stored. Do not infer affordability, totals or conversions.':'Only listed eligible records may be recommended. The supplied records are a limited search result, not the full catalogue. Partial itinerary evidence is not a complete schedule or confirmed booking.',navigation:[...nav,...pageNav]};
 };
 const lookup=(query:string)=>{const key=query.trim().toLowerCase();const cached=memo.get(key);if(cached)return cached;const pending=build(query);memo.set(key,pending);return pending;};
 // Prefetch only explicitly named, eligible, direct records. Ambiguous or complex
 // requests still let the model select a focused lookup; no AI is used for prefetch.
 const pre=explicit.length&&explicit.length<=2&&raw.type!=='itinerary'&&raw.type!=='recommend'&&raw.type!=='compare'&&!raw.noClimb&&!raw.noCamping&&!raw.noSteep&&!raw.lowAltitude&&!raw.easy&&!raw.excluded.length?await build(question,true):undefined;
 const result=await converse(question,history,previous,{
  run:(prompt,input,tokens)=>{console.info('[INDUS chatbot native] request size:',prompt.length+input.length,'characters; max output tokens:',tokens);return runner.run(prompt,input,tokens);},tokens:s.tokens,style:s.instructions,clean,restricted,named:text=>[...new Set(namedAdventures(text,idx).map(id))],log:reason=>console.warn('[INDUS chatbot native]',reason),
  catalogue:hints,prefetch:pre?.records.length?pre:undefined,lookup
 });
 console.info('[INDUS chatbot native] provider attempts:',runner.calls(),'; engine:',result.engine);
 return {...result,elapsedMs:Date.now()-started};
}
