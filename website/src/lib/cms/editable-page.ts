import {readFeature} from './content';
import {localLink,publishedHeroImage} from '../indus-published';
export async function editablePage(slug:string,defaults:Record<string,string>,originalImage:string){
 const rows=await readFeature(slug);const row=rows.length===1?rows[0]:undefined;const data=row?.publicData;const values=data&&typeof data==='object'&&!Array.isArray(data)?data as Record<string,unknown>:{};
 const copy=(key:string):string=>{const original=defaults[key]??'';const candidate=values[key];if(original.startsWith('/images/'))return publishedHeroImage(candidate)??original;if(original.startsWith('/')||original.startsWith('#'))return localLink(candidate)??original;return typeof candidate==='string'&&candidate.trim()?candidate:original;};
 return {copy,pageImage:publishedHeroImage(row?.image)??originalImage};
}
