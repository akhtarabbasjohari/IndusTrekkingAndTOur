// Exercise actual route handlers with isolated mocks; no external requests or database writes.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module'),ts=require('typescript');
const root=path.resolve(__dirname,'../..');
let allowed=true,result={data:{ok:true},error:null},rpc=[],refresh=[],tags=[],paths=[],refreshCode=200;
const load=Module._load;
Module._load=function(name,...args){if(name==='../../../lib/request-origin')return {isAllowedOrigin:()=>allowed};if(name==='../../../lib/supabase-server')return {serverSupabase:async()=>({rpc:async(...a)=>{rpc.push(a);return result;}})};if(name==='next/cache')return {revalidateTag:(...a)=>tags.push(a),revalidatePath:(...a)=>paths.push(a)};return load.call(this,name,...args);};
require.extensions['.ts']=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText,f);
const admin=require(path.join(root,'admin/app/api/content/route.ts'));
const website=require(path.join(root,'website/src/app/api/revalidate-home/route.ts'));
const secret='fixture-only-'.repeat(5);process.env.INDUS_HOME_REVALIDATION_SECRET=secret;process.env.INDUS_HOME_REVALIDATION_URL='https://fixture.invalid/revalidate';
global.fetch=async(url,options)=>{assert.equal(url,'https://fixture.invalid/revalidate');refresh.push(options);return new Response(null,{status:refreshCode});};
const request=(changes)=>new Request('https://fixture.invalid/api/content',{method:'POST',body:JSON.stringify({changes})});
let count=0;async function test(name,fn){allowed=true;result={data:{ok:true},error:null};rpc=[];refresh=[];tags=[];paths=[];refreshCode=200;await fn();count++;console.log('PASS '+name);}
(async()=>{
 await test('invalid origin prevents any database write',async()=>{allowed=false;assert.equal((await admin.POST(request([{action:'publish'}]))).status,403);assert.equal(rpc.length,0);});
 await test('invalid batch rejected without database write',async()=>{assert.equal((await admin.POST(request(null))).status,400);assert.equal(rpc.length,0);});
 await test('unauthorized RPC cannot refresh public caches',async()=>{result={error:{code:'42501'}};assert.equal((await admin.POST(request([{action:'publish'}]))).status,403);assert.equal(refresh.length,0);});
 await test('revision conflict cannot refresh public caches',async()=>{result={error:{code:'40001'}};assert.equal((await admin.POST(request([{action:'publish'}]))).status,409);assert.equal(refresh.length,0);});
 await test('draft request does not trigger public refresh',async()=>{const r=await admin.POST(request([{action:'draft'}]));assert.equal(r.status,200);assert.equal(r.headers.get('X-Indus-Publish-Refresh'),'not-requested');assert.equal(refresh.length,0);});
 await test('publish sends authenticated refresh after successful RPC',async()=>{const r=await admin.POST(request([{action:'publish'}]));assert.equal(r.status,200);assert.equal(rpc[0][0],'indus_workspace_write');assert.equal(refresh[0].headers.Authorization,'Bearer '+secret);assert.equal(r.headers.get('X-Indus-Publish-Refresh'),'accepted');});
 await test('failed refresh is reported as deferred, not successful',async()=>{refreshCode=503;const r=await admin.POST(request([{action:'delete'}]));assert.equal(r.status,200);assert.equal(r.headers.get('X-Indus-Publish-Refresh'),'deferred');});
 await test('public refresh rejects invalid authorization',async()=>{assert.equal((await website.POST(new Request('https://fixture.invalid'))).status,403);assert.equal(tags.length,0);});
 await test('authorized refresh invalidates both public tags and homepage',async()=>{const r=await website.POST(new Request('https://fixture.invalid',{headers:{Authorization:'Bearer '+secret}}));assert.equal(r.status,200);assert.deepEqual(tags,[['indus-homepage',{expire:0}],['indus-public-content',{expire:0}]]);assert.deepEqual(paths,[['/','layout']]);});
 console.log(`${count}/${count} mocked publishing handler tests passed`);
})().catch(e=>{console.error(e);process.exitCode=1});
