import {connection} from 'next/server';
import {approvedOrigin} from '@/lib/cms/indexing-policy';
import {readSeoRecordsSnapshot} from '@/lib/cms/content';

const headers={'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'};
const blocked='User-agent: *\nDisallow: /\n';

export async function GET():Promise<Response>{
 await connection();
 const origin=approvedOrigin(process.env.INDUS_SITE_URL,process.env.INDUS_INDEXING_ORIGIN);
 if(!origin)return new Response(blocked,{headers});
 // A successful missing/revoked approval remains blocked; a temporary failed
 // read must not masquerade as a successful site-wide disallow directive.
 const records=await readSeoRecordsSnapshot(['seo/page/']);
 if(records===null)return new Response('Robots policy temporarily unavailable.\n',{status:503,headers});
 if(records['seo/page/']?.allowSiteCrawling!==true)return new Response(blocked,{headers});
 return new Response('User-Agent: *\nAllow: /\nAllow: /api/public-media?path=\nDisallow: /api/\n\nSitemap: '+new URL('/sitemap.xml',origin).href+'\n',{headers});
}
