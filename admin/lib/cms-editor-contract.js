// Editor-side normalization for the existing published CMS record contract.
// The admin and public website deploy separately; keep the projected shapes stable.
export const socialPlatforms=['facebook','instagram','youtube','tiktok','linkedin','whatsapp','twitter'];
export function socialEditorValues(record){
 const out={};let items=record?.items;if(typeof items==='string'){try{items=JSON.parse(items);}catch{try{items=items.split(/\r?\n/).filter(x=>x.trim()).map(x=>JSON.parse(x));}catch{items=[];}}}
 if(Array.isArray(items))for(const item of items){const raw=String(Array.isArray(item)?item[0]:item?.platform??item?.name??item?.label??'').trim().toLowerCase();const key=['x','x / twitter','x/twitter','twitter / x'].includes(raw)?'twitter':raw==='linked in'?'linkedin':raw;const value=Array.isArray(item)?item[1]:item?.url??item?.href??item?.link??item?.value;if(socialPlatforms.includes(key)&&typeof value==='string')out[key]=value;}
 if(record?.social&&typeof record.social==='object'){for(const key of socialPlatforms)if(typeof record.social[key]==='string')out[key]=record.social[key];if(typeof record.social.x==='string'&&typeof record.social.twitter!=='string')out.twitter=record.social.x;}
 return out;
}
export function normalizeSocial(record){const profiles=socialEditorValues(record);const social=Object.fromEntries(socialPlatforms.map(key=>[key,String(profiles[key]||'').trim()]));for(const value of Object.values(social)){if(!value)continue;try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password)throw Error();}catch{throw Error('Use a valid HTTPS social profile URL.');}}const pairs=Object.entries(social);return {...record,social,items:Array.isArray(record.items)?pairs:pairs.map(x=>JSON.stringify(x)).join('\n')};}
export function hydratePublishedAliases(bucket,record){const r={...record};if(bucket==='Header & Footer/Logo & Branding'){r.logo=r.logo||r.image||'';r.companyName=r.companyName||(r.title&&r.title!=='Logo & Branding'?r.title:'Indus Trekking & Tour');}if(bucket==='Destinations/All Destinations'){r.region=r.region||r.location||'';}if(bucket==='Adventures/All Adventures'){const alt=r.coverAlt||r.alt||'';r.coverAlt=alt;r.alt=alt;}return r;}
export function normalizePublishedAliases(bucket,record){const r={...record};if(bucket==='Header & Footer/Logo & Branding'){if(typeof r.logo==='string')r.image=r.logo;if(typeof r.companyName==='string'&&r.companyName.trim())r.title=r.companyName.trim();}if(bucket==='Destinations/All Destinations'&&typeof r.region==='string')r.location=r.region;return r;}

// Layout manager and section content have independent visibility controls.
export function normalizeHomepageLayout(value,names){const rows=[],seen=new Set();for(const row of Array.isArray(value)?value:[]){const key=row?.key||row?.id;if(!Object.hasOwn(names,key)||seen.has(key))continue;seen.add(key);rows.push({id:row.id||key,key,name:names[key],visible:row.visible!==false});}for(const [key,name] of Object.entries(names))if(!seen.has(key))rows.push({id:key,key,name,visible:true});return rows;}
// Built-in records have static compatibility fallbacks. Hard deletion alone
// cannot distinguish intentional removal from a missing/imported record.
export function protectedFallbackKey(key){return typeof key==='string'&&(/^(?:homepage\/section\/|navigation\/|footer\/column\/|destination\/region\/|faq\/|journal\/|about\/|travel\/)/.test(key)||['header/social','header/branding','contact/details','contact/office','contact/form','site/footer-config'].includes(key));}

