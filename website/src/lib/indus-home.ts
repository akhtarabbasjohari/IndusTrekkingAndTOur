// Pure homepage content adapters; safe to import from client and server components.
export type Fields = Record<string, unknown>;
export const str = (v: unknown, fallback = ''): string => typeof v === 'string' ? v : fallback;
export function link(v:unknown,fallback:string):string {return typeof v==='string' && /^(?:\/(?!\/)|#)[^\\\s]*$/.test(v)?v:fallback;}
export function image(v:unknown,fallback=''):string {
 if(typeof v!=='string')return fallback;
 const m=/^\/api\/media\?path=([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp)$/.exec(v);
 if(m)return '/api/public-media?path='+m[1];
 return /^\/(?:images|indus-optimized)\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(v)&&!v.includes('..')?v:fallback;
}
export function cards<T>(p:Fields|undefined, fallback:readonly T[], map:(r:Fields)=>T):T[]{
 if(!p || !Object.prototype.hasOwnProperty.call(p,'items'))return [...fallback];
 const raw=p.items; let rows:unknown[];
 if(Array.isArray(raw))rows=raw; else if(typeof raw==='string'){try{const decoded=JSON.parse(raw);if(!Array.isArray(decoded))throw Error('Expected array');rows=decoded;}catch{try{rows=raw.trim()?raw.split(/\r?\n/).filter(x=>x.trim()).map(x=>JSON.parse(x)):[];}catch{return [...fallback];}}}else return [...fallback];
 if(!rows.every(r=>r && typeof r==='object'&&!Array.isArray(r)))return [...fallback];
 return (rows as Fields[]).filter(r=>r.visible!==false).slice(0,100).map(map);
}
export const keys=['Hero','TrustSection','AdventureTypes','AdventureResults','TeamSection','GallerySection','TravelerExperiences','TravelGuides','GuestReviews'] as const;
export type HomeKey=typeof keys[number];
export function order(layout:Fields|undefined, sections:Partial<Record<HomeKey,Fields>>):HomeKey[]{
 const result:HomeKey[]=[];const seen=new Set<HomeKey>();
 if(Array.isArray(layout?.sections))for(const row of layout.sections){const k=(row?.key??row?.id) as HomeKey;if(!keys.includes(k)||seen.has(k))continue;seen.add(k);if(row.visible!==false&&sections[k]?.visible!==false)result.push(k);}
 for(const k of keys)if(!seen.has(k)&&sections[k]?.visible!==false)result.push(k);
 return result;
}
