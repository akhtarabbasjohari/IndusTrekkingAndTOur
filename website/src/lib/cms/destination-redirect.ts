import 'server-only';
import {getPublishedCatalogue} from './adventure-catalog';
import {historicalAdventurePath} from './adventure-catalog-model';
import {destinationPath} from './destination-path';
import type {AdventureKind} from '@/content/indus-adventures';
// Route handler returns an actual HTTP redirect without rendering a competing page.
export async function redirectDestination(kind:AdventureKind,slug:string){
 try{
  const catalogue=await getPublishedCatalogue();
  const entry=catalogue.find(e=>e.trip.kind===kind&&e.trip.slug===slug);
  const historical=entry?undefined:historicalAdventurePath(catalogue,kind,slug);
  const location=entry?destinationPath(kind,entry.trip.slug):historical?'/destinations'+historical:undefined;
  if(!location)return new Response('Adventure not found.',{status:404,headers:{'Cache-Control':'no-store'}});
  return new Response(null,{status:308,headers:{Location:location}});
 }catch{return new Response('Adventure temporarily unavailable.',{status:503,headers:{'Cache-Control':'no-store'}});}
}
