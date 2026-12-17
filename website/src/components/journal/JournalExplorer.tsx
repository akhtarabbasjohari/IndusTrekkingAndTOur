'use client';
import { DeferredDiv } from '@/components/performance/DeferredBackground';
import { useMemo, useState } from 'react';
import Link from '@/components/performance/NavigationLink';
import { ArrowUpRight, Search, RotateCcw, BookOpen, MapPin } from 'lucide-react';
import { journalStories, journalCategories, isPublished, type JournalStory } from '@/content/indus-journal';
import styles from '@/app/(public)/blogs/journal.module.css';

function ArticleCard({ story, featured = false }: { story: JournalStory; featured?: boolean }) {
  const live = isPublished(story);
  return <article className={`${styles.storyCard} ${featured ? styles.storyFeatured : ''}`}>
    <DeferredDiv className={styles.storyImage} data-indus-deferred-bg="true" style={{"--indus-deferred-bg":`linear-gradient(180deg,transparent 34%,rgba(4,23,34,.77)),url('${story.cover}')` } as React.CSSProperties}>
      <span className={styles.storyBadge}>{story.category}</span>
      {!live && <span className={styles.draftTag}>EDITORIAL PREVIEW</span>}
    {live && <Link prefetch={false} href={`/blogs/${story.slug}`} aria-label={'Explore '+story.title} data-indus-image-click="true" style={{position:'absolute',inset:0,zIndex:3,cursor:'pointer',display:'block'}} />}</DeferredDiv>
    <div className={styles.storyContent}>
      <p className={styles.storyLocation}><MapPin size={14}/>{story.destination}</p>
      <h3>{story.title}</h3>
      <p>{story.excerpt}</p>
      <div className={styles.storyBottom}>
        {live ? <Link href={`/blogs/${story.slug}`}>Read the Story <ArrowUpRight size={17}/></Link> : <span className={styles.comingSoon}><BookOpen size={16}/> Article in preparation</span>}
        {live && story.publishedAt && <time dateTime={story.publishedAt}>{new Date(story.publishedAt + 'T00:00:00Z').toLocaleDateString('en-GB',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})}</time>}
      </div>
    </div>
  </article>;
}
export default function JournalExplorer({stories=journalStories}:{stories?:JournalStory[]}){
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState<string>('All Stories');
  const filtered=useMemo(()=>stories.filter(story=>
    (category==='All Stories' || story.category===category) &&
    (!query.trim() || [story.title,story.category,story.destination,story.excerpt].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  ),[query,category,stories]);
  const clear=()=>{setQuery('');setCategory('All Stories')};
  const lead=filtered[0];
  const side=filtered.slice(1,3);
  const remaining=filtered.slice(3);
  return <>
    <section className={styles.searchArea} aria-label="Search travel stories" data-indus-clean-section="true">
      <div className={styles.searchInner}>
        <div className={styles.searchIntro}><span className={styles.searchIcon}><Search size={22}/></span><div><h2 data-indus-clean-heading="true" data-indus-centered-title="true">Explore the <em>Indus Journal</em></h2></div></div>
        <label className={styles.searchField}><span className={styles.srOnly}>Search journal stories</span><Search size={19}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search K2, Hunza, climbing, altitude..." type="search"/></label>
        <div className={styles.categoryTabs} role="group" aria-label="Filter by category">{journalCategories.map(cat=><button key={cat} type="button" className={category===cat?styles.activeTab:''} aria-pressed={category===cat} onClick={()=>setCategory(cat)}>{cat}</button>)}</div>
        <div className={styles.filterStatus}><p aria-live="polite" role="status">{filtered.length} editorial {filtered.length===1?'topic':'topics'} · {filtered.filter(isPublished).length} published</p><button onClick={clear} type="button"><RotateCcw size={15}/> Reset filters</button></div>
      </div>
    </section>
    <section className={styles.section} id="journal-stories" aria-labelledby="journal-featured-heading" data-indus-clean-section="true">
      <div className={styles.wrap}>
        <header className={styles.sectionHeading}><div><p className={styles.eyebrow}>THE EDITORIAL COLLECTION</p>
<h2 id="journal-featured-heading" data-indus-clean-heading="true" data-indus-centered-title="true">Stories Worth <span>Exploring</span></h2></div><p>Planned guides are labelled previews until they are reviewed and published. There are no fabricated authors, dates or trip reports.</p></header>
        {filtered.length>0 ? <>
          <div className={styles.editorialGrid}>{lead && <div className={styles.editorialLead}><ArticleCard story={lead} featured/></div>}<div className={styles.editorialSide}>{side.map(story=><ArticleCard key={story.slug} story={story}/>)}</div></div>
          {remaining.length>0 && <><div className={styles.subheading} data-indus-clean-header="true" data-indus-centered-header="true"><p className={styles.eyebrow}>MORE TO DISCOVER</p>
<h2 data-indus-clean-heading="true" data-indus-centered-title="true">From the <span>Journal Desk</span></h2></div><div className={styles.storiesGrid}>{remaining.map(story=><ArticleCard key={story.slug} story={story}/>)}</div></>}
        </>:<div className={styles.empty}><Search size={30}/><h3>No matching stories</h3><p>Try a different keyword or browse all editorial topics.</p><button type="button" onClick={clear}>Show all stories</button></div>}
      </div>
    </section>
  </>;
}
