
import type {Adventure} from '@/content/indus-adventures';

const KEY='indus-adventure-comparison-v1';

export function normalizeSelection(value:unknown,adventures:Adventure[]):string[]{
 if(!Array.isArray(value))return [];

 const result:string[]=[];

 for(const slug of value){
  if(typeof slug!=='string'||result.includes(slug))continue;

  const trip=adventures.find(t=>t.slug===slug);
  const first=adventures.find(t=>t.slug===result[0]);

  if(!trip||(first&&first.kind!==trip.kind))continue;

  result.push(slug);

  if(result.length===6)break;
 }

 return result;
}

export function loadComparison(adventures:Adventure[]):string[]{
 try{
  return normalizeSelection(
   JSON.parse(localStorage.getItem(KEY)||'[]'),adventures
  );
 }catch{
  return [];
 }
}

export function saveComparison(value:string[],adventures:Adventure[]){
 try{
  localStorage.setItem(
   KEY,JSON.stringify(normalizeSelection(value,adventures))
  );
 }catch{}
}
