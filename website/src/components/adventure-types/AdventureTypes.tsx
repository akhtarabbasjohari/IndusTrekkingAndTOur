"use client";

import {cards, str, image, link, type Fields} from "@/lib/indus-home";
import { responsiveImageProps } from "@/lib/indus-responsive-images";
import Link from '@/components/performance/NavigationLink';
import { ArrowUpRight } from "lucide-react";
import styles from "./AdventureTypes.module.css";

const originalCategories = [
  {
    name: "Expeditions",
    href: "/expeditions",
    description: "Legendary peaks and high altitude objectives",
    image: "/images/adventure-types/indus-expeditions.jpg",
  },
  {
    name: "Trekking",
    href: "/trekking",
    description: "Remarkable trails across the Karakoram",
    image: "/images/adventure-types/indus-trekking.jpg",
  },
  {
    name: "Climbing",
    href: "/climbing",
    description: "Granite walls and technical mountain routes",
    image: "/images/adventure-types/indus-climbing.jpg",
  },
  {
    name: "Tours",
    href: "/journeys",
    description: "Scenic landscapes and cultural discoveries",
    image: "/images/adventure-types/indus-tours.jpg",
  },
] as const;

export default function AdventureTypes({content}: {content?:Fields} = {}) {
  const categories = cards<{name:string;href:string;description:string;image:string}>(content, originalCategories, r=>({name:str(r.name),href:link(r.href,'/journeys'),description:str(r.description),image:image(r.image,'/images/indus-hero-photo.jpg')}));
  return (
    <section className={styles.section} aria-labelledby="indus-types-heading" id="explore-adventure-types" data-indus-clean-section="true">
      <div className={styles.inner}>
        <div className={styles.intro} data-indus-clean-header="true" data-indus-centered-header="true">
          
          <p className={styles.eyebrow}>{str(content?.eyebrow,"FIND YOUR KIND OF ADVENTURE")}</p>
<h2 id="indus-types-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{str(content?.title,"Explore by")} <span style={{ color: "#118f84" }}>{str(content?.highlight,"Adventure Type")}</span></h2>
          
        </div>
        <div className={styles.grid}>
          {categories.map((category) => (
            <Link href={category.href} key={category.name} className={styles.card} data-adventure-type={category.name.trim().toLowerCase()} aria-label={"Explore " + category.name} style={{cursor:'pointer'}}>
              <img
                src={category.image} {...responsiveImageProps(category.image)}
                alt={"Landscape illustrating " + category.name.toLowerCase() + " adventures"}
                className={styles.image}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  const image = event.currentTarget;
                  image.removeAttribute("srcset");
                  if (!image.src.endsWith("/images/indus-hero-photo.jpg")) {
                    image.src = "/images/indus-hero-photo.jpg";
                  }
                }}
              />
              <span className={styles.shade} aria-hidden="true" />
              <span className={styles.tag}>{category.name.toUpperCase()}</span>
              <span className={styles.cardBottom}>
                <span className={styles.cardTitle}>{category.name}</span>
                <span className={styles.description}>{category.description}</span>
                <span className={styles.action}>Explore {category.name} <ArrowUpRight size={18} aria-hidden="true" /></span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
