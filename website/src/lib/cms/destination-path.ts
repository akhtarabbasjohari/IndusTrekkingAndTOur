// Public destination URL; CMS keys retain their original paths.
export const destinationPath=(kind:string,slug:string)=>`/destinations/${kind}/${slug}`;
export function destinationLink(href:string):string {
 return /^\/(trekking|climbing|expeditions|journeys)\/(?!custom(?:[/?#]|$)|compare(?:[/?#]|$))[^/?#]+(?:[?#].*)?$/.test(href)?'/destinations'+href:href;
}

// INDUS_COMMERCIAL_SEPARATION_V1
export function adventureOfferingLink(href:string):string {
 const m=/^\/destinations(\/(?:trekking|climbing|expeditions|journeys)\/[a-z0-9-]+)(\?[^#]*)?$/.exec(href);
 return m?m[1]+(m[2]||''):/^\/(?:trekking|climbing|expeditions|journeys)\/[a-z0-9-]+(?:\?[^#]*)?#(?:itinerary|route)$/.test(href)?destinationLink(href):href;
}
