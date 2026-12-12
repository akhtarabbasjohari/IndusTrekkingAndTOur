import {getPublishedCatalogue} from '@/lib/cms/adventure-catalog';
import {historicalAdventurePath} from '@/lib/cms/adventure-catalog-model';
import HeaderClient from './HeaderClient';
import {readPublished} from '@/lib/cms/content';
import {links} from '@/lib/cms/adapters';
import {publishedImage,localLink,text} from '@/lib/indus-published';
export default async function Header(){const [nav,footer]=await Promise.all([readPublished('navigation'),readPublished('footer')]);const overrides=Object.fromEntries(Object.entries(nav).filter(([,p])=>p.visible!==false).map(([k,p])=>[k,{...(text(p.title)?{label:text(p.title)}:{}),...(localLink(p.link)?{href:localLink(p.link)}:{}),...(links(p.items)!==undefined?{items:links(p.items)}:{})}]));const catalogue=await getPublishedCatalogue().catch(()=>[]);const namelessTarget=historicalAdventurePath(catalogue,'climbing','trango-nameless-tower');return <HeaderClient namelessTarget={namelessTarget} overrides={overrides} logo={publishedImage(footer['header/branding']?.image)}/>;}
