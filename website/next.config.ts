import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  poweredByHeader: false,
  async redirects() { return [{source:"/about",destination:"/about-us",permanent:true}]; },
  async headers() { return [{source:'/:path*',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Frame-Options',value:'DENY'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'}]},{source:'/indus-optimized/:path*',headers:[{key:'Cache-Control',value:'public, max-age=3600, must-revalidate'}]}]; },
  devIndicators: false,
  partialPrefetching: true,
};

export default nextConfig;


