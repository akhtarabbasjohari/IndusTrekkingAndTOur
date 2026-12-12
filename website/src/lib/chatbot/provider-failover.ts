import type { Provider, Settings } from './private';
import {blockedUntil,markRateLimited} from './rate-limit';
type Dependencies={reserve:(s:Settings)=>Promise<boolean>;ask:(p:Provider,prompt:string,question:string,tokens:number)=>Promise<string>;now?:()=>number};
// Only the administrator's active provider and explicitly opted-in backup are used.
export function createProviderRunner(settings:Settings,backupId:string|undefined,deps:Dependencies,started:number,maxCalls=3){
 const primary=settings.providers.find(p=>p.id===settings.active);
 const backup=settings.providers.find(p=>p.id===backupId&&p.id!==settings.active);
 const now=deps.now??Date.now;
 let count=0,preferred=primary;
 async function run(prompt:string,question:string,tokens:number):Promise<string>{
  if(!preferred)throw Error('No active provider');
  const candidates=[preferred,...[primary,backup].filter((p):p is Provider=>!!p&&p.id!==preferred?.id)];
  let failure:unknown=Error('Provider unavailable');
  for(const provider of candidates){
   if(count>=maxCalls||now()-started>22000)break;
   if(blockedUntil(provider,now())){failure=Error('Provider cooldown');continue;}
   if(!await deps.reserve(settings))throw Error('AI quota reached');
   count++;
   try{const result=await deps.ask(provider,prompt,question,tokens);preferred=provider;return result;}
   catch(error){failure=error;const message=error instanceof Error?error.message:'';if(message==='Provider HTTP 429')markRateLimited(provider,now());}
  }
  throw failure;
 }
 return {run,calls:()=>count};
}
