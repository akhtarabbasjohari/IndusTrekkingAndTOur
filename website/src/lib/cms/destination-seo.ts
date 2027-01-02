import 'server-only';
import {cache} from 'react';
import {readSeoRecordsSnapshot} from './content';
import {destinationSeoKeys,destinationSeoPolicy} from './destination-seo-policy';
import {siteOrigin} from './site-origin';
import type {CatalogEntry} from './adventure-catalog-model';
export const getDestinationSeo=cache(async(entry:CatalogEntry)=>{
 const records=await readSeoRecordsSnapshot(destinationSeoKeys(entry).filter(k=>k!==entry.key));
 // An outage is not an editorial noindex decision. Never cache a fabricated policy.
 if(records===null)throw new Error('Published adventure SEO temporarily unavailable');
 return destinationSeoPolicy(entry,records,siteOrigin());
});
