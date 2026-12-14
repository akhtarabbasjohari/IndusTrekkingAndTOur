const fs=require('fs'),path=require('path'),crypto=require('crypto');
const sharp=require(require.resolve('sharp',{paths:[process.cwd()]}));
const root=process.cwd(),pub=path.join(root,'public'),manifestFile=path.join(root,'src/content/indus-image-manifest.json');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):e.isFile()?[path.join(d,e.name)]:[]);
const atomic=(p,b)=>{fs.mkdirSync(path.dirname(p),{recursive:true});const tmp=p+'.indus-tmp';fs.writeFileSync(tmp,b);fs.renameSync(tmp,p);};
const previous=fs.existsSync(manifestFile)?JSON.parse(fs.readFileSync(manifestFile,'utf8')):{};
async function run(){
 const manifest={};let before=0,after=0,changed=0,skipped=0;
 for(const p of walk(path.join(pub,'images')).filter(p=>/\.(jpe?g|png|webp)$/i.test(p)).sort()){
  const rel=path.relative(pub,p).split(path.sep).join('/'),key='/'+rel;
  const data=fs.readFileSync(p),inputHash=hash(data),prev=previous[key];before+=data.length;
  if(prev?.version===2&&prev.servedHash===inputHash&&prev.variants?.every(v=>fs.existsSync(path.join(pub,v.url.slice(1))))){manifest[key]=prev;after+=data.length;skipped++;continue;}
  const meta=await sharp(data).metadata();if(!meta.width||!meta.height||(meta.pages||1)>1){after+=data.length;continue;}
  const ext=path.extname(p).toLowerCase(),jpeg=/^\.jpe?g$/.test(ext),logo=/logo|favicon|\/trust\//i.test(key);
  const widths=logo?[160,320]:[480,768,1024,1440,1920];
  const orientedWidth=[5,6,7,8].includes(meta.orientation)?meta.height:meta.width;
  const targets=[...new Set(widths.map(w=>Math.min(w,orientedWidth)))].sort((a,b)=>a-b);
  // Preserve original source bytes before replacing any JPEG. PNGs/logos are never overwritten.
  let served=data;
  if(jpeg&&!logo){const candidate=await sharp(data).rotate().resize({width:1920,height:1920,fit:'inside',withoutEnlargement:true}).jpeg({quality:84,mozjpeg:true}).toBuffer();if(candidate.length<data.length*0.95){
   const original=path.join(root,'backups','indus-image-originals',inputHash,rel);if(!fs.existsSync(original))atomic(original,data);served=candidate;
  }}
  const variants=[];
  for(const width of targets){let b;const budget=logo?20000:width<=480?35000:width<=768?60000:width<=1024?100000:200000;for(const quality of (logo?[88,80,72]:[82,74,66,58])){const candidate=await sharp(data).rotate().resize({width,withoutEnlargement:true}).webp({quality,effort:4}).toBuffer();if(!b||candidate.length<b.length)b=candidate;if(b.length<=budget)break;}const url='/indus-optimized/'+rel+'.w'+width+'.webp';atomic(path.join(pub,url.slice(1)),b);variants.push({url,width,bytes:b.length});}
  // Keep compatibility aliases for the CSS hero at both breakpoints even if a future source is smaller.
  if(rel==='images/indus-hero-photo.jpg')for(const w of [768,1440]){const url='/indus-optimized/'+rel+'.w'+w+'.webp';if(!variants.some(v=>v.url===url)){const b=await sharp(data).rotate().resize({width:w,withoutEnlargement:true}).webp({quality:80}).toBuffer();atomic(path.join(pub,url.slice(1)),b);}}
  if(served!==data)atomic(p,served);
  manifest[key]={version:2,servedHash:hash(served),sourceHash:inputHash,originalBytes:data.length,servedBytes:served.length,variants,srcSet:variants.map(v=>v.url+' '+v.width+'w').join(', ')};after+=served.length;changed++;
  console.log('IMAGE',key,data.length,'->',served.length,'bytes; variants',variants.map(v=>v.width+':'+Math.round(v.bytes/1024)+'KB').join(' '));
 }
 const output=JSON.stringify(manifest,null,2)+'\n';if(!fs.existsSync(manifestFile)||fs.readFileSync(manifestFile,'utf8')!==output)atomic(manifestFile,output);
 console.log('IMAGE OPTIMIZATION COMPLETE:',changed,'processed,',skipped,'unchanged; original-path bytes',before,'->',after);
}
run().catch(e=>{console.error(e);process.exitCode=1;});
