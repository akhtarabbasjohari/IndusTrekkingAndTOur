import {readPublished} from "@/lib/cms/content";
import {companyContacts} from "@/lib/cms/public-contract";
import type { CSSProperties } from 'react';
import {publishedImage,globalSeoSettings,localImage} from '@/lib/indus-published';
import {siteOrigin} from "@/lib/cms/site-origin";
import ConsentAnalytics from "@/components/analytics/ConsentAnalytics";
import ViewportResources from "@/components/performance/ViewportResources";
import FloatingTools from '@/components/floating-tools/FloatingTools';
import TripEnquiryModal from "@/components/trip-enquiry/TripEnquiryModal";
﻿import type { Metadata } from "next";
import "./globals.css";

const defaultMetadata: Metadata = {
  verification: {
    google: "siN1TLDZV_Ue_hdYduDTEXBuxHT0Hdmyw4oAL4OX0mo",
  },
  metadataBase: siteOrigin() ?? new URL("http://localhost:3000"),
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/indus-company-favicon.png", sizes: "96x96", type: "image/png" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }] },
  title: "Indus Trekking & Tour | Explore Pakistan",
  description: "Discover trekking, mountaineering expeditions and cultural journeys across Pakistan with Indus Trekking & Tour.",
};

export async function generateMetadata(): Promise<Metadata> {
  const global = await globalSeoSettings();
  const globalImage = localImage(global.ogImage);
  const defaults: Metadata = {
    ...defaultMetadata,
    title: defaultMetadata.title ?? (typeof global.metaTitle === "string" ? global.metaTitle : undefined),
    description: defaultMetadata.description ?? (typeof global.metaDescription === "string" ? global.metaDescription : undefined),
    ...(globalImage ? {openGraph:{images:[globalImage]}} : {})
  };
  const brand=(await readPublished('footer'))['header/branding'];
  const favicon=brand?.visible===false?undefined:publishedImage(brand?.favicon);
  return favicon?{...defaults,icons:{icon:[{url:favicon}],apple:defaultMetadata.icons && typeof defaultMetadata.icons==='object' && !Array.isArray(defaultMetadata.icons) && 'apple' in defaultMetadata.icons ? defaultMetadata.icons.apple : undefined}}:defaults;
}
function brandStyle(brand:Record<string,unknown>|undefined):CSSProperties {
  const style:Record<string,string>={};
  if(!brand||brand.visible===false)return style as CSSProperties;
  for(const [key,variable] of [['brandNavy','--indus-brand-navy'],['brandTeal','--indus-brand-teal'],['brandGold','--indus-brand-gold']]){
    const value=brand[key];if(typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value.trim()))style[variable]=value.trim();
  }
  const fonts:Record<string,string>={Arial:'Arial, Helvetica, sans-serif',Inter:'Inter, Arial, sans-serif',system:'system-ui, sans-serif'};
  if(typeof brand.brandFont==='string'&&Object.prototype.hasOwnProperty.call(fonts,brand.brandFont))style['--indus-ui-font']=fonts[brand.brandFont];
  return style as CSSProperties;
}
export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [footer,contacts]=await Promise.all([readPublished("footer"),readPublished("contact-extra")]);
  const whatsapp=companyContacts({...footer,...contacts}).whatsapp;
  return (
    <html
      lang="en"
      className="h-full antialiased" style={brandStyle(footer['header/branding'])}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">{children}  <TripEnquiryModal whatsappNumber={whatsapp} />
        <FloatingTools whatsappNumber={whatsapp} />
        <ViewportResources />
        <ConsentAnalytics />
        <noscript><style>{"[data-indus-deferred-bg]{background-image:var(--indus-deferred-bg)!important}"}</style></noscript>
      </body>
    </html>
  );
}




