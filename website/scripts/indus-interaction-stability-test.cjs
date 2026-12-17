const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const failures=[];
for(const file of walk(path.join(root,'src'))){
 const ext=path.extname(file); if(!['.css','.tsx','.jsx'].includes(ext))continue;
 const s=fs.readFileSync(file,'utf8');
 if(ext!=='.css'){
  if(/(?<![\w:-])hover:-?(?:translate|scale|rotate|skew)-[^\s"`<>}]+|\[&:hover\]:\[transform:[^\]]+\]/.test(s))failures.push(file+' direct hover utility');
 }else for(const m of s.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
  const selectors=m[1].trim().split(',');
  if(!selectors.some(x=>/:hover(?::not\([^)]*\))?$/.test(x.trim())))continue;
  if(!/(?<![\w-])(?:transform|translate|scale|rotate)\s*:\s*(?!\s*none\b)[^;{}]+/.test(m[2]))continue;
  if(m[1].includes('.mapPin:hover')&&file.endsWith('destinations.module.css'))continue;
  failures.push(file+' '+m[1].trim());
 }
}
assert.match(fs.readFileSync(path.join(root,'src/components/destinations/RegionMap.module.css'),'utf8'),/\.pin\{transform:translate\(-11px,-50%\)!important/);
assert.deepEqual(failures,[]); console.log('PASS: direct hover movement removed; map positioning retained.');
