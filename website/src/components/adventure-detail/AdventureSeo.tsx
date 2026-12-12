import {siteOrigin} from '@/lib/cms/site-origin';
import {adventureSchema} from '@/lib/cms/structured-data';
import JsonLd from '@/components/seo/JsonLd';
import type {destinationSeoPolicy} from '@/lib/cms/destination-seo-policy';
import type {CatalogEntry} from '@/lib/cms/adventure-catalog-model';
import type {AdventureItinerary} from '@/lib/cms/itinerary-seo-model';
export default function AdventureSeo({entry,seo,itinerary}:{entry:CatalogEntry;seo:ReturnType<typeof destinationSeoPolicy>;itinerary?:AdventureItinerary}){
 const origin=siteOrigin();if(!origin)return null;
 return <JsonLd data={adventureSchema(origin,entry,seo,itinerary)}/>;
}
