
export type AdventureFact = {
 label:string;
 value:string;
 note?:string;
};

export type AdventureIntelligence = {
 overview:string;
 level:string;
 focus:string;
 terrain:string;
 keyElevation:string;
 elevationLabel:string;
 facts:AdventureFact[];
 preparation:string[];
 sources:{title:string;url:string}[];
};

export const adventureIntelligence:Record<string,AdventureIntelligence> = {

 'k2-base-camp-trek':{
  overview:'The classic Baltoro approach to K2 Base Camp is a sustained wilderness trek through the Central Karakoram. Glacier moraine, rocky surfaces, altitude and limited infrastructure make it substantially more demanding than ordinary mountain walking. This route returns through the Baltoro rather than crossing Gondogoro La.',
  level:'Strenuous high-altitude trekking',
  focus:'Glacier trekking and remote camping',
  terrain:'Glacier moraine and rocky trails',
  keyElevation:'~5,150 m',
  elevationLabel:'Base camp objective',
  facts:[
   {label:'Mountain range',value:'Central Karakoram'},
   {label:'Principal glacier',value:'Baltoro Glacier'},
   {label:'Key landmark',value:'Concordia'},
   {label:'Route style',value:'Out-and-back glacier approach'},
   {label:'Physical demands',value:'Sustained walking at altitude'},
   {label:'Accommodation style',value:'Hotels and remote tent camps',note:'Specific arrangements require confirmation.'}
  ],
  preparation:[
   'Build endurance for consecutive days of mountain walking.',
   'Prepare for uneven moraine, cold nights and remote camping.',
   'Review the sleeping-altitude progression and acclimatization plan.',
   'Confirm insurance and emergency evacuation arrangements for remote glacier terrain.'
  ],
  sources:[
   {title:'Pakistan Mountaineering Club',url:'https://pakistanmountaineeringclub.pk/tours/k2-base-camp-trek-pakistan/'},
   {title:'Alpine Karakoram',url:'https://www.alpinekarakoram.com/trekking/k2-base-camp-trek'}
  ]
 },

 'fairy-meadows-trek':{
  overview:'Fairy Meadows occupies an elevated meadow beneath the Raikot side of Nanga Parbat. The traditional access combines a local jeep journey from Raikot Bridge with an uphill forest walk from Tattu village. The meadow is a destination in its own right; onward hikes towards Nanga Parbat Base Camp are separate objectives.',
  level:'Uphill mountain hiking',
  focus:'Alpine meadows and Himalayan scenery',
  terrain:'Forest paths and mountain trails',
  keyElevation:'~3,300 m',
  elevationLabel:'Meadow elevation',
  facts:[
   {label:'Mountain range',value:'Western Himalayas'},
   {label:'Trailhead',value:'Tattu village'},
   {label:'Approach distance',value:'Approx. 5 km',note:'One-way walking approach, not total tour distance.'},
   {label:'Approach walking time',value:'Approx. 3-4 hours',note:'One GB Tourism page gives 3–4 hours; its e-tourism guide gives 2–3 hours. Walking time varies with conditions and pace.'},
   {label:'Access',value:'Local jeep followed by uphill walking'},
   {label:'Mountain viewpoint',value:'Raikot side of Nanga Parbat'}
  ],
  preparation:[
   'Prepare for sustained uphill walking on mountain paths.',
   'Allow sufficient time to adjust to the meadow altitude.',
   'Confirm current jeep-track safety, weather and trail access.',
   'Review accommodation and cold-weather clothing requirements.'
  ],
  sources:[
   {title:'Gilgit-Baltistan Tourism Department',url:'https://visitgilgitbaltistan.gov.pk/tour/id/21'},
   {title:'GB Tourism Fairy Meadows guide',url:'https://www.visitgilgitbaltistan.gov.pk/categories/posts/1/3'},
   {title:'GB Tourism e-tourism guide',url:'https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/fairymeadows'}
  ]
 },

 'nangma-valley-trek':{
  overview:'Nangma Valley is a granite-walled alpine valley approached from Kanday in Baltistan. The trekking experience focuses on mountain meadows, dramatic rock formations and remote camps rather than technical ascents of the surrounding towers. Walking at elevation and limited infrastructure require suitable preparation.',
  level:'Remote alpine trekking',
  focus:'Granite landscapes and alpine camping',
  terrain:'Alpine valley paths and meadows',
  keyElevation:'~3,950 m',
  elevationLabel:'Nangma meadow camp',
  facts:[
   {label:'Region',value:'Hushe area, Baltistan'},
   {label:'Trailhead',value:'Kanday village'},
   {label:'Principal approach',value:'Mingulu Broq'},
   {label:'Meadow camp',value:'Approx. 3,950 m'},
   {label:'Landscape',value:'Granite walls and alpine meadows'},
   {label:'Adventure type',value:'Trekking, not technical tower climbing'}
  ],
  preparation:[
   'Prepare for remote walking and camping at altitude.',
   'Discuss gradual ascent and suitable acclimatization.',
   'Confirm camp equipment, porter services and water arrangements.',
   'Carry appropriate layers and discuss emergency access.'
  ],
  sources:[
   {title:'Hunza Adventure Tours',url:'https://hunzaadventuretours.com.pk/treks/nangma-valley-trek/'},
   {title:'Himalayan Holidays Pakistan',url:'https://www.himalayanholidays.com.pk/programs/nangma-valley'}
  ]
 }

};

