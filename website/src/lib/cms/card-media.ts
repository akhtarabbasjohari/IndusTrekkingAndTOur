// Card-specific images never replace the detail cover or gallery.
export type CardMedia = {cmsAdventureCardImage?:string;cmsDestinationCardImage?:string};
export function resolveCardMedia(fields:Record<string,unknown>,image:(value:unknown)=>string|undefined):CardMedia {
 if(fields.cardImageMode!=='shared'&&fields.cardImageMode!=='separate')return {};
 const shared=image(fields.sharedCardImage);
 const adventure=fields.cardImageMode==='separate'?image(fields.adventureCardImage)??shared:shared;
 const destination=fields.cardImageMode==='separate'?image(fields.destinationCardImage)??shared:shared;
 return {...(adventure?{cmsAdventureCardImage:adventure}:{}),...(destination?{cmsDestinationCardImage:destination}:{})};
}
export function cardMediaOverride(trip:object,kind:'adventure'|'destination'):string|undefined {
 const data=trip as CardMedia;
 return kind==='adventure'?data.cmsAdventureCardImage:data.cmsDestinationCardImage;
}
