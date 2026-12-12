import {redirectItinerary} from '@/lib/cms/itinerary-redirect';
import type {AdventureKind} from '@/content/indus-adventures';
export async function GET(_request:Request,{params}:{params:Promise<{kind:string;slug:string}>}){
 const {kind,slug}=await params;
 if(!['trekking','climbing','expeditions','journeys'].includes(kind))return new Response('Adventure not found.',{status:404});
 return redirectItinerary(kind as AdventureKind,slug);
}
