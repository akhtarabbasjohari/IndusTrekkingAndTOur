import {siteOrigin} from "@/lib/cms/site-origin";
import ConsentAnalytics from "@/components/analytics/ConsentAnalytics";
import ViewportResources from "@/components/performance/ViewportResources";
import FloatingTools from '@/components/floating-tools/FloatingTools';
import TripEnquiryModal from "@/components/trip-enquiry/TripEnquiryModal";
﻿import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  verification: {
    google: "siN1TLDZV_Ue_hdYduDTEXBuxHT0Hdmyw4oAL4OX0mo",
  },
  metadataBase: siteOrigin() ?? new URL("http://localhost:3000"),
  icons: { icon: { url: "/indus-company-favicon.png", type: "image/png" } },
  title: "Indus Trekking & Tour | Explore Pakistan",
  description: "Discover trekking, mountaineering expeditions and cultural journeys across Pakistan with Indus Trekking & Tour.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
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