/* INDUS INTELLIGENCE V2 */
Object.assign(adventureIntelligence, {
  "k2-gondogoro-la-trek": {
    "overview": "The Gondogoro La traverse extends the classic Baltoro trekking approach into a demanding high-mountain crossing towards the Hushe Valley. Unlike the standard K2 Base Camp return route, this objective involves steep snow, exposed terrain and potentially rope-assisted sections. Successful completion depends on weather, snow conditions, acclimatization and professional route assessment.",
    "level": "Advanced high-pass trekking",
    "focus": "Glacier traverse and high mountain pass",
    "terrain": "Glaciers, steep snow and exposed slopes",
    "keyElevation": "5,585-5,620 m",
    "elevationLabel": "Gondogoro La pass",
    "facts": [
      {
        "label": "Mountain range",
        "value": "Central Karakoram"
      },
      {
        "label": "Approach region",
        "value": "Baltoro Glacier and Concordia"
      },
      {
        "label": "High-pass approach",
        "value": "Ali Camp"
      },
      {
        "label": "Exit valley",
        "value": "Hushe Valley"
      },
      {
        "label": "Technical terrain",
        "value": "Steep snow and exposed descent"
      },
      {
        "label": "Climbing equipment",
        "value": "Crampons, harness and rope systems may be required"
      },
      {
        "label": "Route distinction",
        "value": "High-pass traverse rather than standard Baltoro return"
      },
      {
        "label": "Crossing feasibility",
        "value": "Weather and conditions dependent"
      }
    ],
    "preparation": [
      "Develop endurance for consecutive high-altitude trekking days.",
      "Obtain suitable instruction and assessment for crampon and fixed-rope use.",
      "Review acclimatization and weather contingency arrangements.",
      "Confirm whether the crossing is operational before departure.",
      "Discuss alternative descent arrangements if the pass is unsuitable."
    ],
    "sources": [
      {
        "title": "Gondogoro La route reference",
        "url": "https://trek.pk/treks/gondogoro-la"
      },
      {
        "title": "Gondogoro La traverse overview",
        "url": "https://skardu.com.pk/gondogoro-la-trek"
      }
    ]
  },
  "rakaposhi-base-camp-trek": {
    "overview": "The Minapin approach to Rakaposhi Base Camp climbs through the Nagar Valley landscape towards Hapakun and Tagaphari. Forest paths gradually give way to alpine pastures and views of the Minapin Glacier beneath Rakaposhi and Diran. The trek involves substantial uphill walking but is distinct from a technical summit expedition.",
    "level": "Sustained uphill mountain trekking",
    "focus": "Alpine meadows and glacier viewpoints",
    "terrain": "Forest paths, steep trails and alpine meadows",
    "keyElevation": "~3,260-3,500 m",
    "elevationLabel": "Base camp area",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Nagar, Karakoram"
      },
      {
        "label": "Trailhead",
        "value": "Minapin village"
      },
      {
        "label": "Intermediate camp",
        "value": "Hapakun"
      },
      {
        "label": "Main objective",
        "value": "Tagaphari meadow"
      },
      {
        "label": "Nearby glacier",
        "value": "Minapin Glacier"
      },
      {
        "label": "Mountain views",
        "value": "Rakaposhi and Diran"
      },
      {
        "label": "Route style",
        "value": "Uphill approach and return"
      },
      {
        "label": "Elevation note",
        "value": "Published camp elevations vary"
      }
    ],
    "preparation": [
      "Train for sustained uphill walking and downhill descents.",
      "Prepare for changing temperatures between valley and camp.",
      "Confirm the proposed campsite and actual sleeping elevation.",
      "Discuss trail conditions, meals, water and baggage support."
    ],
    "sources": [
      {
        "title": "Pakistan Mountaineering Club",
        "url": "https://pakistanmountaineeringclub.pk/tours/rakaposhi-base-camp-trek/"
      },
      {
        "title": "Minapin to Tagaphari route reference",
        "url": "https://trek.pk/treks/rakaposhi-base-camp"
      },
      {
        "title": "Alternative published elevation reference",
        "url": "https://gilgitbaltistandiscoveries.com/2026/10/26/rakaposhi-base-camp-trek/"
      }
    ]
  },
  "nanga-parbat-base-camp-trek": {
    "overview": "The Raikot-side approach to Nanga Parbat Base Camp extends beyond Fairy Meadows through the Beyal Camp area towards the mountain and Raikot Glacier viewpoints. This objective involves additional altitude gain and walking compared with a standard Fairy Meadows visit. It should not be confused with the Rupal or Diamir approaches to Nanga Parbat.",
    "level": "Demanding high-altitude hiking",
    "focus": "Himalayan base camp and glacier scenery",
    "terrain": "Mountain paths, meadows and rocky terrain",
    "keyElevation": "~3,967 m",
    "elevationLabel": "Raikot-side base camp",
    "facts": [
      {
        "label": "Mountain range",
        "value": "Western Himalayas"
      },
      {
        "label": "Mountain face",
        "value": "Raikot side"
      },
      {
        "label": "Main approach",
        "value": "Fairy Meadows"
      },
      {
        "label": "Intermediate landmark",
        "value": "Beyal Camp"
      },
      {
        "label": "Nearby glacier",
        "value": "Raikot Glacier"
      },
      {
        "label": "Reference walking time",
        "value": "4-5 hours from Fairy Meadows",
        "note": "Published tourism reference; actual timing varies."
      },
      {
        "label": "Route distinction",
        "value": "Base camp extension beyond Fairy Meadows"
      }
    ],
    "preparation": [
      "Prepare for additional uphill walking above Fairy Meadows.",
      "Allow adequate acclimatization before the base camp excursion.",
      "Discuss weather, trail conditions and suitable turnaround points.",
      "Confirm return walking arrangements and overnight accommodation."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/fairymeadows"
      },
      {
        "title": "Raikot-side trekking reference",
        "url": "https://www.pakistantoursandtreks.com/trek/fairy-meadows-and-nanga-parbat-base-camp-trek/"
      }
    ]
  },
  "rush-lake-trek": {
    "overview": "Rush Lake is a high alpine lake in the Nagar region. The traditional approach from Hopper involves glacier terrain followed by substantial ascent towards the lake ridge. The combination of remote camps, uneven glacial surfaces and high altitude makes this a serious wilderness trekking objective rather than a simple lakeside excursion.",
    "level": "Strenuous high-altitude trekking",
    "focus": "Alpine lake and glacier wilderness",
    "terrain": "Glacier crossings, moraine and steep trails",
    "keyElevation": "~4,694 m",
    "elevationLabel": "Rush Lake elevation",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Nagar, Karakoram"
      },
      {
        "label": "Traditional trailhead",
        "value": "Hopper (Hoper)"
      },
      {
        "label": "Glacier system",
        "value": "Hopper and Barpu region"
      },
      {
        "label": "Principal objective",
        "value": "Rush Lake (Rush Phari)"
      },
      {
        "label": "Main challenge",
        "value": "Glacier terrain and sustained altitude gain"
      },
      {
        "label": "Separate objective",
        "value": "Rush Peak is not part of the lake elevation"
      },
      {
        "label": "Accommodation style",
        "value": "Remote camping, subject to arrangement"
      }
    ],
    "preparation": [
      "Build endurance for consecutive days on uneven mountain terrain.",
      "Review glacier-crossing conditions with an experienced local guide.",
      "Discuss sleeping altitude and acclimatization before the lake ascent.",
      "Confirm camp facilities, water treatment and evacuation arrangements."
    ],
    "sources": [
      {
        "title": "Rush Lake route reference",
        "url": "https://trek.pk/treks/rush-phari"
      },
      {
        "title": "Hopper approach overview",
        "url": "https://explorepakistan.live/destinations/guides/rush-lake-trek"
      },
      {
        "title": "Rush Lake trekking overview",
        "url": "https://kohistan-journey.com/en/treks/rush-lake-trek"
      }
    ]
  },
  "patundas-trek": {
    "overview": "Patundas is an elevated ridge in the Passu region of Upper Hunza. The traditional approach involves crossing the Passu Glacier before ascending towards alpine viewpoints. Its appeal lies in panoramic Karakoram scenery and the contrast between glacial terrain and elevated summer pastures.",
    "level": "Advanced glacier-assisted trekking",
    "focus": "Glacier crossing and panoramic alpine ridge",
    "terrain": "Glacier surfaces, steep trails and alpine ridge",
    "keyElevation": "~4,100 m",
    "elevationLabel": "Patundas ridge",
    "facts": [
      {
        "label": "Region",
        "value": "Upper Hunza, Karakoram"
      },
      {
        "label": "Access area",
        "value": "Passu"
      },
      {
        "label": "Principal glacier",
        "value": "Passu Glacier"
      },
      {
        "label": "Approach landmark",
        "value": "Luzhdur"
      },
      {
        "label": "Main objective",
        "value": "Patundas alpine ridge"
      },
      {
        "label": "Main challenge",
        "value": "Glacier crossing followed by uphill walking"
      },
      {
        "label": "Water availability",
        "value": "Requires local assessment and planning"
      }
    ],
    "preparation": [
      "Prepare for steep mountain walking and irregular glacier surfaces.",
      "Confirm a professionally assessed glacier crossing.",
      "Review water availability and overnight camp arrangements.",
      "Allow sufficient acclimatization and weather contingency time."
    ],
    "sources": [
      {
        "title": "Patundas glacier route reference",
        "url": "https://trek.pk/treks/patundas"
      }
    ]
  },
  "snow-lake-hispar-la-trek": {
    "overview": "The Biafo-Hispar traverse links the Baltoro-side approach near Askole with the Hispar Valley in Nagar. Snow Lake, also known as Lukpe Lawo, is a vast glacial basin rather than a conventional freshwater lake. Crossing Hispar La involves prolonged exposure to remote snow and glacier terrain, requiring expedition-style trekking preparation.",
    "level": "Advanced expedition-style trekking",
    "focus": "Remote trans-Karakoram glacier traverse",
    "terrain": "Glacier moraine, snowfields and high-pass terrain",
    "keyElevation": "5,128-5,151 m",
    "elevationLabel": "Hispar La pass",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Central Karakoram"
      },
      {
        "label": "Traditional starting area",
        "value": "Askole"
      },
      {
        "label": "Eastern glacier",
        "value": "Biafo Glacier"
      },
      {
        "label": "Glacial basin",
        "value": "Snow Lake (Lukpe Lawo)"
      },
      {
        "label": "High mountain pass",
        "value": "Hispar La"
      },
      {
        "label": "Western glacier",
        "value": "Hispar Glacier"
      },
      {
        "label": "Traditional exit",
        "value": "Hispar Valley, Nagar"
      },
      {
        "label": "Principal challenge",
        "value": "Extended remote glacier travel"
      },
      {
        "label": "Distance note",
        "value": "Glacier-system length is not total trekking distance"
      }
    ],
    "preparation": [
      "Prepare for extended wilderness travel and consecutive glacier trekking days.",
      "Discuss crevasse hazards and appropriate glacier travel systems with qualified leaders.",
      "Review acclimatization, cold-weather equipment and expedition camp arrangements.",
      "Confirm weather contingencies, emergency communications and evacuation limitations.",
      "Verify the proposed glacier route shortly before departure."
    ],
    "sources": [
      {
        "title": "Biafo-Hispar traverse reference",
        "url": "https://www.pakistantoursandtreks.com/trek/snow-lake-and-hispar-la-trek-biafo-to-hispar/"
      },
      {
        "title": "Hispar La geographical reference",
        "url": "https://trek.pk/treks/hispar-la"
      },
      {
        "title": "Biafo Glacier overview",
        "url": "https://trek.pk/places/biafo-glacier"
      }
    ]
  }
});

