import {getGuides} from "@/lib/cms/knowledge";
import {str, type Fields} from "@/lib/indus-home";
import { DeferredDiv } from '@/components/performance/DeferredBackground';
import Link from '@/components/performance/NavigationLink';

import { ArrowUpRight, BookOpen, MountainSnow } from "lucide-react";
import styles from "./TravelGuides.module.css";
import ctaStyles from "../team/TeamSection.module.css";

const articlesPage = "/travel-guides";
export default async function TravelGuides({content}: {content?:Fields} = {}) {
  const featuredGuides = (await getGuides()).map(g=>({...g,title:g.heading}));
  return (
    <section className={styles.section} aria-labelledby="indus-guides-heading" id="indus-travel-guides" data-indus-clean-section="true">
      <div className={styles.inner}>
        <header className={styles.heading} data-indus-clean-header="true" data-indus-centered-header="true">
          <p className={styles.eyebrow}>{str(content?.eyebrow,"TRAVEL TIPS & MOUNTAIN STORIES")}</p>
          <h2 id="indus-guides-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{str(content?.title,"Latest Travel")} <span>{str(content?.highlight,"Guides & Stories")}</span></h2>

        </header>
        <div className={styles.grid}>
          {featuredGuides.map((guide,index)=>(
            <article
              key={guide.title}
              className={styles.card}
              data-featured={index===0?"true":"false"}
              data-indus-editorial-card="guide"
            >
              <DeferredDiv
                className={styles.photo}
                data-indus-deferred-bg={guide.img?"true":undefined}
                style={guide.img?{
                  "--indus-deferred-bg": `url("${guide.img}")`
                } as React.CSSProperties:undefined}
                role="img"
                aria-label={`Illustrative image for ${guide.title}`}
              >
                {!guide.img && (
                  <MountainSnow
                    className={styles.fallbackIcon}
                    size={42}
                    aria-hidden="true"
                  />
                )}
              </DeferredDiv>

              <div className={styles.copy}>
                <p className={styles.category}>
                  <BookOpen size={13} aria-hidden="true"/>
                  {guide.category}
                </p>

                <h3>
                  <Link
                    href={guide.href}
                    prefetch={false}
                    className={styles.cardLink}
                  >
                    {guide.title}
                  </Link>
                </h3>

                <p className={styles.description}>
                  {guide.description}
                </p>

                <div className={styles.footer} aria-hidden="true">
                  <span className={styles.planned}>Explore Guide</span>
                  <span className={styles.arrow}>
                    <ArrowUpRight size={18}/>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

{articlesPage ? <div className={styles.actions} data-indus-section-actions="true"><Link href={articlesPage} prefetch={false} className={ctaStyles.cta} data-indus-section-cta="true">Explore All Travel Guides <ArrowUpRight size={18} aria-hidden="true"/></Link></div> : null}
      </div>
    </section>
  );
}
