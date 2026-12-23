import assert from 'node:assert/strict';
import {prepareMissingSeo,seoPagePlan} from './seo-missing-fields.mjs';
const paths=Object.keys(seoPagePlan);
const inventory={version:1,origin:'https://industrekking.com',pages:paths.map(p=>({path:p,status:200,title:'Verified title '+p,description:'Verified description '+p,canonical:new URL(p,'https://industrekking.com').href,robots:'index, follow',ogTitle:'Verified social title '+p,ogDescription:'Verified social description '+p,ogImages:['https://industrekking.com/images/sample.webp'],missingAlt:0}))};
const registry=paths.map(p=>({path:p,mode:'standard',b:'SEO:Page SEO',r:{_key:seoPagePlan[p].key,_rev:'revision',id:seoPagePlan[p].key,visible:true,index:true,sitemap:true}}));
registry[0].r.metaTitle='Editorial title';registry[0].r.keywords='Editorial keywords';registry[0].r.ogTitle='Editorial OG title';
const initial=JSON.stringify(registry),plan=prepareMissingSeo(inventory,registry);
assert.equal(plan.pages,89);assert.equal(plan.changes.length,89);assert.equal(JSON.stringify(registry),initial);
const first=plan.changes.find(x=>x.path===paths[0]);assert.equal(first.values.metaTitle,undefined);assert.equal(first.values.keywords,undefined);assert.equal(first.values.ogTitle,undefined);assert.equal(first.values.metaDescription,inventory.pages[0].description);
assert.equal(first.values.ogImage,'/images/sample.webp');
assert.equal(new Set(Object.values(seoPagePlan).map(x=>x.fields.focus.toLowerCase())).size,89);
const hidden=structuredClone(registry);hidden[1].r.visible=false;assert.equal(prepareMissingSeo(inventory,hidden).changes.length,88);
const missing=registry.slice(1);assert.equal(prepareMissingSeo(inventory,missing).changes.length,88);
const duplicate=registry.concat(registry[0]);assert.equal(prepareMissingSeo(inventory,duplicate).changes.length,88);
const wrong=structuredClone(inventory);wrong.pages[0].canonical='https://evil.example';assert.throws(()=>prepareMissingSeo(wrong,registry));
const unsafe=structuredClone(inventory);unsafe.pages[0].ogImages=['https://evil.example/a.jpg'];assert.equal(prepareMissingSeo(unsafe,registry).changes[0].values.ogImage,undefined);
for(const x of plan.changes){const r=registry.find(y=>y.r._key===x.key).r;Object.assign(r,x.values);}
assert.equal(prepareMissingSeo(inventory,registry).changes.length,0);
console.log('PASS: 89/89 page mappings, existing metadata protected, no mutation, hidden and ambiguous records skipped, unsafe images rejected, idempotence');
