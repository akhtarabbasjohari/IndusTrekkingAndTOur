import 'server-only';
import {cache} from 'react';
import {readFeature} from './content';
import {image} from '../indus-home';
import defaults from './knowledge-defaults.json';
export const guideSlugs=defaults.map(f=>f.slug.replace('knowledge-',''));
export const getGuide=cache(async(slug:string)=>{const f=defaults.find(x=>x.slug==='knowledge-'+slug);if(!f)return null;const rows=await readFeature(f.slug);const row=rows.length===1?rows[0]:undefined;const p=row?.publicData as Partial<typeof f.defaults>|undefined;const data={...f.defaults,...p};return {...data,slug,img:image(row?.image,f.image),href:'/travel-guides/'+slug};});
export async function getGuides(){return (await Promise.all(guideSlugs.map(getGuide))).filter((g):g is NonNullable<typeof g>=>g!==null);}
