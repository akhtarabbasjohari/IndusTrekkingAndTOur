import 'server-only';
import {cache} from 'react';
import type {AdventureKind} from '@/content/indus-adventures-original';
import {adventures} from '@/content/indus-adventures';
import {readAdventureSnapshot} from './content';
import {publishedHeroImage} from '../indus-published';
import {buildCatalogue,cardEntry,historicalAdventurePath} from './adventure-catalog-model';
export const getPublishedCatalogue=cache(async()=>{const rows=await readAdventureSnapshot();if(rows===null)throw new Error('Published adventure catalogue temporarily unavailable');return buildCatalogue(rows,adventures,publishedHeroImage);});
export async function getPublishedAdventure(kind:string,slug:string){return (await getPublishedCatalogue()).find(e=>e.trip.kind===kind&&e.trip.slug===slug);}
export async function getPublishedCards(kind:AdventureKind){return (await getPublishedCatalogue()).filter(e=>e.trip.kind===kind).map(cardEntry);}

export async function getHistoricalAdventurePath(kind:string,slug:string){return historicalAdventurePath(await getPublishedCatalogue(),kind,slug);}
