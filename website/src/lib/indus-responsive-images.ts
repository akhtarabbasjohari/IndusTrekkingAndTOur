import imageManifest from "@/content/indus-image-manifest.json";
const manifest=imageManifest as Record<string,{srcSet:string}>;
export function responsiveImageProps(src:string, sizes="(max-width: 767px) 50vw, (max-width: 1100px) 33vw, 320px"){
 const entry=manifest[src];
 if(entry)return {srcSet:entry.srcSet,sizes};
 if(/^\/api\/public-media\?path=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/.test(src)) {
  return {srcSet:[320,480,640,800,1200].map(w=>`${src}&w=${w} ${w}w`).join(', '),sizes};
 }
 return {};
}
