import {publishedMetadata} from "@/lib/indus-published";
import {destinationLink} from '@/lib/cms/destination-path';
import Link from "next/link";
import type { Metadata } from "next";
export async function generateMetadata():Promise<Metadata>{return publishedMetadata("seo/page/sitemap", {title:"Sitemap | Indus Trekking & Tour",description:"Find pages and travel resources available on Indus Trekking & Tour."});}
const groups=[
  {
    "heading": "Homepage",
    "links": [
      {
        "label": "Home",
        "href": "/",
        "ready": true
      },
      {
        "label": "Company Registration",
        "href": "/#trust-section-title",
        "ready": true
      },
      {
        "label": "Adventure Types",
        "href": "/#explore-adventure-types",
        "ready": true
      },
      {
        "label": "Search Results",
        "href": "/#indus-adventure-results",
        "ready": true
      }
    ]
  },
  {
    "heading": "Expeditions",
    "links": [
      {
        "label": "K2 Expedition",
        "href": "/expeditions/k2-expedition",
        "ready": true
      },
      {
        "label": "Broad Peak Expedition",
        "href": "/expeditions/broad-peak-expedition",
        "ready": true
      },
      {
        "label": "Nanga Parbat Expedition",
        "href": "/expeditions/nanga-parbat-expedition",
        "ready": true
      },
      {
        "label": "Spantik Expedition",
        "href": "/expeditions/spantik-expedition",
        "ready": true
      },
      {
        "label": "View All Expeditions",
        "href": "/expeditions",
        "ready": true
      }
    ]
  },
  {
    "heading": "Trekking",
    "links": [
      {
        "label": "K2 Base Camp Trek",
        "href": "/trekking/k2-base-camp-trek",
        "ready": true
      },
      {
        "label": "Gondogoro La Trek",
        "href": "/trekking/k2-gondogoro-la-trek",
        "ready": true
      },
      {
        "label": "Snow Lake - Hispar La",
        "href": "/trekking/snow-lake-hispar-la-trek",
        "ready": true
      },
      {
        "label": "Fairy Meadows Trek",
        "href": "/trekking/fairy-meadows-trek",
        "ready": true
      },
      {
        "label": "View All Trekking",
        "href": "/trekking",
        "ready": true
      }
    ]
  },
  {
    "heading": "Climbing & Tours",
    "links": [
      {
        "label": "Great Trango Tower",
        "href": "/climbing/great-trango-tower",
        "ready": true
      },
      {
        "label": "Shipton Spire",
        "href": "/climbing/shipton-spire",
        "ready": true
      },
      {
        "label": "Hunza Valley Tours",
        "href": "/journeys/hunza-valley-tour",
        "ready": true
      },
      {
        "label": "Skardu Valley Tours",
        "href": "/journeys/skardu-valley-tour",
        "ready": true
      },
      {
        "label": "View All Tours",
        "href": "/journeys",
        "ready": true
      }
    ]
  },
  {
    "heading": "Company & Help",
    "links": [
      {
        "label": "About Us",
        "href": "/about-us",
        "ready": true
      },
      {
        "label": "Contact Us",
        "href": "/contact",
        "ready": true
      },
      {
        "label": "Blogs",
        "href": "/blogs",
        "ready": true
      },
      {
        "label": "Travel Essentials",
        "href": "/travel-essentials",
        "ready": true
      },
      {
        "label": "FAQ",
        "href": "/faq",
        "ready": true
      },
      {
        "label": "Sitemap",
        "href": "/sitemap",
        "ready": true
      }
    ]
  }
];
export default function SitemapPage(){return <main style={{minHeight:'75vh',padding:'70px max(18px,calc((100vw - 1100px)/2))',background:'#f4f8f7',color:'#0b3042',fontFamily:'Inter,Arial,sans-serif'}}><Link href="/" style={{color:'#118f84'}}>← Home</Link><h1 style={{fontSize:'clamp(34px,5vw,55px)',fontWeight:850,margin:'18px 0 10px'}}>Website <span style={{color:'#118f84'}}>Sitemap</span></h1><p style={{color:'#607783',marginBottom:32}}>Browse available pages and see which travel pages are being prepared.</p><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:25}}>{groups.map(group=><section key={group.heading} style={{background:'#fff',padding:22,border:'1px solid #dbe8e6',borderRadius:14}}><h2 style={{fontSize:18,fontWeight:800,marginBottom:15}}>{group.heading}</h2><ul style={{display:'grid',gap:12,listStyle:'none',padding:0}}>{group.links.map(x=><li key={x.href}>{x.ready?<Link href={destinationLink(x.href)} style={{color:'#087f78'}}>{x.label}</Link>:<span style={{color:'#718b95'}}>{x.label} <small style={{color:'#a07b38'}}>(Coming soon)</small></span>}</li>)}</ul></section>)}</div></main>}
