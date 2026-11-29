import {NextRequest,NextResponse} from 'next/server';
import {approvedOrigin} from './lib/cms/indexing-policy';
import {manualRedirect} from './lib/cms/manual-redirect';
export async function proxy(request:NextRequest){
 const approved=approvedOrigin(process.env.INDUS_SITE_URL,process.env.INDUS_INDEXING_ORIGIN);
 // Compare the actual request host, not just deployment settings. A reverse proxy must preserve Host.
 const host=request.headers.get('host')?.toLowerCase();
 const blocked=!approved||host!==approved.host.toLowerCase();
 if(blocked&&request.nextUrl.pathname==='/robots.txt')return new NextResponse('User-agent: *\nDisallow: /\n',{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
 const rule=await manualRedirect(request.nextUrl.pathname,request.method);
 if(rule){const response=new NextResponse(null,{status:rule.status,headers:{Location:rule.to,'Cache-Control':'no-store'}});if(blocked)response.headers.set('X-Robots-Tag','noindex, nofollow');return response;}
 const response=NextResponse.next();if(blocked)response.headers.set('X-Robots-Tag','noindex, nofollow');return response;
}
export const config={matcher:['/((?!_next/static|_next/image|favicon.ico).*)']};
