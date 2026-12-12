// Public destination URL; CMS keys retain their original paths.
export const destinationPath=(kind:string,slug:string)=>`/destinations/${kind}/${slug}`;
export function destinationLink(href:string):string {
 return /^\/(trekking|climbing|expeditions|journeys)\/(?!custom(?:[/?#]|$)|compare(?:[/?#]|$))[^/?#]+(?:[?#].*)?$/.test(href)?'/destinations'+href:href;
}
