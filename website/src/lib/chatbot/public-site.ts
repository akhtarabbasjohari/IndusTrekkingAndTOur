import 'server-only';
import {readFile,stat} from 'node:fs/promises';
import {homedir} from 'node:os';
import {join} from 'node:path';
// Optional local-development snapshot. Live published CMS remains authoritative.
// Never use a workstation's snapshot in a production process.
type Page={path:string;title:string;text:string};
type Snapshot={version:number;generatedAt:number;pages:Page[]};
const staticPages=new Set(['/','/about-us','/contact','/faq','/travel-essentials','/privacy-policy','/terms-and-conditions','/sitemap','/trekking','/climbing','/expeditions','/journeys','/journeys/custom','/destinations','/destinations/compare','/blogs']);
const allowed=(path:string)=>!/(?:^|\/)(?:preview|admin|api|private|account|login|auth|dashboard)(?:\/|$)/i.test(path)&&(staticPages.has(path)||/^\/(?:trekking|climbing|expeditions|journeys|blogs)\/[a-z0-9-]+$/.test(path)&&!path.endsWith('/preview')||/^\/destinations\/[a-z0-9-]+\/[a-z0-9-]+$/.test(path));
const adventure=(path:string)=>/^\/(?:trekking|climbing|expeditions|journeys)\/[a-z0-9-]+$/.test(path)&&path!=='/journeys/custom';
const filename=()=>join(homedir(),'.indus-private','chatbot','public-site-v7.json');
const maxAge=24*60*60*1000;
let cached:{mtime:number;value:Snapshot}|undefined;
async function readSnapshot():Promise<Snapshot|undefined>{
 if(process.env.NODE_ENV==='production')return undefined;
 try{
  const meta=await stat(filename());if(meta.size>8_000_000)return undefined;
  if(!cached||cached.mtime!==meta.mtimeMs){
   const value=JSON.parse(await readFile(filename(),'utf8')) as Snapshot;
   if(value.version!==1||!Number.isFinite(value.generatedAt)||!Array.isArray(value.pages)||value.pages.length>250)return undefined;
   if(value.pages.some(p=>!p||typeof p.path!=='string'||!allowed(p.path)||typeof p.title!=='string'||p.title.length>240||typeof p.text!=='string'||p.text.length>24000))return undefined;
   cached={mtime:meta.mtimeMs,value};
  }
  const value=cached.value;
  if(Date.now()-value.generatedAt>maxAge||value.generatedAt>Date.now()+60000)return undefined;
  return value;
 }catch{return undefined;}
}
const tokens=(s:string)=>[...new Set(s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[])].filter(x=>x.length>=3&&!['the','and','for','what','how','about','your','with','from','this','that','can','would','could','please','tell','need','information','want','know','indus','trekking','tour','travel','company'].includes(x));
export async function searchPublicSite(query:string){
 const snapshot=await readSnapshot();const terms=tokens(query);
 if(!snapshot||!terms.length)return [];
 const results=snapshot.pages.filter(p=>!adventure(p.path)).flatMap(p=>{
  // Rank small page chunks; the index is never sent wholesale to the provider.
  const parts=p.text.match(/[\s\S]{1,850}/g)||[];
  const heading=(p.title+' '+p.path.replace(/[-/]/g,' ')).toLowerCase();
  return parts.map((text,i)=>({path:p.path,title:p.title,text,key:'public-page:'+p.path+'#'+i,score:terms.reduce((n,w)=>n+(heading.includes(w)?4:0)+(text.toLowerCase().includes(w)?1:0),0)}));
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
 const used=new Set<string>();return results.filter(x=>{if(used.has(x.path))return false;used.add(x.path);return true;}).slice(0,2).map(({score,...x})=>({...x,source:'Local rendered public page snapshot',indexedAt:new Date(snapshot.generatedAt).toISOString()}));
}
