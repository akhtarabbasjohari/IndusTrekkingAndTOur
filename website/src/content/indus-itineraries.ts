export type ItineraryDay = {title:string;mode:string;time:string;overnight:string;details:string};
export const publishedItineraries:Record<string,ItineraryDay[]> = {
  "rakaposhi-base-camp-trek": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Not specified in published itinerary",
      "overnight": "Islamabad hotel",
      "details": "Arrival and orientation."
    },
    {
      "title": "Islamabad to Chilas",
      "mode": "Road",
      "time": "Not specified in published itinerary",
      "overnight": "Chilas hotel",
      "details": "Travel along the Karakoram Highway."
    },
    {
      "title": "Chilas to Karimabad",
      "mode": "Road",
      "time": "Not specified in published itinerary",
      "overnight": "Karimabad hotel",
      "details": "Continue towards Hunza."
    },
    {
      "title": "Karimabad to Minapin",
      "mode": "Road",
      "time": "Not specified in published itinerary",
      "overnight": "Minapin hotel or camp",
      "details": "Transfer into Nagar Valley."
    },
    {
      "title": "Minapin to Hapakun",
      "mode": "Trekking",
      "time": "Approx. 3 hours (published estimate)",
      "overnight": "Hapakun camp",
      "details": "Ascend to the mountain pasture."
    },
    {
      "title": "Hapakun to Tagaphari",
      "mode": "Trekking",
      "time": "Approx. 2-3 hours",
      "overnight": "Tagaphari camp",
      "details": "Reach the Rakaposhi Base Camp meadow."
    },
    {
      "title": "Tagaphari to Minapin to Karimabad",
      "mode": "Trekking and road",
      "time": "Not specified in published itinerary",
      "overnight": "Karimabad hotel",
      "details": "Descend through the Minapin approach."
    },
    {
      "title": "Karimabad heritage visits",
      "mode": "Sightseeing",
      "time": "Not specified in published itinerary",
      "overnight": "Karimabad hotel",
      "details": "Explore Altit and Baltit forts."
    },
    {
      "title": "Karimabad to Attabad Lake to Gulmit",
      "mode": "Road",
      "time": "Not specified in published itinerary",
      "overnight": "Gulmit hotel",
      "details": "Continue into Upper Hunza."
    },
    {
      "title": "Borith Lake and Passu Glacier viewpoints",
      "mode": "Road and walking",
      "time": "Not specified in published itinerary",
      "overnight": "Gulmit hotel",
      "details": "Explore Upper Hunza."
    },
    {
      "title": "Khunjerab Pass excursion",
      "mode": "Road",
      "time": "Full-day excursion",
      "overnight": "Gulmit hotel",
      "details": "Subject to border and road access."
    },
    {
      "title": "Gulmit to Gilgit to Besham",
      "mode": "Road",
      "time": "Not specified in published itinerary",
      "overnight": "Besham hotel",
      "details": "Begin the southern return journey."
    },
    {
      "title": "Besham to Taxila to Islamabad",
      "mode": "Road",
      "time": "Not specified in published itinerary",
      "overnight": "Journey ends",
      "details": "Return to Islamabad."
    }
  ],
  "nangma-valley-trek": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Not specified in published itinerary",
      "overnight": "Islamabad hotel",
      "details": "Arrival and city orientation."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight",
      "time": "Approx. 45 minutes flying",
      "overnight": "Skardu hotel",
      "details": "Flight subject to weather."
    },
    {
      "title": "Skardu exploration",
      "mode": "Sightseeing",
      "time": "Not specified in published itinerary",
      "overnight": "Skardu hotel",
      "details": "Explore regional attractions."
    },
    {
      "title": "Skardu to Khaplu",
      "mode": "Road",
      "time": "Approx. 3 hours",
      "overnight": "Khaplu hotel",
      "details": "Travel through the Shyok Valley."
    },
    {
      "title": "Khaplu to Kanday to Mingulo Broq",
      "mode": "Road and trekking",
      "time": "2 hours driving; 3-4 hours walking",
      "overnight": "Mingulo Broq camp",
      "details": "Begin trekking from Kanday."
    },
    {
      "title": "Mingulo Broq to Nangma Valley",
      "mode": "Trekking",
      "time": "Approx. 2-3 hours",
      "overnight": "Nangma Valley camp",
      "details": "Continue into the upper valley."
    },
    {
      "title": "Amin Brakk Base Camp excursion",
      "mode": "Optional trekking",
      "time": "Approx. 4-5 hours return",
      "overnight": "Nangma Valley camp",
      "details": "Optional guided excursion, subject to conditions."
    },
    {
      "title": "Nangma Valley to Kanday",
      "mode": "Trekking",
      "time": "Approx. 3-5 hours",
      "overnight": "Kanday camp or guesthouse",
      "details": "Descend to the trailhead."
    },
    {
      "title": "Kanday to Skardu via Khaplu",
      "mode": "Road",
      "time": "Approx. 5-6 hours",
      "overnight": "Skardu hotel",
      "details": "Return to Skardu."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight",
      "time": "Weather dependent",
      "overnight": "Islamabad hotel",
      "details": "Return by air when operational."
    },
    {
      "title": "Islamabad contingency day",
      "mode": "Rest",
      "time": "One reserve day",
      "overnight": "Islamabad hotel",
      "details": "Buffer for travel disruptions."
    },
    {
      "title": "Departure from Islamabad",
      "mode": "Airport transfer",
      "time": "Not specified in published itinerary",
      "overnight": "Journey ends",
      "details": "Complete the program."
    }
  ],
  "patundas-trek": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Not specified in published itinerary",
      "overnight": "Not specified in published itinerary",
      "details": "Arrival in Pakistan."
    },
    {
      "title": "Islamabad to Chilas",
      "mode": "Road",
      "time": "Not specified in published itinerary",
      "overnight": "Chilas hotel (example)",
      "details": "Travel north."
    },
    {
      "title": "Chilas to Karimabad to Borith Lake",
      "mode": "Road",
      "time": "Not specified in published itinerary",
      "overnight": "Not specified in published itinerary",
      "details": "Continue towards Upper Hunza."
    },
    {
      "title": "Borith Lake to Passugar",
      "mode": "Trekking",
      "time": "Not specified in published itinerary",
      "overnight": "Passugar camp (example)",
      "details": "Begin the mountain approach."
    },
    {
      "title": "Passugar to Luzhdar via Passu Glacier",
      "mode": "Guided glacier trekking",
      "time": "Glacier conditions dependent",
      "overnight": "Luzhdar camp (example)",
      "details": "Qualified glacier guide and current route assessment required."
    },
    {
      "title": "Luzhdar to Patundas",
      "mode": "Trekking",
      "time": "Not specified in published itinerary",
      "overnight": "Patundas camp (example)",
      "details": "Ascend towards the meadow."
    },
    {
      "title": "Patundas rest day",
      "mode": "Rest and exploration",
      "time": "Full rest day",
      "overnight": "Patundas camp (example)",
      "details": "Explore locally if conditions permit."
    },
    {
      "title": "Patundas to Passu",
      "mode": "Guided trekking",
      "time": "Not specified in published itinerary",
      "overnight": "Passu hotel (example)",
      "details": "Descend using the guide-approved route."
    },
    {
      "title": "Karimabad and Altit visits",
      "mode": "Sightseeing",
      "time": "Not specified in published itinerary",
      "overnight": "Not specified in published itinerary",
      "details": "Explore Hunza heritage."
    },
    {
      "title": "Karimabad to Naran",
      "mode": "Road",
      "time": "Seasonal road access",
      "overnight": "Not specified in published itinerary",
      "details": "Return via the published seasonal route if open."
    },
    {
      "title": "Naran to Islamabad",
      "mode": "Road",
      "time": "Not specified in published itinerary",
      "overnight": "Not specified in published itinerary",
      "details": "Complete the southern transfer."
    },
    {
      "title": "Departure from Islamabad",
      "mode": "Airport transfer",
      "time": "Not specified in published itinerary",
      "overnight": "Journey ends",
      "details": "Complete the program."
    }
  ],
  "k2-gondogoro-la-trek": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Not specified by published source",
      "overnight": "Islamabad hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight",
      "time": "Approx. 1 hour flying",
      "overnight": "Skardu hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Skardu preparation",
      "mode": "Acclimatization",
      "time": "Not specified by published source",
      "overnight": "Skardu hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Skardu to Askole",
      "mode": "4WD",
      "time": "Not specified by published source",
      "overnight": "Askole camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Askole to Jhola",
      "mode": "Trekking",
      "time": "7-8 hours",
      "overnight": "Jhola camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Jhola to Paiju",
      "mode": "Trekking",
      "time": "7-8 hours",
      "overnight": "Paiju camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Paiju acclimatization",
      "mode": "Rest",
      "time": "Not specified by published source",
      "overnight": "Paiju camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Paiju to Khoburtse",
      "mode": "Glacier trekking",
      "time": "5-7 hours",
      "overnight": "Khoburtse camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Khoburtse to Urdukas",
      "mode": "Trekking",
      "time": "Not specified by published source",
      "overnight": "Urdukas camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Urdukas to Goro II",
      "mode": "Glacier trekking",
      "time": "Not specified by published source",
      "overnight": "Goro II camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Goro II to Concordia",
      "mode": "Glacier trekking",
      "time": "Not specified by published source",
      "overnight": "Concordia camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "K2 Base Camp excursion",
      "mode": "Glacier trekking",
      "time": "Not specified by published source",
      "overnight": "Concordia camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Concordia rest day",
      "mode": "Acclimatization",
      "time": "Not specified by published source",
      "overnight": "Concordia camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Concordia to Ali Camp",
      "mode": "Glacier trekking",
      "time": "Not specified by published source",
      "overnight": "Ali Camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Gondogoro La to Khuspang",
      "mode": "Technical pass crossing",
      "time": "8-12 hours (published estimate)",
      "overnight": "Khuspang camp",
      "details": "Crossing requires qualified guides and suitable conditions. Return via Baltoro if the pass is unsafe."
    },
    {
      "title": "Khuspang to Saicho",
      "mode": "Trekking",
      "time": "6-8 hours",
      "overnight": "Saicho camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Saicho to Hushe to Skardu",
      "mode": "Trekking and road",
      "time": "Not specified by published source",
      "overnight": "Skardu hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight or road alternative",
      "time": "Not specified by published source",
      "overnight": "Subject to transport conditions",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Debriefing and sightseeing",
      "mode": "Flexible activity",
      "time": "Not specified by published source",
      "overnight": "Subject to transport conditions",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Travel contingency day",
      "mode": "Reserve day",
      "time": "Not specified by published source",
      "overnight": "Subject to revised itinerary",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Not specified by published source",
      "overnight": "Journey ends",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    }
  ],
  "snow-lake-hispar-la-trek": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Not specified by published source",
      "overnight": "Islamabad hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight or road alternative",
      "time": "Not specified by published source",
      "overnight": "Skardu hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Skardu preparation",
      "mode": "Acclimatization",
      "time": "Not specified by published source",
      "overnight": "Skardu hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Skardu to Askole",
      "mode": "4WD",
      "time": "Not specified by published source",
      "overnight": "Askole camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Askole to Namla",
      "mode": "Trekking",
      "time": "Not specified by published source",
      "overnight": "Namla camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Namla to Mango or Shafong",
      "mode": "Glacier trekking",
      "time": "Not specified by published source",
      "overnight": "Mango or Shafong camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Mango or Shafong to Baintha",
      "mode": "Trekking",
      "time": "Not specified by published source",
      "overnight": "Baintha camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Baintha rest day",
      "mode": "Acclimatization",
      "time": "Not specified by published source",
      "overnight": "Baintha camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Baintha to Marpogoro",
      "mode": "Glacier trekking",
      "time": "Not specified by published source",
      "overnight": "Marpogoro camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Marpogoro to Karpogoro",
      "mode": "Glacier trekking",
      "time": "Not specified by published source",
      "overnight": "Karpogoro camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Karpogoro to Hispar La Base Camp",
      "mode": "Glacier trekking",
      "time": "Not specified by published source",
      "overnight": "Hispar La Base Camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Snow Lake to Hispar La",
      "mode": "Guided glacier traverse",
      "time": "Not specified by published source",
      "overnight": "Hispar La or glacier camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Hispar La to Khani Basa",
      "mode": "Glacier trekking",
      "time": "Not specified by published source",
      "overnight": "Khani Basa camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Khani Basa to Jutmal",
      "mode": "Glacier trekking",
      "time": "Not specified by published source",
      "overnight": "Jutmal camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Jutmal to Shiqam Baris",
      "mode": "Trekking",
      "time": "Not specified by published source",
      "overnight": "Shiqam Baris camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Shiqam Baris to Bitanmal",
      "mode": "Trekking",
      "time": "Not specified by published source",
      "overnight": "Bitanmal camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Bitanmal to Hispar Village",
      "mode": "Trekking",
      "time": "Not specified by published source",
      "overnight": "Hispar camp or lodge",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Hispar to Karimabad",
      "mode": "4WD",
      "time": "Not specified by published source",
      "overnight": "Karimabad hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Karimabad rest day",
      "mode": "Rest and sightseeing",
      "time": "Not specified by published source",
      "overnight": "Karimabad hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Karimabad to Islamabad",
      "mode": "Transfer",
      "time": "Not specified by published source",
      "overnight": "Islamabad hotel",
      "details": "Published transfer stage. Additional travel days may be required."
    },
    {
      "title": "Departure from Islamabad",
      "mode": "Airport transfer",
      "time": "Not specified by published source",
      "overnight": "Journey ends",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    }
  ],
  "rush-lake-trek": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Arrival and briefing",
      "time": "Not specified by published source",
      "overnight": "Islamabad",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Islamabad to Chilas",
      "mode": "Road",
      "time": "Not specified by published source",
      "overnight": "Chilas",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Chilas to Hunza or Nagar",
      "mode": "Road",
      "time": "Not specified by published source",
      "overnight": "Hunza or Nagar",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Nagar to Hoper to Baricho Kor",
      "mode": "Road and trekking",
      "time": "Not specified by published source",
      "overnight": "Baricho Kor camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Baricho Kor to Chedan Haraye",
      "mode": "Trekking",
      "time": "Not specified by published source",
      "overnight": "Chedan Haraye camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Chedan Haraye to Rush Lake",
      "mode": "Trekking",
      "time": "Not specified by published source",
      "overnight": "Rush Lake camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Rush Lake exploration",
      "mode": "Rest and optional activity",
      "time": "Not specified by published source",
      "overnight": "Rush Lake camp",
      "details": "Optional Rush Peak ascent requires adequate acclimatization and guide approval."
    },
    {
      "title": "Rush Lake to Phahi Phari",
      "mode": "Trekking",
      "time": "Not specified by published source",
      "overnight": "Phahi Phari camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Phahi Phari to Hoper",
      "mode": "Trekking",
      "time": "Not specified by published source",
      "overnight": "Hoper or Nagar",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Nagar to Islamabad",
      "mode": "Road",
      "time": "Not specified by published source",
      "overnight": "Journey ends",
      "details": "Return transfer. Allow additional travel time if necessary."
    }
  ],
  "nanga-parbat-base-camp-trek": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Not specified by published source",
      "overnight": "Islamabad hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Islamabad to Chilas",
      "mode": "Road",
      "time": "10-12 hours",
      "overnight": "Chilas hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Chilas to Raikot to Tattu to Fairy Meadows",
      "mode": "Road, jeep and trekking",
      "time": "Jeep approx. 1.5 hours; hike 2-3 hours",
      "overnight": "Fairy Meadows cabin or camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Beyal and Nanga Parbat Base Camp viewpoint",
      "mode": "Trekking",
      "time": "6-7 hours round trip",
      "overnight": "Fairy Meadows cabin or camp",
      "details": "Exact turnaround point depends on trail conditions and guide assessment."
    },
    {
      "title": "Fairy Meadows rest day",
      "mode": "Leisure and walking",
      "time": "Not specified by published source",
      "overnight": "Fairy Meadows cabin or camp",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Fairy Meadows to Besham or Naran",
      "mode": "Trekking, jeep and road",
      "time": "Approx. 9 hours driving plus hike and jeep",
      "overnight": "Besham or Naran hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Besham or Naran to Islamabad via Taxila",
      "mode": "Road",
      "time": "Approx. 8 hours",
      "overnight": "Islamabad hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Islamabad city exploration",
      "mode": "Sightseeing",
      "time": "Not specified by published source",
      "overnight": "Islamabad hotel",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    },
    {
      "title": "Departure from Islamabad",
      "mode": "Airport transfer",
      "time": "Not specified by published source",
      "overnight": "Journey ends",
      "details": "Published example stage. Actual arrangements depend on conditions and operator approval."
    }
  ],
  "k2-expedition": [
    {
      "title": "Islamabad preparation and Skardu transfer",
      "mode": "Domestic travel",
      "time": "4-day phase",
      "overnight": "Islamabad / Skardu hotels",
      "details": "Arrival, equipment checks and weather-dependent transport."
    },
    {
      "title": "Askole to Paiju via Jhola",
      "mode": "Jeep and trekking",
      "time": "4-day phase",
      "overnight": "Approach camps",
      "details": "Enter the Baltoro region through the Braldu valley."
    },
    {
      "title": "Baltoro Glacier to K2 Base Camp",
      "mode": "Glacier trekking",
      "time": "5-day phase",
      "overnight": "Approach camps / K2 Base Camp",
      "details": "Approach via Urdukas, Goro II and Concordia."
    },
    {
      "title": "Acclimatization and climbing period",
      "mode": "High-altitude expedition",
      "time": "35-day flexible window",
      "overnight": "Base camp / higher camps",
      "details": "The expedition leader determines rotations and whether a summit attempt is appropriate."
    },
    {
      "title": "K2 Base Camp to Askole",
      "mode": "Return trekking",
      "time": "7-day phase",
      "overnight": "Return-route camps",
      "details": "Descend through the Baltoro corridor."
    },
    {
      "title": "Skardu to Islamabad and departure",
      "mode": "Road / flight",
      "time": "5-day phase",
      "overnight": "Regional hotels as required",
      "details": "Return transport, expedition debrief and departure."
    }
  ],
  "broad-peak-expedition": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Meet the expedition team."
    },
    {
      "title": "Expedition briefing and preparation",
      "mode": "Preparation",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Review documentation and equipment."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Travel arrangements depend on weather."
    },
    {
      "title": "Skardu preparation",
      "mode": "Preparation",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Organize equipment and porter loads."
    },
    {
      "title": "Skardu to Askole",
      "mode": "Jeep",
      "time": "Exact hours not published",
      "overnight": "Askole area",
      "details": "Reach the mountain approach."
    },
    {
      "title": "Askole to Jhola and Paiju",
      "mode": "Trekking",
      "time": "2-day phase",
      "overnight": "Approach camps",
      "details": "Begin the trek through the Braldu valley."
    },
    {
      "title": "Paiju rest period",
      "mode": "Acclimatization",
      "time": "1 day",
      "overnight": "Paiju camp",
      "details": "Recover before the glacier approach."
    },
    {
      "title": "Baltoro Glacier to Concordia",
      "mode": "Glacier trekking",
      "time": "3-day phase",
      "overnight": "Approach camps",
      "details": "Travel through the Khoburtse, Urdukas and Goro II corridor."
    },
    {
      "title": "Concordia to Broad Peak Base Camp",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Broad Peak Base Camp",
      "details": "Establish the expedition base."
    },
    {
      "title": "Acclimatization and climbing period",
      "mode": "High-altitude expedition",
      "time": "28-day flexible window",
      "overnight": "Base camp / higher camps",
      "details": "Climbing activities depend on health, weather and expedition leadership."
    },
    {
      "title": "Base camp packing",
      "mode": "Expedition logistics",
      "time": "1 day",
      "overnight": "Base camp",
      "details": "Organize equipment for the return journey."
    },
    {
      "title": "Return towards Askole",
      "mode": "Trekking",
      "time": "4-day published phase",
      "overnight": "Return-route camps",
      "details": "Published return window via Baltoro; actual timing may require extension."
    },
    {
      "title": "Askole to Skardu and reserve day",
      "mode": "Jeep / rest",
      "time": "2-day phase",
      "overnight": "Skardu hotel",
      "details": "Return to Skardu and allow contingency time."
    },
    {
      "title": "Islamabad debrief and departure",
      "mode": "Flight / road",
      "time": "3-day phase",
      "overnight": "Islamabad as required",
      "details": "Complete the return arrangements."
    }
  ],
  "gasherbrum-i-expedition": [
    {
      "title": "Islamabad to Skardu via Chilas",
      "mode": "Arrival and road travel",
      "time": "5-day phase",
      "overnight": "Gateway town hotels",
      "details": "Arrival, official preparations and northern transfer."
    },
    {
      "title": "Skardu to Askole approach",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Exact overnight location not published",
      "details": "Transfer to the trekking access area."
    },
    {
      "title": "Lower Baltoro approach",
      "mode": "Trekking",
      "time": "4-day phase",
      "overnight": "Approach camps",
      "details": "Progress through the Paiju and Urdukas corridor."
    },
    {
      "title": "Upper Baltoro to Gasherbrum Base Camp",
      "mode": "Glacier trekking",
      "time": "4-day phase",
      "overnight": "Mountain camps",
      "details": "Continue through Goro and Concordia."
    },
    {
      "title": "Gasherbrum I climbing period",
      "mode": "Mountaineering",
      "time": "33-day flexible window",
      "overnight": "Base camp and mountain camps",
      "details": "Acclimatization, rest and climbing decisions depend on the expedition leader and conditions."
    },
    {
      "title": "Gasherbrum Base Camp to Ali Camp approach",
      "mode": "Trekking",
      "time": "3-day phase",
      "overnight": "Return-route camps",
      "details": "Return through Concordia towards the pass."
    },
    {
      "title": "Gondogoro La to Hushe",
      "mode": "Technical mountain crossing",
      "time": "3-day phase",
      "overnight": "Return-route camps",
      "details": "Conditional crossing only. Alternative exit required if conditions are unsuitable."
    },
    {
      "title": "Hushe to Skardu",
      "mode": "Road and rest",
      "time": "2-day phase",
      "overnight": "Gateway town hotel",
      "details": "Return to Skardu with contingency time."
    },
    {
      "title": "Skardu to Islamabad via Chilas",
      "mode": "Road",
      "time": "2-day phase",
      "overnight": "Gateway town hotels",
      "details": "Complete the southern transfer."
    },
    {
      "title": "Islamabad expedition debrief",
      "mode": "Administration",
      "time": "Exact hours not published",
      "overnight": "Exact overnight location not published",
      "details": "Complete post-expedition formalities."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the published program."
    }
  ],
  "gasherbrum-ii-expedition": [
    {
      "title": "Islamabad to Skardu via Chilas",
      "mode": "Arrival and road travel",
      "time": "5-day phase",
      "overnight": "Gateway town hotels",
      "details": "Arrival, official preparations and northern transfer."
    },
    {
      "title": "Skardu to Askole approach",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Exact overnight location not published",
      "details": "Transfer to the trekking access area."
    },
    {
      "title": "Lower Baltoro approach",
      "mode": "Trekking",
      "time": "4-day phase",
      "overnight": "Approach camps",
      "details": "Progress through the Paiju and Urdukas corridor."
    },
    {
      "title": "Upper Baltoro to Gasherbrum Base Camp",
      "mode": "Glacier trekking",
      "time": "4-day phase",
      "overnight": "Mountain camps",
      "details": "Continue through Goro and Concordia."
    },
    {
      "title": "Gasherbrum II climbing period",
      "mode": "Mountaineering",
      "time": "33-day flexible window",
      "overnight": "Base camp and mountain camps",
      "details": "Acclimatization, rest and climbing decisions depend on the expedition leader and conditions."
    },
    {
      "title": "Gasherbrum Base Camp to Ali Camp approach",
      "mode": "Trekking",
      "time": "3-day phase",
      "overnight": "Return-route camps",
      "details": "Return through Concordia towards the pass."
    },
    {
      "title": "Gondogoro La to Hushe",
      "mode": "Technical mountain crossing",
      "time": "3-day phase",
      "overnight": "Return-route camps",
      "details": "Conditional crossing only. Alternative exit required if conditions are unsuitable."
    },
    {
      "title": "Hushe to Skardu",
      "mode": "Road and rest",
      "time": "2-day phase",
      "overnight": "Gateway town hotel",
      "details": "Return to Skardu with contingency time."
    },
    {
      "title": "Skardu to Islamabad via Chilas",
      "mode": "Road",
      "time": "2-day phase",
      "overnight": "Gateway town hotels",
      "details": "Complete the southern transfer."
    },
    {
      "title": "Islamabad expedition debrief",
      "mode": "Administration",
      "time": "Exact hours not published",
      "overnight": "Exact overnight location not published",
      "details": "Complete post-expedition formalities."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the published program."
    }
  ],
  "spantik-expedition": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and expedition orientation."
    },
    {
      "title": "Islamabad preparation",
      "mode": "Documentation and equipment",
      "time": "Full preparation day",
      "overnight": "Islamabad hotel",
      "details": "Complete expedition formalities."
    },
    {
      "title": "Islamabad to Skardu or Chilas",
      "mode": "Flight or road",
      "time": "45-minute flight or 8-9 hours to Chilas",
      "overnight": "Skardu or Chilas hotel",
      "details": "Transport depends on flight operations."
    },
    {
      "title": "Skardu preparation",
      "mode": "Equipment preparation",
      "time": "Full preparation day",
      "overnight": "Skardu hotel",
      "details": "Organize expedition supplies. Road arrival may extend the schedule."
    },
    {
      "title": "Skardu to Arandu",
      "mode": "4WD",
      "time": "7-8 hours",
      "overnight": "Arandu camp",
      "details": "Travel through Shigar and Basha valleys."
    },
    {
      "title": "Arandu to Chogo Brangsa",
      "mode": "Trekking",
      "time": "5-6 hours",
      "overnight": "Chogo Brangsa camp",
      "details": "Follow the northern side of the glacier."
    },
    {
      "title": "Chogo Brangsa to glacier camp",
      "mode": "Trekking",
      "time": "7-8 hours",
      "overnight": "Chogo Lungma Glacier camp",
      "details": "Continue along the mountain approach."
    },
    {
      "title": "Glacier camp to Spantik Base Camp",
      "mode": "Trekking",
      "time": "5-6 hours",
      "overnight": "Spantik Base Camp",
      "details": "Establish the expedition base."
    },
    {
      "title": "Acclimatization and climbing period",
      "mode": "Mountaineering",
      "time": "16-day flexible window",
      "overnight": "Base camp and mountain camps",
      "details": "The climbing plan depends on the team, weather and qualified expedition leadership."
    },
    {
      "title": "Descend from Spantik Base Camp",
      "mode": "Trekking",
      "time": "7-8 hours",
      "overnight": "Glacier approach camp",
      "details": "Return along the approach corridor."
    },
    {
      "title": "Arandu to Skardu",
      "mode": "Trekking and 4WD",
      "time": "4-5 hours walking plus 7-8 hours driving",
      "overnight": "Skardu hotel",
      "details": "Return to the regional gateway."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight or road alternative",
      "time": "Weather dependent",
      "overnight": "Islamabad hotel",
      "details": "Road alternatives may extend the schedule."
    },
    {
      "title": "Islamabad contingency day",
      "mode": "Rest",
      "time": "1 reserve day",
      "overnight": "Islamabad hotel",
      "details": "Allow flexibility for transport delays."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the published program."
    }
  ],
  "nanga-parbat-expedition": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and expedition orientation."
    },
    {
      "title": "Islamabad preparation",
      "mode": "Administration",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Complete expedition preparations."
    },
    {
      "title": "Islamabad to Chilas",
      "mode": "Road",
      "time": "Approx. 8-9 hours",
      "overnight": "Chilas hotel",
      "details": "Northern road transfer."
    },
    {
      "title": "Chilas to Kachal approach",
      "mode": "Road and trekking",
      "time": "Approx. 8 hours",
      "overnight": "Kachal camp",
      "details": "Access arrangements require route-specific confirmation."
    },
    {
      "title": "Kachal to Nanga Parbat Base Camp",
      "mode": "Trekking",
      "time": "Approx. 6 hours",
      "overnight": "Base camp",
      "details": "Establish the expedition base."
    },
    {
      "title": "Acclimatization and climbing period",
      "mode": "Mountaineering",
      "time": "35-day flexible window",
      "overnight": "Base camp and mountain camps",
      "details": "Activities depend on qualified expedition leadership, health and conditions."
    },
    {
      "title": "Base Camp to Kachal",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Kachal camp",
      "details": "Begin the return trek."
    },
    {
      "title": "Kachal to Chilas",
      "mode": "Trekking and road",
      "time": "Exact hours not published",
      "overnight": "Chilas hotel",
      "details": "Return to road access."
    },
    {
      "title": "Chilas to Islamabad",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Complete the southern transfer."
    },
    {
      "title": "Islamabad",
      "mode": "Rest and administration",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Post-expedition arrangements."
    },
    {
      "title": "Departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "rakaposhi-expedition": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and preparation."
    },
    {
      "title": "Islamabad to Chilas",
      "mode": "Road",
      "time": "Approx. 8 hours",
      "overnight": "Chilas hotel",
      "details": "Travel north."
    },
    {
      "title": "Chilas to Minapin",
      "mode": "Road",
      "time": "Approx. 7 hours",
      "overnight": "Overnight arrangements not specified",
      "details": "Enter Nagar Valley."
    },
    {
      "title": "Minapin to Tagafari",
      "mode": "Trekking",
      "time": "Approx. 6 hours",
      "overnight": "Tagafari camp",
      "details": "Approach through the Minapin valley."
    },
    {
      "title": "Tagafari to expedition Base Camp",
      "mode": "Trekking",
      "time": "Approx. 4 hours",
      "overnight": "Base camp",
      "details": "Continue to the expedition base."
    },
    {
      "title": "Acclimatization and climbing period",
      "mode": "Mountaineering",
      "time": "30-day flexible window",
      "overnight": "Base camp and mountain camps",
      "details": "The technical climbing plan requires specialist assessment."
    },
    {
      "title": "Base Camp to Tagafari",
      "mode": "Trekking",
      "time": "Approx. 4 hours",
      "overnight": "Tagafari camp",
      "details": "Return towards Minapin."
    },
    {
      "title": "Tagafari to Minapin",
      "mode": "Trekking",
      "time": "Approx. 7 hours",
      "overnight": "Overnight arrangements not specified",
      "details": "Descend to the village."
    },
    {
      "title": "Minapin to Chilas",
      "mode": "Road",
      "time": "Approx. 7 hours",
      "overnight": "Chilas hotel",
      "details": "Begin the southern transfer."
    },
    {
      "title": "Chilas to Islamabad",
      "mode": "Road",
      "time": "Approx. 10 hours",
      "overnight": "Islamabad hotel",
      "details": "Return to the capital."
    },
    {
      "title": "Departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "masherbrum-expedition": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and orientation."
    },
    {
      "title": "Islamabad to Skardu or Chilas",
      "mode": "Flight or road",
      "time": "Exact hours not published",
      "overnight": "Skardu or Chilas hotel",
      "details": "Transport depends on flight operations."
    },
    {
      "title": "Skardu preparation or onward transfer",
      "mode": "Preparation or road",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Complete regional travel arrangements."
    },
    {
      "title": "Skardu to Hushe",
      "mode": "Jeep",
      "time": "Exact hours not published",
      "overnight": "Hushe hotel",
      "details": "Reach the Hushe Valley."
    },
    {
      "title": "Hushe to Brumbramah",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Brumbramah camp",
      "details": "Begin the mountain approach."
    },
    {
      "title": "Brumbramah to Masherbrum Base Camp",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Base camp",
      "details": "Establish the expedition base."
    },
    {
      "title": "Flexible climbing period",
      "mode": "Mountaineering",
      "time": "34-day climbing window",
      "overnight": "Mountain camps",
      "details": "Climbing activities remain conditional on specialist assessment."
    },
    {
      "title": "Base Camp to Hushe",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Hushe hotel",
      "details": "Return to the village."
    },
    {
      "title": "Hushe to Skardu",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Return to the regional gateway."
    },
    {
      "title": "Skardu to Islamabad or Chilas",
      "mode": "Flight or road",
      "time": "Exact hours not published",
      "overnight": "Islamabad or Chilas hotel",
      "details": "Weather-dependent transport."
    },
    {
      "title": "Islamabad sightseeing or onward transfer",
      "mode": "Road or sightseeing",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Complete the return journey."
    },
    {
      "title": "Departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "laila-peak-expedition": [
    {
      "title": "Islamabad and Skardu preparation",
      "mode": "Travel and preparation",
      "time": "3-day phase",
      "overnight": "Gateway city hotels",
      "details": "Briefing, domestic travel and equipment preparations."
    },
    {
      "title": "Khaplu to Hushe and Base Camp via Saicho",
      "mode": "Road and trekking",
      "time": "3-day phase",
      "overnight": "Overnight arrangements not specified",
      "details": "Approach the Laila Peak mountain area."
    },
    {
      "title": "Acclimatization and climbing",
      "mode": "Mountaineering",
      "time": "11-day flexible window",
      "overnight": "Base camp and mountain camps",
      "details": "The climbing team determines the appropriate technical program."
    },
    {
      "title": "Return through Hushe and Skardu to Islamabad",
      "mode": "Trekking and transport",
      "time": "6-day phase",
      "overnight": "Overnight arrangements not specified",
      "details": "Complete the return journey."
    }
  ],
  "trango-towers-expedition": [
    {
      "title": "Islamabad and Skardu preparation",
      "mode": "Travel and preparation",
      "time": "3-day phase",
      "overnight": "Gateway city hotels",
      "details": "Expedition briefing and domestic transfer."
    },
    {
      "title": "Askole to Trango Base Camp",
      "mode": "Jeep and trekking",
      "time": "3-day phase",
      "overnight": "Overnight arrangements not specified",
      "details": "Published approach passes Jhola and Paiju towards the Trango Glacier."
    },
    {
      "title": "Flexible big-wall climbing period",
      "mode": "Technical climbing",
      "time": "26-day window",
      "overnight": "Overnight arrangements not specified",
      "details": "Technical climbing arrangements depend on the selected tower and route."
    },
    {
      "title": "Return through Askole and Skardu to Islamabad",
      "mode": "Trekking and transport",
      "time": "6-day phase",
      "overnight": "Overnight arrangements not specified",
      "details": "Complete the return journey."
    }
  ],
  "gasherbrum-expeditions": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and expedition preparation."
    },
    {
      "title": "Islamabad to Chilas",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Chilas hotel",
      "details": "Northern transfer."
    },
    {
      "title": "Chilas to Skardu",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Continue through the Indus Valley."
    },
    {
      "title": "Skardu to Jhola via Askole",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Jhola camp",
      "details": "Travel through the Shigar and Braldu valleys."
    },
    {
      "title": "Jhola to Paiyu",
      "mode": "Trekking",
      "time": "6-7 hours",
      "overnight": "Paiyu camp",
      "details": "Approach the Baltoro Glacier."
    },
    {
      "title": "Paiyu to Urdukas",
      "mode": "Glacier trekking",
      "time": "7-8 hours",
      "overnight": "Urdukas camp",
      "details": "Continue through Baltoro terrain."
    },
    {
      "title": "Urdukas acclimatization",
      "mode": "Rest",
      "time": "1 day",
      "overnight": "Urdukas camp",
      "details": "Rest and prepare for the glacier approach."
    },
    {
      "title": "Urdukas to Goro II",
      "mode": "Glacier trekking",
      "time": "5-6 hours",
      "overnight": "Goro II camp",
      "details": "Continue along the Baltoro Glacier."
    },
    {
      "title": "Goro II to Concordia",
      "mode": "Glacier trekking",
      "time": "5-6 hours",
      "overnight": "Concordia camp",
      "details": "Reach the upper glacier junction."
    },
    {
      "title": "Concordia to Gasherbrum Base Camp",
      "mode": "Glacier trekking",
      "time": "5-6 hours",
      "overnight": "Gasherbrum Base Camp",
      "details": "Establish the shared expedition base."
    },
    {
      "title": "Gasherbrum I and II climbing period",
      "mode": "Mountaineering",
      "time": "37-day flexible window",
      "overnight": "Base camp and mountain camps",
      "details": "Acclimatization, recovery and climbing activities depend on weather, health and qualified expedition leadership. Neither summit is guaranteed."
    },
    {
      "title": "Gasherbrum Base Camp to Jhola",
      "mode": "Return trekking",
      "time": "4-day phase",
      "overnight": "Return-route camps",
      "details": "Retrace the Baltoro approach through Concordia and the lower glacier."
    },
    {
      "title": "Jhola to Skardu",
      "mode": "4WD",
      "time": "8-9 hours",
      "overnight": "Skardu hotel",
      "details": "Return to the regional gateway."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight or road alternative",
      "time": "Approx. 40 minutes flying",
      "overnight": "Islamabad hotel or Chilas if driving",
      "details": "Flight operations depend on weather."
    },
    {
      "title": "Islamabad reserve day",
      "mode": "Contingency",
      "time": "1 day",
      "overnight": "Islamabad hotel",
      "details": "Reserved for possible transport delays."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference expedition."
    }
  ],
  "shipton-spire": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and expedition orientation."
    },
    {
      "title": "Islamabad preparations",
      "mode": "Expedition briefing",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Documentation and equipment checks."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight",
      "time": "Approx. 1 hour flying",
      "overnight": "Skardu hotel",
      "details": "Road contingency if flights are cancelled."
    },
    {
      "title": "Skardu preparations",
      "mode": "Expedition logistics",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Equipment and porter preparations."
    },
    {
      "title": "Skardu to Askole",
      "mode": "Jeep",
      "time": "Approx. 7 hours",
      "overnight": "Askole camp",
      "details": "Travel through Shigar and Braldu valleys."
    },
    {
      "title": "Askole to Jhola",
      "mode": "Trekking",
      "time": "Approx. 6 hours",
      "overnight": "Jhola camp",
      "details": "Follow the Braldu approach."
    },
    {
      "title": "Jhola to Paiju",
      "mode": "Trekking",
      "time": "Approx. 6-7 hours",
      "overnight": "Paiju camp",
      "details": "Continue towards the Baltoro Glacier."
    },
    {
      "title": "Paiju to Shipton Spire Base Camp",
      "mode": "Glacier approach",
      "time": "Exact hours not published",
      "overnight": "Base camp tents",
      "details": "Approach the Shipton Spire mountain area."
    },
    {
      "title": "Flexible climbing period",
      "mode": "Technical climbing",
      "time": "22-day window",
      "overnight": "Mountain camps",
      "details": "Actual climbing objectives and arrangements depend on specialist assessment, team health and weather."
    },
    {
      "title": "Base Camp to Paiju",
      "mode": "Return trekking",
      "time": "Exact hours not published",
      "overnight": "Paiju camp",
      "details": "Return towards the lower Baltoro."
    },
    {
      "title": "Paiju to Askole",
      "mode": "Trekking",
      "time": "Long trekking day; exact hours not published",
      "overnight": "Askole camp",
      "details": "Published return stage. Additional time may be required."
    },
    {
      "title": "Askole to Skardu",
      "mode": "Jeep",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Return to the regional gateway."
    },
    {
      "title": "Skardu reserve day",
      "mode": "Contingency",
      "time": "1 reserve day",
      "overnight": "Skardu hotel",
      "details": "Allow flexibility for transport disruption."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight",
      "time": "Weather dependent",
      "overnight": "Islamabad hotel",
      "details": "Return to the capital."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "great-trango-tower": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and initial expedition preparations."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Domestic transport is weather dependent."
    },
    {
      "title": "Skardu preparation",
      "mode": "Expedition logistics",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Documentation and equipment preparation."
    },
    {
      "title": "Skardu to Jhola via Askole",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Jhola camp",
      "details": "Approach through the Braldu Valley."
    },
    {
      "title": "Jhola to Paiju",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Paiju camp",
      "details": "Continue towards the Baltoro Glacier."
    },
    {
      "title": "Paiju to Khoburtse",
      "mode": "Glacier trekking",
      "time": "Exact hours not published",
      "overnight": "Khoburtse camp",
      "details": "Continue through the Baltoro Glacier region."
    },
    {
      "title": "Khoburtse to Trango Base Camp",
      "mode": "Mountain approach",
      "time": "Exact hours not published",
      "overnight": "Base camp",
      "details": "Establish the expedition base."
    },
    {
      "title": "Great Trango Tower climbing period",
      "mode": "Technical climbing",
      "time": "25-day flexible window",
      "overnight": "Base camp; wall stays depend on team plan",
      "details": "Flexible technical climbing and acclimatization period for experienced teams."
    },
    {
      "title": "Trango Base Camp to Paiju",
      "mode": "Return trekking",
      "time": "Exact hours not published",
      "overnight": "Paiju camp",
      "details": "Descend towards the lower Baltoro."
    },
    {
      "title": "Paiju to Jhola",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Jhola camp",
      "details": "Return through the Braldu Valley."
    },
    {
      "title": "Jhola to Skardu via Askole",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Return to the regional gateway."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Return transport depends on weather."
    },
    {
      "title": "Islamabad contingency day",
      "mode": "Reserve day",
      "time": "1 reserve day",
      "overnight": "Islamabad hotel",
      "details": "Allow flexibility for expedition or transport delays."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "nameless-tower": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and initial expedition preparations."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Domestic transport is weather dependent."
    },
    {
      "title": "Skardu preparation",
      "mode": "Expedition logistics",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Documentation and equipment preparation."
    },
    {
      "title": "Skardu to Jhola via Askole",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Jhola camp",
      "details": "Approach through the Braldu Valley."
    },
    {
      "title": "Jhola to Paiju",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Paiju camp",
      "details": "Continue towards the Baltoro Glacier."
    },
    {
      "title": "Paiju to Trango Base Camp",
      "mode": "Glacier trekking",
      "time": "Exact hours not published",
      "overnight": "Base camp tents",
      "details": "Establish the expedition base below the towers."
    },
    {
      "title": "Nameless Tower climbing period",
      "mode": "Technical climbing",
      "time": "26-day flexible window",
      "overnight": "Base camp; wall stays depend on team plan",
      "details": "Flexible climbing period. Route selection and safety decisions remain with the qualified climbing team."
    },
    {
      "title": "Trango Base Camp to Paiju",
      "mode": "Return trekking",
      "time": "Exact hours not published",
      "overnight": "Paiju camp",
      "details": "Descend towards the lower Baltoro."
    },
    {
      "title": "Paiju to Jhola",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Jhola camp",
      "details": "Return through the Braldu Valley."
    },
    {
      "title": "Jhola to Skardu via Askole",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Return to the regional gateway."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Return transport depends on weather."
    },
    {
      "title": "Islamabad contingency day",
      "mode": "Reserve day",
      "time": "1 reserve day",
      "overnight": "Islamabad hotel",
      "details": "Allow flexibility for expedition or transport delays."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "trango-nameless-tower": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and initial expedition preparations."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Domestic transport is weather dependent."
    },
    {
      "title": "Skardu preparation",
      "mode": "Expedition logistics",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Documentation and equipment preparation."
    },
    {
      "title": "Skardu to Jhola via Askole",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Jhola camp",
      "details": "Approach through the Braldu Valley."
    },
    {
      "title": "Jhola to Paiju",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Paiju camp",
      "details": "Continue towards the Baltoro Glacier."
    },
    {
      "title": "Paiju to Trango Base Camp",
      "mode": "Glacier trekking",
      "time": "Exact hours not published",
      "overnight": "Base camp tents",
      "details": "Establish the expedition base below the towers."
    },
    {
      "title": "Nameless Tower climbing period",
      "mode": "Technical climbing",
      "time": "26-day flexible window",
      "overnight": "Base camp; wall stays depend on team plan",
      "details": "Flexible climbing period. Route selection and safety decisions remain with the qualified climbing team."
    },
    {
      "title": "Trango Base Camp to Paiju",
      "mode": "Return trekking",
      "time": "Exact hours not published",
      "overnight": "Paiju camp",
      "details": "Descend towards the lower Baltoro."
    },
    {
      "title": "Paiju to Jhola",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Jhola camp",
      "details": "Return through the Braldu Valley."
    },
    {
      "title": "Jhola to Skardu via Askole",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Return to the regional gateway."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Return transport depends on weather."
    },
    {
      "title": "Islamabad contingency day",
      "mode": "Reserve day",
      "time": "1 reserve day",
      "overnight": "Islamabad hotel",
      "details": "Allow flexibility for expedition or transport delays."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "amin-brakk": [
    {
      "title": "Islamabad arrival",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and orientation."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Weather-dependent domestic travel."
    },
    {
      "title": "Skardu preparations",
      "mode": "Expedition logistics",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Equipment and expedition load checks."
    },
    {
      "title": "Skardu to Kanday via Khaplu",
      "mode": "Jeep",
      "time": "5-7 hours",
      "overnight": "Kanday camp",
      "details": "Travel along the Shyok Valley."
    },
    {
      "title": "Kanday to Mingulo Broq",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Mingulo Broq camp",
      "details": "Enter Nangma Valley."
    },
    {
      "title": "Mingulo Broq to Amin Brakk Base Camp",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Base camp tents",
      "details": "Establish the expedition base."
    },
    {
      "title": "Amin Brakk climbing period",
      "mode": "Technical climbing",
      "time": "19-day window",
      "overnight": "Base camp tents; wall arrangements vary",
      "details": "Flexible period for acclimatization, climbing and weather delays."
    },
    {
      "title": "Base Camp to Kanday and Skardu",
      "mode": "Trekking and road",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Return through Khaplu."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Return transport depends on weather."
    },
    {
      "title": "Islamabad reserve day",
      "mode": "Contingency",
      "time": "1 day",
      "overnight": "Islamabad hotel",
      "details": "Allow flexibility for transport delays."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "k6-climbing": [
    {
      "title": "Islamabad arrival",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Arrival in Pakistan."
    },
    {
      "title": "Islamabad expedition briefing",
      "mode": "Preparation",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Documentation and permit arrangements."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Weather-dependent domestic transfer."
    },
    {
      "title": "Skardu preparations",
      "mode": "Expedition logistics",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Organize expedition supplies."
    },
    {
      "title": "Skardu to Hushe via Khaplu",
      "mode": "Jeep",
      "time": "Approx. 6 hours",
      "overnight": "Overnight location not specified",
      "details": "Enter Hushe Valley."
    },
    {
      "title": "Hushe to Saicho",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Begin the mountain approach."
    },
    {
      "title": "Saicho to Spangser Base Camp",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Base camp tents",
      "details": "Reach the Charakusa base camp area."
    },
    {
      "title": "K6 climbing period",
      "mode": "Technical mountaineering",
      "time": "22-day window",
      "overnight": "Base camp; higher stays depend on team plan",
      "details": "Flexible climbing, acclimatization and weather window."
    },
    {
      "title": "Base Camp to Saicho",
      "mode": "Return trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Begin the descent."
    },
    {
      "title": "Saicho to Hushe",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Return to road access."
    },
    {
      "title": "Hushe to Skardu",
      "mode": "Jeep",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Return to the regional gateway."
    },
    {
      "title": "Skardu reserve day",
      "mode": "Contingency",
      "time": "1 day",
      "overnight": "Overnight location not specified",
      "details": "Allow flexibility for delays."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight and debriefing",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Return to the capital."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "k7-climbing": [
    {
      "title": "Islamabad arrival",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and orientation."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Domestic transfer."
    },
    {
      "title": "Skardu preparations",
      "mode": "Rest and documentation",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Complete expedition preparations."
    },
    {
      "title": "Skardu to Hushe",
      "mode": "Jeep",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Reach the mountain gateway."
    },
    {
      "title": "Hushe to Saicho",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Begin the Charakusa approach."
    },
    {
      "title": "Saicho to Lchankhil",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Intermediate stage named in the published program."
    },
    {
      "title": "Approach to K7 Base Camp",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Reach the Charakusa mountain area."
    },
    {
      "title": "K7 climbing period",
      "mode": "Technical climbing",
      "time": "19-day window",
      "overnight": "Overnight location not specified",
      "details": "Flexible climbing schedule subject to qualified leadership and conditions."
    },
    {
      "title": "Base Camp to Hushe",
      "mode": "Return trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Published return stage; additional time may be required."
    },
    {
      "title": "Hushe to Skardu",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Return to the regional gateway."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Weather-dependent transport."
    },
    {
      "title": "Contingency day",
      "mode": "Reserve day",
      "time": "1 day",
      "overnight": "Overnight location not specified",
      "details": "Allow flexibility for travel disruption."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "uli-biaho-tower": [
    {
      "title": "Islamabad arrival",
      "mode": "Arrival",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Islamabad briefing",
      "mode": "Preparation",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Travel to Skardu",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Skardu equipment preparation",
      "mode": "Preparation",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Skardu to Askole",
      "mode": "Jeep",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Askole to Jhola",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Jhola to Paiju",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Paiju to Trango Base Camp",
      "mode": "Glacier approach",
      "time": "Exact hours not published",
      "overnight": "Base camp tents",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Uli Biaho climbing period",
      "mode": "Technical climbing",
      "time": "22-day flexible window",
      "overnight": "Base camp and wall arrangements",
      "details": "Climbing decisions depend on specialist assessment and mountain conditions."
    },
    {
      "title": "Base Camp to Paiju",
      "mode": "Return trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Paiju to Askole",
      "mode": "Return trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Askole to Skardu",
      "mode": "Jeep",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Skardu contingency day",
      "mode": "Reserve day",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Skardu to Islamabad",
      "mode": "Flight",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "International departure",
      "mode": "Departure",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Published planning stage. Actual arrangements require operator approval."
    }
  ],
  "naisa-brakk": [
    {
      "title": "Islamabad arrival",
      "mode": "Arrival",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Islamabad expedition briefing",
      "mode": "Preparation",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Islamabad to Skardu",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Skardu equipment preparation",
      "mode": "Preparation",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Skardu to Hushe via Khaplu",
      "mode": "Jeep",
      "time": "Approx. 6 hours",
      "overnight": "Overnight location not specified",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Hushe to Saicho",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Saicho to Spangser",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Charakusa Base Camp",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Charakusa regional climbing period",
      "mode": "Technical climbing",
      "time": "18-day flexible window",
      "overnight": "Base camp tents",
      "details": "Naisa Brakk is one possible objective within this published regional program. A dedicated ascent schedule is not confirmed."
    },
    {
      "title": "Spangser to Saicho",
      "mode": "Return trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Saicho to Hushe",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Overnight location not specified",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Hushe to Skardu",
      "mode": "Jeep",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Reserve day, Islamabad return and departure",
      "mode": "Travel and contingency",
      "time": "3-day phase",
      "overnight": "Regional hotels as required",
      "details": "Published planning stage. Actual arrangements require operator approval."
    }
  ],
  "ladyfinger-peak": [
    {
      "title": "Islamabad arrival",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Islamabad to Gilgit or Chilas",
      "mode": "Flight or road",
      "time": "45-minute flight or 11-12 hours driving",
      "overnight": "Gilgit or Chilas hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Gilgit or Chilas to Karimabad",
      "mode": "Road",
      "time": "3-6 hours",
      "overnight": "Karimabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Karimabad acclimatization and preparation",
      "mode": "Preparation",
      "time": "Exact hours not published",
      "overnight": "Karimabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Karimabad to Ultar Meadow",
      "mode": "Trekking",
      "time": "5-6 hours",
      "overnight": "Ultar Base Camp",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Ladyfinger climbing period",
      "mode": "Technical climbing",
      "time": "15-day flexible window",
      "overnight": "Base camp and climbing camps",
      "details": "Actual climbing arrangements and any summit attempt depend on qualified leadership and conditions."
    },
    {
      "title": "Ultar Meadow to Karimabad",
      "mode": "Return trekking",
      "time": "4-5 hours",
      "overnight": "Karimabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Karimabad to Gilgit",
      "mode": "Road",
      "time": "2-3 hours",
      "overnight": "Gilgit hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Gilgit to Chilas or Naran",
      "mode": "Road",
      "time": "6-7 hours",
      "overnight": "Chilas or Naran hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Return to Islamabad",
      "mode": "Road",
      "time": "6-8 hours",
      "overnight": "Islamabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "Islamabad contingency day",
      "mode": "Reserve day",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Published planning stage. Actual arrangements require operator approval."
    },
    {
      "title": "International departure",
      "mode": "Departure",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Published planning stage. Actual arrangements require operator approval."
    }
  ],
  "hunza-valley-tour": [
    {
      "title": "Islamabad to Hunza",
      "mode": "Flight and road",
      "time": "Approx. 2 hours from Gilgit to Karimabad",
      "overnight": "Karimabad or Chilas",
      "details": "Fly to Gilgit and continue to Hunza. If flights are cancelled, use the road alternative and adjust the program."
    },
    {
      "title": "Karimabad heritage exploration",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Karimabad",
      "details": "Explore Baltit Fort, Altit Fort, the bazaar and Duikar viewpoint."
    },
    {
      "title": "Attabad Lake and Upper Hunza",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Karimabad",
      "details": "Visit Gulmit, Hussaini Bridge and the Passu area."
    },
    {
      "title": "Khunjerab Pass excursion",
      "mode": "Road",
      "time": "Full-day excursion",
      "overnight": "Hunza",
      "details": "Travel through Upper Hunza towards the border, subject to road and access restrictions."
    },
    {
      "title": "Nagar Valley and Hopar Glacier",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Karimabad",
      "details": "Visit the Hopar area and Rakaposhi viewpoints."
    },
    {
      "title": "Hunza to Gilgit",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Gilgit or Chilas",
      "details": "Explore Gilgit and the Kargah Buddha area."
    },
    {
      "title": "Return to Islamabad",
      "mode": "Flight or road alternative",
      "time": "Exact hours not published",
      "overnight": "Islamabad or en-route lodging",
      "details": "Return by air when possible. Road alternatives may require extra time."
    },
    {
      "title": "Islamabad sightseeing and departure",
      "mode": "Road and airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Optional sightseeing before departure."
    }
  ],
  "skardu-valley-tour": [
    {
      "title": "Islamabad to Chilas",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Chilas hotel",
      "details": "Travel through Kaghan Valley, Lulusar Lake and Babusar Pass when accessible."
    },
    {
      "title": "Chilas to Skardu",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Follow the Indus corridor towards Baltistan."
    },
    {
      "title": "Kachura Lakes and Shigar",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Visit Lower and Upper Kachura, the cold desert and Shigar Fort. Optional Kharpocho visit."
    },
    {
      "title": "Khaplu and Manthoka Waterfall",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Explore Khaplu heritage sites and the Kharmang waterfall area."
    },
    {
      "title": "Deosai National Park excursion",
      "mode": "4WD",
      "time": "Full-day excursion",
      "overnight": "Skardu hotel",
      "details": "Visit Sadpara, Bara Pani and Sheosar Lake when roads and park access permit."
    },
    {
      "title": "Skardu to Naran or Besham",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Naran or Besham hotel",
      "details": "Use the appropriate seasonal return road."
    },
    {
      "title": "Return to Islamabad",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the southern journey and drop-off."
    }
  ],
  "hunza-skardu-grand-tour": [
    {
      "title": "Arrival in Islamabad",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and optional city exploration."
    },
    {
      "title": "Islamabad to Naran",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Naran hotel",
      "details": "Travel through Mansehra and Balakot. Seasonal road access applies."
    },
    {
      "title": "Naran to Skardu",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Continue via Babusar and the Indus corridor when accessible. Alternative roads may require schedule adjustments."
    },
    {
      "title": "Skardu sightseeing",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Explore Upper and Lower Kachura lakes and the local bazaar."
    },
    {
      "title": "Deosai National Park",
      "mode": "Road excursion",
      "time": "Full-day excursion",
      "overnight": "Skardu hotel",
      "details": "Explore the plateau when seasonal access permits."
    },
    {
      "title": "Shigar Valley",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Visit Shigar Fort and surrounding settlements."
    },
    {
      "title": "Skardu to Hunza via Gilgit",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Hunza hotel",
      "details": "Travel through the Indus and Gilgit road corridor towards Karimabad."
    },
    {
      "title": "Hunza heritage exploration",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Hunza hotel",
      "details": "Visit Baltit Fort, Altit Fort and Eagle's Nest."
    },
    {
      "title": "Upper Hunza excursion",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Hunza hotel",
      "details": "Visit Attabad Lake, Passu and Hussaini Bridge. Khunjerab is an optional, access-dependent extension."
    },
    {
      "title": "Hunza to Naran or Chilas",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Naran or Chilas hotel",
      "details": "Return via the seasonal Babusar route or Karakoram Highway."
    },
    {
      "title": "Naran or Chilas to Islamabad",
      "mode": "Road",
      "time": "Published estimate: 5-6 hours from Naran or 9-10 hours from Chilas",
      "overnight": "Islamabad hotel",
      "details": "Complete the return drive."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Transfer to Islamabad airport."
    }
  ],
  "cherry-blossom-tour": [
    {
      "title": "Islamabad arrival",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Arrival and sightseeing in the capital region."
    },
    {
      "title": "Islamabad to Gilgit or Chilas",
      "mode": "Flight or road",
      "time": "Exact hours not published",
      "overnight": "Gilgit or Chilas hotel",
      "details": "Domestic travel is weather dependent."
    },
    {
      "title": "Continue to Karimabad",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Karimabad hotel",
      "details": "Enter Hunza Valley."
    },
    {
      "title": "Hopar and Duikar",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Duikar hotel",
      "details": "Explore Nagar and seasonal orchard scenery."
    },
    {
      "title": "Karimabad to Passu",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Passu hotel",
      "details": "Travel into Upper Hunza."
    },
    {
      "title": "Return to Karimabad",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Karimabad hotel",
      "details": "Enjoy the spring landscape."
    },
    {
      "title": "Karimabad to Gilgit",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Gilgit hotel",
      "details": "Return to the regional gateway."
    },
    {
      "title": "Gilgit to Islamabad or Besham",
      "mode": "Flight or road",
      "time": "Exact hours not published",
      "overnight": "Islamabad or Besham hotel",
      "details": "Road alternative if flights are unavailable."
    },
    {
      "title": "Islamabad or Taxila",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Leisure, heritage visit or completion of the return drive."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference tour."
    }
  ],
  "autumn-hunza-tour": [
    {
      "title": "Islamabad to Karimabad",
      "mode": "Flight and road",
      "time": "Exact hours not published",
      "overnight": "Karimabad hotel or Chilas alternative",
      "details": "Flight disruption may require an adjusted road itinerary."
    },
    {
      "title": "Duikar and Hunza heritage",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Karimabad hotel",
      "details": "Mountain viewpoints and visits to Baltit and Altit forts."
    },
    {
      "title": "Nagar and Hopar Valley",
      "mode": "Road and short walks",
      "time": "Exact hours not published",
      "overnight": "Karimabad hotel",
      "details": "Explore autumn scenery across the Hunza River."
    },
    {
      "title": "Attabad Lake and Passu",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Passu hotel",
      "details": "Visit Upper Hunza and Hussaini Bridge."
    },
    {
      "title": "Khunjerab Pass excursion",
      "mode": "Road",
      "time": "Full-day excursion",
      "overnight": "Passu hotel",
      "details": "Subject to access and weather. Gulmit and Ghulkin are alternatives."
    },
    {
      "title": "Passu to Gilgit",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Gilgit hotel",
      "details": "Return through Hunza with village and market stops."
    },
    {
      "title": "Gilgit to Islamabad",
      "mode": "Flight or road alternative",
      "time": "Approx. 1 hour flying",
      "overnight": "Islamabad or en-route hotel",
      "details": "Road diversion may extend the journey into Day 8."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Departure or completion of the road alternative; onward travel may need adjustment."
    }
  ],
  "autumn-blossom-tours": [
    {
      "title": "Islamabad arrival",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Explore the capital and Rawalpindi."
    },
    {
      "title": "Islamabad to Chilas",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Chilas hotel",
      "details": "Travel north along the Karakoram Highway."
    },
    {
      "title": "Chilas to Karimabad",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Karimabad hotel",
      "details": "Continue via the Rakaposhi viewpoint."
    },
    {
      "title": "Hunza heritage",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Karimabad hotel",
      "details": "Explore Baltit, Altit and traditional orchard settlements."
    },
    {
      "title": "Nagar and Hopar",
      "mode": "Road excursion",
      "time": "Exact hours not published",
      "overnight": "Hotel; exact location not published",
      "details": "Visit the Nagar Valley and Hopar Glacier area."
    },
    {
      "title": "Upper Hunza exploration",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Hotel; exact location not published",
      "details": "Attabad Lake, Gulmit, Passu and Hussaini."
    },
    {
      "title": "Khunjerab Pass excursion",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Karimabad hotel",
      "details": "Border-area visit depends on road and weather conditions."
    },
    {
      "title": "Southbound return - first day",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Intermediate hotel not specified",
      "details": "Begin the published two-day return phase."
    },
    {
      "title": "Southbound return - second day",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Complete the return to Islamabad. Taxila is included within the two-day return phase."
    },
    {
      "title": "International departure",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the reference program."
    }
  ],
  "deosai-astore-tour": [
    {
      "title": "Gilgit to Astore and Rama Lake",
      "mode": "Road and hiking",
      "time": "Approx. 5 hours driving; hiking additional",
      "overnight": "Rama hotel",
      "details": "Travel from Gilgit into Astore Valley and walk to Rama Lake."
    },
    {
      "title": "Tarishing and Rupal Valley",
      "mode": "Road and hiking",
      "time": "Exact hours not published",
      "overnight": "Guesthouse; exact location not published",
      "details": "Visit Tarishing and explore Rupal Valley below Nanga Parbat."
    },
    {
      "title": "Astore to Skardu via Deosai",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Cross the Deosai plateau when seasonal road access permits."
    },
    {
      "title": "Shigar Fort excursion",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Explore the historic Shigar Fort."
    },
    {
      "title": "Skardu to Gilgit via Kachura",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Gilgit hotel",
      "details": "Visit the Shangrila area at Lower Kachura Lake before returning to Gilgit."
    }
  ],
  "deosai-national-park-tour": [
    {
      "title": "Arrival in Skardu",
      "mode": "Airport transfer and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Begin in Skardu with a visit to Kharpocho Fort and time to adjust to the altitude."
    },
    {
      "title": "Lower and Upper Kachura Lakes",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Explore both Kachura lakes before returning to Skardu."
    },
    {
      "title": "Deosai National Park and Sheosar Lake",
      "mode": "4WD excursion",
      "time": "Full-day excursion",
      "overnight": "Skardu hotel",
      "details": "Travel via Satpara towards Deosai and Sheosar Lake. Access depends on weather and road conditions. Wildlife sightings are not guaranteed."
    },
    {
      "title": "Shigar Valley and Fort",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Explore the historic fort and surrounding village."
    },
    {
      "title": "Manthal Buddha Rock and Cold Desert",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Skardu hotel",
      "details": "Discover Buddhist rock carvings, desert scenery and the Skardu bazaar. This day can be exchanged with the Deosai excursion if required."
    },
    {
      "title": "Departure from Skardu",
      "mode": "Airport or road transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Finish the regional tour. Onward travel to Islamabad is subject to transport availability."
    }
  ],
  "fairy-meadows-tour": [
    {
      "title": "Islamabad to Chilas",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Chilas hotel",
      "details": "Join the reference program from Islamabad and travel north through the Karakoram Highway corridor."
    },
    {
      "title": "Raikot Bridge to Fairy Meadows via Tattu",
      "mode": "Jeep and trekking",
      "time": "Exact hours not published",
      "overnight": "Fairy Meadows camp",
      "details": "Travel by local jeep to Tattu before continuing on foot to Fairy Meadows. Access requires suitable weather and road conditions."
    },
    {
      "title": "Beyal Camp and Nanga Parbat viewpoint",
      "mode": "Trekking",
      "time": "Exact hours not published",
      "overnight": "Fairy Meadows camp",
      "details": "Explore Beyal Camp and the mountain viewpoint before returning to Fairy Meadows."
    },
    {
      "title": "Fairy Meadows to Chilas or Naran",
      "mode": "Trekking, jeep and road",
      "time": "Exact hours not published",
      "overnight": "Chilas or Naran hotel",
      "details": "Descend to Tattu and return through Raikot Bridge. Overnight destination depends on the available return route."
    },
    {
      "title": "Return to Islamabad",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the five-day Islamabad portion of the published tour."
    }
  ],
  "ghizer-phander-tour": [
    {
      "title": "Arrival in Gilgit",
      "mode": "Arrival and orientation",
      "time": "Exact hours not published",
      "overnight": "Gilgit hotel",
      "details": "Begin the regional tour in Gilgit. Flights and overland arrival arrangements require separate confirmation."
    },
    {
      "title": "Gilgit to Singal",
      "mode": "4WD and village walks",
      "time": "Exact hours not published",
      "overnight": "Singal guesthouse",
      "details": "Explore the lower Ghizer Valley and riverside settlements."
    },
    {
      "title": "Singal to Gupis via Gahkuch and Khalti Lake",
      "mode": "4WD and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Gupis guesthouse",
      "details": "Continue through Gahkuch and visit Khalti Lake."
    },
    {
      "title": "Gupis to Phander",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Phander guesthouse",
      "details": "Travel west into Phander Valley and spend time beside the lake."
    },
    {
      "title": "Phander and optional Handarap excursion",
      "mode": "Local sightseeing",
      "time": "Exact hours not published",
      "overnight": "Phander guesthouse",
      "details": "Explore local villages, visit the Handarap side valley or enjoy lakeside activities. Fishing requires appropriate permits."
    },
    {
      "title": "Shandur Pass excursion",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Phander or Gupis guesthouse",
      "details": "Visit Shandur Top and return to the valley. This excursion depends on seasonal access and road conditions."
    },
    {
      "title": "Return to Gilgit",
      "mode": "4WD",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Complete the regional tour in Gilgit. Onward flights or road travel require separate arrangements."
    }
  ],
  "cultural-heritage-tour": [
    {
      "title": "Islamabad arrival and sightseeing",
      "mode": "Airport transfer and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Explore Faisal Mosque, Lok Virsa and Pakistan Monument."
    },
    {
      "title": "Taxila and Rawalpindi",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Discover Gandhara archaeology and Raja Bazaar."
    },
    {
      "title": "Islamabad to Peshawar via Takht-i-Bahi",
      "mode": "Road and sightseeing",
      "time": "Approx. 4 hours driving",
      "overnight": "Peshawar hotel",
      "details": "Visit the Buddhist monastic ruins and Peshawar Museum."
    },
    {
      "title": "Peshawar heritage",
      "mode": "Local sightseeing",
      "time": "Exact hours not published",
      "overnight": "Peshawar hotel",
      "details": "Explore historic markets, Mahabat Khan Mosque and Sethi House."
    },
    {
      "title": "Peshawar to Lahore via Rohtas Fort",
      "mode": "Road and sightseeing",
      "time": "Approx. 7 hours driving",
      "overnight": "Lahore hotel",
      "details": "Visit the historic fortress before continuing to Lahore."
    },
    {
      "title": "Lahore historic city",
      "mode": "Local sightseeing",
      "time": "Exact hours not published",
      "overnight": "Lahore hotel",
      "details": "Discover Lahore Fort, Badshahi Mosque and the Walled City."
    },
    {
      "title": "Lahore and Wagah",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Lahore hotel",
      "details": "Explore Mughal monuments. Attend the border ceremony if accessible."
    },
    {
      "title": "Lahore to Multan via Nankana Sahib",
      "mode": "Road and sightseeing",
      "time": "Approx. 6 hours driving",
      "overnight": "Multan hotel",
      "details": "Visit Gurdwara Janam Asthan, subject to access arrangements."
    },
    {
      "title": "Multan heritage",
      "mode": "Local sightseeing",
      "time": "Exact hours not published",
      "overnight": "Multan hotel",
      "details": "Explore Sufi shrines, traditional pottery and historic neighbourhoods."
    },
    {
      "title": "Multan to Bahawalpur via Cholistan",
      "mode": "Road and sightseeing",
      "time": "Approx. 5 hours driving",
      "overnight": "Bahawalpur hotel",
      "details": "Visit Derawar Fort and Noor Mahal."
    },
    {
      "title": "Bahawalpur to Sukkur via Uch Sharif",
      "mode": "Road and sightseeing",
      "time": "Approx. 5 hours driving",
      "overnight": "Sukkur hotel",
      "details": "Discover historic tombs and regional architecture."
    },
    {
      "title": "Sukkur to Sehwan via Mohenjo-daro",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Sehwan Sharif hotel",
      "details": "Explore Kot Diji, Indus Civilisation archaeology and Sehwan heritage."
    },
    {
      "title": "Sehwan to Hyderabad",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Hyderabad hotel",
      "details": "Visit Ranikot Fort, Bhit Shah and Hala."
    },
    {
      "title": "Hyderabad to Karachi via Thatta",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Karachi hotel",
      "details": "Discover Makli, Bhambore and Chaukandi."
    },
    {
      "title": "Karachi cultural exploration",
      "mode": "Local sightseeing",
      "time": "Exact hours not published",
      "overnight": "Karachi hotel",
      "details": "Visit museums, Mohatta Palace and Mazar-e-Quaid."
    },
    {
      "title": "Departure from Karachi",
      "mode": "Airport transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Finish the reference program at Jinnah International Airport."
    }
  ],
  "khunjerab-pass-tour": [
    {
      "title": "Islamabad arrival",
      "mode": "Independent arrival",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Check into the hotel and prepare for the northern journey."
    },
    {
      "title": "Islamabad to Naran or Chilas",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Naran, Batakundi, Chilas or Besham hotel",
      "details": "Travel through Kaghan when accessible. Use the Besham route when seasonal closures require it."
    },
    {
      "title": "Continue to Hunza Valley",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Hunza hotel",
      "details": "Travel towards Karimabad with sightseeing stops around Gilgit and Nagar where time permits."
    },
    {
      "title": "Upper Hunza and Khunjerab Pass",
      "mode": "Road excursion",
      "time": "Full-day excursion",
      "overnight": "Hunza hotel",
      "details": "Published highlights include Attabad Lake, Hussaini Bridge, Passu, heritage forts and Khunjerab. The full schedule is ambitious; visits must be prioritized according to available time, altitude tolerance and access."
    },
    {
      "title": "Hunza to Naran or Chilas",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Naran, Batakundi, Chilas or Besham hotel",
      "details": "Begin the return journey. Remaining sightseeing depends on travel time."
    },
    {
      "title": "Return to Islamabad",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Complete the southbound drive using the accessible seasonal route."
    },
    {
      "title": "Departure from Islamabad",
      "mode": "Independent onward transfer",
      "time": "Exact hours not published",
      "overnight": "Journey ends",
      "details": "Check out and arrange onward airport or railway travel."
    }
  ],
  "kalash-valley-cultural-tour": [
    {
      "title": "Islamabad to Chitral",
      "mode": "Flight or road",
      "time": "Published estimate: 45-minute flight or 8-9 hours driving",
      "overnight": "Chitral hotel",
      "details": "Travel by air when available or by road through Lowari Tunnel."
    },
    {
      "title": "Chitral heritage",
      "mode": "Local sightseeing",
      "time": "Exact hours not published",
      "overnight": "Chitral hotel",
      "details": "Explore Chitral Fort, Shahi Mosque and local craft markets."
    },
    {
      "title": "Chitral to Bumburet",
      "mode": "Road and village walks",
      "time": "Approx. 2 hours driving",
      "overnight": "Bumburet guesthouse",
      "details": "Learn about Kalasha cultural heritage at the museum and local villages."
    },
    {
      "title": "Rumbur Valley",
      "mode": "Road and village walks",
      "time": "Exact hours not published",
      "overnight": "Rumbur guesthouse",
      "details": "Explore village life with a local guide. Respect community customs and obtain permission before taking photographs."
    },
    {
      "title": "Birir Valley and Chitral",
      "mode": "Road and sightseeing",
      "time": "Exact hours not published",
      "overnight": "Chitral hotel",
      "details": "Discover local traditions and handicrafts before returning to Chitral."
    },
    {
      "title": "Shandur Pass excursion",
      "mode": "Road",
      "time": "Exact hours not published",
      "overnight": "Chitral hotel",
      "details": "Visit the highland polo ground when accessible. Mastuj or Yarkhun are published alternatives; actual arrangements require confirmation."
    },
    {
      "title": "Chitral to Islamabad",
      "mode": "Flight or road",
      "time": "Exact hours not published",
      "overnight": "Islamabad hotel",
      "details": "Return to Islamabad. Flights and mountain roads remain weather dependent."
    }
  ]
};
export const itinerarySources:Record<string,string> = {
  "rakaposhi-base-camp-trek": "https://www.hunzaadventuretours.com.pk/treks/rakaposhi-base-camp-trek/tours/",
  "nangma-valley-trek": "https://hunzaadventuretours.com.pk/treks/nangma-valley-trek/",
  "patundas-trek": "https://karakorumadventure.com.pk/tour/patundas-trek/",
  "k2-gondogoro-la-trek": "https://www.karakoramexpeditions.com/treks/k2-gondogoro-la",
  "snow-lake-hispar-la-trek": "https://karakoramholidays.com/biafo-hispar-la/",
  "rush-lake-trek": "https://karakoramholidays.com/rush-lake-trek/",
  "nanga-parbat-base-camp-trek": "https://bluskytours.com/trekking/nanga-parbat-base-camp",
  "k2-expedition": "https://www.karakoramexpeditions.com/expeditions/k2",
  "broad-peak-expedition": "https://www.karakoramexpeditions.com/expeditions/broad-peak",
  "gasherbrum-i-expedition": "https://everestguides.com/expeditions/gasherbrum-1/",
  "gasherbrum-ii-expedition": "https://everestguides.com/expeditions/gasherbrum-2/",
  "spantik-expedition": "https://hunzaadventuretours.com.pk/expeditions/spantik-expedition/contact-us/",
  "nanga-parbat-expedition": "https://trangoadventure.com/tours/nanga-parbat-expedition/",
  "rakaposhi-expedition": "https://trangoadventure.com/tours/rakaposhi-expedition/",
  "masherbrum-expedition": "https://www.mountainadventurepakistan.com/expedition/7000/masherbrum-expedition",
  "laila-peak-expedition": "https://www.himalayanholidays.com.pk/programs/laila-peak-expedition",
  "trango-towers-expedition": "https://www.himalayanholidays.com.pk/programs/trango-towers-expedition",
  "gasherbrum-expeditions": "https://hunzaguidespakistan.com/gasherbrum-i-ii-expedition/",
  "shipton-spire": "https://www.discoverkarakoram.com/rock_climbing/shipton/",
  "great-trango-tower": "https://greatadv.com/expeditions/trango-tower-expedition/",
  "nameless-tower": "https://elhamasia.com/trips/trango-tower-expedition",
  "trango-nameless-tower": "https://elhamasia.com/trips/trango-tower-expedition",
  "amin-brakk": "https://chogoriadventure.com/tour/amin-brak-expedition/",
  "k6-climbing": "https://www.discoverkarakoram.com/k6-7282m-baltistan-peak-expedition-guide/",
  "k7-climbing": "https://transkarakoram.com/k7-expedition/",
  "uli-biaho-tower": "https://www.discoverkarakoram.com/uli-biaho-tower-6109m-big-wall-expedition-guide/",
  "naisa-brakk": "https://www.discoverkarakoram.com/charakusa-valley-rock-alpine-climbing-guide/",
  "ladyfinger-peak": "https://skarduexpedition.com/rock-climb/ladyfinger-peak-bublimotin-expedition/",
  "hunza-valley-tour": "https://www.skyadventures.com.pk/tours/hunza-valley-classic",
  "skardu-valley-tour": "https://www.discoverkarakoram.com/cultural_tours/skardu-tour-package-7-days/",
  "hunza-skardu-grand-tour": "https://askoliadventure.com/tour/skardu-and-hunza-12-days-tour/",
  "cherry-blossom-tour": "https://www.skyadventures.com.pk/tours/hunza-apricot-blossom-tour",
  "autumn-hunza-tour": "https://www.skyadventures.com.pk/tours/hunza-autumn-colours-tour",
  "autumn-blossom-tours": "https://www.himalayanholidays.com.pk/programs/hunza-blossom-autumn",
  "deosai-astore-tour": "https://karakoramjourneys.com/tour/astore-rama-lake-trashing-and-deosai-skardu/",
  "deosai-national-park-tour": "https://www.skyadventures.com.pk/tours/skardu-valley-deosai-tour",
  "fairy-meadows-tour": "https://safarerang.com/tours/fairy-meadows/",
  "ghizer-phander-tour": "https://www.gowithguide.pk/tours/ghizer-valley/",
  "cultural-heritage-tour": "https://xperiencepakistan.com/cultural-heritage-tour",
  "khunjerab-pass-tour": "https://www.musafirpakistan.com/tours/hunza-china-border-7-days",
  "kalash-valley-cultural-tour": "https://www.wonderland-tours.com/tours/chitral-kalash-valley-cultural-tour"
};
export const itineraryRouteStops:Record<string,string[]> = {
  "rakaposhi-base-camp-trek": [
    "Minapin",
    "Hapakun",
    "Tagaphari",
    "Minapin",
    "Karimabad"
  ],
  "nangma-valley-trek": [
    "Skardu",
    "Khaplu",
    "Kanday",
    "Mingulo Broq",
    "Nangma Valley",
    "Kanday",
    "Skardu"
  ],
  "patundas-trek": [
    "Borith Lake",
    "Passugar",
    "Passu Glacier",
    "Luzhdar",
    "Patundas",
    "Passu"
  ],
  "k2-gondogoro-la-trek": [
    "Askole",
    "Jhola",
    "Paiju",
    "Khoburtse",
    "Urdukas",
    "Goro II",
    "Concordia",
    "K2 Base Camp",
    "Ali Camp",
    "Gondogoro La",
    "Khuspang",
    "Saicho",
    "Hushe"
  ],
  "snow-lake-hispar-la-trek": [
    "Askole",
    "Namla",
    "Mango",
    "Baintha",
    "Marpogoro",
    "Karpogoro",
    "Snow Lake",
    "Hispar La",
    "Khani Basa",
    "Jutmal",
    "Shiqam Baris",
    "Bitanmal",
    "Hispar Village"
  ],
  "rush-lake-trek": [
    "Hoper",
    "Baricho Kor",
    "Chedan Haraye",
    "Rush Lake",
    "Phahi Phari",
    "Hoper"
  ],
  "nanga-parbat-base-camp-trek": [
    "Chilas",
    "Raikot Bridge",
    "Tattu",
    "Fairy Meadows",
    "Beyal Camp",
    "Nanga Parbat Base Camp viewpoint"
  ],
  "k2-expedition": [
    "Islamabad",
    "Skardu",
    "Askole",
    "Jhola",
    "Paiju",
    "Urdukas",
    "Goro II",
    "Concordia",
    "K2 Base Camp"
  ],
  "broad-peak-expedition": [
    "Islamabad",
    "Skardu",
    "Askole",
    "Jhola",
    "Paiju",
    "Khoburtse",
    "Urdukas",
    "Goro II",
    "Concordia",
    "Broad Peak Base Camp"
  ],
  "gasherbrum-i-expedition": [
    "Islamabad",
    "Chilas",
    "Skardu",
    "Askole",
    "Paiju",
    "Urdukas",
    "Goro",
    "Concordia",
    "Gasherbrum Base Camp",
    "Ali Camp approach",
    "Gondogoro La (conditional)",
    "Hushe"
  ],
  "gasherbrum-ii-expedition": [
    "Islamabad",
    "Chilas",
    "Skardu",
    "Askole",
    "Paiju",
    "Urdukas",
    "Goro",
    "Concordia",
    "Gasherbrum Base Camp",
    "Ali Camp approach",
    "Gondogoro La (conditional)",
    "Hushe"
  ],
  "spantik-expedition": [
    "Islamabad",
    "Skardu",
    "Shigar Valley",
    "Basha Valley",
    "Arandu",
    "Chogo Brangsa",
    "Chogo Lungma Glacier",
    "Spantik Base Camp"
  ],
  "nanga-parbat-expedition": [
    "Islamabad",
    "Chilas",
    "Kachal",
    "Nanga Parbat Base Camp",
    "Kachal",
    "Chilas",
    "Islamabad"
  ],
  "rakaposhi-expedition": [
    "Islamabad",
    "Chilas",
    "Minapin",
    "Tagafari",
    "Expedition Base Camp",
    "Tagafari",
    "Minapin",
    "Chilas",
    "Islamabad"
  ],
  "masherbrum-expedition": [
    "Islamabad",
    "Skardu",
    "Hushe",
    "Brumbramah",
    "Masherbrum Base Camp",
    "Hushe",
    "Skardu",
    "Islamabad"
  ],
  "laila-peak-expedition": [
    "Islamabad",
    "Skardu",
    "Khaplu",
    "Hushe",
    "Saicho",
    "Laila Peak Base Camp",
    "Hushe",
    "Skardu",
    "Islamabad"
  ],
  "trango-towers-expedition": [
    "Islamabad",
    "Skardu",
    "Askole",
    "Jhola",
    "Paiju",
    "Trango Glacier",
    "Trango Base Camp",
    "Askole",
    "Skardu",
    "Islamabad"
  ],
  "gasherbrum-expeditions": [
    "Islamabad",
    "Chilas",
    "Skardu",
    "Askole",
    "Jhola",
    "Paiyu",
    "Urdukas",
    "Goro II",
    "Concordia",
    "Gasherbrum Base Camp",
    "Concordia",
    "Jhola",
    "Skardu",
    "Islamabad"
  ],
  "shipton-spire": [
    "Islamabad",
    "Skardu",
    "Askole",
    "Jhola",
    "Paiju",
    "Shipton Spire Base Camp",
    "Paiju",
    "Askole",
    "Skardu",
    "Islamabad"
  ],
  "great-trango-tower": [
    "Islamabad",
    "Skardu",
    "Askole",
    "Jhola",
    "Paiju",
    "Khoburtse",
    "Trango Base Camp",
    "Paiju",
    "Jhola",
    "Askole",
    "Skardu",
    "Islamabad"
  ],
  "nameless-tower": [
    "Islamabad",
    "Skardu",
    "Askole",
    "Jhola",
    "Paiju",
    "Trango Base Camp",
    "Paiju",
    "Jhola",
    "Askole",
    "Skardu",
    "Islamabad"
  ],
  "trango-nameless-tower": [
    "Islamabad",
    "Skardu",
    "Askole",
    "Jhola",
    "Paiju",
    "Trango Base Camp",
    "Paiju",
    "Jhola",
    "Askole",
    "Skardu",
    "Islamabad"
  ],
  "amin-brakk": [
    "Islamabad",
    "Skardu",
    "Khaplu",
    "Kanday",
    "Mingulo Broq",
    "Amin Brakk Base Camp",
    "Kanday",
    "Skardu",
    "Islamabad"
  ],
  "k6-climbing": [
    "Islamabad",
    "Skardu",
    "Khaplu",
    "Hushe",
    "Saicho",
    "Spangser Base Camp",
    "Saicho",
    "Hushe",
    "Skardu",
    "Islamabad"
  ],
  "k7-climbing": [
    "Islamabad",
    "Skardu",
    "Hushe",
    "Saicho",
    "Lchankhil",
    "K7 Base Camp",
    "Hushe",
    "Skardu",
    "Islamabad"
  ],
  "uli-biaho-tower": [
    "Islamabad",
    "Skardu",
    "Askole",
    "Jhola",
    "Paiju",
    "Trango Base Camp",
    "Paiju",
    "Askole",
    "Skardu",
    "Islamabad"
  ],
  "naisa-brakk": [
    "Islamabad",
    "Skardu",
    "Khaplu",
    "Hushe",
    "Saicho",
    "Spangser",
    "Saicho",
    "Hushe",
    "Skardu",
    "Islamabad"
  ],
  "ladyfinger-peak": [
    "Islamabad",
    "Gilgit or Chilas",
    "Karimabad",
    "Ultar Meadow",
    "Karimabad",
    "Gilgit",
    "Chilas or Naran",
    "Islamabad"
  ],
  "hunza-valley-tour": [
    "Islamabad",
    "Gilgit",
    "Karimabad",
    "Attabad Lake",
    "Gulmit",
    "Hussaini",
    "Passu",
    "Khunjerab Pass",
    "Nagar",
    "Hopar Glacier",
    "Gilgit",
    "Islamabad"
  ],
  "skardu-valley-tour": [
    "Islamabad",
    "Kaghan Valley",
    "Babusar Pass (seasonal)",
    "Chilas",
    "Skardu",
    "Kachura Lakes",
    "Shigar",
    "Khaplu",
    "Manthoka Waterfall",
    "Deosai (seasonal)",
    "Naran or Besham",
    "Islamabad"
  ],
  "hunza-skardu-grand-tour": [
    "Islamabad",
    "Naran",
    "Babusar Pass (seasonal)",
    "Skardu",
    "Kachura Lakes",
    "Deosai (seasonal)",
    "Shigar",
    "Gilgit",
    "Karimabad",
    "Attabad Lake",
    "Passu",
    "Hussaini",
    "Naran or Chilas",
    "Islamabad"
  ],
  "cherry-blossom-tour": [
    "Islamabad",
    "Gilgit or Chilas",
    "Karimabad",
    "Hopar",
    "Duikar",
    "Passu",
    "Karimabad",
    "Gilgit",
    "Islamabad or Besham",
    "Islamabad"
  ],
  "autumn-hunza-tour": [
    "Islamabad",
    "Gilgit",
    "Karimabad",
    "Duikar",
    "Altit",
    "Nagar",
    "Hopar",
    "Attabad Lake",
    "Passu",
    "Sost",
    "Khunjerab Pass",
    "Passu",
    "Gilgit",
    "Islamabad"
  ],
  "autumn-blossom-tours": [
    "Islamabad",
    "Chilas",
    "Karimabad",
    "Baltit",
    "Altit",
    "Nagar",
    "Hopar",
    "Attabad Lake",
    "Gulmit",
    "Passu",
    "Hussaini",
    "Khunjerab Pass",
    "Karimabad",
    "Taxila",
    "Islamabad"
  ],
  "deosai-astore-tour": [
    "Gilgit",
    "Astore",
    "Rama Lake",
    "Tarishing",
    "Rupal Valley",
    "Deosai National Park (seasonal)",
    "Skardu",
    "Shigar Fort",
    "Lower Kachura Lake",
    "Gilgit"
  ],
  "deosai-national-park-tour": [
    "Skardu",
    "Kharpocho Fort",
    "Lower Kachura Lake",
    "Upper Kachura Lake",
    "Skardu",
    "Satpara Lake",
    "Deosai National Park (seasonal)",
    "Sheosar Lake",
    "Skardu",
    "Shigar Fort",
    "Manthal Buddha Rock",
    "Cold Desert",
    "Skardu"
  ],
  "fairy-meadows-tour": [
    "Islamabad",
    "Besham",
    "Chilas",
    "Raikot Bridge",
    "Tattu Village",
    "Fairy Meadows",
    "Beyal Camp",
    "Nanga Parbat viewpoint",
    "Fairy Meadows",
    "Tattu Village",
    "Raikot Bridge",
    "Chilas or Naran",
    "Islamabad"
  ],
  "ghizer-phander-tour": [
    "Gilgit",
    "Singal",
    "Gahkuch",
    "Gupis",
    "Khalti Lake",
    "Phander Lake",
    "Handarap (optional)",
    "Shandur Pass (seasonal)",
    "Phander or Gupis",
    "Gilgit"
  ],
  "cultural-heritage-tour": [
    "Islamabad",
    "Taxila",
    "Rawalpindi",
    "Islamabad",
    "Takht-i-Bahi",
    "Peshawar",
    "Rohtas Fort",
    "Lahore",
    "Wagah",
    "Nankana Sahib",
    "Multan",
    "Cholistan",
    "Derawar Fort",
    "Bahawalpur",
    "Uch Sharif",
    "Sukkur",
    "Kot Diji",
    "Mohenjo-daro",
    "Sehwan Sharif",
    "Ranikot Fort",
    "Bhit Shah",
    "Hala",
    "Hyderabad",
    "Thatta",
    "Makli",
    "Bhambore",
    "Chaukandi",
    "Karachi"
  ],
  "khunjerab-pass-tour": [
    "Islamabad",
    "Naran or Besham",
    "Chilas",
    "Gilgit",
    "Karimabad",
    "Attabad Lake",
    "Hussaini Bridge",
    "Passu",
    "Khunjerab Pass",
    "Hunza",
    "Naran or Chilas",
    "Islamabad"
  ],
  "kalash-valley-cultural-tour": [
    "Islamabad",
    "Chitral",
    "Bumburet",
    "Rumbur",
    "Birir",
    "Chitral",
    "Shandur Pass (seasonal)",
    "Chitral",
    "Islamabad"
  ]
};

export const expeditionSchedules:Record<string,{days:number;labels:string[]}> = {
  "k2-expedition": {
    "days": 60,
    "labels": [
      "Days 1-4",
      "Days 5-8",
      "Days 9-13",
      "Days 14-48",
      "Days 49-55",
      "Days 56-60"
    ]
  },
  "broad-peak-expedition": {
    "days": 50,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Days 6-7",
      "Day 8",
      "Days 9-11",
      "Day 12",
      "Days 13-40",
      "Day 41",
      "Days 42-45",
      "Days 46-47",
      "Days 48-50"
    ]
  },
  "gasherbrum-i-expedition": {
    "days": 59,
    "labels": [
      "Days 1-5",
      "Day 6",
      "Days 7-10",
      "Days 11-14",
      "Days 15-47",
      "Days 48-50",
      "Days 51-53",
      "Days 54-55",
      "Days 56-57",
      "Day 58",
      "Day 59"
    ]
  },
  "gasherbrum-ii-expedition": {
    "days": 59,
    "labels": [
      "Days 1-5",
      "Day 6",
      "Days 7-10",
      "Days 11-14",
      "Days 15-47",
      "Days 48-50",
      "Days 51-53",
      "Days 54-55",
      "Days 56-57",
      "Day 58",
      "Day 59"
    ]
  },
  "spantik-expedition": {
    "days": 29,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Day 7",
      "Day 8",
      "Days 9-24",
      "Day 25",
      "Day 26",
      "Day 27",
      "Day 28",
      "Day 29"
    ]
  },
  "nanga-parbat-expedition": {
    "days": 45,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Days 6-40",
      "Day 41",
      "Day 42",
      "Day 43",
      "Day 44",
      "Day 45"
    ]
  },
  "rakaposhi-expedition": {
    "days": 40,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Days 6-35",
      "Day 36",
      "Day 37",
      "Day 38",
      "Day 39",
      "Day 40"
    ]
  },
  "masherbrum-expedition": {
    "days": 45,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Days 7-40",
      "Day 41",
      "Day 42",
      "Day 43",
      "Day 44",
      "Day 45"
    ]
  },
  "laila-peak-expedition": {
    "days": 23,
    "labels": [
      "Days 1-3",
      "Days 4-6",
      "Days 7-17",
      "Days 18-23"
    ]
  },
  "trango-towers-expedition": {
    "days": 38,
    "labels": [
      "Days 1-3",
      "Days 4-6",
      "Days 7-32",
      "Days 33-38"
    ]
  },
  "gasherbrum-expeditions": {
    "days": 55,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Day 7",
      "Day 8",
      "Day 9",
      "Day 10",
      "Days 11-47",
      "Days 48-51",
      "Day 52",
      "Day 53",
      "Day 54",
      "Day 55"
    ]
  },
  "shipton-spire": {
    "days": 36,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Day 7",
      "Day 8",
      "Days 9-30",
      "Day 31",
      "Day 32",
      "Day 33",
      "Day 34",
      "Day 35",
      "Day 36"
    ]
  },
  "great-trango-tower": {
    "days": 38,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Day 7",
      "Days 8-32",
      "Day 33",
      "Day 34",
      "Day 35",
      "Day 36",
      "Day 37",
      "Day 38"
    ]
  },
  "nameless-tower": {
    "days": 38,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Days 7-32",
      "Day 33",
      "Day 34",
      "Day 35",
      "Day 36",
      "Day 37",
      "Day 38"
    ]
  },
  "trango-nameless-tower": {
    "days": 38,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Days 7-32",
      "Day 33",
      "Day 34",
      "Day 35",
      "Day 36",
      "Day 37",
      "Day 38"
    ]
  },
  "amin-brakk": {
    "days": 29,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Days 7-25",
      "Day 26",
      "Day 27",
      "Day 28",
      "Day 29"
    ]
  },
  "k6-climbing": {
    "days": 35,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Day 7",
      "Days 8-29",
      "Day 30",
      "Day 31",
      "Day 32",
      "Day 33",
      "Day 34",
      "Day 35"
    ]
  },
  "k7-climbing": {
    "days": 31,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Day 7",
      "Days 8-26",
      "Day 27",
      "Day 28",
      "Day 29",
      "Day 30",
      "Day 31"
    ]
  },
  "uli-biaho-tower": {
    "days": 36,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Day 7",
      "Day 8",
      "Days 9-30",
      "Day 31",
      "Day 32",
      "Day 33",
      "Day 34",
      "Day 35",
      "Day 36"
    ]
  },
  "naisa-brakk": {
    "days": 31,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Day 6",
      "Day 7",
      "Days 8-25",
      "Day 26",
      "Day 27",
      "Day 28",
      "Days 29-31"
    ]
  },
  "ladyfinger-peak": {
    "days": 26,
    "labels": [
      "Day 1",
      "Day 2",
      "Day 3",
      "Day 4",
      "Day 5",
      "Days 6-20",
      "Day 21",
      "Day 22",
      "Day 23",
      "Day 24",
      "Day 25",
      "Day 26"
    ]
  }
};
