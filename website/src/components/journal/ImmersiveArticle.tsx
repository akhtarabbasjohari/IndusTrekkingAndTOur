import Link from '@/components/performance/NavigationLink';
import type { JournalStory } from '@/content/indus-journal';
import { ArrowUpRight, ArrowLeft, ChevronRight, MapPin, BookOpen, CalendarDays, Camera, Compass, ShieldCheck } from 'lucide-react';
import StoryControls from './StoryControls';
import ArticleBlocks from './ArticleBlocks';
import styles from './ImmersiveArticle.module.css';

type StoryPhoto = {src:string; alt:string; caption?:string};
type ExtendedStory = JournalStory & {gallery?:StoryPhoto[]};
export default function ImmersiveArticle({story,preview=false,relatedAdventure}:{story:JournalStory;preview?:boolean;relatedAdventure?:{href:string;label:string}}){
  const article=story as ExtendedStory;
  const photos=(article.gallery||[]).filter(p=>p.src&&p.alt);
  const toc=story.sections.map((section,i)=>({id:`chapter-${i+1}`,text:section.heading}));
  const first=story.sections[0];
  return <><main id="main-content" className={styles.root}>
    <article id="indus-story">
      <header className={styles.hero} style={{backgroundImage:`linear-gradient(90deg,rgba(4,23,36,.91) 0%,rgba(4,23,36,.55) 53%,rgba(4,23,36,.18) 100%),url("${story.cover}")`}}>
        <div className={styles.heroContent}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><ChevronRight size={14}/><Link href="/blogs">The Indus Journal</Link><ChevronRight size={14}/><span>{story.category}</span></nav>
          {preview&&<span className={styles.previewTag}>Editorial preview · Not published</span>}
          <p className={styles.eyebrow}>THE INDUS JOURNAL <span> / </span> {story.category.toUpperCase()}</p>
          <h1>{story.title}</h1>
          <p className={styles.heroExcerpt}>{story.excerpt}</p>
          <div className={styles.heroMeta}><span><MapPin size={15}/>{story.destination}</span><span><BookOpen size={15}/>{story.sections.length} chapters</span>{!preview&&story.publishedAt&&<span><CalendarDays size={15}/>{story.publishedAt}</span>}</div>
          <a href="#the-story" className={styles.heroLink}>Enter the story <span>↓</span></a>
        </div>
        <p className={styles.heroSide}>THE INDUS JOURNAL — PAKISTAN</p>
      </header>
      <StoryControls slug={story.slug} title={story.title} toc={toc} photos={photos}/>
      <div className={styles.canvas} id="the-story">
        <div className={styles.introGrid}>
          <div className={styles.introCopy}>
            
            <p className={styles.goldLabel}>AN INVITATION TO EXPLORE</p>
<h2 data-indus-clean-heading="true">Beyond the <em>ordinary.</em></h2>
            <p>{story.excerpt}</p>
            {preview?<p className={styles.previewMessage}>This preview demonstrates the reading experience. Editorial text has not yet been verified or published.</p>:<p className={styles.authorLine}>Story by <strong>{story.author}</strong> · Published {story.publishedAt}</p>}
          </div>
          <div className={styles.introPhoto} style={{backgroundImage:`url("${story.cover}")`}} role="img" aria-label={`${story.destination} landscape`}/>
        </div>
        <div className={styles.readingGrid}>
          <aside className={styles.sidePanel} aria-label="Story chapters"><p>EXPLORE THIS STORY</p>{toc.map((item,i)=><a key={item.id} href={`#${item.id}`}><span>{String(i+1).padStart(2,'0')}</span>{item.text}</a>)}<Link className={styles.sideCta} href="/journeys/custom" data-indus-section-cta="true">Plan your journey <ArrowUpRight size={15}/></Link></aside>
          <div className={styles.storyBody}>
            {story.sections.map((section,i)=><section id={`chapter-${i+1}`} className={styles.chapter} key={i}>
              <p className={styles.chapterIndex}>CHAPTER {String(i+1).padStart(2,'0')} <span className={styles.chapterLine}/></p>
              <h2>{section.heading}</h2>
              {section.blocks?<ArticleBlocks blocks={section.blocks}/>:section.paragraphs.map((p,j)=><p className={styles.prose} key={j}>{p}</p>)}
              {!section.blocks&&i===0&&<figure className={styles.featureFigure}><div style={{backgroundImage:`url("${photos[0]?.src||story.cover}")`}} role="img" aria-label={photos[0]?.alt||`${story.destination} mountain scenery`}/><figcaption>{photos[0]?.caption||`Landscape from ${story.destination}. Photo illustration; confirm location before publication.`}</figcaption></figure>}
              {!section.blocks&&i===1&&photos.length>1&&<div className={styles.photoPair}>{photos.slice(1,3).map((p,j)=><figure key={j}><img src={p.src} alt={p.alt} loading="lazy"/><figcaption>{p.caption||p.alt}</figcaption></figure>)}</div>}
            </section>)}
            <section className={styles.practical} aria-label="Trip planning tips" data-indus-clean-section="true"><p className={styles.goldLabel}>YOUR NEXT STEP</p>
<h2 data-indus-clean-heading="true">Plan with purpose.</h2><div className={styles.practicalCards}><Link href="/travel-essentials"><Compass size={22}/><strong>Travel Essentials</strong><span>Preparation, equipment and official resources</span><ArrowUpRight size={16}/></Link><Link href="/faq"><ShieldCheck size={22}/><strong>Before You Book</strong><span>Visas, altitude, bookings and insurance</span><ArrowUpRight size={16}/></Link></div></section>
            {story.sources&&story.sources.length>0&&<section className={styles.sources}><p className={styles.goldLabel}>FURTHER READING</p><h2>Sources & references</h2><ul>{story.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} <ArrowUpRight size={15}/></a></li>)}</ul></section>}
            <p className={styles.disclaimer}>Travel advice, entry requirements, mountain conditions and permit rules can change. Verify official information and your written trip proposal before departure.</p>
          </div>
        </div>
      </div>
      <section className={styles.darkChapter} aria-label="Explore more" data-indus-clean-section="true"><div><p className={styles.goldLabel}>THE JOURNEY CONTINUES</p>
<h2 data-indus-clean-heading="true">Some places stay with you <em>long after you leave.</em></h2><p>Explore more of Pakistan through thoughtfully planned travel, trekking and mountain adventures.</p><Link href="/journeys/custom" className={styles.gradientButton} data-indus-section-cta="true">Plan your adventure <ArrowUpRight size={18}/></Link></div><div className={styles.darkImage} style={{backgroundImage:`url("${story.cover}")`}} role="img" aria-label={`${story.destination} mountains`}/></section>
      <div className={styles.bottomNavigation}><Link href="/blogs"><ArrowLeft size={17}/> Back to the journal</Link><Link href={!preview&&relatedAdventure?relatedAdventure.href:"/trekking"}>{!preview&&relatedAdventure?`Explore ${relatedAdventure.label}`:"Explore adventures"} <ArrowUpRight size={17}/></Link></div>
    </article>
  </main></>;
}
