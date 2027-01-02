import type {Metadata} from 'next';
import type {CatalogEntry} from './adventure-catalog-model';
import type {AdventureItinerary} from './itinerary-seo-model';
import type {destinationSeoPolicy} from './destination-seo-policy';
import type {JournalStory} from '@/content/indus-journal';
import {canonicalPath} from './seo-rules';

const brand='Indus Trekking & Tour';
const context='https://schema.org';
const absolute=(origin:URL,path:string)=>new URL(path,origin).href;
export const organizationId=(origin:URL)=>absolute(origin,'/')+'#organization';
const websiteId=(origin:URL)=>absolute(origin,'/')+'#website';
// Only images already used by the public site; no arbitrary CMS URLs.
export function schemaImage(origin:URL,value:unknown):string|undefined {
 if(typeof value!=='string'||value.includes('..'))return;
 if(!/^\/(?:images|indus-optimized)\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(value)&&!/^\/api\/public-media\?path=[0-9a-f-]{36}\.webp$/.test(value))return;
 return absolute(origin,value);
}
export function serializeSchema(value:unknown){return JSON.stringify(value).replace(/</g,'\\u003c');}
export function schemaEligible(metadata:Metadata,path:string,origin:URL){
 const robots=metadata.robots;
 if(typeof robots==='string'&&/\bnoindex\b/i.test(robots))return false;
 if(robots&&typeof robots==='object'&&robots.index===false)return false;
 const canonical=metadata.alternates?.canonical;
 return canonicalPath(typeof canonical==='string'?canonical:canonical instanceof URL?canonical.href:undefined,origin)===path;
}
export function organizationNode(origin:URL,logo=absolute(origin,'/images/indus-trekking-logo-header.png')){return {'@type':['Organization','TravelAgency'],'@id':organizationId(origin),name:brand,url:absolute(origin,'/'),description:'Pakistan-based adventure travel company offering trekking, mountaineering expeditions, rock climbing and cultural tours.',areaServed:{'@type':'Country',name:'Pakistan'},...(logo?{logo:{'@type':'ImageObject',url:logo}}:{})};}
export function homepageSchema(origin:URL,logo?:string){return {'@context':context,'@graph':[organizationNode(origin,schemaImage(origin,logo)),{'@type':'WebSite','@id':websiteId(origin),name:brand,url:absolute(origin,'/'),inLanguage:'en',publisher:{'@id':organizationId(origin)}}]};}
export function breadcrumbNode(origin:URL,path:string,crumbs:readonly (readonly [string,string])[]){return {'@type':'BreadcrumbList','@id':absolute(origin,path)+'#breadcrumbs',itemListElement:crumbs.map(([name,href],i)=>({'@type':'ListItem',position:i+1,name,item:absolute(origin,href)}))};}
export function breadcrumbSchema(origin:URL,path:string,crumbs:readonly (readonly [string,string])[]){return {'@context':context,...breadcrumbNode(origin,path,crumbs)};}
export function adventureSchema(origin:URL,entry:CatalogEntry,seo:ReturnType<typeof destinationSeoPolicy>,itinerary?:AdventureItinerary){
 if(!seo.index||seo.canonical!==seo.path)return;
 const {trip}=entry,path=seo.path,url=absolute(origin,path),image=schemaImage(origin,trip.image);
 const label={trekking:'Trekking',expeditions:'Expeditions',climbing:'Climbing',journeys:'Tours'}[trip.kind];
 // Research examples are page content, not advertised commercial trip schedules.
 const sectionId=url+'#itinerary';
 const section=itinerary?.ready?{'@type':'WebPageElement','@id':sectionId,url:sectionId,name:trip.title+' itinerary',isPartOf:{'@id':url+'#webpage'},mainEntity:{'@type':'ItemList',name:itinerary.cms?'Published itinerary stages':'Illustrative itinerary stages',itemListElement:itinerary.days.map((day,i)=>({'@type':'ListItem',position:i+1,name:day.title}))}}:undefined;
 return {'@context':context,'@graph':[organizationNode(origin),{'@type':'WebPage','@id':url+'#webpage',url,name:trip.title,description:trip.subtitle,inLanguage:'en',isPartOf:{'@id':websiteId(origin)},breadcrumb:{'@id':url+'#breadcrumbs'},mainEntity:{'@id':url+'#trip'},...(section?{hasPart:{'@id':sectionId}}:{})},{'@type':'TouristTrip','@id':url+'#trip',touristType:label,name:trip.title,description:trip.subtitle,url,mainEntityOfPage:{'@id':url+'#webpage'},provider:{'@id':organizationId(origin)},...(image?{image}: {})},breadcrumbNode(origin,path,[['Home','/'],[label,'/'+trip.kind],[trip.title,path]]),...(section?[section]:[])]};
}
function validDate(value:string|undefined){return value&&Number.isFinite(Date.parse(value))?value:undefined;}
export function articleSchema(origin:URL,story:JournalStory){
 const path='/blogs/'+story.slug,url=absolute(origin,path),image=schemaImage(origin,story.cover),published=validDate(story.publishedAt),modified=validDate(story.updatedAt);
 if(story.status!=='published'||!story.author||!published)return;
 const videos=(story.sections??[]).flatMap(s=>s.blocks??[]).flatMap(b=>{
  if(b.type!=='video'||!b.description||!b.uploadDate)return [];
  const thumbnail=schemaImage(origin,b.thumbnail);
  return thumbnail?[{'@type':'VideoObject','@id':url+'#video-'+b.provider+'-'+b.id,name:b.title,description:b.description,thumbnailUrl:thumbnail,uploadDate:b.uploadDate,embedUrl:b.embed,isPartOf:{'@id':url+'#article'}}]:[];
 }).filter((v,i,arr)=>arr.findIndex(x=>x['@id']===v['@id'])===i);
 return {'@context':context,'@graph':[organizationNode(origin),{'@type':'BlogPosting','@id':url+'#article',url,mainEntityOfPage:url,headline:story.title,description:story.excerpt,datePublished:published,dateModified:modified&&Date.parse(modified)>=Date.parse(published)?modified:published,author:{'@type':story.author===brand?'Organization':'Person',name:story.author},publisher:{'@id':organizationId(origin)},inLanguage:'en',...(image?{image:[image]}:{})},breadcrumbNode(origin,path,[['Home','/'],['Travel Guides & Stories','/blogs'],[story.title,path]]),...videos]};
}


