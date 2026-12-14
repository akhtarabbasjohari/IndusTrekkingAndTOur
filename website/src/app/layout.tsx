import {siteOrigin} from "@/lib/cms/site-origin";
import ConsentAnalytics from "@/components/analytics/ConsentAnalytics";
import ViewportResources from "@/components/performance/ViewportResources";
import FloatingTools from '@/components/floating-tools/FloatingTools';
import TripEnquiryModal from "@/components/trip-enquiry/TripEnquiryModal";
﻿import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  verification: {
    google: "siN1TLDZV_Ue_hdYduDTEXBuxHT0Hdmyw4oAL4OX0mo",
  },
  metadataBase: siteOrigin() ?? new URL("http://localhost:3000"),
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/indus-company-favicon.png", sizes: "96x96", type: "image/png" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }] },
  title: "Indus Trekking & Tour | Explore Pakistan",
  description: "Discover trekking, mountaineering expeditions and cultural journeys across Pakistan with Indus Trekking & Tour.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">{children}  <TripEnquiryModal />
        <FloatingTools />
        <ViewportResources />
        <ConsentAnalytics />
        <noscript><style>{"[data-indus-deferred-bg]{background-image:var(--indus-deferred-bg)!important}"}</style></noscript>
      </body>
    </html>
  );
}




