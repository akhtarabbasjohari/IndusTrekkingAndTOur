import {Suspense,type ReactNode} from 'react';
import Header from '@/components/header/Header';
import SiteFooter from '@/components/footer/SiteFooter';

// Route groups preserve the public URLs. Header/footer are server-rendered
// once per shared layout and stay mounted during client-side page transitions.
export default function PublicLayout({children}:{children:ReactNode}){
 return <>
  <Suspense fallback={<div className="indus-header-placeholder" aria-hidden="true"/>}><Header/></Suspense>
  {children}
  <Suspense fallback={null}><SiteFooter/></Suspense>
 </>;
}