export function categorySchema(
 origin:URL,
 metadata:Metadata,
 path:string,
 entries:readonly {path:string;loc:string;title:string}[]
){
 if(!schemaEligible(metadata,path,origin))return;

 const labels:Record<string,string>={
   '/trekking':'Pakistan Trekking Tours',
   '/expeditions':'Pakistan Mountaineering Expeditions',
   '/climbing':'Pakistan Rock and Alpine Climbing',
   '/journeys':'Pakistan Adventure and Cultural Tours',
   '/destinations':'Pakistan Adventure Destinations'
 };

 const name=labels[path];
 if(!name)return;

 const url=absolute(origin,path);
 const prefix=path==='/destinations'
   ? '/destinations/'
   : '/destinations'+path+'/';

 const seen=new Set<string>();

 const items=entries.filter(e=>{
   if(!e.path.startsWith(prefix))return false;
   if(canonicalPath(e.loc,origin)!==e.path)return false;
   if(seen.has(e.loc))return false;
   seen.add(e.loc);
   return true;
 });

 const listId=url+'#adventures';

 return {
   '@context':context,
   '@graph':[
     organizationNode(origin),
     {
       '@type':'CollectionPage',
       '@id':url+'#webpage',
       url,name,inLanguage:'en',
       ...(metadata.description
         ? {description:metadata.description}:{}),
       isPartOf:{'@id':websiteId(origin)},
       publisher:{'@id':organizationId(origin)},
       breadcrumb:{'@id':url+'#breadcrumbs'},
       mainEntity:{'@id':listId}
     },
     {
       '@type':'ItemList',
       '@id':listId,
       name,
       numberOfItems:items.length,
       itemListElement:items.map((e,i)=>({
         '@type':'ListItem',
         position:i+1,
         name:e.title,
         url:e.loc
       }))
     },
     breadcrumbNode(origin,path,[['Home','/'],[name,path]])
   ]
 };
}

/** Describe real public pages without fabricating reviews, prices or FAQ rich results. */
export function publicPageSchema(origin:URL,metadata:Metadata,path:string,type:'WebPage'|'AboutPage'|'ContactPage'|'CollectionPage'='WebPage'){
 if(!schemaEligible(metadata,path,origin)||typeof metadata.title!=='string'||!metadata.title.trim())return;
 const url=absolute(origin,path);
 return {'@context':context,'@graph':[organizationNode(origin),{'@type':type,'@id':url+'#webpage',url,name:metadata.title,inLanguage:'en',isPartOf:{'@id':websiteId(origin)},publisher:{'@id':organizationId(origin)},...(metadata.description?{description:metadata.description}:{})}]};
}
