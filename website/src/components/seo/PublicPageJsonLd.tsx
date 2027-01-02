import type {Metadata} from 'next';
import {siteOrigin} from '@/lib/cms/site-origin';
import {publicPageSchema} from '@/lib/cms/structured-data';
import JsonLd from './JsonLd';

export default function PublicPageJsonLd({path,metadata,type}:{path:string;metadata:Metadata;type?:'WebPage'|'AboutPage'|'ContactPage'|'CollectionPage'}){
 const origin=siteOrigin();
 return origin?<JsonLd data={publicPageSchema(origin,metadata,path,type)}/>:null;
}
