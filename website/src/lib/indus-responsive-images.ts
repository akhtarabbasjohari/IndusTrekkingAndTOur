import imageManifest from "@/content/indus-image-manifest.json";
const manifest=imageManifest as Record<string,{srcSet:string}>;
export function responsiveImageProps(src:string, sizes="(max-width: 767px) 50vw, (max-width: 1100px) 33vw, 320px"){
 const entry=manifest[src];return entry?{srcSet:entry.srcSet,sizes}:{};
}
