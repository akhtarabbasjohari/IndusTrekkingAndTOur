import {cards, str, image, type Fields} from "@/lib/indus-home";
import { responsiveImageProps } from "@/lib/indus-responsive-images";
import Link from '@/components/performance/NavigationLink';
import {editorialResolver} from "@/lib/cms/editorial-links";
import { ArrowUpRight, Camera } from "lucide-react";
import styles from "./TravelerExperiences.module.css";
import ctaStyles from "../team/TeamSection.module.css";

// Editorial destination stories. These are NOT customer testimonials or verified trip photographs.
const originalStories = [
  {
    "title": "K2 Base Camp",
    "kind": "Mountain Adventures",
    "description": "Explore the sweeping landscapes of Baltoro and the Karakoram, where every step opens a new perspective.",
    "image": "/images/adventure-types/indus-trekking.jpg"
  },
  {
    "title": "Hunza Valley",
    "kind": "Cultural Journeys",
    "description": "Discover mountain communities, beautiful valleys and the cultural landscapes of northern Pakistan.",
    "image": "/images/adventure-types/indus-tours.jpg"
  },
  {
    "title": "Fairy Meadows",
    "kind": "Unforgettable Moments",
    "description": "Find inspiration in alpine meadows, remarkable mountain scenery and the presence of Nanga Parbat.",
    "image": "/images/indus-hero-photo.jpg"
  },
  {
    "title": "Skardu Valley",
    "kind": "Valley Discoveries",
    "description": "Explore striking mountain scenery, serene lakes and cultural heritage in Baltistan.",
    "image": "/images/adventure-types/indus-tours.jpg"
  },
  {
    "title": "Deosai Plateau",
    "kind": "Highland Landscapes",
    "description": "Discover the broad alpine plains, open horizons and seasonal beauty of Deosai.",
    "image": "/images/adventure-types/indus-tours.jpg"
  },
  {
    "title": "Trango Towers",
    "kind": "Climbing Landscapes",
    "description": "See the dramatic granite spires that make the Karakoram famous among climbers.",
    "image": "/images/adventure-types/indus-climbing.jpg"
  },
  {
    "title": "Snow Lake",
    "kind": "Remote Karakoram",
    "description": "Discover the impressive glacier landscapes and high mountain wilderness of the region.",
    "image": "/images/adventure-types/indus-trekking.jpg"
  },
  {
    "title": "Nanga Parbat",
    "kind": "Mountain Horizons",
    "description": "Explore the landscapes surrounding one of Pakistan’s most remarkable mountain peaks.",
    "image": "/images/adventure-types/indus-expeditions.jpg"
  }
];

export default async function TravelerExperiences({content}: {content?:Fields} = {}) {
  const resolveLink = await editorialResolver("story");
  const stories = cards<{title:string;kind:string;description:string;image:string|null;link?:unknown}>(content, originalStories, r=>({title:str(r.title),kind:str(r.kind),description:str(r.description),image:image(r.image)||null,link:r.link??r.href}));
  return (
    <section className={styles.section} id="indus-traveler-experiences" aria-labelledby="indus-traveler-experiences-title" data-indus-clean-section="true">
      <div className={styles.inner}>
        <header className={styles.header} data-indus-clean-header="true" data-indus-centered-header="true">

          <p className={styles.eyebrow}>{str(content?.eyebrow,"REAL JOURNEYS. REAL STORIES.")}</p>
<h2 id="indus-traveler-experiences-title" data-indus-clean-heading="true" data-indus-centered-title="true">{str(content?.title,"Destination")} <span>{str(content?.highlight,"Stories")}</span></h2>

        </header>
        <div className={styles.grid}>
          {stories.slice(0,4).map((story) => (
            <article key={story.title} className={styles.card} data-indus-editorial-card="story">
              <div className={styles.media}>
                {story.image ? <img src={story.image} {...responsiveImageProps(story.image,"(max-width: 767px) 46vw, (max-width: 1100px) 31vw, 23vw")} alt={story.title + " scenery, illustrative destination image"} loading="lazy" decoding="async" /> : <span className={styles.fallback}><Camera size={36} aria-hidden="true" /></span>}

              </div>
              <div className={styles.body}>
                <p className={styles.kicker}>{story.kind}</p>
                <h3><Link href={resolveLink(story.title,story.link)} prefetch={false} className={styles.cardLink}>{story.title}</Link></h3>
                <div className={styles.storyAction} aria-hidden="true">
  <span>Explore Destination</span>
  <span className={styles.storyArrow}>
    <ArrowUpRight size={17}/>
  </span>
</div>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.footer}>

          <Link
  href="/destinations"
  prefetch={false}
  className={ctaStyles.cta}
  data-indus-section-cta="true"
>
  Explore All Destinations
  <ArrowUpRight size={18} aria-hidden="true"/>
</Link>
        </div>
      </div>
    </section>
  );
}
