import {siteOrigin} from '@/lib/cms/site-origin';
import {destinationSearchSchema,type destinationSearchContent} from '@/lib/cms/destination-search-content';
import JsonLd from '@/components/seo/JsonLd';
import type {destinationSeoPolicy} from '@/lib/cms/destination-seo-policy';
import type {CatalogEntry} from '@/lib/cms/adventure-catalog-model';
export default function AdventureSeo({entry,seo,content}:{entry:CatalogEntry;seo:ReturnType<typeof destinationSeoPolicy>;content:ReturnType<typeof destinationSearchContent>}){
 const origin=siteOrigin();if(!origin)return null;
 return <JsonLd data={destinationSearchSchema(origin,entry,seo,content)}/>;
}
