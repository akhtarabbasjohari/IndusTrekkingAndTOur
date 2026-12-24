import {cache} from 'react';
import {journalStories,journalCategories,isPublished,type JournalStory,type JournalCategory} from '@/content/indus-journal';
import {readPublished} from './content';
import {publishedImage,text} from '../indus-published';
import {rows} from './adapters';
import {normalizeBlogSections} from './blog-content-blocks.mjs';
export function mergeJournal(source:JournalStory[],records:Record<string,Record<string,unknown>>):JournalStory[]{
 const result=new Map(source.map(s=>[s.slug,s]));
 const claimed=new Set<string>();
 // Canonical records win, including hidden or editorially unpublished ones.
 for(const [key,p] of Object.entries(records).sort(([a],[b])=>Number(b.startsWith('journal/'))-Number(a.startsWith('journal/'))||a.localeCompare(b))){
  const slug=text(p.slug)??(key.startsWith('journal/')?key.slice(8):undefined);
  if(!slug||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))continue;
  const priorSlug=key.startsWith('journal/')?key.slice(8):undefined;
  if(priorSlug&&priorSlug!==slug){claimed.add(priorSlug);result.delete(priorSlug);}
  if(claimed.has(slug))continue;claimed.add(slug);
  if(p.visible===false){result.delete(slug);continue;}
  const old=result.get(slug),title=text(p.title),category=text(p.category),excerpt=text(p.excerpt),destination=text(p.destination),cover=publishedImage(p.image??p.cover);
  const rawSections=rows(p.sections);
 const hasBlocks=rawSections?.some(v=>v&&typeof v==='object'&&Object.hasOwn(v,'blocks'));
 const sections=hasBlocks?normalizeBlogSections(rawSections,publishedImage) as JournalStory['sections']|undefined:rows(p.sections)?.flatMap(v=>{if(!v||typeof v!=='object'||Array.isArray(v))return [];const x=v as Record<string,unknown>;return typeof x.heading==='string'&&Array.isArray(x.paragraphs)&&x.paragraphs.every(y=>typeof y==='string')?[{heading:x.heading,paragraphs:x.paragraphs as string[]}]:[];});
  // No editorial approval inferred from the CMS publish action alone.
  if(!title||!category||!journalCategories.includes(category as JournalCategory)||category==='All Stories'||!excerpt||!destination||!cover||!sections?.length){if(old&&isPublished(old))result.delete(slug);continue;}
  const candidate:JournalStory={slug,title,category:category as JournalCategory,excerpt,destination,cover,sections,status:p.status==='published'?'published':'draft',author:text(p.author),publishedAt:text(p.publishedAt),updatedAt:text(p.updatedAt)};
  const day=candidate.publishedAt;const validDay=!!day&&/^\d{4}-\d{2}-\d{2}$/.test(day)&&!Number.isNaN(Date.parse(day))&&new Date(day).toISOString().slice(0,10)===day;
  if(!isPublished(candidate)||!validDay){if(old&&isPublished(old))result.delete(slug);else if(old)result.set(slug,{...old,title,category:candidate.category,excerpt,destination,cover});continue;}
  result.set(slug,candidate);
 }
 return [...result.values()];
}
export const getJournal=cache(async()=>mergeJournal(journalStories,await readPublished('journal')));
