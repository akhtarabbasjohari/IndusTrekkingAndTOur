import SiteFooterClient from './SiteFooterClient';
import {readPublished} from '@/lib/cms/content';
import {links} from '@/lib/cms/adapters';
import {publishedImage,text} from '@/lib/indus-published';
import {selectSocial,companyContacts,publicBrand,displayPosition} from '@/lib/cms/public-contract';
import defaults from './footer.config.json';
export default async function SiteFooter(){
 const [footer,socialRecords,extraColumns,contacts]=await Promise.all([readPublished('footer'),readPublished('social'),readPublished('footer-extra'),readPublished('contact-extra')]);const data={...footer,...socialRecords,...extraColumns,...contacts};
 const overrides=Object.fromEntries(Object.entries(data).filter(([k,p])=>k.startsWith('footer/column/')||p._workspace_bucket==='Header & Footer/Footer Content').map(([k,p])=>[k,{visible:p.visible!==false,position:displayPosition(p.position),...(text(p.title)?{heading:text(p.title)}:{}),...(links(p.items)!==undefined?{links:links(p.items)}:{})}]));
 const settings:Partial<typeof defaults>=companyContacts(data);
 const brand=publicBrand(data),logo=publishedImage(brand.image);if(logo)settings.logo=logo;if(brand.name)settings.companyName=brand.name;
 const social=selectSocial(data);
 return <SiteFooterClient overrides={overrides} settings={settings} profiles={social.profiles} socialVisible={social.visible}/>;
}
