import type {CmsPlan} from '@/lib/cms/itinerary';
import {tripContent} from '@/lib/cms/cms-content-model.js';
import {CmsSection,CmsFacts,CmsLists,CmsGallery} from '@/components/cms/CmsContent';
export default function PublishedTripFacts({plan,images=[]}:{plan?:CmsPlan;images?:string[]}){
 const content=tripContent(plan,images);if(!content.hasContent)return null;
 return <CmsSection title="Trip" accent="information"><CmsFacts facts={content.facts}/><CmsLists lists={content.lists}/><CmsGallery images={content.gallery}/><p className="indus-cms-note">Confirm prices, availability and services in a written quotation before booking.</p></CmsSection>;
}
