import type {Metadata} from 'next';
import {Suspense} from 'react';
import {commercialMetadata,commercialStaticParams,CommercialAdventureContent} from '@/components/adventure-detail/CommercialAdventurePage';
type Props={params:Promise<{slug:string}>};
const kind='expeditions' as const;
export async function generateStaticParams(){return commercialStaticParams(kind);}
export async function generateMetadata({params}:Props):Promise<Metadata>{return commercialMetadata(kind,(await params).slug);}
export default function AdventurePage({params}:Props){return <Suspense fallback={null}><CommercialAdventureContent kind={kind} params={params}/></Suspense>;}
