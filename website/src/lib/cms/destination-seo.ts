import 'server-only';
import {cache} from 'react';
import {readSeoRecordsSnapshot} from './content';
import {destinationSeoKeys,destinationSeoPolicy} from './destination-seo-policy';
import {siteOrigin} from './site-origin';
import type {CatalogEntry} from './adventure-catalog-model';
export const getDestinationSeo=cache(async(entry:CatalogEntry)=>{
 const records=await readSeoRecordsSnapshot(destinationSeoKeys(entry).filter(k=>k!==entry.key));
 const policy=destinationSeoPolicy(entry,records??{},siteOrigin());
 if(records===null)return {...policy,index:false,sitemap:false,fields:{...policy.fields,index:false}};
 return policy;
});
