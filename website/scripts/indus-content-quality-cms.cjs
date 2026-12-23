'use strict';
const fs=require('node:fs'),path=require('node:path'),Module=require('node:module'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const {auditRecords}=require('./indus-content-quality.cjs');
function loadReader(){const ts=require('typescript');const file=path.join(root,'src/lib/cms/content.ts');const m=new Module(file,module);m.filename=file;m.paths=module.paths;const original=m.require.bind(m);m.require=n=>n==='server-only'?{}:n==='react'?{cache:f=>f}:original(n);m._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText,file);return m.exports.readAdventureSnapshot;}
function loadPlan(){const ts=require('typescript');const file=path.join(root,'src/lib/cms/itinerary.ts');const m=new Module(file,module);m.filename=file;m.paths=module.paths;m._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText,file);if(typeof m.exports.parsePlan!=='function')throw Error('Missing itinerary parser');return m.exports;}
function parserAware(records,findings){
 const {parsePlan,legacyStageHeadings,COMPACT_DETAIL_UNSPECIFIED}=loadPlan();
 const legacyCodes=new Set(['MERGED_DAY_RISK','DAY_SEQUENCE_REVIEW','UNRECOGNIZED_ITINERARY']);
 const out=findings.filter(f=>!legacyCodes.has(f.code));
 const coverage={visible:0,parsed:0,compactParsed:0,structuredParsed:0,missing:0,unparseable:0,totalStages:0};
 const add=(key,code,detail)=>out.push({key,code,detail});
 for(const [key,p] of Object.entries(records)){
  if(!p||p.visible===false)continue;
  coverage.visible++;
  const v=p.itinerary,days=parsePlan(p)?.days||[];
  if(v==null||v===''||(typeof v==='string'&&!v.trim())||(Array.isArray(v)&&!v.length)){
   coverage.missing++;
   add(key,'MISSING_CMS_ITINERARY','No published CMS itinerary; verify existing reference content or obtain an approved schedule');
   continue;
  }
  const heads=typeof v==='string'?legacyStageHeadings(v.trim()):[];
  if(!days.length){
   coverage.unparseable++;
   add(key,'PARSER_REVIEW',heads.length+' recognized source headings; 0 parsed stages');
  }else{
   coverage.parsed++;
   coverage.totalStages+=days.length;
   if(Array.isArray(v))coverage.structuredParsed++;
   if(days.some(d=>d.mode===COMPACT_DETAIL_UNSPECIFIED))coverage.compactParsed++;
  }
  if(heads.length&&days.length&&days.length!==heads.length)add(key,'PARSER_REVIEW',heads.length+' source headings; '+days.length+' parsed stages');
  let end=0;
  for(const h of heads){
   if(h.start!==end+1||h.end<h.start){
    add(key,'DAY_SEQUENCE_REVIEW','Review gap, overlap or invalid range at '+h.label);
    break;
   }
   end=h.end;
  }
  const duration=typeof p.duration==='string'?p.duration.match(/\b(\d+)(?:\s*(?:to|[-\u2013\u2014])\s*\d+)?\s+days?\b/i):null;
  if(days.length&&duration&&Number(duration[1])>2&&((Array.isArray(v)&&days.length<3)||(heads.length===1&&heads[0].end<Number(duration[1])))){
   add(key,'COMPLETENESS_REVIEW',days.length+' listed stages for a multi-day duration; confirm whether grouped or incomplete');
  }
 }
 return {findings:out,itineraryCoverage:coverage};
}
async function audit(read,parserAwareMode=false){
 const records=await read();
 if(records===null)throw Error('CMS unavailable; no audit result');
 if(!records||typeof records!=='object'||Array.isArray(records))throw Error('Invalid snapshot');
 const findings=auditRecords(records);
 return {publishedRecords:Object.keys(records).length,visibleRecords:Object.values(records).filter(p=>p&&p.visible!==false).length,...(parserAwareMode?parserAware(records,findings):{findings})};
}

async function main(){if(process.argv.includes('--test')){const a={'/trekking/a':{itinerary:'Day 1: A\nDay 2: B'},'/trekking/b':{visible:false,itinerary:123}};const before=JSON.stringify(a);const result=await audit(async()=>a);assert.equal(result.visibleRecords,1);assert.equal(result.findings[0].key,'/trekking/a');assert.equal(JSON.stringify(a),before);await assert.rejects(()=>audit(async()=>null));assert.equal((await audit(async()=>({}))).publishedRecords,0);console.log('PASS: snapshot isolation, unavailable vs empty, no mutation');return;}
require('@next/env').loadEnvConfig(root,true);const url=new URL(process.env.INDUS_SUPABASE_URL||'');if(url.protocol!=='https:'||url.username||url.password)throw Error('Expected HTTPS CMS origin');const key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY||'';if(key.startsWith('sb_secret_'))throw Error('Privileged key refused');if(!key.startsWith('sb_publishable_')){let role;try{role=JSON.parse(Buffer.from(key.split('.')[1],'base64url')).role;}catch{}if(role!=='anon')throw Error('Only public anon/publishable key allowed');}
const fetchOriginal=global.fetch;global.fetch=async(input,init={})=>{const u=new URL(input);if(u.origin!==url.origin||u.pathname!=='/rest/v1/indus_published'||u.searchParams.get('kind')!=='eq.adventure'||u.searchParams.get('select')!=='content_key,payload'||(init.method||'GET').toUpperCase()!=='GET'||init.body)throw Error('Unexpected CMS request blocked');return fetchOriginal(input,{...init,redirect:'error'});};try{const report=await audit(loadReader(),true);console.log(JSON.stringify(report,null,2));}finally{global.fetch=fetchOriginal;}}
main().catch(e=>{console.error('Audit failed:',e.message);process.exitCode=1;});
