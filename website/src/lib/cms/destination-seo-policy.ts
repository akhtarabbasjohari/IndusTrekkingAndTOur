import {chosenCanonical} from './seo-rules';
import {destinationPath} from './destination-path';
import type {CatalogEntry} from './adventure-catalog-model';
import type {PublishedFields} from './content';
export function destinationSeoKeys(entry:CatalogEntry){
 const old=`/${entry.trip.kind}/${entry.trip.slug}`, path=destinationPath(entry.trip.kind,entry.trip.slug);
 return [...new Set([entry.key,old,'seo/page'+old,path,'seo/page'+path])];
}
export function destinationSeoPolicy(entry:CatalogEntry,records:Record<string,PublishedFields>,origin:URL|undefined){
 const old=`/${entry.trip.kind}/${entry.trip.slug}`,path=destinationPath(entry.trip.kind,entry.trip.slug);
 const fields=[entry.fields,...destinationSeoKeys(entry).map(k=>records[k]).filter(Boolean)];
 const merged=Object.assign({},...fields) as PublishedFields;
 const canonicals=fields.map(p=>chosenCanonical(p,path,origin)).map(p=>p===old||p===entry.key?path:p).filter((p):p is string=>!!p&&p!==path);
 // Conflicting custom canonicals must not silently become indexable.
 const distinct=[...new Set(canonicals)];
 const canonical=distinct.length===1?distinct[0]:path;
 const index=distinct.length<=1&&fields.every(p=>p.index!==false&&p.visible!==false);
 const follow=fields.every(p=>p.follow!==false);
 return {path,canonical,index,follow,sitemap:index&&canonical===path&&fields.every(p=>p.sitemap!==false),fields:{...merged,canonicalAuto:false,canonical,index,follow}};
}
