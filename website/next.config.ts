import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  poweredByHeader: false,
  async redirects() { return [{source:"/about",destination:"/about-us",permanent:true}]; },
  async headers() { return [{source:'/:path*',headers:[{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Frame-Options',value:'DENY'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'}]},{source:'/indus-optimized/:path*',headers:[{key:'Cache-Control',value:'public, max-age=3600, must-revalidate'}]}]; },
  // The app router may ignore dot-prefixed directories; route well-known files before catch-all pages.
  async rewrites() {return {beforeFiles:[
    {source:'/.well-known/ard.json',destination:'/agent-discovery/catalog'},
    {source:'/.well-known/ai-catalog.json',destination:'/agent-discovery/catalog'},
    {source:'/mcp/server-card',destination:'/agent-discovery/card'},
    {source:'/agent-discovery/indus-travel-planning/SKILL.md',destination:'/agent-discovery/skill'},
  ],afterFiles:[],fallback:[]};},
  devIndicators: false,
  partialPrefetching: true,
};

export default nextConfig;


