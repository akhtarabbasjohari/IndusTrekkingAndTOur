const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const {commercialIndexPolicy:check}=await import(pathToFileURL(path.resolve(__dirname,'../src/lib/cms/commercial-index-policy.ts')).href);
 const entry={key:'/trekking/rush-lake-trek',trip:{kind:'trekking',slug:'rush-lake-trek',intro:'Research on the route, stages, glacier crossings and altitude of Rush Lake in Nagar.'},fields:{commercialMetaTitle:'Rush Lake Trek | Guided Trekking Package in Pakistan | Indus',commercialMetaDescription:'Plan a guided Rush Lake trek in Nagar, Pakistan. Explore Hopar Valley, glacier trails and high-altitude camping, and request a tailored trekking quotation.',commercialDescription:'Discover Rush Lake in Pakistan’s Karakoram on a guided trek through the mountain landscapes of Nagar. Discuss your experience and support requirements with our local team.'}};
 const dest={index:true,follow:true,sitemap:true,fields:{metaTitle:'Rush Lake Trek Pakistan: Route, Itinerary & Altitude | Indus',metaDescription:'Explore the 10-day route via Hopar, Bualtar Glacier and Chidin Harai in Nagar.',description:entry.trip.intro}};
 const ready=check(entry,dest);assert.equal(ready.index,true);assert.equal(ready.sitemap,true);assert.equal(ready.canonical,'/trekking/rush-lake-trek');
 for(const key of ['commercialMetaTitle','commercialMetaDescription','commercialDescription'])assert.equal(check({...entry,fields:{...entry.fields,[key]:''}},dest).index,false,key);
 for(const restriction of ['index','sitemap'])assert.equal(check(entry,{...dest,[restriction]:false}).index,false,restriction);
 assert.equal(check({...entry,fields:{...entry.fields,visible:false}},dest).index,false);
 assert.equal(check({...entry,fields:{...entry.fields,commercialDescription:entry.trip.intro}},dest).index,false);
 assert.equal(check({...entry,fields:{...entry.fields,commercialMetaDescription:dest.fields.metaDescription}},dest).index,false);
 assert.equal(check(entry,{...dest,follow:false}).follow,false);
 for(const kind of ['trekking','expeditions','climbing','journeys'])assert.equal(check({...entry,trip:{...entry.trip,kind}},dest).path,'/'+kind+'/rush-lake-trek');
 console.log('PASS: commercial eligibility, canonical, duplicate/fallback gate, shared restrictions and all four adventure categories');
})().catch(e=>{console.error(e);process.exitCode=1;});
