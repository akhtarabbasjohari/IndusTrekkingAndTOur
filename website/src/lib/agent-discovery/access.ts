import {approvedOrigin} from '@/lib/cms/indexing-policy';
import {SITE} from './protocol';
// Never derive a public base URL from a client-controlled header.
export function discoveryHost(request:Request){
 const host=request.headers.get('host')?.toLowerCase();
 const approved=approvedOrigin(process.env.INDUS_SITE_URL,process.env.INDUS_INDEXING_ORIGIN);
 if(approved?.origin===SITE&&host===approved.host)return 'production';
 if(process.env.NODE_ENV!=='production'&&host&&/^(?:localhost|127\.0\.0\.1)(?::\d{1,5})?$/.test(host))return 'local';
 return null;
}
export function validBrowserOrigin(request:Request){
 const origin=request.headers.get('origin');if(!origin)return true;
 if(discoveryHost(request)==='production')return origin===SITE;
 return discoveryHost(request)==='local'&&origin==='http://'+request.headers.get('host');
}
export const noStore={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex'};
