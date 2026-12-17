import {clearPublishedMediaMemory} from '../../../lib/indus-media-memory';
import {timingSafeEqual} from 'node:crypto';
import {revalidatePath,revalidateTag} from 'next/cache';

export async function POST(request:Request){
 const secret=process.env.INDUS_HOME_REVALIDATION_SECRET;
 const provided=request.headers.get('authorization')||'';
 if(!secret || secret.length<48)return new Response(null,{status:503});
 const a=Buffer.from(provided),b=Buffer.from('Bearer '+secret);
 if(a.length!==b.length||!timingSafeEqual(a,b))return new Response(null,{status:403});
 clearPublishedMediaMemory();
 revalidateTag('indus-homepage',{expire:0});revalidateTag('indus-public-content',{expire:0});revalidatePath('/', 'layout');
 return Response.json({ok:true},{headers:{'Cache-Control':'no-store'}});
}
