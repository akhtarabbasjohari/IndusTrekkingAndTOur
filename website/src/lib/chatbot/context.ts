import {normalizeMessage,conversationReply} from './conversation';
import {intent,requirements,restricted,languageHint} from './normal';
export type Turn={role:string;text:string};
export type Session={topic:string;follow:boolean;query:string;language:string;preferences:{days:number;minDays:number;maxDays:number;excluded:string[];noCamping:boolean;noClimb:boolean;easy:boolean;noSteep:boolean;hotelOnly:boolean;maxAltitude:number;season:string;category:string|null;group:string|null;budget:string|null}};
const continuation=/^(?:(?:base camp|gondogoro la|summit|itinerary|duration|difficulty|price|cost|how much|how long|is it difficult)[?!. ]*$|actually\b|instead\b|also\b|and\b|what about\b|how about\b|tell me more\b|which (?:one|of those)\b|compare (?:them|the first|these|those)\b|recommend (?:the )?(?:best |top )?(?:two|three|four|\d+) (?:packages|trips|options) for (?:us|me)\b|how long (?:is|does) (?:it|that)\b|how much (?:is|does) (?:it|that)\b|(?:explain|translate) (?:it|this|that|the first|your last|the second)\b|(?:remove|exclude|skip)\b|(?:we|i) (?:have (?:only )?\d+\s*(?:days?|weeks?)|prefer|are planning|are travelling with|are \d+ (?:people|travellers|travelers)|are travelling|are traveling)\b|(?:for|in|with)\b|\d+\s*(?:days?|weeks?)\b)/i;
const independent=/\b(?:budget|afford|price|cost|how much)\b|[$€£]\s*\d/i;
const durationPattern=/\b(?:\d{1,3}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen)\s*[- ]?\s*(?:days?|weeks?)\b/gi;
export function buildSession(q:string,history:Turn[]):Session{
 q=normalizeMessage(q);const users=history.filter(x=>x.role==='user'&&!restricted(x.text)&&!conversationReply(x.text)).map(x=>normalizeMessage(x.text)).filter(Boolean);
 const previous:string[]=[];
 for(let i=users.length-1;i>=0;i--){previous.unshift(users[i]);if(!continuation.test(users[i])||previous.length>=6)break;}
 const follow=previous.length>0&&continuation.test(q)&&(!independent.test(q)||/^(price|cost|how much)[?!. ]*$/i.test(q)||/^how much (?:is|does) (?:it|that)\b/i.test(q))&&!/^explain (?:the )?(?:first|last) \w+ days? of\b/i.test(q);
 let topic=follow?previous.join(' ').slice(-1200):'';
 // A correction replaces the old value instead of searching for both values.
 if(follow&&requirements(q).days&&intent(q)!=='itinerary')topic=topic.replace(durationPattern,'');
 if(follow&&requirements(q).travelSeason)topic=topic.replace(/\b(?:january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|autumn|winter)\b/gi,'');
 // Do not carry prior named comparisons or itineraries into fresh requests.
 if(follow&&/^(remove|exclude|skip)\b/i.test(q)&&['compare','itinerary','inclusions','price','duration','budget'].includes(intent(topic)))topic='';
 const query=(topic?topic+' '+q:q).trim();const r=requirements(query);
 return {topic,follow,query,language:languageHint(q)|| (follow?languageHint(previous[previous.length-1]||''):'')||'English',preferences:{days:r.days,minDays:r.minDays,maxDays:r.maxDays,excluded:r.excluded,noCamping:r.noCamping,noClimb:r.noClimb,easy:r.easy,noSteep:r.noSteep,hotelOnly:r.hotelOnly,maxAltitude:r.maxAltitude,season:r.travelSeason,category:r.category||null,group:query.match(/\b(?:family|parents|children|kids|solo|couple|(?:\d+|two|three|four|five) (?:people|travellers|travelers|adults))\b/i)?.[0]||null,budget:query.match(/[$€£]\s*\d[\d,.]*|\b\d[\d,.]*\s*(?:USD|EUR|GBP|PKR|dollars?|euros?)\b/i)?.[0]||null}};
}
// Independent requests use only their own intent. Explicit current restrictions are never lost in rewriting.
export function acceptsRewrite(original:string,candidate:string){
 if(!candidate.trim()||candidate.length>500||restricted(candidate))return false;
 const a=requirements(original),b=requirements(candidate);
 return (!a.category||a.category===b.category)&&(!a.easy||b.easy)&&(!a.noClimb||b.noClimb)&&(!a.noCamping||b.noCamping)&&(!a.noSteep||b.noSteep)&&(!a.lowAltitude||b.lowAltitude)&&(!a.maxAltitude||a.maxAltitude===b.maxAltitude)&&(!a.hotelOnly||b.hotelOnly)&&(!a.travelSeason||a.travelSeason===b.travelSeason)&&(!a.minDays||(a.minDays===b.minDays&&a.maxDays===b.maxDays))&&(!a.greater||b.greater)&&(!a.strictUnder||b.strictUnder)&&a.excluded.every(x=>b.excluded.includes(x))&&(!a.days||a.days===b.days)&&(!['budget','itinerary','inclusions','compare','duration','price','altitude'].includes(a.type)||a.type===b.type);
}
