const assert=require('node:assert/strict');
const fs=require('node:fs');
const {registerHooks}=require('node:module');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const root=path.resolve(__dirname,'../src');
// Native Node 24 TS loader for this isolated model; no Next runtime or network.
registerHooks({
 resolve(specifier,context,next){
  if(specifier.startsWith('@/'))return next(pathToFileURL(path.join(root,specifier.slice(2)+'.ts')).href,context);
  return next(specifier,context);
 },
 load(url,context,next){
  if(url.endsWith('/route-model.ts')){
   const source=fs.readFileSync(new URL(url),'utf8').replace(/import (\w+) from '(\.\/[^']+\.json)';/g,(_,name,file)=>'const '+name+'='+fs.readFileSync(new URL(file,url),'utf8')+';');
   return {format:'module-typescript',source,shortCircuit:true};
  }
  return next(url,context);
 }
});
(async()=>{
 const {routeModel}=await import('../src/components/maps/route-model.ts');
 const {parsePlan}=await import('../src/lib/cms/itinerary.ts');
 const {galleryAltFor,validGalleryAlts}=await import('../src/lib/cms/cms-content-model.js');
 const admin=await import('../../admin/lib/admin2-itinerary.mjs');
 const compact=raw=>parsePlan({itinerary:raw}).days;
 const names=model=>model.visits.map(v=>v.label);
 const model=days=>routeModel('k2-gondogoro-la-trek',days,[],false,true);
 const gondogoro=model(compact('Day 1: Islamabad hotel\nDay 2: Fly Skardu 2230m hotel\nDay 3: Askole\nDay 4: Paiyu\nDay 5: Goro 2\nDay 6: Concordia\nDay 7: Ali Camp\nDay 8: Gondogoro La\nDay 9: Khuspang\nDay 10: Hushe'));
 assert.deepEqual(names(gondogoro),['Islamabad','Skardu','Askole','Paiju','Goro II','Concordia','Ali Camp','Gondogoro La','Khuspang','Hushe']);
 assert.ok(gondogoro.visits.every(v=>v.coordinate));assert.ok(gondogoro.legs.every(l=>!l.track));
 const fairy=model(compact('Day 1: Islamabad to Chilas 1,265 m, hotel\nDay 2: Chilas to Raikot Bridge, jeep to Tato 2,600 m, walk to Fairy Meadows 3,300 m, cottage'));
 assert.deepEqual(names(fairy),['Islamabad','Chilas','Raikot Bridge','Tattu','Fairy Meadows']);
 const mixed=compact('Day 1: Islamabad\nDay 2: Fly Skardu\nDay 3: Skardu or Gilgit\nDay 4: Trek to a new unverified location');
 mixed[0].from='Islamabad';mixed[0].to='Skardu';
 assert.equal(names(model(mixed)).filter(x=>x==='Skardu').length,1);
 assert.ok(model(mixed).visits.at(-2).conditional&&!model(mixed).visits.at(-2).coordinate);
 assert.ok(model(mixed).visits.at(-1).conditional&&!model(mixed).visits.at(-1).coordinate);
 assert.deepEqual(names(routeModel('k2-base-camp-trek',compact('Day 1: Islamabad\nDay 2: Skardu'),[],true,true)),['Islamabad','Skardu']);
 assert.deepEqual(names(routeModel('changi-tower',compact('Travel arrival and initial briefing\nRoute access and preparation\nMain mountain activity, subject to conditions\nReturn and contingency arrangements'),[],false,true)),[]);
 console.log('PASS: compact routes, aliases, shared endpoints, unresolved alternatives, no invented archived K2 stops or tracks');
 const image='/images/adventure-types/indus-trekking.jpg',other='/images/adventure-types/indus-tours.jpg';
 const cloud='/api/media?path=01234567-1234-1234-1234-123456789abc.webp';
 const alt={[image]:'  Hikers crossing snow  ',[cloud]:'Expedition camp'};
 assert.equal(galleryAltFor(alt,image),'Hikers crossing snow');
 assert.equal(galleryAltFor(alt,cloud.replace('/api/media?','/api/public-media?')),'Expedition camp');
 assert.match(galleryAltFor({},other),/autumn/);
 assert.equal(galleryAltFor({},'/images/unknown.jpg','Unreviewed photograph'),'Unreviewed photograph');
 assert.ok(validGalleryAlts(alt,[image,cloud]));
 assert.ok(!validGalleryAlts({'https://example.com/photo.jpg':'No'},[]));
 const day={title:'Day 1',mode:'Walk',time:'2 hours',overnight:'Camp',details:'Hike',gallery:[cloud,image],galleryAlt:alt};
 assert.equal(admin.validateDays([day]),'');
 assert.ok(admin.validateDays([{...day,galleryAlt:{[image]:'x'.repeat(301)}}]));
 const published=parsePlan({itinerary:[day]}).days[0];
 assert.equal(galleryAltFor(published.galleryAlt,published.gallery[0]),'Expedition camp');
 assert.equal(galleryAltFor(published.galleryAlt,published.gallery[1]),'Hikers crossing snow');
 assert.deepEqual(admin.readDays([day])[0],day);
 assert.equal(fs.readFileSync(path.join(root,'lib/cms/cms-content-model.js'),'utf8'),fs.readFileSync(path.join(root,'../../admin/lib/cms-content-model.js'),'utf8'));
 console.log('PASS: visually reviewed built-in ALT, CMS override, public-media conversion, ordering, day round trip, validation and shared-model parity');
})().catch(err=>{console.error(err);process.exitCode=1;});