/* INDUS INTELLIGENCE V3 - EXPEDITIONS */
Object.assign(adventureIntelligence, {
  "k2-expedition": {
    "overview": "K2 is the highest mountain of the Karakoram and the world's second-highest summit. The Abruzzi Spur is its best-known ascent route, but established climbing history does not make it a predictable or low-risk objective. Steep mixed terrain, extreme altitude and weather require highly experienced expedition members.",
    "level": "Expert extreme-altitude mountaineering",
    "focus": "8000-metre technical expedition",
    "terrain": "Steep rock, ice, snow and mixed terrain",
    "keyElevation": "8,611 m",
    "elevationLabel": "Summit elevation",
    "facts": [
      {
        "label": "Mountain range",
        "value": "Baltoro Muztagh, Karakoram"
      },
      {
        "label": "Established route",
        "value": "Abruzzi Spur"
      },
      {
        "label": "First ascent",
        "value": "1954"
      },
      {
        "label": "First summit team",
        "value": "Achille Compagnoni and Lino Lacedelli"
      },
      {
        "label": "Approach region",
        "value": "Baltoro and Godwin-Austen glaciers"
      },
      {
        "label": "Principal hazards",
        "value": "Extreme altitude, avalanche, rockfall and weather"
      },
      {
        "label": "Expedition structure",
        "value": "Base camp, acclimatization rotations and conditional summit attempt"
      },
      {
        "label": "Support model",
        "value": "Guided or logistics support must be agreed"
      },
      {
        "label": "Supplemental oxygen",
        "value": "Availability and strategy require confirmation"
      }
    ],
    "preparation": [
      "Provide evidence of substantial high-altitude and technical climbing experience.",
      "Discuss previous extreme-altitude expeditions and emergency self-management.",
      "Confirm rope systems, oxygen arrangements and high-camp support.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "Himalayan Club - The Karakoram",
        "url": "https://www.himalayanclub.org/hj/78/3/the-karakoram/"
      },
      {
        "title": "K2 climbing history",
        "url": "https://www.chinamountaineering.org/peaks/k2-qogir/history/"
      }
    ]
  },
  "broad-peak-expedition": {
    "overview": "Broad Peak is an eight-thousander near K2 in the Central Karakoram. Its extensive summit ridge makes the distinction between the fore-summit and true summit important. The established western approach remains a serious high-altitude mountaineering objective.",
    "level": "Advanced 8000-metre mountaineering",
    "focus": "High-altitude ridge expedition",
    "terrain": "Glacier, snow slopes and exposed summit ridge",
    "keyElevation": "8,051 m",
    "elevationLabel": "Listed summit elevation",
    "facts": [
      {
        "label": "Mountain range",
        "value": "Baltoro Muztagh"
      },
      {
        "label": "Historical elevation",
        "value": "8,047 m in Himalayan Journal references"
      },
      {
        "label": "First ascent",
        "value": "1957 Austrian expedition"
      },
      {
        "label": "First ascensionists",
        "value": "Fritz Wintersteller, Marcus Schmuck, Kurt Diemberger and Hermann Buhl"
      },
      {
        "label": "Established route",
        "value": "Western spur and upper ridge"
      },
      {
        "label": "Summit distinction",
        "value": "Fore-summit and main summit are separate points"
      },
      {
        "label": "Principal challenge",
        "value": "Sustained extreme-altitude effort"
      },
      {
        "label": "Approach region",
        "value": "Baltoro and Godwin-Austen region"
      }
    ],
    "preparation": [
      "Provide previous high-altitude climbing experience.",
      "Discuss ridge exposure, descent endurance and summit identification.",
      "Agree high-camp support and acclimatization arrangements.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "Himalayan Club - The Karakoram",
        "url": "https://www.himalayanclub.org/hj/78/3/the-karakoram/"
      },
      {
        "title": "Himalayan Journal - The Eight-Thousanders",
        "url": "https://himalayanclub.org/hj/36/34/the-eight-thousanders/"
      }
    ]
  },
  "gasherbrum-i-expedition": {
    "overview": "Gasherbrum I, historically called Hidden Peak, is a remote eight-thousander in the Gasherbrum massif. Its first successful expedition was recorded in 1958. The mountain demands technical alpine competence and substantial high-altitude preparation.",
    "level": "Expert technical high-altitude climbing",
    "focus": "Hidden Peak mountaineering expedition",
    "terrain": "Glacier, steep snow, ice and mixed terrain",
    "keyElevation": "8,080 m",
    "elevationLabel": "Listed summit elevation",
    "facts": [
      {
        "label": "Alternative name",
        "value": "Hidden Peak"
      },
      {
        "label": "Mountain region",
        "value": "Gasherbrum massif, Karakoram"
      },
      {
        "label": "Historical elevation",
        "value": "8,068 m in Himalayan Journal records"
      },
      {
        "label": "First ascent",
        "value": "1958"
      },
      {
        "label": "First ascensionists",
        "value": "Pete Schoening and Andy Kauffman"
      },
      {
        "label": "Route selection",
        "value": "Individual climbing route must be agreed"
      },
      {
        "label": "Principal demands",
        "value": "Technical climbing and remote high-altitude logistics"
      },
      {
        "label": "Summit objective",
        "value": "Separate from Gasherbrum II"
      }
    ],
    "preparation": [
      "Provide substantial snow, ice and high-altitude climbing experience.",
      "Confirm the selected route and technical equipment requirements.",
      "Review glacier access and high-altitude support arrangements.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "Himalayan Club - The Karakoram",
        "url": "https://www.himalayanclub.org/hj/78/3/the-karakoram/"
      },
      {
        "title": "Historical Gasherbrum I ascent",
        "url": "https://thejcrc.org/region/the-ascent-of-gasherbrum-i/"
      }
    ]
  },
  "gasherbrum-ii-expedition": {
    "overview": "Gasherbrum II is an eight-thousander in the eastern Baltoro region. Its established southwest ridge is well documented in mountaineering literature. Despite its reputation as a comparatively approachable eight-thousander, extreme altitude and glacier hazards remain serious.",
    "level": "Advanced 8000-metre mountaineering",
    "focus": "High-altitude snow and glacier expedition",
    "terrain": "Glaciated approach and snow-covered ridge",
    "keyElevation": "8,035 m",
    "elevationLabel": "Summit elevation",
    "facts": [
      {
        "label": "Mountain range",
        "value": "Baltoro Muztagh"
      },
      {
        "label": "Established route",
        "value": "Southwest Ridge"
      },
      {
        "label": "First ascent",
        "value": "1956 Austrian expedition"
      },
      {
        "label": "First winter ascent",
        "value": "2011"
      },
      {
        "label": "Winter ascent team",
        "value": "Simone Moro, Cory Richards and Denis Urubko"
      },
      {
        "label": "Principal hazards",
        "value": "Glacier hazards, avalanche and extreme altitude"
      },
      {
        "label": "Expedition structure",
        "value": "Base camp and conditional climbing rotations"
      },
      {
        "label": "Technical assessment",
        "value": "Required before participation"
      }
    ],
    "preparation": [
      "Demonstrate high-altitude mountaineering experience.",
      "Review glacier travel and snow-climbing competencies.",
      "Confirm acclimatization and expedition support arrangements.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "Himalayan Journal - The Eight-Thousanders",
        "url": "https://himalayanclub.org/hj/36/34/the-eight-thousanders/"
      },
      {
        "title": "American Alpine Journal - Gasherbrum II winter ascent",
        "url": "https://publications.americanalpineclub.org/articles/12201127202"
      }
    ]
  },
  "spantik-expedition": {
    "overview": "Spantik is a 7000-metre Karakoram mountain with several climbing objectives. The southeast ridge is the established normal route, while the Golden Pillar represents a very different technical challenge. The normal route still requires mountaineering experience, acclimatization and expedition equipment.",
    "level": "Advanced high-altitude mountaineering",
    "focus": "7000-metre ridge expedition",
    "terrain": "Glacier and high-altitude snow ridge",
    "keyElevation": "7,027 m",
    "elevationLabel": "Summit elevation",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Spantik-Sosbun Range"
      },
      {
        "label": "Established route",
        "value": "Southeast Ridge"
      },
      {
        "label": "Approach landscape",
        "value": "Chogolungma Glacier region"
      },
      {
        "label": "Alternative objective",
        "value": "Golden Pillar"
      },
      {
        "label": "Route distinction",
        "value": "Golden Pillar is not the normal route"
      },
      {
        "label": "Principal demands",
        "value": "Altitude, snow travel and expedition endurance"
      },
      {
        "label": "Climbing support",
        "value": "Equipment and support responsibilities require confirmation"
      }
    ],
    "preparation": [
      "Provide glacier and high-altitude mountaineering experience.",
      "Demonstrate appropriate snow-climbing and rope-system competencies.",
      "Confirm that the proposed objective is the southeast ridge or another specified route.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Spantik route reference",
        "url": "https://publications.americanalpineclub.org/articles/13201215523"
      },
      {
        "title": "American Alpine Journal - Spantik technical routes",
        "url": "https://publications.americanalpineclub.org/articles/12200534502/Asia-Pakistan-Karakoram-Rakaposhi-Range-Spantik-Ascent-of-1987-British-Descent-Route"
      }
    ]
  },
  "nanga-parbat-expedition": {
    "overview": "Nanga Parbat is a major Himalayan eight-thousander in northern Pakistan. Its Raikot, Diamir and Rupal sides represent distinct mountaineering environments. The first ascent by Hermann Buhl in 1953 was a landmark in Himalayan climbing history.",
    "level": "Expert extreme-altitude mountaineering",
    "focus": "Technical Himalayan expedition",
    "terrain": "Steep snow, ice, rock and mixed mountain faces",
    "keyElevation": "8,126 m",
    "elevationLabel": "Listed summit elevation",
    "facts": [
      {
        "label": "Mountain range",
        "value": "Western Himalayas"
      },
      {
        "label": "First ascent",
        "value": "1953"
      },
      {
        "label": "First ascensionist",
        "value": "Hermann Buhl"
      },
      {
        "label": "Historical first-ascent side",
        "value": "Raikot"
      },
      {
        "label": "Major mountain faces",
        "value": "Raikot, Diamir and Rupal"
      },
      {
        "label": "Route selection",
        "value": "Specific face and route must be confirmed"
      },
      {
        "label": "Principal hazards",
        "value": "Avalanche, altitude and complex mountain terrain"
      },
      {
        "label": "Important distinction",
        "value": "Summit expedition is different from base camp trekking"
      }
    ],
    "preparation": [
      "Provide advanced technical and extreme-altitude expedition experience.",
      "Confirm the mountain face and route before selecting equipment.",
      "Review route-specific hazards and emergency support.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "Himalayan Club - The Karakoram",
        "url": "https://www.himalayanclub.org/hj/78/3/the-karakoram/"
      },
      {
        "title": "Himalayan Journal - The Eight-Thousanders",
        "url": "https://himalayanclub.org/hj/36/34/the-eight-thousanders/"
      }
    ]
  },
  "rakaposhi-expedition": {
    "overview": "Rakaposhi rises above the Nagar region of the Karakoram. Its extensive mountain ridges and major elevation differences create a demanding alpine objective. The southwest ridge was climbed during the successful 1958 expedition and remains a historically important route.",
    "level": "Expert alpine mountaineering",
    "focus": "Technical 7000-metre expedition",
    "terrain": "Long alpine ridges, snow, ice and mixed terrain",
    "keyElevation": "7,788 m",
    "elevationLabel": "Summit elevation",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Rakaposhi Range, Karakoram"
      },
      {
        "label": "First ascent",
        "value": "1958"
      },
      {
        "label": "First ascensionists",
        "value": "Mike Banks and Tom Patey"
      },
      {
        "label": "Historical ascent route",
        "value": "Southwest Ridge"
      },
      {
        "label": "Other documented objectives",
        "value": "Northwest Ridge and Southeast Ridge"
      },
      {
        "label": "Principal challenges",
        "value": "Length, exposure and route-specific terrain"
      },
      {
        "label": "Important distinction",
        "value": "Base camp trekking does not qualify climbers for the summit"
      }
    ],
    "preparation": [
      "Provide a substantial technical alpine climbing record.",
      "Discuss climbing style, team independence and descent systems.",
      "Confirm the chosen approach and mountain ridge.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Rakaposhi Southwest Ridge",
        "url": "https://publications.americanalpineclub.org/articles/13201216202"
      },
      {
        "title": "Himalayan Journal - Rakaposhi Climbed",
        "url": "https://www.himalayanclub.org/hj/21/6/rakaposhi-climbed/"
      }
    ]
  },
  "masherbrum-expedition": {
    "overview": "Masherbrum is a major Karakoram summit historically associated with the survey name K1. Its remote setting, complex mountain architecture and technical climbing history make it an objective for accomplished mountaineers rather than a standard guided summit package.",
    "level": "Expert committing alpine expedition",
    "focus": "Technical 7000-metre mountain objective",
    "terrain": "Steep alpine faces, ice cliffs and mixed terrain",
    "keyElevation": "7,821 m",
    "elevationLabel": "Main summit elevation",
    "facts": [
      {
        "label": "Historical designation",
        "value": "K1"
      },
      {
        "label": "Mountain region",
        "value": "Masherbrum Range, Karakoram"
      },
      {
        "label": "First ascent",
        "value": "1960"
      },
      {
        "label": "First-ascent team",
        "value": "American-Pakistani expedition"
      },
      {
        "label": "Historical ascent terrain",
        "value": "Southeast Face"
      },
      {
        "label": "Summit structure",
        "value": "Main and southwest summits"
      },
      {
        "label": "Principal demands",
        "value": "Technical independence and expedition logistics"
      },
      {
        "label": "Commercial arrangement",
        "value": "Individual objective assessment required"
      }
    ],
    "preparation": [
      "Provide advanced alpine climbing and remote expedition experience.",
      "Agree the precise summit objective and climbing style.",
      "Review objective hazards and independent retreat capability.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Masherbrum 1960",
        "url": "https://publications.americanalpineclub.org/articles/12196120900/Masherbrum1960"
      },
      {
        "title": "American Alpine Journal - Masherbrum summit reference",
        "url": "https://publications.americanalpineclub.org/articles/12198227102/Asia-Pakistan-Masherbrum-Southwest-Ascent-and-Tragedy"
      }
    ]
  },
  "laila-peak-expedition": {
    "overview": "Laila Peak in the Hushe region is a sharply defined alpine mountain known for its steep snow-covered northwest face. Its technical demands differ substantially from conventional trekking and must be assessed according to the selected route and actual snow conditions.",
    "level": "Advanced technical alpine climbing",
    "focus": "Steep snow and ice mountain objective",
    "terrain": "Steep snow, ice and alpine exposure",
    "keyElevation": "~6,096 m",
    "elevationLabel": "Summit elevation",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Hushe, Masherbrum Range"
      },
      {
        "label": "Established route",
        "value": "Northwest Face"
      },
      {
        "label": "First known ascent",
        "value": "1987 British team"
      },
      {
        "label": "First officially recorded ascent",
        "value": "1996 Italian expedition"
      },
      {
        "label": "Principal demands",
        "value": "Steep alpine snow and ice"
      },
      {
        "label": "Other objectives",
        "value": "Technical routes and ski descents are distinct activities"
      },
      {
        "label": "Geographical distinction",
        "value": "Not the similarly named mountain in the Nanga Parbat region"
      }
    ],
    "preparation": [
      "Provide experience in steep snow and technical alpine terrain.",
      "Confirm the precise route and climbing competencies.",
      "Discuss snow conditions, weather and descent plans.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Laila Peak ascent history",
        "url": "https://publications.americanalpineclub.org/articles/13201216029"
      },
      {
        "title": "American Alpine Journal - Laila Peak technical route",
        "url": "https://publications.americanalpineclub.org/articles/13201217432"
      }
    ]
  },
  "gasherbrum-expeditions": {
    "overview": "Gasherbrum I and Gasherbrum II are separate eight-thousand-metre mountains within the Gasherbrum massif. They have distinct summit routes, technical demands and expedition requirements. A combined enquiry does not automatically include both summits.",
    "level": "Advanced to expert high-altitude climbing",
    "focus": "Individual or combined Gasherbrum objectives",
    "terrain": "Glacier, high-altitude snow and technical mixed terrain",
    "keyElevation": "8,080 / 8,035 m",
    "elevationLabel": "Listed summit elevations",
    "facts": [
      {
        "label": "Gasherbrum I",
        "value": "Hidden Peak"
      },
      {
        "label": "Gasherbrum II",
        "value": "Separate eight-thousander"
      },
      {
        "label": "Gasherbrum I first ascent",
        "value": "1958"
      },
      {
        "label": "Gasherbrum II first ascent",
        "value": "1956"
      },
      {
        "label": "Gasherbrum II established route",
        "value": "Southwest Ridge"
      },
      {
        "label": "Objective selection",
        "value": "One or both summits must be agreed explicitly"
      },
      {
        "label": "Permits and support",
        "value": "Confirm separately for each objective"
      },
      {
        "label": "Duration",
        "value": "Depends on selected objectives and conditions"
      }
    ],
    "preparation": [
      "Specify which mountain or combination you intend to climb.",
      "Provide an expedition resume suitable for each selected objective.",
      "Confirm objective-specific logistics, permits and climbing support.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "Himalayan Club - The Karakoram",
        "url": "https://www.himalayanclub.org/hj/78/3/the-karakoram/"
      },
      {
        "title": "Himalayan Journal - The Eight-Thousanders",
        "url": "https://himalayanclub.org/hj/36/34/the-eight-thousanders/"
      },
      {
        "title": "American Alpine Journal - Gasherbrum II route",
        "url": "https://publications.americanalpineclub.org/articles/12201127202"
      }
    ]
  },
  "trango-towers-expedition": {
    "overview": "The Trango Towers form a group of dramatic granite mountains in the Baltoro region. Great Trango Tower and Nameless Tower are distinct objectives with separate ascent histories and technical routes. This expedition enquiry requires the precise tower, route and climbing style to be selected.",
    "level": "Expert big-wall and alpine climbing",
    "focus": "Technical granite tower expedition",
    "terrain": "Granite walls and exposed alpine terrain",
    "keyElevation": "Multiple summits",
    "elevationLabel": "Objective-specific elevation",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Baltoro Karakoram"
      },
      {
        "label": "Principal objectives",
        "value": "Great Trango Tower and Nameless Tower"
      },
      {
        "label": "Great Trango first ascent",
        "value": "1977"
      },
      {
        "label": "Nameless Tower first ascent",
        "value": "1976"
      },
      {
        "label": "Climbing styles",
        "value": "Big-wall, free, aid and alpine climbing"
      },
      {
        "label": "Technical grades",
        "value": "Specific to each named climbing route"
      },
      {
        "label": "Logistics",
        "value": "Approach, equipment loads and camp support"
      },
      {
        "label": "Expedition distinction",
        "value": "Not a standard snow-peak summit expedition"
      }
    ],
    "preparation": [
      "Submit an extensive multi-pitch and big-wall climbing resume.",
      "Specify the intended tower, named route and climbing style.",
      "Confirm equipment hauling, technical systems and descent responsibilities.",
      "Submit a detailed mountaineering resume for objective-specific assessment.",
      "Confirm guide and high-altitude support responsibilities in writing.",
      "Review acclimatization, weather contingencies and turnaround criteria.",
      "Confirm permits, communications, insurance and evacuation limitations.",
      "Agree personal and group equipment responsibilities before departure."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - The Trango Towers in Review",
        "url": "https://publications.americanalpineclub.org/articles/12200008700/The-Trango-Towers-in-Review"
      }
    ]
  }
});