// Serialize the exact same workspace mutations for the editor and isolated tests.
export function buildWorkspaceChanges(next,old,explicitPublish,publishLayout,publicBucket){const layoutKey='homepage/layout',layoutBucket='Homepage/Layout Manager',mediaBucket='Media Library/All Media',enquiryBucket='Enquiries/All Enquiries';const clean=({_key,_rev,...rest})=>rest;const changes=[];const index=(d)=>new Map(Object.entries(d.records).flatMap(([b,rows])=>rows.map(r=>[b+'\0'+r.id,{b,r}])));const before=index(old),after=index(next);
 for(const [token,{b,r}] of before)if(!after.has(token)&&b!==mediaBucket){if(protectedFallbackKey(r._key))throw Error('Built-in fallback records cannot be permanently deleted.');changes.push({key:r._key,expected:r._rev,bucket:b,action:'delete'});}
 for(const [token,{b,r}] of after){const previous=before.get(token)?.r;if(previous&&JSON.stringify(clean(previous))===JSON.stringify(clean(r))&&explicitPublish!==token)continue;if(b===mediaBucket){const samePhoto=previous?.image===r.image;changes.push({key:samePhoto?previous._key:r.id,expected:samePhoto?previous._rev:null,bucket:b,action:'save',record:clean(r)});continue;}
 const key=previous?._key||r._key||(b===enquiryBucket?r.id:b==='Header & Footer/Social Media Links'&&!((old.records[b]||[]).some(x=>x._key==='header/social'))?'header/social':'cms/'+r.id);changes.push({key,expected:previous?._rev||null,bucket:b,action:explicitPublish===token&&publicBucket(b)?'publish':'save',record:clean(r)});}
 if(JSON.stringify(next.layout)!==JSON.stringify(old.layout))changes.push({key:layoutKey,expected:old.layoutRev,bucket:layoutBucket,action:publishLayout?'publish':'save',record:{title:'Homepage layout',sections:next.layout}});
 return changes;}

// Match the public journal editorial gate before the editor reports a successful publish.
import {validateBlogMedia} from "./blog-content-blocks.mjs";
export function journalSlug(record){return typeof record.slug==='string'&&record.slug.trim()?record.slug.trim():typeof record._key==='string'&&record._key.startsWith('journal/')?record._key.slice(8):'';}
export function validateArticlePublish(record,existing=[]){
 const slug=journalSlug(record);if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))return 'Enter a valid article URL slug.';
 if(record.visible===false)return;
 if(existing.some(r=>r.id!==record.id&&journalSlug(r)===slug))return 'An article with this URL already exists. Edit the original article.';
 if(!['draft','published'].includes(record.status))return 'Choose editorial status draft or published.';
 if(record.status==='draft')return; // Deliberate editorial preview, not a readable published article.
 const nonempty=v=>typeof v==='string'&&v.trim();
 if(!nonempty(record.title)||!nonempty(record.author)||!nonempty(record.excerpt)||!nonempty(record.destination)||!['Destinations','Trekking','Expeditions','Climbing','Travel Tips','Culture','Seasons'].includes(record.category))return 'Complete the article title, verified author, category, destination and excerpt.';
 const day=record.publishedAt;if(typeof day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(day)||!Number.isFinite(Date.parse(day))||new Date(day).toISOString().slice(0,10)!==day)return 'Enter a real publication date (YYYY-MM-DD).';
 const cover=record.image??record.cover;if(typeof cover!=='string'||!((/^\/(?:images|indus-optimized)\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(cover)&&!cover.includes('..'))||/^\/api\/media\?path=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/.test(cover)))return 'Choose a supported article cover image.';
 let sections=record.sections;if(typeof sections==='string'){try{sections=JSON.parse(sections);}catch{try{sections=sections.split(/\r?\n/).filter(x=>x.trim()).map(x=>JSON.parse(x));}catch{sections=[];}}}
 const multimediaError=validateBlogMedia(sections);if(multimediaError)return multimediaError;
 if(!Array.isArray(sections)||!sections.some(x=>x&&typeof x.heading==='string'&&Array.isArray(x.paragraphs)&&x.paragraphs.every(v=>typeof v==='string')&&x.paragraphs.some(v=>v.trim().length>100)))return 'Add reviewed article content before publishing. Save incomplete articles as drafts.';
}

// Guest review photos must be uploaded, never arbitrary URLs or data URIs.
export function isGuestReviewPhoto(value){return typeof value==='string'&&/^(?:\/api\/media\?path=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp|\/api\/guest-review-photo\?id=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/.test(value);}
