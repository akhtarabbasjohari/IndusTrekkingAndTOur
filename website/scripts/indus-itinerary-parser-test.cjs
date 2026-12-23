const assert=require('node:assert/strict'),path=require('node:path');
(async()=>{const root=path.resolve(__dirname,'../..');const {pathToFileURL}=require('node:url');const {parsePlan}=await import(pathToFileURL(path.join(root,'website/src/lib/cms/itinerary.ts')));const {readDays}=await import(pathToFileURL(path.join(root,'admin/lib/admin2-itinerary.mjs')));const day=(n,t)=>`Day ${n}: ${t}\nWalk\n4 hours\nCamp\nDescription ${t}`;for(const [v,count] of [[day(1,'A')+'\n'+day(2,'B'),2],[day(1,'A')+'\n\n'+day(2,'B'),2],[day('1–3','A')+'\n'+day(4,'B'),2],[day(1,'A')+'\r\n'+day(2,'B'),2]]){const p={itinerary:v};const before=JSON.stringify(p);const d=parsePlan(p).days;assert.equal(d.length,count);assert.deepEqual(d,readDays(v));assert.equal(JSON.stringify(p),before);assert.equal(d[1].details,'Description B');}assert.match(readDays(day('1–3','A'))[0].title,/1–3/);const d={title:'X',mode:'Walk',time:'2h',overnight:'Camp',details:'Text',gallery:['/images/a.webp']};assert.deepEqual(parsePlan({itinerary:[d]}).days,[d]);assert.deepEqual(readDays([d]),[d]);assert.equal(parsePlan({visible:false,itinerary:day(1,'A')}),undefined);assert.equal(readDays('bad'),null);assert.equal(parsePlan({itinerary:'bad'}).days,undefined);console.log('PASS: parser parity, adjacent days, ranges, CRLF, structured images, isolation and legacy invalid input');})().catch(e=>{console.error(e);process.exitCode=1});
;(async()=>{
 const {parsePlan,legacyStageHeadings,COMPACT_DETAIL_UNSPECIFIED}=await import('../src/lib/cms/itinerary.ts');
 const {readDays}=await import('../../admin/lib/admin2-itinerary.mjs');

 const samples=[
  [Array.from({length:21},(_,i)=>'Day '+(i+1)+': Published stage '+(i+1)).join('\n'),21],
  [Array.from({length:19},(_,i)=>'Day '+(i+1)+': Published stage '+(i+1)).join('\n'),19],
  ['Day 1: Islamabad hotel. Day 2: Fly Skardu, hotel. Day 3: Skardu preparations, hotel.',3],
  ['Day 1: Arrival.\nDays 2\u201344: Expedition period.\nDay 45: Return.',3],
  ['Stage 1: Access.\nStages 2 to 4: Conditional climb.\nStage 5: Return.',3],
  ['Day 1: Arrival\r\nDay 2: Depart\r\nAdditional note.',2]
 ];

 for(const [v,n] of samples){
  const p={itinerary:v};
  const before=JSON.stringify(p);
  const d=parsePlan(p).days;
  assert.equal(d.length,n);
  assert.equal(legacyStageHeadings(v).length,n);
  assert.deepEqual(d,readDays(v));
  assert.equal(JSON.stringify(p),before);
  assert.ok(d.every(x=>x.mode===COMPACT_DETAIL_UNSPECIFIED&&x.details.trim()));
 }

 assert.equal(readDays('Day 1: A. Day 1: Repeated.'),null);
 assert.equal(readDays('Day 1: A. Day 2:'),null);
 assert.equal(readDays('Day 1: A. Days 4\u20132: Invalid range.'),null);
 assert.equal(parsePlan({itinerary:'Day 1: A. Day 1: Repeated.'}).days,undefined);
 assert.equal(readDays('Day 1: Arrival.\nDays 2\u201344: Expedition period.\nDay 45: Return.')[1].title,'Day 2\u201344: Expedition period.');
 assert.equal(readDays('Day 1: A.\nDay 3: B.')[1].title,'Day 3: B.');
 assert.equal(readDays('Day 1: A. Day 2: B.')[0].details,'A.');

 assert.equal(readDays('Day 1: A. Days 2\u20144: B. Day 5: C.').length,3);
 assert.equal(readDays('Day 1?3: Invalid range.'),null);
 assert.match(readDays('Day 1\u20133: Range.')[0].title,/1\u20133/);
 console.log('PASS: compact multiline and inline stages, grouped ranges, source preservation, invalid overlap and admin/website parity');
})().catch(e=>{console.error(e);process.exitCode=1;});

;(async()=>{
 const a=await import('../../admin/lib/admin2-itinerary.mjs');
 const w=await import('../src/lib/cms/itinerary.ts');
 const lines=["Travel arrival and initial briefing","Route access and preparation","Main mountain activity, subject to conditions","Return and contingency arrangements"];
 const raw=lines.join('\n'),days=a.readDays(raw);

 assert.equal(days.length,4);
 assert.deepEqual(days.map(d=>d.details),lines);
 assert.deepEqual(days,w.parsePlan({itinerary:raw}).days);
 assert.deepEqual(days,w.parsePlan({itinerary:lines.join('\r\n')}).days);
 assert.ok(a.isConditionalOutline(days)&&w.isConditionalOutline(days));
 assert.equal(a.readDays(raw+'\nUnreviewed text'),null);
 assert.equal(w.parsePlan({itinerary:raw+'\nUnreviewed text'}).days,undefined);
 assert.equal(w.parsePlan({visible:false,itinerary:raw}),undefined);

 console.log('PASS: exact conditional outline, original content, admin parity and structured round-trip');
})().catch(e=>{
 console.error(e);
 process.exitCode=1;
});
