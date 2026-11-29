
export type ElevationPoint={
 name:string;
 metres:number;
};

export type ElevationProfile={
 title:string;
 scope:string;
 points:ElevationPoint[];
 source:{title:string;url:string};
};

export const routeElevations:Record<string,ElevationProfile>={

 'k2-base-camp-trek':{
  title:'Baltoro approach',
  scope:'Selected outbound landmarks from one published route reference. This is not a daily sleeping-altitude schedule.',
  points:[
   {name:'Askole',metres:3050},
   {name:'Jhola',metres:3120},
   {name:'Paiju',metres:3420},
   {name:'Khoburtse',metres:3790},
   {name:'Urdukas',metres:3900},
   {name:'Goro II',metres:4300},
   {name:'Concordia',metres:4500},
   {name:'K2 Base Camp',metres:5135}
  ],
  source:{
   title:'Real Adventure Pakistan - Published K2 itinerary',
   url:'https://www.realadventurepakistan.com/tour/k2-base-camp-trek/'
  }
 },

 'rakaposhi-base-camp-trek':{
  title:'Minapin to Tagaphari approach',
  scope:'Selected landmarks on the traditional Minapin approach. Other publications report different camp elevations.',
  points:[
   {name:'Minapin',metres:2012},
   {name:'Hapakun',metres:2804},
   {name:'Tagaphari',metres:3261}
  ],
  source:{
   title:'Trek.pk - Rakaposhi Base Camp',
   url:'https://trek.pk/treks/rakaposhi-base-camp'
  }
 },

 'nanga-parbat-base-camp-trek':{
  title:'Raikot-side approach',
  scope:'Selected landmarks beyond Fairy Meadows. Actual walking routes and overnight arrangements vary.',
  points:[
   {name:'Fairy Meadows',metres:3300},
   {name:'Beyal Camp',metres:3500},
   {name:'Glacier viewpoint',metres:3670},
   {name:'Base Camp',metres:3970}
  ],
  source:{
   title:'Trek.pk - Fairy Meadows and Nanga Parbat Base Camp',
   url:'https://trek.pk/treks/fairy-meadows-nanga-parbat-base-camp'
  }
 }

};

export function getRouteElevation(slug:string){
 return routeElevations[slug];
}
