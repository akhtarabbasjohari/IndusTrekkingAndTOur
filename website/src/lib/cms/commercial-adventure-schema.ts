// Separate commercial schema from destination research and reuse the existing indexing decision.
import type {PublicTrip} from './adventure-catalog-model';
import type {commercialIndexPolicy} from './commercial-index-policy';

type Policy = ReturnType<typeof commercialIndexPolicy>;
const labels = {trekking:'Trekking',expeditions:'Expeditions',climbing:'Climbing',journeys:'Tours'} as const;
export function commercialAdventureSchema(
 origin:URL, trip:Pick<PublicTrip,'kind'|'slug'|'title'|'intro'>,
 policy:Pick<Policy,'index'|'sitemap'|'canonical'|'path'>,
 image?:string
){
 const label=labels[trip.kind];
 if(!label||!/^([a-z0-9]+)(-[a-z0-9]+)*$/.test(trip.slug))return;
 const path='/'+trip.kind+'/'+trip.slug;
 const name=trip.title.trim(),description=trip.intro.trim();
 if(!policy.index||!policy.sitemap||policy.path!==path||policy.canonical!==path||!name||!description)return;
 const home=new URL('/',origin).href;
 const url=new URL(path,origin).href;
 const organization=home+'#organization';
 const breadcrumbs=url+'#breadcrumbs';
 const webpage=url+'#webpage';
 const service=url+'#service';
 // Only an image accepted by the existing schemaImage helper may be supplied.
 const sameOriginImage=image&&image.startsWith(origin.origin+'/')?image:undefined;
 const crumbs=[['Home',home],[label,new URL('/'+trip.kind,origin).href],[name,url]];
 return {'@context':'https://schema.org','@graph':[
  {'@type':'WebPage','@id':webpage,url,name,description,inLanguage:'en',isPartOf:{'@id':home+'#website'},breadcrumb:{'@id':breadcrumbs},mainEntity:{'@id':service}},
  {'@type':'Service','@id':service,url,name,description,serviceType:label,provider:{'@id':organization},mainEntityOfPage:{'@id':webpage},...(sameOriginImage?{image:sameOriginImage}:{})},
  {'@type':'BreadcrumbList','@id':breadcrumbs,itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
 ]};
}
