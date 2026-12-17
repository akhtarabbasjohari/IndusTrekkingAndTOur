import {cards, str, image, link, type Fields} from "@/lib/indus-home";
import { DeferredDiv } from '@/components/performance/DeferredBackground';
import Link from '@/components/performance/NavigationLink';
import { ArrowUpRight, Compass, MapPinned, ShieldCheck, Users } from "lucide-react";
import styles from "./TeamSection.module.css";

const originalValues = [
  { Icon: MapPinned, title: "Local insight", text: "Route guidance shaped around the landscapes, communities and seasons of northern Pakistan." },
  { Icon: ShieldCheck, title: "Preparation matters", text: "Discuss your itinerary, travel requirements and mountain conditions before setting out." },
  { Icon: Users, title: "A journey that fits you", text: "Ask about your preferred pace, interests and experience level when planning a trip." },
];

export default function TeamSection({content}: {content?:Fields} = {}) {
  const values = cards<{Icon:typeof MapPinned;title:string;text:string}>(content, originalValues, r=>({Icon:r.Icon==='ShieldCheck'?ShieldCheck:r.Icon==='Users'?Users:MapPinned,title:str(r.title),text:str(r.text)}));
  return (
    <section id="meet-our-team" className={styles.section} aria-labelledby="indus-team-heading" data-indus-clean-section="true">
      <div className={styles.inner}>
        <div className={styles.visual} aria-label="Mountain scenery from northern Pakistan">
          <DeferredDiv className={styles.mainPhoto} style={image(content?.image) ? {"--indus-deferred-bg": `url("${image(content?.image)}")`} as React.CSSProperties : undefined} data-indus-deferred-bg="true" role="img" aria-label="Mountain landscape in northern Pakistan" />
          <DeferredDiv className={styles.secondPhoto} style={image(content?.secondaryImage) ? {"--indus-deferred-bg": `url("${image(content?.secondaryImage)}")`} as React.CSSProperties : undefined} data-indus-deferred-bg="true" role="img" aria-label="Mountain scenery illustrating trekking adventures" />
          <div className={styles.photoCaption}><Compass size={17} aria-hidden="true" /> ADVENTURES ROOTED IN PAKISTAN</div>
        </div>
        <div className={styles.content}>
          
          <p className={styles.eyebrow}>{str(content?.eyebrow,"THE PEOPLE BEHIND YOUR ADVENTURE")}</p>
<h2 id="indus-team-heading" data-indus-clean-heading="true" data-indus-centered-title="true">{str(content?.title,"Meet Our")} <span>{str(content?.highlight,"Local Team")}</span></h2>
          
          <div className={styles.values} data-indus-values-grid="true">
            {values.map(({ Icon, title, text }) => (
              <div className={styles.value} key={title}>
                <span className={styles.valueIcon}><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
          <Link className={styles.cta} href={link(content?.link,"/contact")} data-indus-section-cta="true">
            {str(content?.button,"Get to Know Our Team")} <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
