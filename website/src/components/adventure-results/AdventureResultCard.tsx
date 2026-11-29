import { responsiveImageProps } from "@/lib/indus-responsive-images";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Footprints, MapPin } from "lucide-react";
import styles from "./AdventureResultCard.module.css";

type AdventureCardItem = {
  image?:string;
  title: string;
  description: string;
  type: string;
  href: string;
  length: string;
  level: string;
  region: string;
  experiences: string[];
  levels: string[];
};

// Reuse the photographs already selected for Explore by Adventure Type.
// These represent categories and must not be presented as photos from a specific departure.
const categoryPhotos: Record<string, string> = {
  "expeditions": "/images/adventure-types/indus-expeditions.jpg",
  "trekking": "/images/adventure-types/indus-trekking.jpg",
  "climbing": "/images/adventure-types/indus-climbing.jpg",
  "tours": "/images/adventure-types/indus-tours.jpg"
};

const levelLabels: Record<string, string> = {
  beginner: "First-time adventurer",
  active: "Active traveler",
  trekker: "Experienced trekker",
  expert: "Technical climber",
};

export default function AdventureResultCard({ item, selectedLevel }: { item: AdventureCardItem; selectedLevel: string }) {
  const category = item.experiences[0] ?? "tours";
  const matchedLevel = selectedLevel !== "all" && item.levels.includes(selectedLevel) ? selectedLevel : (item.levels[0] ?? "active");
  const displayedLevel = selectedLevel!=="all"&&item.levels.includes(selectedLevel)?levelLabels[matchedLevel]??item.level:item.level||"Check requirements";
  const image = item.image ?? categoryPhotos[category] ?? "/images/indus-hero-photo.jpg";
  return (
    <article className={styles.card}>
      <Link prefetch={false} href={item.href} className={styles.photoLink} aria-label={"View " + item.title + " details"} style={{cursor:'pointer'}}>
        <img
          src={image} {...responsiveImageProps(image)}
          alt={"Landscape illustrating " + item.type.toLowerCase()}
          className={styles.image}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            const picture = event.currentTarget;
            picture.removeAttribute("srcset");
            if (!picture.src.endsWith("/images/indus-hero-photo.jpg")) {
              picture.src = "/images/indus-hero-photo.jpg";
            }
          }}
        />
        <span className={styles.photoShade} aria-hidden="true" />
        <span className={styles.categoryBadge}>{item.type}</span>
      </Link>
      <div className={styles.body}>
        <div className={styles.location}><MapPin size={15} aria-hidden="true" /><span>{item.region}</span></div>
        <h3 className={styles.title}><Link prefetch={false} href={item.href}>{item.title}</Link></h3>
        <p className={styles.description}>{item.description}</p>
        <div className={styles.details}>
          <div className={styles.detail}>
            <CalendarDays size={18} aria-hidden="true" />
            <span><span className={styles.detailLabel}>Trip duration</span><strong>{item.length}</strong></span>
          </div>
          <div className={styles.detail}>
            <Footprints size={18} aria-hidden="true" />
            <span><span className={styles.detailLabel}>Experience level</span><strong>{displayedLevel}</strong></span>
          </div>
        </div>
        <Link prefetch={false} href={item.href} className={styles.action}>View Trip Details <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
