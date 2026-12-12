import {redirectDestination} from '@/lib/cms/destination-redirect';
export async function GET(_request:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 return redirectDestination('expeditions',slug);
}
