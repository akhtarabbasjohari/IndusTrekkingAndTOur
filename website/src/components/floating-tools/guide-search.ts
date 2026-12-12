import { adventures, categoryPaths, type Adventure } from '@/content/indus-adventures';
export type GuideMatch = Pick<Adventure,'slug'|'kind'|'title'|'region'> & {href:string};
export type GuideMessage = {role:'assistant'|'user'; text:string; matches?:GuideMatch[]};
function matchesFor(raw:string): Adventure[] {
  const query=raw.trim().toLowerCase();
  const terms=query.replace(/[^\p{L}\p{N}]+/gu,' ').split(/\s+/).filter(t=>t.length>2 && !['the','and','for','what','about','tell','trip','tour','trek','want','your','with','please','have','from','best'].includes(t));
  if(!terms.length)return [];
  const ranked=adventures.map(a=>{
    const title=a.title.toLowerCase(); const slug=a.slug.replace(/-/g,' ');
    const full=(a.title+' '+a.region+' '+a.subtitle+' '+a.highlights.join(' ')+' '+a.kind).toLowerCase();
    const points=terms.reduce((s,t)=>s+(title.includes(t)?8:0)+(slug.includes(t)?5:0)+(full.includes(t)?2:0),0);
    return { a, points };
  }).filter(x=>x.points>0).sort((a,b)=>b.points-a.points);
  return ranked.slice(0,4).map(x=>x.a);
}
export function siteReply(value:string):GuideMessage {
  const q=value.toLowerCase(); const matches=matchesFor(value).map(a=>({slug:a.slug,kind:a.kind,title:a.title,region:a.region,href:`/destinations${categoryPaths[a.kind]}/${a.slug}`}));
  if(matches.length){
    return {role:'assistant', text:'Here are the closest matches from our adventure pages. Each page has an overview, indicative journey stages and preparation notes. Dates, pricing and services require a confirmed quotation.', matches};
  }
  if(/visa|permit|insurance|packing|weather|altitude|safety/.test(q))return {role:'assistant',text:'Our Travel Essentials page covers preparation, permits, altitude and practical travel considerations. Requirements vary by nationality and route; please confirm the latest details with our team.'};
  if(/price|cost|book|availability|departure|refund|deposit|payment/.test(q))return {role:'assistant',text:'Prices, availability, deposits and booking arrangements are not confirmed here. Use Plan Your Trip or contact our team to request a written proposal.'};
  return {role:'assistant',text:'I can search the adventures described on this website. Try â€œK2 Base Campâ€, â€œHunzaâ€, â€œFairy Meadowsâ€, â€œclimbingâ€, â€œexpeditionsâ€ or â€œvisaâ€. For anything else, our team can help through the Contact page.'};
}

