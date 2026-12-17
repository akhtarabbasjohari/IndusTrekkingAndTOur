"use client";

import {cards, str, image, link, type Fields} from "@/lib/indus-home";
import { responsiveImageProps } from "@/lib/indus-responsive-images";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Images, X } from "lucide-react";
import Link from '@/components/performance/NavigationLink';
import styles from "./GallerySection.module.css";

// These are destination/landscape illustrations from the existing site assets.
// Do not present them as photographs of Indus customers or staff without verification.
const originalPhotos = [
  {
    "src": "/images/adventure-types/indus-expeditions.jpg",
    "title": "Karakoram Peaks",
    "description": "Expeditions"
  },
  {
    "src": "/images/adventure-types/indus-trekking.jpg",
    "title": "Mountain Trails",
    "description": "Trekking"
  },
  {
    "src": "/images/adventure-types/indus-climbing.jpg",
    "title": "Granite Mountains",
    "description": "Climbing"
  },
  {
    "src": "/images/adventure-types/indus-tours.jpg",
    "title": "Northern Valleys",
    "description": "Tours"
  },
  {
    "src": "/images/indus-hero-photo.jpg",
    "title": "Discover Pakistan",
    "description": "Landscapes"
  },
  {
    "src": "/images/adventure-types/indus-trekking.jpg",
    "title": "Along the Trail",
    "description": "Mountain scenery"
  }
] as const;

export default function GallerySection({content}: {content?:Fields} = {}) {
  const photos = cards<{src:string;title:string;description:string}>(content, originalPhotos, r=>({src:image(r.src??r.image,'/images/indus-hero-photo.jpg'),title:str(r.title),description:str(r.description)}));
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const isOpen = active !== null && !!photos[active];
  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const opener = openerRef.current;
    dialog?.querySelector<HTMLButtonElement>('button')?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") { e.preventDefault(); setActive(null); }
      if (e.key === "ArrowRight") { e.preventDefault(); setActive(i => i === null ? null : (i + 1) % photos.length); }
      if (e.key === "ArrowLeft") { e.preventDefault(); setActive(i => i === null ? null : (i + photos.length - 1) % photos.length); }
      if (e.key === "Tab") {
        const buttons = dialog?.querySelectorAll<HTMLButtonElement>('button:not([disabled])');
        if (!buttons?.length) return;
        const first = buttons[0], last = buttons[buttons.length - 1];
        if (!dialog?.contains(document.activeElement) || (e.shiftKey ? document.activeElement === first : document.activeElement === last)) {
          e.preventDefault(); (e.shiftKey ? last : first).focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = previousOverflow; if (opener?.isConnected) opener.focus(); };
  }, [isOpen, photos.length]);

  return (
    <section className={styles.section} id="indus-adventure-gallery" aria-labelledby="indus-gallery-title" data-indus-clean-section="true">
      <div className={styles.inner}>
        <div className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true">
          
          <p className={styles.eyebrow}>{str(content?.eyebrow,"OUR ADVENTURE GALLERY")}</p>
<h2 id="indus-gallery-title" data-indus-clean-heading="true" data-indus-centered-title="true">{str(content?.title,"Moments From Our")} <span>{str(content?.highlight,"Adventures")}</span></h2>
          
        </div>
        <div className={styles.gallery}>
          {photos.map((photo, index) => (
            <button type="button" className={styles.photo} key={index} onClick={e => { openerRef.current = e.currentTarget; setActive(index); }} aria-label={"View image: " + photo.title} style={{cursor:'pointer'}}>
              {/* Static local site assets: no third-party download or remote image dependency. */}
              <img src={photo.src} {...responsiveImageProps(photo.src)} alt={photo.title + ", " + photo.description} loading="lazy" decoding="async" />
              <span className={styles.overlay} aria-hidden="true" />
              <span className={styles.photoLabel}>{photo.title}<small>{photo.description}</small></span>
              <span className={styles.enlarge} aria-hidden="true"><Images size={19} /></span>
            </button>
          ))}
        </div>
        <div className={styles.bottom}>
          
          <Link href={link(content?.link,"/journeys")} className={styles.cta} data-indus-section-cta="true">{str(content?.button,"View More Adventures")} <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
      {active !== null && photos[active] && (
        <div ref={dialogRef} className={styles.lightbox} role="dialog" aria-modal="true" aria-label="Adventure gallery enlarged photograph" onMouseDown={e => { if(e.target===e.currentTarget) setActive(null); }}>
          <button className={styles.close} type="button" onClick={() => setActive(null)} aria-label="Close image"><X size={24}/></button>
          <button className={styles.prev} type="button" aria-label="Previous image" onClick={() => setActive(i => i === null ? null : (i + photos.length - 1) % photos.length)}><ArrowLeft size={23}/></button>
          <figure className={styles.figure}>
            <img src={photos[active].src} alt={photos[active].title} />
            <figcaption aria-live="polite">{photos[active].title} <span>({active + 1} of {photos.length})</span></figcaption>
          </figure>
          <button className={styles.next} type="button" aria-label="Next image" onClick={() => setActive(i => i === null ? null : (i + 1) % photos.length)}><ArrowRight size={23}/></button>
        </div>
      )}
    </section>
  );
}
