const fs=require('node:fs'),path=require('node:path');
const folder=process.argv[2];if(!folder)throw Error('Pass the public website folder containing package.json');
const source=JSON.parse(fs.readFileSync(path.join(folder,'package.json'),'utf8'));const dest=path.join(__dirname,'..','package.json');const pkg=JSON.parse(fs.readFileSync(dest,'utf8'));const versions={...source.devDependencies,...source.dependencies};
if(!versions.next||!versions.react||!versions['react-dom'])throw Error('Source is not a Next.js React project');
if(versions.tailwindcss&&!/^[~^]?4\./.test(versions.tailwindcss))throw Error('This migration expects Tailwind 4; inspect source configuration before matching.');
for(const group of ['dependencies','devDependencies'])for(const key of Object.keys(pkg[group]))if(versions[key])pkg[group][key]=versions[key];fs.writeFileSync(dest,JSON.stringify(pkg,null,2)+'\n');console.log('Dependency ranges matched from public website package.json. Run npm install and npm run build.');
