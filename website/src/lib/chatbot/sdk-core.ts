// Pure, reusable controls. No conversational answer templates or provider dependency.
export type Turn={role:string;text:string};
export type State={language:string;locked:boolean;memory:string;languageInstruction?:string};
export type Card={slug:string;kind:string;title:string;region:string;href:string};
export type RecordFact={id:string;card:Card;facts:Record<string,unknown>;related:boolean};
export type Source={key:string;text:string;path?:string;title?:string};
export type KnowledgeResult={records:RecordFact[];docs:Source[];notes:string;constraints:unknown;listing?:boolean; itinerary?:boolean; displayItinerary?:boolean; exactDetails?:boolean; detailFields?:string[]};
export const redact=(s:string)=>s.replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi,'[email removed]').replace(/(?:\+?\d[\d ()-]{7,}\d)/g,'[number removed]');
const obj=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
// Explicit language requests are preference metadata, not hardcoded replies.
const languageNames=new Set(['roman urdu','roman hindi','simplified chinese','traditional chinese','mandarin','cantonese','farsi','punjabi','english','urdu','pashto']);
// Names are preference metadata. Use the platform's language names instead of a response dictionary.
try{
 const english=new Intl.DisplayNames(['en'],{type:'language',fallback:'none'});
 for(let i=97;i<=122;i++)for(let j=97;j<=122;j++){
  const code=String.fromCharCode(i,j),name=english.of(code);
  if(name){languageNames.add(name.toLowerCase());try{const native=new Intl.DisplayNames([code],{type:'language',fallback:'none'}).of(code);if(native)languageNames.add(native.toLowerCase());}catch{}}
 }
}catch{}
const languageRequest=(s:string)=>{
 const value=s.trim().replace(/[.!?]+$/,'');
 if(value.length>160)return '';
 const normalized=value.toLowerCase().replace(/\s+/g,' ');
 const command=/\b(?:reply|respond|answer|speak|talk|write|tell|explain|continue|switch|translate|baat|bat|jawab|batao|likho)\b/i.test(normalized);
 for(const name of languageNames){
  if(normalized===name+' please'||normalized==='please '+name)return redact(value).slice(0,160);
  const ending=['in '+name,'into '+name,'to '+name,name+' mein',name+' main',name+' ma',name+' me',name+' mai'];
  if(command&&ending.some(x=>normalized===x||normalized.endsWith(' '+x)||normalized.endsWith(' '+x+' please')))return redact(value).slice(0,160);
 }
 return '';
};
export function stateFor(question:string,history:Turn[],previous:unknown):State{
 const p=obj(previous)?previous:{};
 const old=typeof p.languageInstruction==='string'?languageRequest(p.languageInstruction):'';
 const latest=languageRequest(question)||old||history.filter(h=>h.role==='user').map(h=>languageRequest(h.text)).filter(Boolean).pop()||'';
 const legacy=typeof p.language==='string'&&/^[a-z]{2,3}(?:-[a-zA-Z]{2,8}){0,3}$/.test(p.language)?p.language:'';
 return {language:latest?'':p.locked===true&&legacy?legacy:'en',locked:!!latest||p.locked===true&&!!legacy,memory:typeof p.memory==='string'?redact(p.memory).slice(0,500):'',languageInstruction:latest||undefined};
}
export function compactHistory(history:Turn[]){return history.slice(-12).filter(h=>h.role==='user'||h.role==='assistant'&&!/temporarily (?:busy|unavailable)|could not complete (?:a verified|this) (?:AI )?(?:answer|response)|AI provider has temporarily reached|website has reached its configured AI|AI service could not complete/i.test(h.text)).map(h=>({role:h.role,text:redact(h.text).slice(0,h.role==='user'?600:500)}));}
// The interface renders plain text, not HTML. Decode entities then remove markup.
export function decodeEntities(value:string){
 const known:Record<string,string>={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
 return value.replace(/&(?:#(x[0-9a-f]+|[0-9]+)|([a-z]+));/gi,(all,num,name)=>{
  if(name)return known[name.toLowerCase()]??all;
  const n=num[0].toLowerCase()==='x'?parseInt(num.slice(1),16):Number(num);
  return Number.isInteger(n)&&n>=32&&n<=0x10ffff&&!(n>=0xd800&&n<=0xdfff)?String.fromCodePoint(n):all;
 });
}
export function cleanText(s:string){
 let t=decodeEntities(decodeEntities(s)).replace(/<(think|analysis|reasoning)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'').trim();
 t=t.replace(/<(?:think|analysis|reasoning)\b[^>]*>[\s\S]*$/i,'').trim();
 if(!t)return '';
 // A legacy answer envelope is optional, not required. Never expose tool plans.
 const candidate=t.replace(/^```(?:json)?\s*|\s*```$/g,'');
 if(/^\{\s*"(?:answer|text|response|message|query|tool|kind)"\s*:/.test(candidate)){try{const value=JSON.parse(candidate);if(!obj(value)||'query' in value||'tool' in value||'kind' in value&&!['answer','conversation','clarify','grounded'].includes(String(value.kind)))return '';const answer=[value.answer,value.text,value.response,value.message].find(v=>typeof v==='string'&&v.trim());if(typeof answer!=='string')return '';t=answer;}catch{const partial=candidate.match(/^\{\s*"(?:answer|text|response|message)"\s*:\s*"([^"\\]*)$/);if(!partial)return '';t=partial[1];}}
 t=t.replace(/\\(?=\s*$)/gm,'').replace(/\\([|>])/g,'$1');
 // Convert Markdown tables into plain-text rows, supported by the existing chat UI.
 t=t.split(/\r?\n/).map(line=>{if(/^\s*\|.*\|\s*$/.test(line)){const cells=line.trim().slice(1,-1).split('|').map(x=>x.trim());if(cells.every(x=>/^:?-+:?$/.test(x)))return '';return cells.filter(Boolean).join(' | ');}return line;}).join('\n');
 return t.replace(/```(?:[a-z]+)?\s*/gi,'').replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/gi,'$1').replace(/https?:\/\/[^\s<>]+/gi,'').replace(/<[^>]*>/g,'').replace(/\*\*|__|(?<!\w)\*([^*\n]+)\*/g,(_,inner)=>inner||'').replace(/^\s*#{1,6}\s+/gm,'').replace(/^\s*\\?[-*]\s+/gm,'\u2022 ').replace(/^\s*(?:Roman Urdu|English|French|German|Spanish):\s*/i,'').replace(/\\([*_#-])/g,'$1').replace(/(?<!\w)[*]+|[*]+(?!\w)/g,'').trim();
}
const normalize=(v:string)=>v.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function mentions(text:string,records:RecordFact[]){const t=' '+normalize(text)+' ';return records.filter(r=>t.includes(' '+normalize(r.card.title)+' '));}
export function publicPath(path:string){return !/(?:^|\/)(?:api|admin|preview|private|account|auth|login|dashboard)(?:\/|$)/i.test(path)&&(/^\/$|^\/(?:about-us|contact|faq|travel-essentials|privacy-policy|terms-and-conditions|sitemap|trekking|climbing|expeditions|journeys|destinations|blogs)(?:\/[a-z0-9-]+){0,2}$/).test(path);}
export function safeCards(records:RecordFact[]){const map=new Map<string,Card>();for(const r of records)if(publicPath(r.card.href)&&!map.has(r.id))map.set(r.id,r.card);return [...map.values()];}
const duration=/\b(\d{1,3})\s*[-\s]?\s*(?:days?|din|tage|jours|dias|d\u00edas)\b/giu;
const money=/(?:[$\u20ac\u00a3]|\b(?:USD|EUR|GBP|PKR)\s*)\s*(\d[\d,.]*)|\b(\d[\d,.]*)\s*(?:USD|EUR|GBP|PKR|dollars?|euros?|rupees?)\b/gi;
const amount=(s:string)=>s.replace(/,/g,'').replace(/\.$/,'');
// Targeted checks. Do not reject ordinary numbers, punctuation, or missing optional cards.
// These checks are guardrails, not a claim of complete semantic fact verification.
export function checkText(text:string,records:RecordFact[],docs:Source[],state:State){
 if(!text)return 'empty answer';
 if(/\b(?:completely safe|100% safe|guaranteed (?:summit|success|safe)|no risk)\b/i.test(text))return 'unsafe guarantee';
 const roman=state.language.toLowerCase()==='ur-latn'||/roman\s+urdu/i.test(state.languageInstruction||'');
 if(roman&&/[\u0600-\u06ff\u0900-\u097f]/u.test(text))return 'wrong script';
 const named=mentions(text,records);
 if(!records.length&&!docs.length&&/\b(?:our|we offer|we provide|we charge|published itinerary)\b[^.!?\n]{0,100}\b\d+\s*(?:days?|din|hours?|meters?|metres)\b/i.test(text))return 'company claim without evidence';
 for(const sentence of text.split(/\n|(?<=[.!?])\s+/)){
  const scoped=mentions(sentence,records);const candidates=scoped.length?scoped:named.length===1?named:records.length===1?records:[];
  const nums=[...sentence.matchAll(duration)].map(m=>Number(m[1]));
  if(nums.length===1&&candidates.length===1&&(/\b(?:duration|lasts?|takes?|dauert|duraci[o\u00f3]n|muddat)\b/i.test(sentence)||scoped.length>0&&/\b(?:is|has|of|ka|ki|hai)\b/i.test(sentence)||/^\s*\d+\s*(?:days?|din|tage|jours|dias|d\u00edas)[.!?]?\s*$/i.test(sentence))&&! /\b(?:day\s+\d|first|last|extra|walking|travel days|acclimatization|shorter|longer|at least|minimum|maximum|available|have|want|prefer)\b/i.test(sentence)){
   const days=Number(candidates[0].facts.days);if(days&&nums[0]!==days)return 'duration mismatch';
  }
  for(const m of sentence.matchAll(money)){
   const wanted=amount(m[1]||m[2]);
   const prices=candidates.length?candidates:records;
   const verified=prices.some(r=>r.facts.price!=null&&[...String(r.facts.price).matchAll(/\d[\d,.]*/g)].some(n=>amount(n[0])===wanted));
   if(!verified)return 'unverified price';
  }
 }
 // No arbitrary numeric comparison against unrelated documents.
 return '';
}
export function boundedEvidence(data:KnowledgeResult,max=8000){
 const records=data.records.map(r=>({id:r.id,...r.facts,related:r.related}));
 const docs=data.docs.map(d=>({key:d.key,text:d.text,path:d.path,title:d.title}));
 const base={records,docs,notes:data.notes.slice(0,700),constraints:data.constraints};
 const size=()=>JSON.stringify(base).length;
 // Reduce verbose optional fields before dropping an entire relevant source.
 for(const r of records){const x=r as Record<string,unknown>;if(size()>max){delete x.profileFacts;delete x.routeFacts;delete x.preparation;if(typeof x.description==='string')x.description=x.description.slice(0,180);}}
 for(const r of records){const x=r as Record<string,unknown>;if(size()>max&&Array.isArray(x.itinerary)){const total=x.itinerary.length;x.itinerary=x.itinerary.slice(0,8).map(v=>obj(v)?{...v,details:typeof v.details==='string'?v.details.slice(0,100):v.details}:v);x.itineraryCoverage={supplied:(x.itinerary as unknown[]).length,total,partial:true};}}
 while(size()>max&&(records.length>1||docs.length>1)){
  if(records.length>1&&(docs.length<=1||JSON.stringify(records).length>JSON.stringify(docs).length*1.5))records.pop();else docs.pop();
 }
 if(size()>max&&docs.length)docs[0]={...docs[0],text:docs[0].text.slice(0,350)};
 if(size()>max&&records.length){const x=records[0] as Record<string,unknown>;for(const key of ['itinerary','relevantStages','description','highlights','included','excluded','departures','fitness','groupSize','terrain'])delete x[key];}
 if(size()>max&&docs.length)docs.pop();
 if(size()>max&&records.length)records.pop();
 if(size()>max)return {records:[],docs:[],notes:'Public evidence was too large for this request.',constraints:{}};
 return base;
}

// Public search ranking is deliberately independent of the conversational language.
// Approximate matches are evidence candidates, never assertions of user intent.
const searchStop=new Set('the a an and or to for of in on is are it this that what how why who when where can could would should please tell me my i you your we our want like go going visit trip travel information help about with from days day duration many much long price cost time details'.split(' '));
export function searchWords(value:string){return [...new Set(value.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[])].filter(w=>(w.length>=3||/^[a-z]\d$/i.test(w))&&!searchStop.has(w));}
function near(a:string,b:string){
 if(a===b)return 1;
 if(a.length<4||b.length<4||Math.abs(a.length-b.length)>1)return 0;
 if(a.length===b.length&&a.length>=4){const diff:number[]=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])diff.push(i);if(diff.length===2&&diff[1]===diff[0]+1&&a[diff[0]]===b[diff[1]]&&a[diff[1]]===b[diff[0]])return 0.8;}
 let i=0,j=0,errors=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++errors>1)return 0;if(a.length>=b.length)i++;if(b.length>=a.length)j++;}return errors+(a.length-i)+(b.length-j)<=1?0.75:0;
}
export function relevance(query:string,title:string,region:string,body:string){
 const terms=searchWords(query),heads=searchWords(title),regions=searchWords(region),contents=searchWords(body);
 return terms.reduce((sum,w)=>sum+Math.max(0,...heads.map(x=>near(w,x)*12),...regions.map(x=>near(w,x)*5),...(contents.includes(w)?[2]:[])),0);
}
// Prefer exact public facts when the model's prose contains a conflicting company
// claim. Never discard an entire answer merely for script, formatting, or length.
export function repairPublishedClaims(text:string,records:RecordFact[]){
 if(!records.length)return {text,removed:0};
 let removed=0;
 const parts=text.match(/[^\n.!?]+(?:[.!?]+(?=\s|$)|(?=\n|$))|[^\n]+/g)||[text];
 // Preserve original paragraphs when no verified contradiction is found.
 const invalid=parts.filter(part=>{
  const named=mentions(part,records);if(named.length!==1)return false;
  const reason=checkText(part,named,[],{language:'',locked:false,memory:''});
  return reason==='duration mismatch'||reason==='unverified price'||reason==='unsafe guarantee';
 });
 let output=text;
 for(const part of invalid){if(part.trim()){output=output.replace(part,'');removed++;}}
 return {text:output.replace(/\n[ \t]*\n[ \t]*\n/g,'\n\n').trim(),removed};
}

// Generic catalogue browsing across every published adventure category.
export const listRequest=(q:string)=>/\b(?:list|show|display|browse|all|every|options|available|what (?:do you|you) (?:offer|have)|which (?:trips|treks|tours|expeditions|climbs))\b/i.test(q);
export function catalogueCategories(q:string){
 const words=q.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
 const groups:Record<string,string[]>={climbing:['climbing','climb','climbs'],trekking:['trekking','trek','treks'],expeditions:['expedition','expeditions'],journeys:['tour','tours','journey','journeys','sightseeing']};
 return Object.keys(groups).filter(k=>words.some(w=>groups[k].some(alias=>w===alias||(w.length>=5&&alias.length>=5&&near(w,alias)>0)))); 
}
export function categoryOnly(q:string,category:string|undefined){
 if(!category)return false;
 const generic=new Set('i we me us my our you your want need would like to go going do have has can could please tell about for the a an of in on and or so all every any some list down show display browse available options packages package adventures adventure trip trips what which offer offers provide provide me with interested interest related real official current currently published there are is climbing climb climbs trekking trek treks expedition expeditions journey journeys tour tours sightseeing cultural'.split(' '));
 const words=q.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
 return words.every(w=>generic.has(w)||catalogueCategories(w).length>0);
}
export function listingEvidence(data:KnowledgeResult){
 return {records:data.records.map(r=>({id:r.id,title:r.card.title,kind:r.card.kind,region:r.facts.region,days:r.facts.days,duration:r.facts.duration,durationSource:r.facts.durationSource,level:r.facts.level})),docs:data.docs.slice(0,2).map(d=>({...d,text:d.text.slice(0,500)})),notes:'Published matching catalogue contains '+data.records.length+' distinct records. All matching cards are displayed separately. Summarize briefly, do not invent records or repeat all card details unless requested.',constraints:{},listing:true};
}

// Normalize category spelling only, not destination names or arbitrary user text.
export function normalizeCategories(q:string){return q.replace(/[\p{L}]+/gu,w=>{if(/^(?:climbing|climb|climbs|trekking|trek|treks|expedition|expeditions|tour|tours|journey|journeys|sightseeing)$/i.test(w))return w;const kinds=catalogueCategories(w);return kinds.length===1?kinds[0]:w;});}
export function itineraryEvidence(data:KnowledgeResult){
 return {records:data.records.map(r=>({id:r.id,title:r.card.title,kind:r.card.kind,duration:r.facts.duration,durationSource:r.facts.durationSource,itinerary:data.displayItinerary&&Array.isArray(r.facts.itinerary)?r.facts.itinerary.map(x=>obj(x)?{label:x.label,title:x.title,overnight:x.overnight}:x):r.facts.itinerary,itineraryCoverage:r.facts.itineraryCoverage})),docs:[],notes:'Published itinerary stages, not confirmed departure. Use the requested stages only. The complete published schedule can be displayed separately.',constraints:data.constraints};
}
export function formatPublishedItinerary(data:KnowledgeResult){
 return data.records.map(r=>{const stages=Array.isArray(r.facts.itinerary)?r.facts.itinerary:[];if(!stages.length)return '';return [r.card.title,typeof r.facts.duration==='string'?r.facts.duration:'',...stages.map(x=>{if(!obj(x))return '';return [String(x.label||''),String(x.title||'')].filter(Boolean).join(' - ')+[x.details,x.overnight?'Overnight: '+x.overnight:'',x.mode?'Travel: '+x.mode:'',x.time?'Time: '+x.time:''].filter(Boolean).map(v=>'\n'+String(v)).join('');})].filter(Boolean).join('\n\n');}).filter(Boolean).join('\n\n');
}

export function scheduleRequested(q:string){return /\b(?:itinerary|day.by.day|schedule|first \d+ days?|last \d+ days?)\b/i.test(q)&&!/\b(?:why|how (?:long|far|high|difficult)|what happens|compare|difference|custom|suggest|recommend|change|modify)\b/i.test(q);}

// Field-level detail retrieval keeps all explicitly selected records, including
// comparison targets. The model can ask for a field rather than lose it to summary compression.
export const detailFieldNames=['duration','level','region','season','altitude','terrain','description','highlights','price','currency','included','excluded','departures','hotelVerified','fitness','groupSize','preparation','profileFacts','routeFacts','relevantStages'] as const;
export function detailEvidence(data:KnowledgeResult){
 const fields=(data.detailFields?.length?data.detailFields:['description','highlights','duration','level','region','season','altitude','terrain','fitness','price','currency','included','excluded']).filter(k=>(detailFieldNames as readonly string[]).includes(k));
 return {records:data.records.map(r=>({id:r.id,title:r.card.title,kind:r.card.kind,days:r.facts.days,duration:r.facts.duration,durationSource:r.facts.durationSource,...Object.fromEntries(fields.filter(k=>r.facts[k]!==undefined).map(k=>[k,r.facts[k]]))})),docs:data.docs.slice(0,3).map(d=>({...d,text:d.text.slice(0,1100)})),notes:'Exact selected published records. The fields supplied answer the current lookup; omitted fields can be requested separately. Unknown facts are not confirmed.',constraints:data.constraints};
}
