import 'server-only';
import {mkdir,readFile,writeFile,rename,unlink,open} from 'node:fs/promises';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {randomBytes} from 'node:crypto';
const dir=()=>join(process.env.INDUS_CHATBOT_PRIVATE_DIR||join(homedir(),'.indus-private'),'chatbot');
const blank=()=>({requests:0,errors:0,rateLimited:0,input:0,output:0,total:0,cached:0,reported:0,cachedReported:0});
type Counts=ReturnType<typeof blank>;
type Last={at:string;model:string;status:number;retryAfter:string|null;remainingRequests:number|null;remainingTokens:number|null;cooldownUntil:number};
type Metrics={date:string;monthDate:string;day:Counts;month:Counts;last:Last|null;since:string|null};
const empty=(now=new Date().toISOString()):Metrics=>({date:now.slice(0,10),monthDate:now.slice(0,7),day:blank(),month:blank(),last:null,since:null});
export async function readMetrics():Promise<Metrics>{const now=new Date().toISOString(),fresh=empty(now);try{const m=JSON.parse(await readFile(join(dir(),'groq-metrics-v1.json'),'utf8')) as Metrics;return {...fresh,since:m.since,last:m.last,day:m.date===fresh.date?m.day:fresh.day,month:m.monthDate===fresh.monthDate?m.month:fresh.month};}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')return fresh;throw e;}}
const number=(x:unknown)=>typeof x==='number'&&Number.isSafeInteger(x)&&x>=0?x:null;
export async function recordMetrics(event:{model:string;status:number;failed:boolean;usage?:{prompt_tokens?:unknown;completion_tokens?:unknown;total_tokens?:unknown;prompt_tokens_details?:{cached_tokens?:unknown}};headers?:Headers;cooldownUntil:number}){
 const folder=dir();await mkdir(folder,{recursive:true,mode:0o700});const lock=join(folder,'groq-metrics-v1.lock');let handle:Awaited<ReturnType<typeof open>>|undefined;
 for(let i=0;i<5;i++){try{handle=await open(lock,'wx',0o600);break;}catch(e){if((e as NodeJS.ErrnoException).code!=='EEXIST')throw e;await new Promise(r=>setTimeout(r,15));}}
 if(!handle)throw Error('Metrics lock busy');const tmp=join(folder,'groq-metrics-'+randomBytes(8).toString('hex')+'.tmp');
 try{const m=await readMetrics(),now=new Date().toISOString(),u=event.usage;const input=number(u?.prompt_tokens),output=number(u?.completion_tokens),total=number(u?.total_tokens),cached=number(u?.prompt_tokens_details?.cached_tokens);
 for(const c of [m.day,m.month]){c.requests++;if(event.failed)c.errors++;if(event.status===429)c.rateLimited++;if(input!==null&&output!==null){c.reported++;c.input+=input;c.output+=output;c.total+=total??input+output;}if(cached!==null){c.cachedReported++;c.cached+=cached;}}
 const h=(key:string)=>{const v=event.headers?.get(key);return v&&/^\d+$/.test(v)?number(Number(v)):null;};
 m.since=m.since||now;m.last={at:now,model:event.model,status:event.status,retryAfter:event.headers?.get('retry-after')?.slice(0,80)||null,remainingRequests:h('x-ratelimit-remaining-requests'),remainingTokens:h('x-ratelimit-remaining-tokens'),cooldownUntil:event.cooldownUntil};
 await writeFile(tmp,JSON.stringify(m),{mode:0o600,flag:'wx'});await rename(tmp,join(folder,'groq-metrics-v1.json'));
 }finally{await unlink(tmp).catch(()=>{});await handle.close();await unlink(lock);}
}