/* INDUS INTELLIGENCE V4 - CLIMBING */
Object.assign(adventureIntelligence, {
  "great-trango-tower": {
    "overview": "Great Trango Tower is a complex granite mountain with multiple summits and several distinct climbing lines. Its technical character varies substantially between alpine summit routes and major granite wall objectives. Route length, altitude and exposure make it a serious undertaking for experienced climbers.",
    "level": "Expert alpine and big-wall climbing",
    "focus": "High-altitude granite mountain climbing",
    "terrain": "Granite faces, snow, ice and exposed ridges",
    "keyElevation": "~6,286 m",
    "elevationLabel": "Main summit reference",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Trango Group, Baltoro"
      },
      {
        "label": "Summit structure",
        "value": "Multiple summits"
      },
      {
        "label": "Historical main summit ascent",
        "value": "1977"
      },
      {
        "label": "Documented route",
        "value": "Assalam Alaikum"
      },
      {
        "label": "Historical route grade",
        "value": "ABO VIII A2",
        "note": "Reported for Assalam Alaikum."
      },
      {
        "label": "Reported route length",
        "value": "Approximately 90 pitches",
        "note": "Historical route report, not a standard itinerary."
      },
      {
        "label": "Climbing distinction",
        "value": "Separate from Nameless Tower"
      },
      {
        "label": "Main challenge",
        "value": "Long technical routes at altitude"
      }
    ],
    "preparation": [
      "Specify the intended summit and named climbing route.",
      "Provide experience in long alpine and multi-pitch climbing.",
      "Discuss equipment loads and extended exposure.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Summary of Trango Ascents",
        "url": "https://publications.americanalpineclub.org/articles/12199326500"
      },
      {
        "title": "American Alpine Journal - Up and Down Great Trango Tower",
        "url": "https://publications.americanalpineclub.org/articles/12200607200"
      }
    ]
  },
  "nameless-tower": {
    "overview": "Nameless Tower is an internationally renowned granite spire in the Trango group. Its climbing history includes major developments in high-altitude free climbing and technical big-wall ascents. Eternal Flame and the Slovenian Route are distinct climbing objectives requiring route-specific assessment.",
    "level": "Expert technical big-wall climbing",
    "focus": "High-altitude granite free and aid climbing",
    "terrain": "Vertical granite, cracks and exposed alpine terrain",
    "keyElevation": "~6,250 m",
    "elevationLabel": "Published summit elevation",
    "facts": [
      {
        "label": "Alternative name",
        "value": "Trango Nameless Tower"
      },
      {
        "label": "Mountain region",
        "value": "Baltoro Karakoram"
      },
      {
        "label": "Famous route",
        "value": "Eternal Flame"
      },
      {
        "label": "Published free-climbing grade",
        "value": "7c+ / 5.13a",
        "note": "Applies to Eternal Flame, not the entire mountain."
      },
      {
        "label": "First free ascent of Eternal Flame",
        "value": "2009"
      },
      {
        "label": "Other documented objective",
        "value": "Slovenian Route"
      },
      {
        "label": "Climbing style",
        "value": "Free climbing, aid climbing or route-specific combination"
      },
      {
        "label": "Main demands",
        "value": "Technical climbing endurance at altitude"
      },
      {
        "label": "Elevation note",
        "value": "Published historical elevations differ slightly"
      }
    ],
    "preparation": [
      "Provide a substantial multi-pitch and big-wall climbing record.",
      "Discuss free-climbing and aid-climbing competencies.",
      "Confirm equipment hauling, overnight wall systems and descent arrangements.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Summary of Trango Ascents",
        "url": "https://publications.americanalpineclub.org/articles/12199326500"
      },
      {
        "title": "American Alpine Journal - Eternal Flame Free Ascents",
        "url": "https://publications.americanalpineclub.org/articles/13201216499"
      },
      {
        "title": "American Alpine Journal - Eternal Flame First Free Ascent",
        "url": "https://publications.americanalpineclub.org/articles/13201212942"
      }
    ]
  },
  "trango-nameless-tower": {
    "overview": "Nameless Tower is an internationally renowned granite spire in the Trango group. Its climbing history includes major developments in high-altitude free climbing and technical big-wall ascents. Eternal Flame and the Slovenian Route are distinct climbing objectives requiring route-specific assessment.",
    "level": "Expert technical big-wall climbing",
    "focus": "High-altitude granite free and aid climbing",
    "terrain": "Vertical granite, cracks and exposed alpine terrain",
    "keyElevation": "~6,250 m",
    "elevationLabel": "Published summit elevation",
    "facts": [
      {
        "label": "Alternative name",
        "value": "Trango Nameless Tower"
      },
      {
        "label": "Mountain region",
        "value": "Baltoro Karakoram"
      },
      {
        "label": "Famous route",
        "value": "Eternal Flame"
      },
      {
        "label": "Published free-climbing grade",
        "value": "7c+ / 5.13a",
        "note": "Applies to Eternal Flame, not the entire mountain."
      },
      {
        "label": "First free ascent of Eternal Flame",
        "value": "2009"
      },
      {
        "label": "Other documented objective",
        "value": "Slovenian Route"
      },
      {
        "label": "Climbing style",
        "value": "Free climbing, aid climbing or route-specific combination"
      },
      {
        "label": "Main demands",
        "value": "Technical climbing endurance at altitude"
      },
      {
        "label": "Elevation note",
        "value": "Published historical elevations differ slightly"
      },
      {
        "label": "Destination identity",
        "value": "Same mountain as Nameless Tower"
      }
    ],
    "preparation": [
      "Provide a substantial multi-pitch and big-wall climbing record.",
      "Discuss free-climbing and aid-climbing competencies.",
      "Confirm equipment hauling, overnight wall systems and descent arrangements.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Summary of Trango Ascents",
        "url": "https://publications.americanalpineclub.org/articles/12199326500"
      },
      {
        "title": "American Alpine Journal - Eternal Flame Free Ascents",
        "url": "https://publications.americanalpineclub.org/articles/13201216499"
      },
      {
        "title": "American Alpine Journal - Eternal Flame First Free Ascent",
        "url": "https://publications.americanalpineclub.org/articles/13201212942"
      }
    ]
  },
  "shipton-spire": {
    "overview": "Shipton Spire lies within the technical climbing landscape west of the Trango towers. It is known for steep granite objectives and demanding multi-pitch climbing in a remote mountain environment. Historical climbing reports document both completed routes and unsuccessful attempts.",
    "level": "Expert granite wall climbing",
    "focus": "Remote high-altitude big-wall objective",
    "terrain": "Steep granite faces and exposed rock climbing",
    "keyElevation": "~5,885 m",
    "elevationLabel": "Published summit reference",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Baltoro Karakoram"
      },
      {
        "label": "Nearby objectives",
        "value": "Uli Biaho and Trango Towers"
      },
      {
        "label": "Documented route",
        "value": "Women and Chalk"
      },
      {
        "label": "Historical ascent record",
        "value": "Second ascent and first completion to summit reported in AAJ"
      },
      {
        "label": "Climbing style",
        "value": "Technical multi-pitch and big-wall climbing"
      },
      {
        "label": "Route grade",
        "value": "Specific to selected route"
      },
      {
        "label": "Main demands",
        "value": "Remote approach, wall exposure and technical endurance"
      }
    ],
    "preparation": [
      "Provide experience in steep granite and long multi-pitch routes.",
      "Confirm the exact objective and climbing style.",
      "Review wall logistics and weather exposure.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Shipton Spire Attempt",
        "url": "https://publications.americanalpineclub.org/articles/12199326601"
      },
      {
        "title": "American Alpine Journal - Women and Chalk ascent report",
        "url": "https://publications.americanalpineclub.org/articles/12200733800"
      }
    ]
  },
  "amin-brakk": {
    "overview": "Amin Brakk is a major granite big-wall objective in the Nangma Valley region. Its west face has attracted international teams pursuing long free and aid climbing routes. The mountain is particularly relevant to climbers with extensive wall experience and remote expedition capabilities.",
    "level": "Expert technical aid and big-wall climbing",
    "focus": "Major granite west-face climbing",
    "terrain": "Long vertical granite walls and alpine exposure",
    "keyElevation": "~1,250 m",
    "elevationLabel": "Reported west-face height",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Nangma Valley, Masherbrum Range"
      },
      {
        "label": "Principal wall",
        "value": "West Face"
      },
      {
        "label": "Documented route",
        "value": "Czech Express"
      },
      {
        "label": "Historical Czech Express grade",
        "value": "7b+ A3, 70 degrees"
      },
      {
        "label": "Other major route",
        "value": "Sol Solet"
      },
      {
        "label": "Historical Sol Solet grade",
        "value": "6c+ A5"
      },
      {
        "label": "Reported Sol Solet climbing length",
        "value": "1,650 m"
      },
      {
        "label": "Route distinction",
        "value": "Wall height differs from total climbing length"
      },
      {
        "label": "Main demands",
        "value": "Advanced free and aid climbing"
      }
    ],
    "preparation": [
      "Provide an extensive big-wall and aid-climbing resume.",
      "Confirm route-specific hauling and overnight systems.",
      "Discuss protection equipment and independent retreat capability.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Amin Brakk Czech Express",
        "url": "https://publications.americanalpineclub.org/articles/12200034402"
      },
      {
        "title": "American Alpine Journal - Amin Brakk West Face route report",
        "url": "https://publications.americanalpineclub.org/articles/12200535600"
      }
    ]
  },
  "k7-climbing": {
    "overview": "K7 is a prominent alpine objective above the Charakusa Valley. The main summit and K7 West have separate climbing histories and should not be treated as interchangeable objectives. The region offers demanding rock, snow, ice and mixed climbing at significant altitude.",
    "level": "Expert technical alpine climbing",
    "focus": "Remote alpine rock and mixed objectives",
    "terrain": "Granite, snow, ice and mixed faces",
    "keyElevation": "~6,934 m",
    "elevationLabel": "K7 main summit reference",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Charakusa Valley, Karakoram"
      },
      {
        "label": "Summit distinction",
        "value": "K7 and K7 West"
      },
      {
        "label": "Documented main mountain route",
        "value": "Japanese Route"
      },
      {
        "label": "Other recorded objective",
        "value": "Luna"
      },
      {
        "label": "K7 West",
        "value": "Separate technical alpine summit"
      },
      {
        "label": "Climbing style",
        "value": "Alpine rock and mixed climbing"
      },
      {
        "label": "Main challenge",
        "value": "Technical independence in remote terrain"
      }
    ],
    "preparation": [
      "Specify K7 main summit or K7 West.",
      "Provide advanced alpine and mixed-climbing experience.",
      "Discuss the selected face, descent and glacier approach.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Karakoram Summer",
        "url": "https://publications.americanalpineclub.org/articles/12200503300"
      },
      {
        "title": "American Alpine Journal - K7 West Second Ascent and K7 Luna",
        "url": "https://publications.americanalpineclub.org/articles/12200928302"
      },
      {
        "title": "American Alpine Journal - K7 South Face and Japanese Route",
        "url": "https://publications.americanalpineclub.org/articles/12200535500"
      }
    ]
  },
  "k6-climbing": {
    "overview": "K6 is a complex alpine massif in the Karakoram with several distinct summit objectives. Climbing reports from K6 West and K6 Central demonstrate the technical demands of remote high-altitude alpinism. Each objective requires its own route assessment.",
    "level": "Expert committing alpine climbing",
    "focus": "High-altitude technical mixed climbing",
    "terrain": "Snow, ice, rock, glaciers and complex ridges",
    "keyElevation": "Multiple summits",
    "elevationLabel": "Objective-specific elevation",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Masherbrum Mountains, Karakoram"
      },
      {
        "label": "Principal objectives",
        "value": "K6 Main, K6 West and K6 Central"
      },
      {
        "label": "K6 West first ascent",
        "value": "2013"
      },
      {
        "label": "First K6 West ascent team",
        "value": "Raphael Slawinski and Ian Welsted"
      },
      {
        "label": "K6 West approach",
        "value": "Charakusa-side climbing history"
      },
      {
        "label": "Technical demands",
        "value": "High-altitude ice and mixed climbing"
      },
      {
        "label": "Route selection",
        "value": "Summit and face must be specified"
      }
    ],
    "preparation": [
      "Provide advanced expedition-style alpine climbing experience.",
      "Specify the summit and proposed climbing line.",
      "Discuss glacier hazards, team independence and descent planning.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - First Ascent of K6 West",
        "url": "https://publications.americanalpineclub.org/articles/13201212961"
      },
      {
        "title": "American Alpine Journal - Virtual Unknowns - K6 Central",
        "url": "https://publications.americanalpineclub.org/articles/13201215982"
      }
    ]
  },
  "naisa-brakk": {
    "overview": "Naisa Brakk, also recorded as Nayser Brakk, is a granite mountain near the entrance to the Charakusa Valley. Its documented rock routes have been used by experienced expedition climbers as objectives in their own right and for acclimatization before larger regional climbs.",
    "level": "Advanced alpine rock climbing",
    "focus": "High-altitude granite multi-pitch climbing",
    "terrain": "Granite ridges and exposed rock faces",
    "keyElevation": "~5,200 m",
    "elevationLabel": "Published summit reference",
    "facts": [
      {
        "label": "Alternative spelling",
        "value": "Nayser Brakk"
      },
      {
        "label": "Mountain region",
        "value": "Charakusa Valley"
      },
      {
        "label": "Established objective",
        "value": "British Route"
      },
      {
        "label": "Documented alternative",
        "value": "Southwest Ridge"
      },
      {
        "label": "Southwest Ridge historical ascent",
        "value": "2007"
      },
      {
        "label": "Reported southwest ridge climbing",
        "value": "Approx. 900 m, up to 5.11-"
      },
      {
        "label": "Regional use",
        "value": "Acclimatization objective for experienced climbers"
      },
      {
        "label": "Important distinction",
        "value": "Not a beginner climbing route"
      }
    ],
    "preparation": [
      "Provide relevant multi-pitch alpine rock experience.",
      "Confirm the intended route and its technical grade.",
      "Review altitude preparation before climbing.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Twice Lucky - Charakusa Valley",
        "url": "https://publications.americanalpineclub.org/articles/12200807200"
      },
      {
        "title": "American Alpine Journal - Charakusa Valley Various Ascents",
        "url": "https://publications.americanalpineclub.org/articles/13201212522"
      }
    ]
  },
  "uli-biaho-tower": {
    "overview": "Uli Biaho Tower is a prominent technical granite mountain in the Trango region. Its east-face climbing history includes the successful American expedition of 1979. It is a separate objective from the lower Uli Biaho Great Spire.",
    "level": "Expert technical big-wall climbing",
    "focus": "Remote granite tower climbing",
    "terrain": "Steep granite walls and exposed alpine terrain",
    "keyElevation": "~6,109 m",
    "elevationLabel": "Published summit elevation",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Trango and Uli Biaho groups"
      },
      {
        "label": "Historical route",
        "value": "East Face"
      },
      {
        "label": "Documented east-face ascent",
        "value": "1979"
      },
      {
        "label": "Ascent team",
        "value": "Bill Forrest, Ron Kauk, John Roskelley and Kim Schmitz"
      },
      {
        "label": "Nearby separate objective",
        "value": "Uli Biaho Great Spire, approximately 5,594 m"
      },
      {
        "label": "Climbing style",
        "value": "Technical granite and route-specific aid climbing"
      },
      {
        "label": "Main demands",
        "value": "Wall logistics and prolonged mountain exposure"
      }
    ],
    "preparation": [
      "Confirm the precise tower and selected route.",
      "Provide advanced big-wall climbing experience.",
      "Discuss hauling systems and weather contingencies.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Uli Biaho Great Spire and Tower reference",
        "url": "https://publications.americanalpineclub.org/articles/13201216498"
      }
    ]
  },
  "latok-ogre-peaks": {
    "overview": "The Latok group and Baintha Brakk, commonly called the Ogre, are separate technical alpine objectives in the Central Karakoram. Their climbing histories include numerous serious attempts and complex route choices. A combined regional enquiry is not a confirmed ascent package.",
    "level": "Expert committing alpine expeditions",
    "focus": "Technical alpine objectives in the Panmah region",
    "terrain": "Glaciers, steep ice, rock and mixed alpine terrain",
    "keyElevation": "Multiple summits",
    "elevationLabel": "Objective-specific elevation",
    "facts": [
      {
        "label": "Mountain region",
        "value": "Panmah Muztagh, Central Karakoram"
      },
      {
        "label": "Separate objectives",
        "value": "Latok group and Baintha Brakk"
      },
      {
        "label": "Historical Latok objective",
        "value": "Latok I North Ridge"
      },
      {
        "label": "Historical Ogre objective",
        "value": "South and southeast climbing lines"
      },
      {
        "label": "Regional glacier",
        "value": "Choktoi Glacier"
      },
      {
        "label": "Climbing requirements",
        "value": "Expert alpine and mixed-climbing competence"
      },
      {
        "label": "Route status",
        "value": "Historical attempts do not imply present accessibility"
      },
      {
        "label": "Package format",
        "value": "Individual technical proposal required"
      }
    ],
    "preparation": [
      "Identify the exact mountain, summit and proposed route.",
      "Provide a substantial record of committing alpine climbs.",
      "Discuss objective hazards, retreat options and remote logistics.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Choktoi Glacier Area Various Ascents",
        "url": "https://publications.americanalpineclub.org/articles/12200033000"
      },
      {
        "title": "American Alpine Journal - Baintha Brakk and Latok I Attempts",
        "url": "https://publications.americanalpineclub.org/articles/12199732003"
      }
    ]
  },
  "changi-tower": {
    "overview": "The approximately 6500-metre Changi Tower near the K6 massif is a remote alpine objective documented in American Alpine Journal reports. It must be distinguished from the lower Changui Towers in Nangma Valley. The precise mountain identity and approach require confirmation before any expedition proposal.",
    "level": "Expert technical mixed climbing",
    "focus": "Remote high-altitude alpine tower",
    "terrain": "Granite, snow, ice and mixed alpine terrain",
    "keyElevation": "~6,500 m",
    "elevationLabel": "K6-area Changi Tower",
    "facts": [
      {
        "label": "Mountain region",
        "value": "K6 group, Lachit Glacier area"
      },
      {
        "label": "First documented ascent",
        "value": "2015"
      },
      {
        "label": "First ascent team",
        "value": "Scott Bennett, Steve Swenson and Graham Zimmerman"
      },
      {
        "label": "Historical ascent faces",
        "value": "North and Northwest Faces"
      },
      {
        "label": "Reported climbing length",
        "value": "850 m"
      },
      {
        "label": "Historical route grade",
        "value": "5.10 A2 M6"
      },
      {
        "label": "Identity warning",
        "value": "Not the Changui Towers in Nangma Valley"
      },
      {
        "label": "Package format",
        "value": "Custom technical proposal"
      }
    ],
    "preparation": [
      "Confirm the exact mountain identity before permit applications.",
      "Provide advanced rock, aid and mixed-climbing experience.",
      "Review current access restrictions and approach feasibility.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Return to the Karakoram",
        "url": "https://publications.americanalpineclub.org/articles/13201214001"
      },
      {
        "title": "American Alpine Journal - Changi Tower Northwest Ridge Attempt",
        "url": "https://publications.americanalpineclub.org/articles/12201227500"
      }
    ]
  },
  "ladyfinger-peak": {
    "overview": "Ladyfinger Peak, locally known as Bublimotin, is the striking rock spire above Hunza Valley. Despite its visual prominence from Karimabad, reaching its summit is a serious technical alpine climbing undertaking. It is distinct from neighbouring Hunza Peak.",
    "level": "Expert technical alpine rock climbing",
    "focus": "High-altitude rock spire climbing",
    "terrain": "Steep rock, alpine approaches and exposed ridges",
    "keyElevation": "~5,995-6,000 m",
    "elevationLabel": "Published summit reference",
    "facts": [
      {
        "label": "Local name",
        "value": "Bublimotin"
      },
      {
        "label": "Mountain region",
        "value": "Batura Muztagh, Karakoram"
      },
      {
        "label": "Nearby settlement",
        "value": "Karimabad, Hunza"
      },
      {
        "label": "Historical French ascent",
        "value": "1982"
      },
      {
        "label": "Documented ascent line",
        "value": "Northeast Ridge from the col with Hunza Peak"
      },
      {
        "label": "Other documented objective",
        "value": "Southwest Face"
      },
      {
        "label": "Historical southwest face grade",
        "value": "5.10 A3+"
      },
      {
        "label": "Reported southwest face height",
        "value": "800 m"
      },
      {
        "label": "Important distinction",
        "value": "Separate from Hunza Peak"
      }
    ],
    "preparation": [
      "Provide technical alpine rock-climbing experience.",
      "Confirm approach, climbing route and descent requirements.",
      "Distinguish sightseeing objectives from technical summit climbing.",
      "Submit a climbing resume relevant to the selected route.",
      "Confirm current route conditions and technical requirements.",
      "Agree personal and group equipment responsibilities.",
      "Discuss acclimatization, weather contingencies and retreat arrangements.",
      "Confirm permits, insurance, communications and evacuation limitations."
    ],
    "sources": [
      {
        "title": "American Alpine Journal - Hunza Peak and Bublimotin Historical Ascent",
        "url": "https://publications.americanalpineclub.org/articles/13201217413"
      },
      {
        "title": "Himalayan Journal - Expeditions and Notes",
        "url": "https://himalayanclub.org/hj/53/17/expeditions-and-notes/"
      }
    ]
  }
});

