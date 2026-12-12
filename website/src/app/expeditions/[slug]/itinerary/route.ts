import {redirectItinerary} from '@/lib/cms/itinerary-redirect';
// Compatibility only: no separate itinerary HTML page is served.
export async function GET(_request:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 return redirectItinerary('expeditions',slug);
}
