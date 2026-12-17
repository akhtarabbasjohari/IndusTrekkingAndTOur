export const dayKeys=['title','mode','time','overnight','details'];
export const extraKeys=['from','to','altitude','distance','meals','activities'];
export const blankDay=()=>({title:'',mode:'',time:'',overnight:'',details:'',gallery:[]});
export function validDay(d){return d&&typeof d==='object'&&!Array.isArray(d)&&dayKeys.every(k=>typeof d[k]==='string'&&d[k].trim());}
export function readDays(value){
 if(Array.isArray(value)&&value.length&&value.every(validDay))return structuredClone(value);
 if(typeof value!=='string'||!value.trim()||value.length>150000)return null;
 const result=[];for(const block of value.trim().split(/\r?\n\s*\r?\n/)){const l=block.split(/\r?\n/).map(s=>s.trim());const title=/^Day\s+\d+\s*:\s*(.+)$/i.exec(l[0]||'');if(!title||l.length<5)return null;const d={title:title[1],mode:l[1],time:l[2],overnight:l[3],details:l.slice(4).join(' ')};if(!validDay(d))return null;result.push(d);}return result;
}
export const validPhoto=s=>typeof s==='string'&&(/^\/api\/media\?path=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/.test(s)||(/^\/(?:images|indus-optimized)\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(s)&&!s.includes('..')));
export function validateDays(a){if(!Array.isArray(a)||!a.length||a.length>200)return 'Add 1–200 itinerary days or stages.';for(let i=0;i<a.length;i++){const d=a[i];if(!validDay(d))return `Day ${i+1}: complete title, travel method, timing, overnight and description.`;if(d.gallery!==undefined&&(!Array.isArray(d.gallery)||d.gallery.length>20||d.gallery.some(s=>!validPhoto(s))))return `Day ${i+1}: choose up to 20 valid photos.`;if(extraKeys.some(k=>d[k]!==undefined&&typeof d[k]!=='string'))return `Day ${i+1}: optional details must be text.`;for(const k of ['from','to'])if(d[k]?.trim()&&d[k].trim().length>160)return `Day ${i+1}: ${k} must be a location name (maximum 160 characters).`;}return '';}
export function assignPhoto(days,indices,photo){if(!validPhoto(photo))throw Error('Invalid photo');return days.map((d,i)=>{if(!indices.includes(i))return d;const g=[...new Set([...(d.gallery||[]),photo])];if(g.length>20)throw Error('A day can have at most 20 photos.');return {...d,gallery:g};});}
