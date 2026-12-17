import {Suspense} from 'react';
import type {Metadata} from 'next';
import {InsidePage} from '@/components/inside/InsidePages';
import {publishedMetadata} from '@/lib/indus-published';
export async function generateMetadata():Promise<Metadata>{return publishedMetadata('seo/page/journeys/custom',{title:'Plan Your Trip | Indus Trekking & Tour',description:'Request a customized adventure itinerary and quotation.',alternates:{canonical:'/journeys/custom'},robots:{index:false,follow:true}});}
type Props={searchParams:Promise<{trip?:string}>};
async function Enquiry({searchParams}:Props){const query=await searchParams;return <InsidePage key={typeof query.trip==='string'?query.trip:'custom'} path="/journeys/custom" trip={typeof query.trip==='string'?query.trip:undefined}/>;}
export default function Page(props:Props){return <Suspense fallback={<InsidePage path="/journeys/custom"/>}><Enquiry {...props}/></Suspense>;}
