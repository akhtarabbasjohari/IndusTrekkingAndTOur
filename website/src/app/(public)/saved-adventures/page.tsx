import type {Metadata} from 'next';
import {getPublishedCatalogue} from '@/lib/cms/adventure-catalog';
import SavedAdventures from '@/components/saved/SavedAdventures';
export const metadata:Metadata={title:'Saved Adventures | Indus Trekking & Tour',robots:{index:false,follow:true}};
export default async function Page(){
 const catalogue=await getPublishedCatalogue();
 const trips=catalogue.map(({trip:t})=>({kind:t.kind,slug:t.slug,title:t.title,region:t.region,image:t.image}));
 return <><SavedAdventures trips={trips}/></>;
}
