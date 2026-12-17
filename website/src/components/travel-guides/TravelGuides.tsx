import {cards, str, image, link, type Fields} from "@/lib/indus-home";
import { DeferredDiv } from '@/components/performance/DeferredBackground';
import Link from '@/components/performance/NavigationLink';
import {editorialResolver} from "@/lib/cms/editorial-links";
import { ArrowUpRight, BookOpen, CalendarDays, MountainSnow } from "lucide-react";
import styles from "./TravelGuides.module.css";

type Guide = { title: string; category: string; description: string; img: string | null; fallback: string; link?:unknown };
const originalGuides: Guide[] = [
  {
    "title": "K2 Base Camp Trek",
    "category": "TREKKING GUIDE",
    "description": "K2 trekking route, preparation, terrain and planning considerations.",
    "img": "/images/adventure-types/indus-trekking.jpg",
    "fallback": "mountains"
  },
  {
    "title": "Best Time to Visit Hunza",
    "category": "DESTINATION GUIDE",
    "description": "Seasonal landscapes, road conditions and travel planning for Hunza.",
    "img": "/images/adventure-types/indus-tours.jpg",
    "fallback": "valley"
  },
  {
    "title": "Trekking Packing Checklist",
    "category": "TRAVEL PREPARATION",
    "description": "Clothing, footwear and essential items to consider for mountain journeys.",
    "img": "/images/indus-hero-photo.jpg",
    "fallback": "mountains"
  },
  {
    "title": "Altitude Preparation for Beginners",
    "category": "SAFETY & PREPARATION",
    "description": "Learn why gradual ascent, fitness and acclimatization planning matter.",
    "img": "/images/adventure-types/indus-expeditions.jpg",
    "fallback": "mountains"
  },
  {
    "title": "Pakistan Trekking Permits",
    "category": "TRAVEL ESSENTIALS",
    "description": "Start understanding permits, documentation and local route requirements.",
    "img": "/images/adventure-types/indus-climbing.jpg",
    "fallback": "mountains"
  },
  {
    "title": "Exploring Skardu and Deosai",
    "category": "DESTINATION GUIDE",
    "description": "Discover Baltistan landscapes and the planning involved in visiting Deosai.",
    "img": "/images/adventure-types/indus-tours.jpg",
    "fallback": "valley"
  },
  {
    "title": "Traveling to Fairy Meadows",
    "category": "DESTINATION GUIDE",
    "description": "Plan ahead for the mountain road, walking route and changing conditions near Nanga Parbat.",
    "img": "/images/adventure-types/indus-trekking.jpg",
    "fallback": "mountains"
  },
  {
    "title": "Weather in Northern Pakistan",
    "category": "TRAVEL PLANNING",
    "description": "Understand seasonal changes and why flexible mountain travel plans are important.",
    "img": "/images/indus-hero-photo.jpg",
    "fallback": "mountains"
  }
];
const articlesPage = "/blogs";

export default async function TravelGuides({content}: {content?:Fields} = {}) {
  const resolveLink = await editorialResolver("guide");
  const guides = cards<Guide>(content, originalGuides, r=>({title:str(r.title),category:str(r.category),description:str(r.description),img:image(r.img??r.image)||null,fallback:str(r.fallback,'mountains'),link:r.link??r.href}));
  return (
    <section className={styles.section} aria-labelledby="indus-guides-heading" id="indus-travel-guides" data-indus-clean-section="true">
      <div className={styles.inner}>
        <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true">
          <p className={styles.eyebrow}>{str(content?.eyebrow,"TRAVEL TIPS & MOUNTAIN STORIES")}</p>
          <h2 id="indus-guides-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{str(content?.title,"Latest Travel")} <span>{str(content?.highlight,"Guides & Stories")}</span></h2>
          
        </header>
        <div className={styles.grid}>
          {guides.map((guide) => { const href=resolveLink(guide.title,guide.link); return (
            <article key={guide.title} className={styles.card} data-indus-editorial-card="guide">
              <DeferredDiv className={styles.photo} data-indus-deferred-bg={guide.img ? "true" : undefined} style={guide.img ? { "--indus-deferred-bg": `linear-gradient(180deg,transparent 48%,rgba(8,31,45,.30)),url("${guide.img}")` } as React.CSSProperties : undefined} role="img" aria-label={guide.img ? `Illustrative destination image for ${guide.title}` : `Mountain-themed panel for ${guide.title}`}>
                {!guide.img && <MountainSnow className={styles.fallbackIcon} size={42} aria-hidden="true" />}
                <span className={styles.photoBadge}>{guide.category}</span>
              </DeferredDiv>
              <div className={styles.copy}>
                <p className={styles.category}><BookOpen size={14} aria-hidden="true" /> {guide.category}</p>
                <h3><Link href={href} prefetch={false} className={styles.cardLink}>{guide.title}</Link></h3>
                <p className={styles.description}>{guide.description}</p>
                <div className={styles.footer}>
                  <span className={styles.planned}><CalendarDays size={14} aria-hidden="true" /> {href.startsWith("/blogs/")?"Read guide":"Explore resource"}</span>
                  <span aria-hidden="true" className={styles.arrow}><ArrowUpRight size={19}/></span>
                </div>
              </div>
            </article>
          );})}
        </div>
        
        {articlesPage ? <div className={styles.actions} data-indus-section-actions="true"><Link href={articlesPage} className={styles.cta}>View All Articles <ArrowUpRight size={17}/></Link></div> : null}
      </div>
    </section>
  );
}
