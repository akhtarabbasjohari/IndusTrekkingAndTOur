import {publishedMetadata} from "@/lib/indus-published";
import {getPublishedCatalogue} from "@/lib/cms/adventure-catalog";

import type {Metadata} from 'next';
import ComparisonPage
 from '@/components/destinations/ComparisonPage';

const fallbackMetadata:Metadata={
 title:'Compare Adventures | Indus Trekking & Tour',
 description:'Compare trekking, expeditions, technical climbing and cultural tours in Pakistan.',
 robots:{index:false,follow:true}
};

export default async function Page(){
 return <ComparisonPage adventures={(await getPublishedCatalogue()).map(e=>e.trip)}/>;
}

export async function generateMetadata(): Promise<Metadata> {
    return publishedMetadata("seo/page/destinations/compare", fallbackMetadata);
}