// Shared by admin and public CMS. Keep the two copies byte-identical.
const clean=(v,max=12000)=>typeof v==='string'&&v.trim()&&v.length<=max?v.trim():undefined;
export function videoSource(value){
 if(typeof value!=='string'||value.length>500)return;
 try{
  const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.port)return;
  const segments=u.pathname.split('/').filter(Boolean);let id;
  if(['youtube.com','www.youtube.com','m.youtube.com'].includes(u.hostname)){
   id=u.pathname==='/watch'?u.searchParams.get('v'):segments.length===2&&['shorts','embed','live'].includes(segments[0])?segments[1]:null;
  }else if(u.hostname==='youtu.be'&&segments.length===1)id=segments[0];
  if(id&&/^[A-Za-z0-9_-]{11}$/.test(id))return {provider:'youtube',id,embed:'https://www.youtube-nocookie.com/embed/'+id};
  if(['vimeo.com','www.vimeo.com','player.vimeo.com'].includes(u.hostname)){
   // Public, numeric Vimeo URLs only. Unlisted/private videos are not supported.
   id=u.hostname==='player.vimeo.com'&&segments.length===2&&segments[0]==='video'?segments[1]:segments.length===1?segments[0]:null;
   if(id&&/^\d{1,12}$/.test(id))return {provider:'vimeo',id,embed:'https://player.vimeo.com/video/'+id};
  }
 }catch{}
}
export function safeBlogImage(v){
 return typeof v==='string'&&((/^\/(?:images|indus-optimized)\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(v)&&!v.includes('..'))||/^\/api\/media\?path=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/.test(v))?v:undefined;
}
function photo(x,resolve){
 const src=safeBlogImage(x?.src),alt=clean(x?.alt,250);
 if(!src||!alt)return;
 const publicSrc=resolve(src);if(!publicSrc)return;
 return {src:publicSrc,alt,caption:clean(x.caption,500)||''};
}
function safeLink(v){
 if(typeof v!=='string'||v.length>1000)return;
 if(/^\/(?!\/)[^\\\s]*$/.test(v))return v;
 try{const u=new URL(v);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href;}catch{}
}
function date(v){return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v?v:undefined}
export function normalizeBlogBlock(b,resolve=x=>x){
 if(!b||typeof b!=='object'||Array.isArray(b))return;
 const t=b.type;
 if(t==='paragraph'||t==='heading'||t==='quote'){
  const text=clean(b.text,t==='heading'?200:12000);return text?{type:t,text}:undefined;
 }
 if(t==='image'){const p=photo(b,resolve);return p?{type:t,...p}:undefined;}
 if(t==='gallery'){
  if(!Array.isArray(b.images)||!b.images.length||b.images.length>12)return;
  const images=b.images.map(x=>photo(x,resolve));return images.every(Boolean)?{type:t,images}:undefined;
 }
 if(t==='video'){
  const source=videoSource(b.url),title=clean(b.title,200),thumbnail=b.thumbnail?safeBlogImage(b.thumbnail):undefined;
  if(!source||!title||(b.thumbnail&&!thumbnail))return;
  const src=thumbnail?resolve(thumbnail):undefined;if(thumbnail&&!src)return;
  return {type:t,url:b.url,title,description:clean(b.description,2000)||'',caption:clean(b.caption,500)||'',thumbnail:src||'',uploadDate:date(b.uploadDate)||'',...source};
 }
 if(t==='link'){const href=safeLink(b.href),text=clean(b.text,250);return href&&text?{type:t,href,text}:undefined;}
 if(t==='list'){
  const items=typeof b.items==='string'?b.items.split(/\r?\n/).map(x=>x.trim()).filter(Boolean):[];
  return items.length&&items.length<=50&&items.every(x=>x.length<=1000)?{type:t,items,ordered:b.ordered===true}:undefined;
 }
 if(t==='table'){
  const rows=typeof b.rows==='string'?b.rows.split(/\r?\n/).filter(x=>x.trim()).map(x=>x.split('|').map(y=>y.trim())):[];
  return rows.length>=2&&rows.length<=40&&rows[0].length>=2&&rows[0].length<=8&&rows.every(r=>r.length===rows[0].length&&r.every(x=>x.length<=500))?{type:t,rows}:undefined;
 }
}
export function blogParagraphs(blocks){return blocks.filter(b=>b?.type==='paragraph'&&typeof b.text==='string').map(b=>b.text);}
export function normalizeBlogSections(sections,resolve=x=>x){
 if(!Array.isArray(sections)||!sections.length||sections.length>40)return;
 const result=[];
 for(const section of sections){
  if(!section||typeof section.heading!=='string')return;
  if(!Object.hasOwn(section,'blocks')){
   if(!Array.isArray(section.paragraphs)||!section.paragraphs.every(p=>typeof p==='string'))return;
   result.push({heading:section.heading,paragraphs:section.paragraphs});continue;
  }
  if(!clean(section.heading,200)||!Array.isArray(section.blocks)||!section.blocks.length||section.blocks.length>80)return;
  const blocks=section.blocks.map(b=>normalizeBlogBlock(b,resolve));
  if(!blocks.every(Boolean))return;
  result.push({heading:section.heading,paragraphs:blogParagraphs(blocks),blocks});
 }
 return result;
}
export function readBlogSections(sections){
 if(Array.isArray(sections))return sections;
 if(typeof sections!=='string')return;
 try{const a=JSON.parse(sections);if(Array.isArray(a))return a;}catch{}
 try{return sections.split(/\r?\n/).filter(x=>x.trim()).map(x=>JSON.parse(x));}catch{}
}
export function containsBlogBlocks(sections){return !!readBlogSections(sections)?.some(s=>s&&Object.hasOwn(s,'blocks'));}
export function validateBlogMedia(value){
 const sections=readBlogSections(value);
 if(!containsBlogBlocks(sections))return '';
 if(!normalizeBlogSections(sections))return 'Complete all multimedia blocks: valid video URLs, image ALT text, headings and content are required.';
 if(sections.some(s=>Array.isArray(s.blocks)&&JSON.stringify(s.paragraphs)!==JSON.stringify(blogParagraphs(s.blocks))))return 'Article paragraph projection does not match the media blocks. Reopen and save the draft.';
 return '';
}
