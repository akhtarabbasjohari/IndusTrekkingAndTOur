// Node 24; read-only fixture checks. No live CMS writes.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {commercialAdventureSchema}=require('../src/lib/cms/commercial-adventure-schema.ts');
const origin=new URL('https://industrekking.com');
const make=(kind)=>({kind,slug:'sample-adventure',title:'Sample adventure',intro:'Discuss your preferred trekking arrangements and request a written quotation.'});
const policy=(t)=>({index:true,sitemap:true,path:'/'+t.kind+'/'+t.slug,canonical:'/'+t.kind+'/'+t.slug});
for(const kind of ['trekking','expeditions','climbing','journeys']){
 const t=make(kind),p=policy(t),url=origin.origin+p.path;
 const graph=commercialAdventureSchema(origin,t,p,origin.origin+'/images/sample.webp')['@graph'];
 assert.equal(graph.length,3);
 assert.equal(graph[0].url,url);
 assert.equal(graph[1]['@type'],'Service');
 assert.equal(graph[1].description,t.intro);
 assert.equal(graph[1].provider['@id'],origin.origin+'/#organization');
 assert.equal(graph[2].itemListElement[1].item,origin.origin+'/'+kind);
 assert.equal(graph[2].itemListElement[2].item,url);
 assert.equal(new Set(graph.map(x=>x['@id'])).size,3);
 assert.ok(graph.every(x=>!x['@id'].includes('/destinations/')));
 assert.equal(graph[1].image,origin.origin+'/images/sample.webp');
 assert.ok(!('offers' in graph[1])&&!('aggregateRating' in graph[1])&&!('review' in graph[1]));
 assert.equal(commercialAdventureSchema(origin,t,{...p,index:false}),undefined);
 assert.equal(commercialAdventureSchema(origin,t,{...p,sitemap:false}),undefined);
 assert.equal(commercialAdventureSchema(origin,t,{...p,canonical:'/destinations'+p.path}),undefined);
 assert.equal(commercialAdventureSchema(origin,t,{...p,path:'/other'}),undefined);
 assert.equal(commercialAdventureSchema(origin,{...t,intro:' '},p),undefined);
 assert.equal(commercialAdventureSchema(origin,t,p,'https://other.example/image.jpg')['@graph'][1].image,undefined);
 console.log('PASS: commercial schema, canonical gate, breadcrumbs and verified claims for '+kind);
}
const page=fs.readFileSync(path.join(__dirname,'../src/components/adventure-detail/CommercialAdventurePage.tsx'),'utf8');
assert.match(page,/commercialAdventureSchema\(origin,trip,commercialIndexPolicy\(entry,await getDestinationSeo\(entry\)\),schemaImage\(origin,trip.image\)\)/);
assert.match(page,/<JsonLd data=\{schema\}/);
console.log('PASS: existing public page, current index policy and shared JSON-LD renderer connected');
