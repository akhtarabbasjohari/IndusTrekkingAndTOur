type RouteDay={from?:string;to?:string;mode?:string};
export function journeyStops(days:readonly RouteDay[]){
 const stops:{name:string;mode:string}[]=[];
 for(const day of days){for(const raw of [day.from,day.to]){
  const name=raw?.trim().replace(/\s+/g,' '); if(!name||/^(?:-|n\/a|unknown|not specified|not separately specified|not confirmed|to be confirmed|tbc)$/i.test(name))continue;
  if(stops.at(-1)?.name.toLowerCase()!==name.toLowerCase())stops.push({name,mode:day.mode||''});
 }}return stops;
}
