
import type {Adventure} from '@/content/indus-adventures';

const KEY='indus-adventure-comparison-v1';
export const comparisonId=(trip:Pick<Adventure,'kind'|'slug'>)=>`${trip.kind}/${trip.slug}`;

export function normalizeSelection(value:unknown,adventures:Adventure[]):string[]{
 if(!Array.isArray(value))return [];

 const result:string[]=[];

 for(const slug of value){
  if(typeof slug!=='string'||result.includes(slug))continue;

  const matches=adventures.filter(t=>comparisonId(t)===slug||t.slug===slug);
  const trip=matches.length===1?matches[0]:undefined;
  const first=adventures.find(t=>comparisonId(t)===result[0]);

  if(!trip||result.includes(comparisonId(trip))||(first&&first.kind!==trip.kind))continue;

  result.push(comparisonId(trip));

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
