import {siteOrigin} from '@/lib/cms/site-origin';
import {homepageSchema,schemaEligible} from '@/lib/cms/structured-data';
import {readPublished} from '@/lib/cms/content';
import {publishedImage} from '@/lib/indus-published';
import {publicBrand} from '@/lib/cms/public-contract';
import JsonLd from '@/components/seo/JsonLd';
import {getPublishedCatalogue} from "@/lib/cms/adventure-catalog";
import {cardEntry} from "@/lib/cms/adventure-catalog-model";
import {publishedHomepage, publishedMetadata, publishedHeroImage, localLink, text} from "@/lib/indus-published";
import {order, type HomeKey, type Fields, str} from "@/lib/indus-home";
import TrustSection from "@/components/trust/TrustSection";
import AdventureTypes from "@/components/adventure-types/AdventureTypes";
import TeamSection from "@/components/team/TeamSection";
import GallerySection from "@/components/gallery/GallerySection";
import TravelerExperiences from "@/components/traveler-experiences/TravelerExperiences";
import TravelGuides from "@/components/travel-guides/TravelGuides";
import Header from "@/components/header/Header";
import Hero from "@/components/hero/Hero";
import SiteFooter from "@/components/footer/SiteFooter";

export async function generateMetadata() { return publishedMetadata('seo/page/', {}); }
export default async function Home() {
  const [all,footer,metadata]=await Promise.all([publishedHomepage(),readPublished("footer"),generateMetadata()]);
  const origin=siteOrigin();
  const schema=origin&&schemaEligible(metadata,"/",origin)?homepageSchema(origin,publishedImage(publicBrand(footer).image)??"/images/indus-trekking-logo-header.png"):undefined;
  const sections:Partial<Record<HomeKey,Fields>>={Hero:all['homepage/section/hero'],TrustSection:all['homepage/section/trust'],AdventureTypes:all['homepage/section/types'],AdventureResults:all['homepage/section/results'],TeamSection:all['homepage/section/team'],GallerySection:all['homepage/section/gallery'],TravelerExperiences:all['homepage/section/stories'],TravelGuides:all['homepage/section/guides']};
  const p=sections.Hero;
  const reviews=Object.entries(all).filter(([k,r])=>!k.startsWith('homepage/')&&r._workspace_bucket==='Guest Reviews'&&r.home===true&&r.visible!==false).map(([,r])=>r).sort((a,b)=>Number(a.homeOrder??0)-Number(b.homeOrder??0));
  const hero = p ? {title:text(p.title),highlight:text(p.highlight),description:text(p.description),eyebrow:text(p.eyebrow),button:text(p.button),link:localLink(p.link),secondaryButton:text(p.secondaryButton),secondaryLink:localLink(p.secondaryLink),image:publishedHeroImage(p.image)} : undefined;
  return (
    <>
      <Header />
      <JsonLd data={schema}/>
      <main id="main-content" className="block w-full min-w-0 m-0 p-0 text-left overflow-x-clip indus-home-sections">
        <Hero catalog={(await getPublishedCatalogue()).map(cardEntry)} content={hero} sectionOrder={order(all['homepage/layout'],sections)} results={sections.AdventureResults} slots={{ TrustSection: <TrustSection content={sections.TrustSection}/>, AdventureTypes: <AdventureTypes content={sections.AdventureTypes}/>, TeamSection: <TeamSection content={sections.TeamSection}/>, GallerySection: <GallerySection content={sections.GallerySection}/>, TravelerExperiences: <TravelerExperiences content={sections.TravelerExperiences}/>, TravelGuides: <TravelGuides content={sections.TravelGuides}/>, GuestReviews: reviews.length ? <section className="bg-[#f7f8f6] px-5 py-12" aria-label="Guest reviews"><h2 className="text-center text-3xl font-bold text-[#103448]">Guest <span className="text-[#118f84]">Reviews</span></h2><div className="mx-auto mt-6 grid max-w-[1120px] gap-4 sm:grid-cols-3">{reviews.map((r,i)=><article key={i} className="rounded-xl bg-white p-5 shadow-sm"><h3 className="font-bold">{str(r.title)}</h3><p aria-label="Rating" className="text-[#b18432]">{"★".repeat(Math.max(0,Math.min(5,Math.floor(Number(r.rating)||0))))}</p><p className="mt-2">{str(r.description)}</p><p className="mt-2 text-sm">{str(r.country)}</p></article>)}</div></section>:null }} />
</main>
      <SiteFooter />
    </>
  );
}


