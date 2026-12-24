import type {CatalogEntry} from './adventure-catalog-model';
import {itineraryContent,adventureItineraryMetadata} from './itinerary-seo-model';
import {destinationQuestions} from './content-seo-model';
import {adventureSchema} from './structured-data';
import type {destinationSeoPolicy} from './destination-seo-policy';

// One entry per projection; no catalogue fallback, writes or network requests.
export function destinationSearchContent(entry:CatalogEntry){
 const itinerary=itineraryContent(entry);
 return {itinerary,metadata:adventureItineraryMetadata(entry,itinerary),answers:destinationQuestions(entry.trip,itinerary)};
}
export function destinationSearchSchema(origin:URL,entry:CatalogEntry,seo:ReturnType<typeof destinationSeoPolicy>,content:ReturnType<typeof destinationSearchContent>){
 return adventureSchema(origin,entry,seo,content.itinerary);
}
