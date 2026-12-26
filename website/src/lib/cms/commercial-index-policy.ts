// Index commercial pages only when their published copy serves a distinct booking intent.
import type {CatalogEntry} from './adventure-catalog-model';
import type {destinationSeoPolicy} from './destination-seo-policy';

type DestinationPolicy = ReturnType<typeof destinationSeoPolicy>;
const clean = (value: unknown) => typeof value === 'string' ? value.trim() : '';
const normalized = (value: unknown) => clean(value).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function distinct(a: unknown,b: unknown) {
 const left=normalized(a), right=normalized(b);
 if(!left||!right)return true;
 if(left===right)return false;
 const x=new Set(left.split(' ')), y=new Set(right.split(' '));
 const common=[...x].filter(w=>y.has(w)).length;
 return common/Math.max(x.size,y.size)<0.85;
}
export function commercialIndexPolicy(entry:CatalogEntry, destination:DestinationPolicy) {
 const p=entry.fields,t=entry.trip;
 const path='/'+t.kind+'/'+t.slug;
 const title=clean(p.commercialMetaTitle),description=clean(p.commercialMetaDescription),overview=clean(p.commercialDescription);
 const reasons:string[]=[];
 if(!destination.index||!destination.sitemap||p.visible===false)reasons.push('Shared publication/index/sitemap restriction');
 if(title.length<20||description.length<50||overview.length<80)reasons.push('Missing distinct commercial metadata or overview');
 if(!distinct(title,(destination.fields as Record<string, unknown>).metaTitle)||!distinct(description,(destination.fields as Record<string, unknown>).metaDescription)||!distinct(overview,(destination.fields as Record<string, unknown>).description)||!distinct(overview,t.intro))reasons.push('Commercial and destination copy substantially overlap');
 if(/^tell our team your preferred dates, group size and travel requirements for /i.test(overview)||/^explore .+ with indus trekking & tour\. request a tailored quotation for dates, services and booking arrangements\.?$/i.test(description))reasons.push('Generic commercial fallback');
 const index=reasons.length===0;
 return {path,canonical:path,index,follow:destination.follow,sitemap:index,title,description,reasons};
}
