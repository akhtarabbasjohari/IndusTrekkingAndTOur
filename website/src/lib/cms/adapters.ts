import {publishedImage,localLink,text} from '../indus-published';
import type {PublishedFields} from './content';
import type {Adventure} from '@/content/indus-adventures-original';
export function rows(v:unknown):unknown[]|undefined {if(Array.isArray(v))return v;if(typeof v!=='string')return;if(!v.trim())return [];try{const x=JSON.parse(v);if(Array.isArray(x)&&x.every(y=>typeof y==='object'))return x;}catch{}try{return v.split(/\r?\n/).filter(x=>x.trim()).map(x=>JSON.parse(x));}catch{return;}}
function obj(v:unknown):Record<string,unknown>|undefined{return v&&typeof v==='object'&&!Array.isArray(v)?v as Record<string,unknown>:undefined;}
export function links(v:unknown){return rows(v)?.flatMap(x=>{const p=obj(x),label=text(p?.label),href=localLink(p?.href??p?.link);return label&&href?[{label,href,ready:p?.ready!==false}]:[];});}
export function faqs(v:unknown){return rows(v)?.flatMap(x=>{const p=obj(x),q=text(p?.q),a=text(p?.a);return q&&a?[{q,a}]:[];});}
export function external(v:unknown):string|undefined{if(v==='')return '';if(typeof v!=='string')return;try{const u=new URL(v);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href;}catch{}}
export function adventure(trip:Adventure,p?:PublishedFields):Adventure{if(!p||p.visible===false)return trip;return {...trip,title:text(p.title)??trip.title,intro:text(p.description)??trip.intro,region:text(p.location)??trip.region,level:text(p.difficulty)??trip.level,season:text(p.season)??trip.season,altitude:text(p.altitude)??trip.altitude,image:publishedImage(p.image)??trip.image,secondImage:publishedImage(Array.isArray(p.gallery)?p.gallery[0]:undefined)??trip.secondImage,thirdImage:publishedImage(Array.isArray(p.gallery)?p.gallery[1]:undefined)??trip.thirdImage};}
