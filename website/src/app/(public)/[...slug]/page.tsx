import PublicPageJsonLd from '@/components/seo/PublicPageJsonLd';
import {siteOrigin} from '@/lib/cms/site-origin';
import {breadcrumbSchema,schemaEligible} from '@/lib/cms/structured-data';
import JsonLd from '@/components/seo/JsonLd';
import {publishedMetadata} from "@/lib/indus-published";
import { Suspense as IndusRouteSuspense } from "react";
import {notFound,permanentRedirect} from "next/navigation";
import {Suspense} from "react";
import type {Metadata} from "next";
import {InsidePage} from "@/components/inside/InsidePages";
import {allPaths,pages,categoryNames} from "@/lib/indus-page-data";
const allowed=new Set(allPaths);
type Props={params:Promise<{slug:string[]}>,searchParams:Promise<{trip?:string}>};
export async function generateStaticParams(){return allPaths.map(p=>({slug:p.slice(1).split('/')}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const path='/'+slug.join('/');if(!allowed.has(path))return {title:'Page Not Found'};const item=pages.find(p=>p.href===path);const title=item?.label||categoryNames[path.slice(1)]||({'/about':'About Us','/about-us':'About Us','/contact':'Contact Us','/journeys/custom':'Plan Your Trip','/faq':'FAQ','/blogs':'Travel Guides & Stories','/privacy-policy':'Privacy Policy','/terms-and-conditions':'Terms & Conditions'} as Record<string,string>)[path]||'Indus Trekking & Tour';return publishedMetadata('seo/page/'+path.slice(1), {title:`${title} | Indus Trekking & Tour`,description:item?.summary||`Explore ${title} with Indus Trekking & Tour.`,alternates:{canonical:path},robots:path==='/privacy-policy'||path==='/terms-and-conditions'||path==='/journeys/custom'?{index:false,follow:true}:undefined})}
async function CustomEnquiryWithQuery({searchParams}:{searchParams:Props["searchParams"]}) {
  const query = await searchParams;
  return <InsidePage path="/journeys/custom" trip={typeof query.trip === "string" ? query.trip : undefined} />;
}

async function PageContent({params,searchParams}:Props) {
  const {slug} = await params;
  const path = "/" + slug.join("/");
  if (path === "/about") permanentRedirect("/about-us");
  if (!allowed.has(path)) notFound();
  // Only the custom enquiry page reads runtime query parameters.
  // Suspense allows all other generated routes to prerender normally.
  if (path === "/journeys/custom") {
    return <Suspense fallback={<InsidePage path="/journeys/custom" />}>
      <CustomEnquiryWithQuery searchParams={searchParams} />
    </Suspense>;
  }
  const guide=path.startsWith('/travel-essentials/')?pages.find(p=>p.href===path&&p.kind==='travel-essentials'):undefined;
  const origin=siteOrigin();
  const schema=guide&&origin&&schemaEligible(await generateMetadata({params,searchParams}),path,origin)?breadcrumbSchema(origin,path,[['Home','/'],['Travel Essentials','/travel-essentials'],[guide.label,path]]):undefined;
  return <><InsidePage path={path} /><JsonLd data={schema}/>{path==='/contact'&&<PublicPageJsonLd path={path} metadata={await generateMetadata({params,searchParams})} type="ContactPage"/>}</>;
}

// Keep runtime route parameters inside a Suspense boundary for Next.js 16.
export default function Page(props: Props) {
  return (
    <IndusRouteSuspense fallback={null}>
      <PageContent {...props} />
    </IndusRouteSuspense>
  );
}
