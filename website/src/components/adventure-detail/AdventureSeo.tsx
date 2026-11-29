import {siteOrigin} from '@/lib/cms/site-origin';
import {chosenCanonical} from '@/lib/cms/seo-rules';
import type {CatalogEntry} from '@/lib/cms/adventure-catalog-model';
export default function AdventureSeo({entry}:{entry:CatalogEntry}){
 const origin=siteOrigin();if(!origin||entry.fields.index===false||entry.fields.visible===false)return null;
 const {trip}=entry;const path=`/${trip.kind}/${trip.slug}`;if(chosenCanonical(entry.fields,path,origin)!==path)return null;
 const href=(p:string)=>new URL(p,origin).href;
 const label={trekking:'Trekking',expeditions:'Expeditions',climbing:'Climbing',journeys:'Tours'}[trip.kind];
 const organizationId=href('/')+'#organization';
 const schema={'@context':'https://schema.org','@graph': [{'@type':'Organization','@id':organizationId,'name':'Indus Trekking & Tour','url':href('/')},{'@type':'TouristTrip','@id':href(path)+'#trip','name':trip.title,'description':trip.subtitle,'url':href(path),'provider':{'@id':organizationId}},{'@type':'BreadcrumbList','@id':href(path)+'#breadcrumbs','itemListElement':[{ '@type':'ListItem',position:1,name:'Home',item:href('/')},{'@type':'ListItem',position:2,name:label,item:href('/'+trip.kind)},{'@type':'ListItem',position:3,name:trip.title,item:href(path)}]}]};
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>;
}
