// Shared pure content model. Keep the admin and public copies identical.
/** @param {unknown} v */
export function cmsText(v){return typeof v==='string'?v.trim():'';}
/** @param {unknown} v */
export function cmsLines(v){return (Array.isArray(v)?v:typeof v==='string'?v.split(/\r?\n/):[]).filter(x=>typeof x==='string').map(x=>x.trim()).filter(Boolean);}
/** @param {unknown} v */
export function cmsImage(v){if(typeof v!=='string')return '';if(/^\/(?:images|indus-optimized)\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(v)&&!v.includes('..'))return v;if(/^\/api\/(?:public-)?media\?path=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/.test(v))return v;return '';}
/** @param {Record<string,unknown>} [p] @param {unknown} [images] */
export function tripContent(p={},images=[]){const price=typeof p.price==='number'&&Number.isFinite(p.price)?String(p.price):cmsText(p.price);const facts=[['Duration',cmsText(p.duration)],['Indicative price',price?[cmsText(p.currency),price].filter(Boolean).join(' '):''],['Group size',cmsText(p.groupSize)],['Fitness requirements',cmsText(p.fitness)]].filter(x=>x[1]);const lists=[{title:'Included services',kind:'included',items:cmsLines(p.included)},{title:'Excluded services',kind:'excluded',items:cmsLines(p.excluded)},{title:'Departure information',kind:'departures',items:cmsLines(p.departures)}].filter(x=>x.items.length);const gallery=Array.isArray(images)?[...new Set(images.map(cmsImage).filter(Boolean))]:[];return {facts,lists,gallery,hasContent:!!(facts.length||lists.length||gallery.length)};}
/** Validate supported adventure fields, without imposing new rules on other CMS record types. @param {Record<string,unknown>} p */
export function validateTripContent(p){if(p.visible===false)return '';if(!validGalleryAlts(p.galleryAlt,p.gallery))return 'Gallery ALT: use up to 300 characters per image.';if(p.gallery!=null&&p.gallery!==''&&(!Array.isArray(p.gallery)||p.gallery.some(x=>!cmsImage(x)||String(x).startsWith('/api/public-media'))))return 'Adventure gallery: choose valid uploaded or local image files.';for(const k of ['included','excluded','departures']){const v=p[k];if(v!=null&&typeof v!=='string'&&(!Array.isArray(v)||v.some(x=>typeof x!=='string')))return 'Use text or a list of text for '+k+'.';}return '';}

// Visually reviewed built-in illustrations (do not infer a specific summit or trip).
const builtinGalleryAlt={
 '/images/adventure-types/indus-trekking.jpg':'Trekkers with backpacks and poles crossing snow below steep mountains',
 '/images/adventure-types/indus-expeditions.jpg':'Snow-covered pyramidal mountain peak rising between rocky glacier walls',
 '/images/adventure-types/indus-climbing.jpg':'Tall granite rock towers rising beside snow-covered mountain ridges',
 '/images/adventure-types/indus-tours.jpg':'Golden autumn trees above a winding river in a mountain valley'
};
// ALT descriptions are keyed by the original image reference, not gallery order.
/** @param {unknown} descriptions @param {unknown} src @param {string} [fallback] */
export function galleryAltFor(descriptions,src,fallback=''){
 const image=cmsImage(src);if(!image)return fallback;
 fallback=Object.prototype.hasOwnProperty.call(builtinGalleryAlt,image)?builtinGalleryAlt[image]:fallback;
 if(!descriptions||typeof descriptions!=='object'||Array.isArray(descriptions))return fallback;
 const key=image.replace('/api/public-media?','/api/media?');
 const value=Object.prototype.hasOwnProperty.call(descriptions,key)?descriptions[key]:undefined;
 return typeof value==='string'&&value.trim()?value.trim().slice(0,300):fallback;
}
/** @param {unknown} descriptions @param {unknown} images */
export function validGalleryAlts(descriptions,images){
 if(descriptions==null)return true;
 return typeof descriptions==='object'&&!Array.isArray(descriptions)&&Object.entries(descriptions).every(([src,alt])=>!!cmsImage(src)&&!src.startsWith('/api/public-media?')&&typeof alt==='string'&&alt.length<=300);
}