/* INDUS INTELLIGENCE V5 - TOURS */
Object.assign(adventureIntelligence, {
  "hunza-valley-tour": {
    "overview": "Hunza combines mountain scenery with a distinctive cultural landscape shaped by historic settlements, fortified residences, orchards and the Karakoram Highway. Karimabad offers an introduction to the valley's heritage, while Upper Hunza introduces the landscapes surrounding Gulmit, Passu and Attabad Lake.",
    "level": "Sightseeing with optional uphill walks",
    "focus": "Mountain heritage and village culture",
    "terrain": "Scenic road travel and historic settlements",
    "keyElevation": "Heritage & nature",
    "elevationLabel": "Travel experience",
    "facts": [
      {
        "label": "Principal settlement",
        "value": "Karimabad"
      },
      {
        "label": "Historic landmarks",
        "value": "Baltit Fort and Altit Fort"
      },
      {
        "label": "Upper Hunza",
        "value": "Gulmit and Passu"
      },
      {
        "label": "Lake experience",
        "value": "Attabad Lake"
      },
      {
        "label": "Cultural interests",
        "value": "Historic architecture, orchards and village life"
      },
      {
        "label": "Walking requirements",
        "value": "Steps and sloping settlement paths"
      },
      {
        "label": "Travel pace",
        "value": "Flexible sightseeing"
      }
    ],
    "preparation": [
      "Allow sufficient time to explore historic settlements.",
      "Confirm which forts and Upper Hunza attractions are included.",
      "Discuss accessibility at heritage sites.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department - Karimabad",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/karimabad-valley"
      },
      {
        "title": "Gilgit-Baltistan Tourism Department - Altit Fort",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/altit-fort"
      }
    ]
  },
  "skardu-valley-tour": {
    "overview": "Skardu is a principal gateway to Baltistan and the Central Karakoram. Its cultural and natural attractions include historic fortifications, Buddhist rock carvings, mountain lakes and settlements shaped by Balti heritage.",
    "level": "Sightseeing with optional walking",
    "focus": "Balti heritage and mountain landscapes",
    "terrain": "Valley roads, lakes and heritage sites",
    "keyElevation": "Culture & lakes",
    "elevationLabel": "Travel experience",
    "facts": [
      {
        "label": "Region",
        "value": "Baltistan"
      },
      {
        "label": "Historic landmark",
        "value": "Kharpocho Fort"
      },
      {
        "label": "Archaeological interest",
        "value": "Manthal Buddha Rock"
      },
      {
        "label": "Lake attractions",
        "value": "Upper and Lower Kachura"
      },
      {
        "label": "Cultural interests",
        "value": "Balti traditions and historic settlements"
      },
      {
        "label": "Optional excursions",
        "value": "Nearby valleys, subject to itinerary"
      },
      {
        "label": "Walking requirements",
        "value": "Variable, including uphill fort access"
      }
    ],
    "preparation": [
      "Allow contingency time for mountain transport.",
      "Confirm which lake and heritage excursions are included.",
      "Discuss walking requirements at Kharpocho Fort.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department - Kharpocho Fort",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/kharpocho-fort"
      },
      {
        "title": "Gilgit-Baltistan Tourism Department - Manthal Buddha Rock",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/manthal-buddha-rock"
      },
      {
        "title": "Gilgit-Baltistan Tourism Department - Upper Kachura Lake",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/upper-kachura-lake"
      }
    ]
  },
  "cherry-blossom-tour": {
    "overview": "Spring transforms the orchard landscapes of Hunza as fruit trees flower across settlements at different elevations. Blossom photography is strongly influenced by local temperatures and the progress of spring, so flexible dates are more valuable than promises of a fixed flowering day.",
    "level": "Leisure sightseeing and photography",
    "focus": "Spring orchards and mountain scenery",
    "terrain": "Village roads, orchards and scenic viewpoints",
    "keyElevation": "Spring",
    "elevationLabel": "Seasonal experience",
    "facts": [
      {
        "label": "Principal region",
        "value": "Hunza Valley"
      },
      {
        "label": "Natural attraction",
        "value": "Spring fruit-tree blossoms"
      },
      {
        "label": "Photography interests",
        "value": "Orchards, villages and snowy mountain backgrounds"
      },
      {
        "label": "Flowering schedule",
        "value": "Variable by altitude and weather"
      },
      {
        "label": "Cultural component",
        "value": "Historic settlements and local agricultural landscapes"
      },
      {
        "label": "Travel pace",
        "value": "Flexible photography stops"
      }
    ],
    "preparation": [
      "Maintain flexibility around the expected flowering period.",
      "Confirm current blossom conditions before travelling.",
      "Respect private orchards and obtain permission before entry.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department - Karimabad",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/karimabad-valley"
      }
    ]
  },
  "autumn-hunza-tour": {
    "overview": "Autumn in Hunza highlights the relationship between mountain settlements, orchards and the changing seasonal landscape. The photographic appeal comes from the contrast between autumn foliage, historic architecture and surrounding peaks.",
    "level": "Leisure sightseeing and photography",
    "focus": "Autumn colours and mountain heritage",
    "terrain": "Scenic roads and orchard landscapes",
    "keyElevation": "Autumn",
    "elevationLabel": "Seasonal experience",
    "facts": [
      {
        "label": "Principal region",
        "value": "Hunza Valley"
      },
      {
        "label": "Seasonal attraction",
        "value": "Changing autumn foliage"
      },
      {
        "label": "Photography subjects",
        "value": "Mountain panoramas, orchards and villages"
      },
      {
        "label": "Heritage interests",
        "value": "Karimabad and historic forts"
      },
      {
        "label": "Colour timing",
        "value": "Dependent on elevation and weather"
      },
      {
        "label": "Travel pace",
        "value": "Flexible scenic sightseeing"
      }
    ],
    "preparation": [
      "Confirm current foliage conditions before finalizing dates.",
      "Prepare for colder mornings and evenings.",
      "Allow flexibility for weather and photographic light.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department - Karimabad",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/karimabad-valley"
      },
      {
        "title": "Gilgit-Baltistan Tourism Department - Altit Fort",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/altit-fort"
      }
    ]
  },
  "deosai-astore-tour": {
    "overview": "This journey connects the mountain valleys of Astore with the high alpine environment of Deosai. The contrast between valley settlements, meadows and the exposed plateau is a central part of its geographical interest. Access is dependent on road and seasonal conditions.",
    "level": "High-altitude scenic touring",
    "focus": "Alpine plateau and mountain valleys",
    "terrain": "Mountain roads, grasslands and wetlands",
    "keyElevation": "~4,100 m",
    "elevationLabel": "Plateau reference elevation",
    "facts": [
      {
        "label": "Principal regions",
        "value": "Astore and Deosai"
      },
      {
        "label": "Natural landmark",
        "value": "Sheosar Lake"
      },
      {
        "label": "Landscape",
        "value": "High alpine plateau and valley meadows"
      },
      {
        "label": "Ecological interest",
        "value": "Protected mountain habitats"
      },
      {
        "label": "Road access",
        "value": "Seasonal and weather dependent"
      },
      {
        "label": "Altitude consideration",
        "value": "Rapid ascent by road can cause altitude illness"
      },
      {
        "label": "Wildlife",
        "value": "Sightings are never guaranteed"
      }
    ],
    "preparation": [
      "Confirm road access and suitable transport.",
      "Review altitude suitability and cold-weather preparation.",
      "Agree a lower-altitude alternative if access is restricted.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department - Deosai National Park",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/deosai"
      },
      {
        "title": "Gilgit-Baltistan Tourism Department - Astore",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/deosai-astoreside"
      }
    ]
  },
  "fairy-meadows-tour": {
    "overview": "Fairy Meadows is a mountain meadow beneath the Raikot side of Nanga Parbat. Unlike a conventional sightseeing road tour, reaching the meadow normally combines local jeep transport with an uphill walking approach. Additional hikes towards Beyal Camp or the base camp area are separate activities.",
    "level": "Active sightseeing with uphill hiking",
    "focus": "Himalayan views and meadow experience",
    "terrain": "Mountain jeep track and forest trails",
    "keyElevation": "~3,300 m",
    "elevationLabel": "Meadow elevation",
    "facts": [
      {
        "label": "Mountain range",
        "value": "Western Himalayas"
      },
      {
        "label": "Mountain viewpoint",
        "value": "Nanga Parbat"
      },
      {
        "label": "Traditional access",
        "value": "Raikot Bridge and Tattu"
      },
      {
        "label": "Walking component",
        "value": "Uphill mountain approach"
      },
      {
        "label": "Optional excursion",
        "value": "Beyal Camp"
      },
      {
        "label": "Accessibility",
        "value": "Not a road-only sightseeing destination"
      },
      {
        "label": "Accommodation",
        "value": "Mountain lodging or camping, subject to confirmation"
      }
    ],
    "preparation": [
      "Confirm suitability for the jeep approach and uphill walk.",
      "Discuss accommodation facilities at the meadow.",
      "Allow time for altitude adjustment and weather changes.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department - Fairy Meadows",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/fairymeadows"
      },
      {
        "title": "GB Tourism - Fairy Meadows",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/21"
      }
    ]
  },
  "ghizer-phander-tour": {
    "overview": "Ghizer and Phander offer a quieter mountain-valley experience centred on river landscapes, lakes and settlements. The journey is primarily scenic and cultural, with opportunities for photography and short walks according to the selected route.",
    "level": "Scenic touring with optional walks",
    "focus": "River valleys and village landscapes",
    "terrain": "Mountain roads and lakeside environments",
    "keyElevation": "Lakes & villages",
    "elevationLabel": "Travel experience",
    "facts": [
      {
        "label": "Principal region",
        "value": "Ghizer"
      },
      {
        "label": "Natural attraction",
        "value": "Phander Lake"
      },
      {
        "label": "River landscape",
        "value": "Ghizer River"
      },
      {
        "label": "Other regional attraction",
        "value": "Khalti Lake"
      },
      {
        "label": "Photography interests",
        "value": "Water reflections and valley scenery"
      },
      {
        "label": "Travel pace",
        "value": "Scenic road journey"
      },
      {
        "label": "Water safety",
        "value": "Avoid unsupervised access to fast-flowing rivers"
      }
    ],
    "preparation": [
      "Confirm the planned road route and overnight stops.",
      "Discuss facilities in smaller settlements.",
      "Allow time for photography and weather-related delays.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department - Phander Valley",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/phander"
      }
    ]
  },
  "cultural-heritage-tour": {
    "overview": "Pakistan's cultural heritage spans ancient urban civilizations, Buddhist archaeology, historic Islamic architecture and diverse regional traditions. A carefully planned heritage journey can connect these different historical periods through specialist interpretation and selected archaeological sites.",
    "level": "Cultural sightseeing and heritage walking",
    "focus": "Archaeology, architecture and living culture",
    "terrain": "Urban heritage sites and archaeological landscapes",
    "keyElevation": "Multiple eras",
    "elevationLabel": "Historical experience",
    "facts": [
      {
        "label": "Indus civilization",
        "value": "Archaeological Ruins at Moenjodaro"
      },
      {
        "label": "Ancient cultural centre",
        "value": "Taxila"
      },
      {
        "label": "Mughal heritage",
        "value": "Lahore Fort and Shalamar Gardens"
      },
      {
        "label": "Buddhist heritage",
        "value": "Takht-i-Bahi and Sahr-i-Bahlol"
      },
      {
        "label": "Historic architecture",
        "value": "Rohtas Fort and Makli"
      },
      {
        "label": "UNESCO context",
        "value": "Listed World Heritage properties"
      },
      {
        "label": "Itinerary scope",
        "value": "Only sites confirmed in the final itinerary are included"
      }
    ],
    "preparation": [
      "Confirm site opening arrangements and access permissions.",
      "Discuss specialist archaeological or heritage interpretation.",
      "Observe dress and behaviour requirements at religious sites.",
      "Prepare for heat and walking at exposed archaeological sites.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "UNESCO World Heritage - Pakistan",
        "url": "https://whc.unesco.org/en/statesparties/PK/"
      },
      {
        "title": "UNESCO Cultural Heritage Lists",
        "url": "https://www.unesco.org/en/countries/pk/lists-and-nominations"
      }
    ]
  },
  "hunza-skardu-grand-tour": {
    "overview": "This combined journey introduces two distinct mountain regions: Hunza and Baltistan. Visitors can explore contrasting settlement patterns, historic architecture and natural landscapes. The itinerary requires careful transfer planning rather than treating the two regions as neighbouring sightseeing stops.",
    "level": "Extended sightseeing and road touring",
    "focus": "Mountain heritage across two regions",
    "terrain": "Mountain highways, valleys and cultural sites",
    "keyElevation": "Two regions",
    "elevationLabel": "Travel experience",
    "facts": [
      {
        "label": "Hunza attractions",
        "value": "Karimabad, historic forts and Upper Hunza"
      },
      {
        "label": "Baltistan attractions",
        "value": "Skardu, lakes and heritage sites"
      },
      {
        "label": "Cultural distinction",
        "value": "Different regional traditions and architectural heritage"
      },
      {
        "label": "Travel logistics",
        "value": "Inter-regional mountain transfers"
      },
      {
        "label": "Photography",
        "value": "Contrasting valley and mountain landscapes"
      },
      {
        "label": "Travel pace",
        "value": "Balanced sightseeing and transfer days"
      },
      {
        "label": "Transport contingency",
        "value": "Required for mountain weather and road conditions"
      }
    ],
    "preparation": [
      "Allow adequate time for inter-regional transfers.",
      "Confirm the allocation of sightseeing days in each region.",
      "Review accommodation and transport standards.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department - Karimabad",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/karimabad-valley"
      },
      {
        "title": "Gilgit-Baltistan Tourism Department - Kharpocho Fort",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/kharpocho-fort"
      }
    ]
  },
  "deosai-national-park-tour": {
    "overview": "Deosai National Park protects a vast high-altitude ecosystem of alpine grasslands, wetlands and seasonal wildlife habitats. Its landscapes are closely associated with conservation of the Himalayan brown bear. The plateau is a sensitive natural environment rather than an unrestricted recreational area.",
    "level": "High-altitude nature touring",
    "focus": "Protected ecosystems and wildlife landscapes",
    "terrain": "Alpine grasslands, wetlands and seasonal roads",
    "keyElevation": "~4,100 m",
    "elevationLabel": "Plateau reference elevation",
    "facts": [
      {"label":"Mean plateau elevation","value":"4,114 m","note":"GB Tourism geographical average, not the maximum elevation or sleeping altitude of a particular tour."},
      {
        "label": "Protected area",
        "value": "Deosai National Park"
      },
      {
        "label": "Natural landmark",
        "value": "Sheosar Lake"
      },
      {
        "label": "Conservation interest",
        "value": "Himalayan brown bear habitat"
      },
      {
        "label": "Ecosystem",
        "value": "High-altitude grasslands and wetlands"
      },
      {
        "label": "Local name",
        "value": "Ghbiarsa"
      },
      {
        "label": "Access",
        "value": "Seasonal and weather dependent"
      },
      {
        "label": "Wildlife viewing",
        "value": "No guaranteed animal encounters"
      },
      {
        "label": "Responsible travel",
        "value": "Follow park rules and avoid disturbing wildlife"
      }
    ],
    "preparation": [
      "Review the health implications of high-altitude road travel.",
      "Confirm park access, permits and vehicle suitability.",
      "Carry warm layers and avoid disturbing protected habitats.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department - Deosai National Park",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/deosai"
      },
      {
        "title": "GB Tourism - Deosai National Park",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/83"
      }
    ]
  },
  "khunjerab-pass-tour": {
    "overview": "Khunjerab Pass is a high mountain crossing on the Pakistan-China frontier and a significant landmark of the Karakoram Highway. A visit from Upper Hunza passes through increasingly elevated mountain environments. Sightseeing access does not imply permission to cross the international border.",
    "level": "High-altitude road sightseeing",
    "focus": "Karakoram Highway and border landscapes",
    "terrain": "High mountain roads and exposed alpine terrain",
    "keyElevation": "High mountain pass",
    "elevationLabel": "Geographical objective",
    "facts": [
      {
        "label": "Region",
        "value": "Upper Hunza"
      },
      {
        "label": "Road connection",
        "value": "Karakoram Highway"
      },
      {
        "label": "Approach settlement",
        "value": "Sost"
      },
      {
        "label": "Geographical significance",
        "value": "Pakistan-China frontier"
      },
      {
        "label": "Environmental conditions",
        "value": "High altitude, cold and exposed terrain"
      },
      {
        "label": "Access requirement",
        "value": "Check current border and visitor restrictions"
      },
      {
        "label": "Travel distinction",
        "value": "Sightseeing is not international border transit"
      }
    ],
    "preparation": [
      "Confirm current visitor access before departure.",
      "Review altitude-related health risks.",
      "Carry warm clothing and appropriate travel documents.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "GB Tourism - Khunjerab Pass",
        "url": "https://www.visitgilgitbaltistan.gov.pk/tour/id/48"
      },
      {
        "title": "GB Tourism - Sost",
        "url": "https://www.visitgilgitbaltistan.gov.pk/tour/id/47"
      }
    ]
  },
  "kalash-valley-cultural-tour": {
    "overview": "The Kalasha communities of the Chitral valleys maintain distinctive cultural traditions and local knowledge. UNESCO recognizes Suri Jagek, a traditional system of astronomical and meteorological observation. A responsible visit should prioritize community consent and cultural interpretation rather than treating ceremonies as entertainment.",
    "level": "Community-focused cultural sightseeing",
    "focus": "Living heritage and traditional knowledge",
    "terrain": "Mountain valleys and cultural settlements",
    "keyElevation": "Living heritage",
    "elevationLabel": "Cultural experience",
    "facts": [
      {
        "label": "Region",
        "value": "Chitral, Hindu Kush"
      },
      {
        "label": "Cultural focus",
        "value": "Kalasha communities"
      },
      {
        "label": "Traditional knowledge",
        "value": "Suri Jagek"
      },
      {
        "label": "UNESCO recognition",
        "value": "Inscribed in 2018 on the Urgent Safeguarding List"
      },
      {
        "label": "Cultural interpretation",
        "value": "Community-led understanding is preferred"
      },
      {
        "label": "Festival access",
        "value": "Dates and visitor participation require confirmation"
      },
      {
        "label": "Photography",
        "value": "Explicit consent is important"
      },
      {
        "label": "Responsible travel",
        "value": "Respect sacred areas and community boundaries"
      }
    ],
    "preparation": [
      "Confirm local cultural guidance before visiting.",
      "Do not assume ceremonies are open to visitors.",
      "Obtain permission for photography and recording.",
      "Respect privacy, religious practices and community rules.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "UNESCO - Suri Jagek",
        "url": "https://ich.unesco.org/en/decisions/13.COM/10.A.6"
      },
      {
        "title": "UNESCO - Kalasha safeguarding report",
        "url": "https://ich.unesco.org/en/decisions/19.COM/6.A.3"
      }
    ]
  },
  "autumn-blossom-tours": {
    "overview": "Spring blossom and autumn foliage journeys are two separate seasonal experiences in northern Pakistan. Their appeal lies in changing orchard landscapes, mountain views and cultural settlements. Exact dates must follow local seasonal conditions rather than a fixed annual promise.",
    "level": "Flexible seasonal sightseeing",
    "focus": "Seasonal landscapes and photography",
    "terrain": "Orchards, settlements and mountain viewpoints",
    "keyElevation": "Spring or autumn",
    "elevationLabel": "Seasonal selection",
    "facts": [
      {
        "label": "Spring experience",
        "value": "Flowering orchard landscapes"
      },
      {
        "label": "Autumn experience",
        "value": "Changing foliage and harvest landscapes"
      },
      {
        "label": "Photography",
        "value": "Seasonal colour and mountain scenery"
      },
      {
        "label": "Timing",
        "value": "Different elevations develop at different times"
      },
      {
        "label": "Travel format",
        "value": "Choose spring or autumn"
      },
      {
        "label": "Weather consideration",
        "value": "Temperatures and road access vary"
      },
      {
        "label": "Cultural experience",
        "value": "Village visits with local consent"
      }
    ],
    "preparation": [
      "Select the preferred season before finalizing the route.",
      "Check current blossom or foliage reports.",
      "Keep travel dates flexible where possible.",
      "Confirm accommodation standards and daily travel arrangements.",
      "Discuss dietary requirements and individual mobility needs.",
      "Verify road access, weather and regional travel requirements.",
      "Ask permission before photographing people or private property."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism Department - Karimabad",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/karimabad-valley"
      },
      {
        "title": "Gilgit-Baltistan Tourism Department - Astore",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/deosai-astoreside"
      }
    ]
  }
});

export function getAdventureIntelligence(slug:string){
 return adventureIntelligence[slug];
}
