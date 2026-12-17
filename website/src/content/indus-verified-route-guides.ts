// Public route research only. Not Indus Trekking & Tour booking promises.
// Sources were checked 2026-11-24; revisit before release and for changing road/permit rules.
export type VerifiedRouteGuide = {stops:string[]; facts:string[]; sources:{title:string;url:string}[]};
export const verifiedRouteGuides: Record<string, VerifiedRouteGuide> = {
  "fairy-meadows-trek": {
    "stops": [
      "Raikot Bridge",
      "Tattu (Tato)",
      "Fairy Meadows"
    ],
    "facts": [
      "The tourism department describes a jeep approach from Raikot Bridge to Tattu, followed by an uphill walk to Fairy Meadows.",
      "The trail and local jeep route are weather dependent; overnight facilities are not confirmed by this website."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Fairy Meadows",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/fairymeadows"
      }
    ]
  },
  "nanga-parbat-base-camp-trek": {
    "stops": [
      "Raikot Bridge",
      "Tattu (Tato)",
      "Fairy Meadows",
      "Beyal area",
      "Nanga Parbat base-camp area"
    ],
    "facts": [
      "The Fairy Meadows access begins at Raikot Bridge, with a jeep ride toward Tattu and a walk into the meadows.",
      "Beyal is described by the Tourism Department as an onward mountain area; any base-camp extension needs a separate local safety and route assessment."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Fairy Meadows",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/fairymeadows"
      },
      {
        "title": "GB Tourism – trekking and hiking",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/experiences/trekking-and-hiking"
      }
    ]
  },
  "k2-gondogoro-la-trek": {
    "stops": [
      "Skardu",
      "Askole",
      "Baltoro Glacier",
      "Concordia",
      "Ali Camp",
      "Gondogoro La",
      "Hushe"
    ],
    "facts": [
      "Unlike the regular out-and-back K2 Base Camp walk, this variation crosses Gondogoro La and exits toward Hushe.",
      "The high pass can require fixed ropes and specialised alpine equipment. Crossing is conditional on weather, route status and specialist guidance."
    ],
    "sources": [
      {
        "title": "K2/Gondogoro La operator route overview",
        "url": "https://www.karakoramexpeditions.com/treks/k2-gondogoro-la"
      },
      {
        "title": "Gilgit-Baltistan Tourism – Hushe Valley",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/hushe-valley"
      }
    ]
  },
  "snow-lake-hispar-la-trek": {
    "stops": [
      "Skardu",
      "Askole",
      "Biafo Glacier",
      "Snow Lake",
      "Hispar La",
      "Hispar Glacier",
      "Hispar / Nagar"
    ],
    "facts": [
      "This is a glacier traverse, not an out-and-back approach to K2 Base Camp. It connects Baltistan with Nagar across the Biafo–Hispar system.",
      "Published itineraries differ on the altitude of Hispar La and the number of trekking days; this guide does not advertise a fixed itinerary."
    ],
    "sources": [
      {
        "title": "Published Biafo–Hispar traverse itinerary",
        "url": "https://www.pakistantoursandtreks.com/trek/snow-lake-and-hispar-la-trek-biafo-to-hispar/"
      },
      {
        "title": "PTDC trekking guide map",
        "url": "https://tourism.gov.pk/publications/northern_pak_guidemap.pdf"
      }
    ]
  },
  "rakaposhi-base-camp-trek": {
    "stops": [
      "Nagar Valley",
      "Minapin",
      "Mountain approach",
      "Rakaposhi Base Camp area"
    ],
    "facts": [
      "Gilgit-Baltistan Tourism identifies Minapin in Nagar Valley as an approach point for Rakaposhi Base Camp.",
      "The path passes mountain terrain and glacier scenery; the exact camping itinerary and trail status must be confirmed locally."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Rakaposhi",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/rakaposhi"
      }
    ]
  },
  "rush-lake-trek": {
    "stops": [
      "Nagar Valley",
      "Trekking approach",
      "Rush Lake area"
    ],
    "facts": [
      "Rush Lake is a recognised high-altitude trekking objective in Nagar District.",
      "Exact trailhead, glacier crossings, camp locations and return route are not established by the sources used here, so these require a confirmed guide plan."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Nagar District",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/districts/nagar"
      }
    ]
  },
  "patundas-trek": {
    "stops": [
      "Upper Hunza / Passu",
      "Mountain approach",
      "Patundas trekking area"
    ],
    "facts": [
      "The Gilgit-Baltistan Tourism Department identifies Patundas as one of the region’s notable trekking objectives.",
      "The specific access trail, glacier crossing and camping plan are not verified here; obtain a route-specific local briefing."
    ],
    "sources": [
      {
        "title": "GB Tourism – trekking and hiking",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/experiences/trekking-and-hiking"
      },
      {
        "title": "GB Tourism – Passu Village",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/passu-village"
      }
    ]
  },
  "nangma-valley-trek": {
    "stops": [
      "Skardu",
      "Khaplu / Hushe region",
      "Nangma Valley"
    ],
    "facts": [
      "Gilgit-Baltistan Tourism identifies Nangma as a sub-valley in the wider Hushe/Khaplu mountain region.",
      "The final roadhead, walking stages and overnight camps vary by selected trail and require local confirmation."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Hushe and mountain valleys",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/62"
      }
    ]
  },
  "k2-expedition": {
    "stops": [
      "Islamabad",
      "Skardu",
      "Askole",
      "Baltoro Glacier",
      "Base-camp region"
    ],
    "facts": [
      "K2 is an advanced Karakoram climbing objective reached through the broad Baltoro/Concordia mountain approach.",
      "A summit expedition is not a fixed sightseeing schedule: camp locations, acclimatisation, oxygen policy and climbing route depend on the agreed expedition plan."
    ],
    "sources": [
      {
        "title": "Pakistan Tourism Development Corporation – Mountains of Pakistan",
        "url": "https://tourism.gov.pk/pakistan.html"
      },
      {
        "title": "Gilgit-Baltistan Tourism – K2 region route background",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/35"
      }
    ]
  },
  "broad-peak-expedition": {
    "stops": [
      "Islamabad",
      "Skardu",
      "Askole",
      "Baltoro Glacier",
      "Base-camp region"
    ],
    "facts": [
      "Broad Peak is an advanced Karakoram climbing objective reached through the broad Baltoro/Concordia mountain approach.",
      "A summit expedition is not a fixed sightseeing schedule: camp locations, acclimatisation, oxygen policy and climbing route depend on the agreed expedition plan."
    ],
    "sources": [
      {
        "title": "Pakistan Tourism Development Corporation – Mountains of Pakistan",
        "url": "https://tourism.gov.pk/pakistan.html"
      },
      {
        "title": "Gilgit-Baltistan Tourism – K2 region route background",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/35"
      }
    ]
  },
  "gasherbrum-i-expedition": {
    "stops": [
      "Islamabad",
      "Skardu",
      "Askole",
      "Baltoro Glacier",
      "Base-camp region"
    ],
    "facts": [
      "Gasherbrum I is an advanced Karakoram climbing objective reached through the broad Baltoro/Concordia mountain approach.",
      "A summit expedition is not a fixed sightseeing schedule: camp locations, acclimatisation, oxygen policy and climbing route depend on the agreed expedition plan."
    ],
    "sources": [
      {
        "title": "Pakistan Tourism Development Corporation – Mountains of Pakistan",
        "url": "https://tourism.gov.pk/pakistan.html"
      },
      {
        "title": "Gilgit-Baltistan Tourism – K2 region route background",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/35"
      }
    ]
  },
  "gasherbrum-ii-expedition": {
    "stops": [
      "Islamabad",
      "Skardu",
      "Askole",
      "Baltoro Glacier",
      "Base-camp region"
    ],
    "facts": [
      "Gasherbrum II is an advanced Karakoram climbing objective reached through the broad Baltoro/Concordia mountain approach.",
      "A summit expedition is not a fixed sightseeing schedule: camp locations, acclimatisation, oxygen policy and climbing route depend on the agreed expedition plan."
    ],
    "sources": [
      {
        "title": "Pakistan Tourism Development Corporation – Mountains of Pakistan",
        "url": "https://tourism.gov.pk/pakistan.html"
      },
      {
        "title": "Gilgit-Baltistan Tourism – K2 region route background",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/35"
      }
    ]
  },
  "gasherbrum-expeditions": {
    "stops": [
      "Islamabad",
      "Skardu",
      "Askole",
      "Baltoro Glacier",
      "Base-camp region"
    ],
    "facts": [
      "Gasherbrum I and II is an advanced Karakoram climbing objective reached through the broad Baltoro/Concordia mountain approach.",
      "A summit expedition is not a fixed sightseeing schedule: camp locations, acclimatisation, oxygen policy and climbing route depend on the agreed expedition plan."
    ],
    "sources": [
      {
        "title": "Pakistan Tourism Development Corporation – Mountains of Pakistan",
        "url": "https://tourism.gov.pk/pakistan.html"
      },
      {
        "title": "Gilgit-Baltistan Tourism – K2 region route background",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/35"
      }
    ]
  },
  "spantik-expedition": {
    "stops": [
      "Skardu",
      "Shigar / Arandu",
      "Chogo Lungma Glacier",
      "Spantik Base Camp"
    ],
    "facts": [
      "Published Spantik expedition approaches use Arandu and the Chogo Lungma Glacier.",
      "The summit climb requires acclimatisation and a weather-dependent technical plan. Published camp structures are not an Indus Trekking & Tour commitment."
    ],
    "sources": [
      {
        "title": "Spantik expedition dossier",
        "url": "https://chogoriadventure.com/wp-content/uploads/2020/12/Dossier-Spantik-Peak-Expedition.pdf"
      },
      {
        "title": "Spantik expedition approach",
        "url": "https://karakorumadventure.com.pk/tour/spantik-peak-expedition/"
      }
    ]
  },
  "rakaposhi-expedition": {
    "stops": [
      "Nagar District",
      "Route-specific base camp",
      "Rakaposhi climbing objective"
    ],
    "facts": [
      "Rakaposhi is a major Karakoram mountain in Nagar District; the tourism department gives its elevation as 7,788 m.",
      "Do not assume the trekking base-camp route is also the climbing route. An expedition-specific approach and technical plan are necessary."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Rakaposhi",
        "url": "https://www.visitgilgitbaltistan.gov.pk/tour/id/84"
      }
    ]
  },
  "masherbrum-expedition": {
    "stops": [
      "Skardu",
      "Khaplu / Hushe",
      "Route-dependent base camp",
      "Masherbrum climbing objective"
    ],
    "facts": [
      "Gilgit-Baltistan Tourism lists Masherbrum among the major peaks of the Khaplu/Hushe mountain area.",
      "The chosen approach and climbing line must be confirmed for the expedition; no summit days or high camps are promised."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Khaplu Valley",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/khaplu-valley"
      }
    ]
  },
  "laila-peak-expedition": {
    "stops": [
      "Skardu",
      "Khaplu / Hushe region",
      "Laila Peak climbing area"
    ],
    "facts": [
      "Gilgit-Baltistan Tourism identifies Laila Peak among the well-known peaks of the Hushe mountain valleys.",
      "The precise base-camp approach, climbing grade and route must be assessed for the selected objective.",
      "A published American Alpine Journal account describes access from Skardu through Hushe for a southeast-face objective on the 6,096 m Hushe-area Laila Peak. This is a specific historical expedition, not a confirmed Indus itinerary or a guide to the northwest face."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Hushe area",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/62"
      },
      {"title":"American Alpine Journal – Laila Peak southeast face","url":"https://publications.americanalpineclub.org/articles/13201217432"}
    ]
  },
  "nanga-parbat-expedition": {
    "stops": [
      "Northern Pakistan",
      "Nanga Parbat mountain region",
      "Route-specific base camp"
    ],
    "facts": [
      "Nanga Parbat is an 8,000-metre Himalayan peak, but its climbing approaches depend on the selected face and route.",
      "Fairy Meadows access is not a substitute for a confirmed expedition approach; route, permits and alpine support must be decided separately."
    ],
    "sources": [
      {
        "title": "Pakistan Tourism Development Corporation – Mountains",
        "url": "https://tourism.gov.pk/pakistan.html"
      },
      {
        "title": "GB Tourism – Fairy Meadows",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/fairymeadows"
      }
    ]
  },
  "k7-climbing": {
    "stops": [
      "Skardu",
      "Khaplu",
      "Hushe / Charakusa region",
      "Selected climbing objective"
    ],
    "facts": [
      "The K7 objective is in the Hushe/Charakusa alpine region, where route selection matters greatly.",
      "This is a technical climbing objective: do not treat the suggested regional access as a verified climbing line or fixed camp schedule."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Hushe Valley",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/hushe-valley"
      },
      {
        "title": "Tourism Department – Hushe peaks and side valleys",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/62"
      }
    ]
  },
  "k6-climbing": {
    "stops": [
      "Skardu",
      "Khaplu",
      "Hushe / Charakusa region",
      "Selected climbing objective"
    ],
    "facts": [
      "The K6 objective is in the Hushe/Charakusa alpine region, where route selection matters greatly.",
      "This is a technical climbing objective: do not treat the suggested regional access as a verified climbing line or fixed camp schedule."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Hushe Valley",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/hushe-valley"
      },
      {
        "title": "Tourism Department – Hushe peaks and side valleys",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/62"
      }
    ]
  },
  "naisa-brakk": {
    "stops": [
      "Skardu",
      "Khaplu",
      "Hushe / Charakusa region",
      "Selected climbing objective"
    ],
    "facts": [
      "The Naisa Brakk objective is in the Hushe/Charakusa alpine region, where route selection matters greatly.",
      "This is a technical climbing objective: do not treat the suggested regional access as a verified climbing line or fixed camp schedule."
    ],
    "sources": [
      {
        "title": "Gilgit-Baltistan Tourism – Hushe Valley",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/hushe-valley"
      },
      {
        "title": "Tourism Department – Hushe peaks and side valleys",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/62"
      }
    ]
  },
  "amin-brakk": {
    "stops": [
      "Skardu",
      "Khaplu / Nangma area",
      "Selected Amin Brakk route"
    ],
    "facts": [
      "The Nangma valley is among the mountain valleys of the greater Khaplu/Hushe area.",
      "The chosen technical rock route, approach camp, equipment and retreat procedures must be decided from current route information."
    ],
    "sources": [
      {
        "title": "GB Tourism – Hushe and sub-valleys",
        "url": "https://visitgilgitbaltistan.gov.pk/tour/id/62"
      }
    ]
  },
  "great-trango-tower": {
    "stops": [
      "Skardu",
      "Askole",
      "Baltoro approach",
      "Trango group climbing area"
    ],
    "facts": [
      "Great Trango Tower belongs to the granite climbing objectives of the Trango Group on the Baltoro approach.",
      "Published K2 trekking routes establish the broad access corridor, not the climbing route, grade, duration or required fixed-camp locations."
    ],
    "sources": [
      {
        "title": "K2 and Baltoro approach overview",
        "url": "https://www.alpinekarakoram.com/trekking/k2-base-camp-trek"
      },
      {
        "title": "Pakistan Tourism Development Corporation – Skardu / Shigar",
        "url": "https://tourism.gov.pk/publications/DISTRICT%20SHIGAR-1.pdf"
      }
    ]
  },
  "nameless-tower": {
    "stops": [
      "Skardu",
      "Askole",
      "Baltoro approach",
      "Trango group climbing area"
    ],
    "facts": [
      "Nameless Tower belongs to the granite climbing objectives of the Trango Group on the Baltoro approach.",
      "Published K2 trekking routes establish the broad access corridor, not the climbing route, grade, duration or required fixed-camp locations."
    ],
    "sources": [
      {
        "title": "K2 and Baltoro approach overview",
        "url": "https://www.alpinekarakoram.com/trekking/k2-base-camp-trek"
      },
      {
        "title": "Pakistan Tourism Development Corporation – Skardu / Shigar",
        "url": "https://tourism.gov.pk/publications/DISTRICT%20SHIGAR-1.pdf"
      }
    ]
  },
  "trango-nameless-tower": {
    "stops": [
      "Skardu",
      "Askole",
      "Baltoro approach",
      "Trango group climbing area"
    ],
    "facts": [
      "Trango (Nameless) Tower belongs to the granite climbing objectives of the Trango Group on the Baltoro approach.",
      "Published K2 trekking routes establish the broad access corridor, not the climbing route, grade, duration or required fixed-camp locations."
    ],
    "sources": [
      {
        "title": "K2 and Baltoro approach overview",
        "url": "https://www.alpinekarakoram.com/trekking/k2-base-camp-trek"
      },
      {
        "title": "Pakistan Tourism Development Corporation – Skardu / Shigar",
        "url": "https://tourism.gov.pk/publications/DISTRICT%20SHIGAR-1.pdf"
      }
    ]
  },
  "trango-towers-expedition": {
    "stops": [
      "Skardu",
      "Askole",
      "Baltoro approach",
      "Trango group climbing area"
    ],
    "facts": [
      "Trango Towers belongs to the granite climbing objectives of the Trango Group on the Baltoro approach.",
      "Published K2 trekking routes establish the broad access corridor, not the climbing route, grade, duration or required fixed-camp locations."
    ],
    "sources": [
      {
        "title": "K2 and Baltoro approach overview",
        "url": "https://www.alpinekarakoram.com/trekking/k2-base-camp-trek"
      },
      {
        "title": "Pakistan Tourism Development Corporation – Skardu / Shigar",
        "url": "https://tourism.gov.pk/publications/DISTRICT%20SHIGAR-1.pdf"
      }
    ]
  },
  "hunza-valley-tour": {
    "stops": [
      "Gilgit area",
      "Hunza / Karimabad",
      "Upper Hunza (optional)"
    ],
    "facts": [
      "Hunza is reached along the Karakoram Highway. Karimabad, Altit and Attabad Lake are recognised attractions, with Passu farther north.",
      "Which towns or hotels are included, and how many nights are spent there, depends on the selected sightseeing programme."
    ],
    "sources": [
      {
        "title": "GB Tourism – Hunza District",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/districts/hunza"
      },
      {
        "title": "GB Tourism – Karimabad",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/karimabad-valley"
      }
    ]
  },
  "skardu-valley-tour": {
    "stops": [
      "Skardu",
      "Kachura / Satpara sights",
      "Shigar (optional)"
    ],
    "facts": [
      "The Skardu district tourism guide lists Kachura lakes, Sadpara, Kharpocho Fort and other regional sights.",
      "These are options, not a promise that every attraction is included in one tour."
    ],
    "sources": [
      {
        "title": "GB Tourism – Skardu District",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/districts/skardu"
      },
      {
        "title": "GB Tourism – Shigar Fort",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/shigar-fort"
      }
    ]
  },
  "deosai-astore-tour": {
    "stops": [
      "Skardu or Astore",
      "Deosai National Park",
      "Return by an approved road route"
    ],
    "facts": [
      "Deosai lies between the Skardu and Astore districts; the Tourism Department identifies access through the Astore side via Chilum Checkpost.",
      "Seasonal road access and park restrictions must be checked shortly before travel."
    ],
    "sources": [
      {
        "title": "GB Tourism – Deosai National Park",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/deosai"
      },
      {
        "title": "GB Tourism – Astore District",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/district-astore"
      }
    ]
  },
  "deosai-national-park-tour": {
    "stops": [
      "Skardu or Astore",
      "Deosai National Park",
      "Return to overnight base"
    ],
    "facts": [
      "Deosai is a high-altitude national park reached from the Skardu and Astore sides.",
      "A day visit or overnight itinerary cannot be promised without confirming road status, park rules and accommodation restrictions."
    ],
    "sources": [
      {
        "title": "GB Tourism – Deosai National Park",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/deosai"
      }
    ]
  },
  "fairy-meadows-tour": {
    "stops": [
      "Raikot Bridge",
      "Tattu (local jeep road)",
      "Fairy Meadows"
    ],
    "facts": [
      "Tourism Department guidance describes the Raikot Bridge to Tattu jeep access followed by a walk to Fairy Meadows.",
      "This is an active trip with a walking component, even if sold as a scenic tour."
    ],
    "sources": [
      {
        "title": "GB Tourism – Fairy Meadows",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/fairymeadows"
      }
    ]
  },
  "ghizer-phander-tour": {
    "stops": [
      "Gilgit",
      "Gahkuch / Gupis",
      "Phander Valley"
    ],
    "facts": [
      "Published Gilgit-Baltistan Tourism descriptions place Phander in Ghizer, reached through the Gilgit–Ghizer road corridor.",
      "Phander Lake is an established scenic attraction; the route beyond Phander and lodging nights depend on a tour proposal."
    ],
    "sources": [
      {
        "title": "GB Tourism – Phander Valley",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/phander"
      },
      {
        "title": "GB Tourism – Shandur road approach",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/shandur-pass"
      }
    ]
  },
  "hunza-skardu-grand-tour": {
    "stops": [
      "Hunza region",
      "Transfer via Gilgit / Indus valley",
      "Skardu region"
    ],
    "facts": [
      "Hunza and Skardu are distinct valleys connected by road travel via the Gilgit/Indus corridor.",
      "The order of sightseeing, road timings and overnight towns must be agreed according to road conditions and flight plans."
    ],
    "sources": [
      {
        "title": "GB Tourism – Hunza District",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/districts/hunza"
      },
      {
        "title": "GB Tourism – Skardu District",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/districts/skardu"
      }
    ]
  },
  "khunjerab-pass-tour": {
    "stops": [
      "Hunza / Karimabad",
      "Upper Hunza / Passu",
      "Khunjerab Pass area"
    ],
    "facts": [
      "Khunjerab is reached through the Karakoram Highway corridor of Upper Hunza, passing destinations such as Passu.",
      "Border procedures and road access are separate from sightseeing access; always check current restrictions."
    ],
    "sources": [
      {
        "title": "GB Tourism – Karimabad Valley",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/karimabad-valley"
      },
      {
        "title": "GB Tourism – Passu Village",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/tourist-destinations/passu-village"
      }
    ]
  },
  "kalash-valley-cultural-tour": {
    "stops": [
      "Chitral region",
      "Kalash valleys",
      "Community visits subject to local guidance"
    ],
    "facts": [
      "Pakistan tourism publications identify Bumburet, Rumbur and Birir as the Kalash valleys of Chitral.",
      "Travel to the valleys and visits to communities require respectful local planning and checks on entry and travel rules."
    ],
    "sources": [
      {
        "title": "Pakistan tourism – Chitral guide",
        "url": "https://tourism.gov.pk/publications/Chitral.pdf"
      },
      {
        "title": "Pakistan tourism – Kalash brochure",
        "url": "https://tourism.gov.pk/publications/Kalash%20Broucher%2023x18.pdf"
      }
    ]
  },
  "cherry-blossom-tour": {
    "stops": [
      "Hunza region",
      "Selected spring blossom locations",
      "Return via approved road route"
    ],
    "facts": [
      "The Gilgit-Baltistan Hunza tourism pages verify the relevant villages and valley setting, but exact blossom timing is not guaranteed.",
      "The chosen orchards and stops depend on seasonal conditions and community access."
    ],
    "sources": [
      {
        "title": "GB Tourism – Hunza District",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/districts/hunza"
      }
    ]
  },
  "autumn-hunza-tour": {
    "stops": [
      "Hunza / Karimabad",
      "Upper Hunza scenic areas",
      "Return by agreed route"
    ],
    "facts": [
      "Hunza and Upper Hunza contain established scenic mountain villages and viewpoints.",
      "Autumn colour is weather dependent; any tour dates must be planned rather than advertised as guaranteed peak foliage."
    ],
    "sources": [
      {
        "title": "GB Tourism – Hunza District",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/districts/hunza"
      }
    ]
  },
  "autumn-blossom-tours": {
    "stops": [
      "Hunza and other northern valleys",
      "Season-specific scenic areas",
      "Return by approved route"
    ],
    "facts": [
      "Spring blossoms and autumn foliage are different seasonal concepts and should be arranged as different departure windows.",
      "There is no single fixed route for the combined card; the operator must choose and approve the actual season and destinations."
    ],
    "sources": [
      {
        "title": "GB Tourism – Hunza District",
        "url": "https://e-tourism.visitgilgitbaltistan.gov.pk/districts/hunza"
      }
    ]
  },
  // INDUS_SOURCE_COVERAGE_44_V1
  "shipton-spire": {
    "stops": [
      "Skardu",
      "Askole",
      "Baltoro / Trango Glacier access",
      "Shipton Spire objective area"
    ],
    "facts": [
      "American Alpine Club reports describe approach and base camp on the upper Trango Glacier.",
      "Technical climbing and base-camp placement depend on the selected route and current glacier conditions."
    ],
    "sources": [
      {
        "title": "American Alpine Club — Shipton Spire approach",
        "url": "https://publications.americanalpineclub.org/articles/12199326601"
      },
      {
        "title": "American Alpine Club — climbing report",
        "url": "https://publications.americanalpineclub.org/articles/12200733800"
      }
    ]
  },
  "uli-biaho-tower": {
    "stops": [
      "Skardu",
      "Askole",
      "Baltoro Glacier / Trango Glacier area",
      "Uli Biaho climbing objective"
    ],
    "facts": [
      "American Alpine Club reports locate Uli Biaho in the Baltoro/Trango glacier region.",
      "Different climbing lines use different approaches and carry serious technical risks; no single campsite or duration is implied."
    ],
    "sources": [
      {
        "title": "American Alpine Club — Uli Biaho approach",
        "url": "https://publications.americanalpineclub.org/articles/12199127301"
      },
      {
        "title": "American Alpine Club — Uli Biaho route report",
        "url": "https://publications.americanalpineclub.org/articles/13201212836/Uli-Biaho-Tower-6109m-east-face-Russian-Roulette"
      }
    ]
  },
  "latok-ogre-peaks": {
  "stops": [
    "Askole access region",
    "Biafo or Panmah-Choktoi Glacier approach",
    "Objective-specific expedition base camp",
    "Selected Latok or Ogre climbing objective"
  ],
  "facts": [
    "Latok and Baintha Brakk (the Ogre) are separate technical climbing objectives in the Central Karakoram.",
    "Historical expeditions document access through the Biafo Glacier and through the Panmah-Choktoi Glacier system.",
    "These are alternative approaches, not consecutive stages of one expedition.",
    "Duration, technical route and camp arrangements depend on the selected summit and specialist assessment."
  ],
  "sources": [
    {
      "title": "American Alpine Journal - Latok I",
      "url": "https://publications.americanalpineclub.org/articles/12197902400/Latok-1"
    },
    {
      "title": "American Alpine Journal - Latok and Ogre expedition",
      "url": "https://publications.americanalpineclub.org/articles/12199732003"
    },
    {
      "title": "American Alpine Journal - Biafo Glacier approach",
      "url": "https://publications.americanalpineclub.org/articles/12198064802"
    }
  ]
},
  "changi-tower": {
  "stops": [
    "Baltistan access region",
    "Nangma Valley",
    "Upper Lachit Glacier region",
    "Changi Tower - K6 group"
  ],
  "facts": [
    "The approximately 6500-metre Changi Tower belongs to the K6 mountain group.",
    "It is distinct from the lower Changui Towers in Nangma Valley.",
    "Historical expeditions document an approach from Nangma Valley towards the upper Lachit Glacier.",
    "This historical approach is not confirmation of present-day trail access or permits.",
    "No fixed commercial itinerary or guaranteed climbing duration is established."
  ],
  "sources": [
    {
      "title": "American Alpine Journal - Changi Tower expedition",
      "url": "https://publications.americanalpineclub.org/articles/12201227500"
    },
    {
      "title": "American Alpine Journal - Return to the Karakoram",
      "url": "https://publications.americanalpineclub.org/articles/13201214001"
    },
    {
      "title": "Himalayan Journal - Expedition research",
      "url": "https://www.himalayanclub.org/hj/75/19/expeditions-explorations/"
    }
  ]
},
  "ladyfinger-peak": {
    "stops": [
      "Hunza / Karimabad region",
      "Ultar mountain area",
      "Ladyfinger (Bublimotin) technical objective"
    ],
    "facts": [
      "Ladyfinger (Bublimotin) rises above the Karimabad/Hunza area in the Ultar group.",
      "Viewing access and a technical climbing expedition are different activities. The technical approach and overnight climbing arrangement require a specialist plan."
    ],
    "sources": [
      {
        "title": "Ladyfinger climbing route overview",
        "url": "https://skarduexpedition.com/rock-climb/ladyfinger-peak-bublimotin-expedition/"
      },
      {
        "title": "Ultar meadows regional approach",
        "url": "https://bego.pk/hunza/things-to-do/ultar-meadows-hike/"
      }
    ]
  },
  "cultural-heritage-tour": {
    "stops": [
      "Islamabad / Taxila region (optional)",
      "Lahore Fort and Shalamar Gardens (optional)",
      "Other selected heritage regions subject to itinerary"
    ],
    "facts": [
      "UNESCO confirms Taxila and Lahore Fort/Shalamar Gardens are World Heritage properties in Pakistan.",
      "This card covers a customizable multi-region concept, not one predetermined route, overnight schedule, or list of guaranteed attractions."
    ],
    "sources": [
      {
        "title": "UNESCO — Pakistan World Heritage List",
        "url": "https://whc.unesco.org/en/statesparties/PK/"
      },
      {
        "title": "UNESCO — Taxila",
        "url": "https://whc.unesco.org/en/list/139/"
      }
    ]
  }
};
