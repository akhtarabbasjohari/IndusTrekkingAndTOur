import {getPublishedCatalogue} from '@/lib/cms/adventure-catalog';
import {historicalAdventurePath} from '@/lib/cms/adventure-catalog-model';
import HeaderClient from './HeaderClient';
import {readPublished} from '@/lib/cms/content';
import {links} from '@/lib/cms/adapters';
import {publicBrand,displayPosition} from '@/lib/cms/public-contract';
import {publishedImage,localLink,text} from '@/lib/indus-published';
export default async function Header(){const [originalNav,extraNav,footer]=await Promise.all([readPublished('navigation'),readPublished('navigation-extra'),readPublished('footer')]);const nav={...originalNav,...extraNav};const overrides=Object.fromEntries(Object.entries(nav).map(([k,p])=>[k,{visible:p.visible!==false,position:displayPosition(p.position),...(text(p.title)?{label:text(p.title)}:{}),...(localLink(p.link)?{href:localLink(p.link)}:{}),...(links(p.items)!==undefined?{items:links(p.items)}:{})}]));const catalogue=await getPublishedCatalogue().catch(()=>[]);const namelessTarget=historicalAdventurePath(catalogue,'climbing','trango-nameless-tower');const brand=publicBrand(footer);return <HeaderClient namelessTarget={namelessTarget} overrides={overrides} companyName={brand.name} logo={publishedImage(brand.image)}/>;}
