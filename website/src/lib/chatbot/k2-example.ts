// Archived public K2 page example, not a commercial commitment. CMS overrides take precedence.
type Day={title:string;desc:string;stay:string;method:'city'|'flight'|'jeep'|'trek'|'rest';from?:string;to?:string;time?:string;photo?:string};
export const k2SampleDays:Day[]=[
 {title:'Arrive in Islamabad',desc:'Arrive in Pakistan, meet your travel contacts and review the proposed itinerary. Airport transfers and hotel arrangements must be agreed before booking.',stay:'Islamabad hotel (subject to booking)',method:'city'},
 {title:'Travel from Islamabad to Skardu',desc:'A flight is commonly used when mountain weather permits. Road travel is an alternative that may add travel days.',stay:'Skardu hotel (subject to booking)',method:'flight',from:'Islamabad',to:'Skardu',time:'Flight schedule dependent'},
 {title:'Preparation and briefing in Skardu',desc:'Review trekking equipment, team arrangements, supplies, documents, permits and the weather forecast.',stay:'Skardu hotel (subject to booking)',method:'rest'},
 {title:'Drive from Skardu to Askole',desc:'Travel by suitable 4×4 vehicle through Shigar and the Braldu valley. Road conditions determine the timing and reachable start point.',stay:'Askole area: tented camp',method:'jeep',from:'Skardu',to:'Askole',time:'Full-day mountain-road transfer; variable'},
 {title:'Trek Askole to Jhola',desc:'Begin the approach along the Braldu River corridor, subject to the condition of trails and bridges.',stay:'Jhola: tented camp',method:'trek',from:'Askole',to:'Jhola'},
 {title:'Trek Jhola to Paiju',desc:'Continue toward the Baltoro approach with views of the surrounding Karakoram.',stay:'Paiju: tented camp',method:'trek',from:'Jhola',to:'Paiju'},
 {title:'Paiju rest and preparation',desc:'Common itineraries include time for rest, adjustment and organizing equipment before entering the glacier terrain.',stay:'Paiju: tented camp',method:'rest'},
 {title:'Trek Paiju to Khoburtse',desc:'Enter the Baltoro Glacier area. Rocky moraine and glacial conditions make progress slower than typical walking trails.',stay:'Khoburtse: tented camp',method:'trek',from:'Paiju',to:'Khoburtse'},
 {title:'Trek Khoburtse to Urdukas',desc:'Continue through the Baltoro landscape toward the Urdukas camp area, known for views of the high peaks.',stay:'Urdukas: tented camp',method:'trek',from:'Khoburtse',to:'Urdukas'},
 {title:'Trek Urdukas to Goro II',desc:'The route continues across glacier and moraine in a remote high-altitude setting.',stay:'Goro II: tented camp',method:'trek',from:'Urdukas',to:'Goro II'},
 {title:'Trek Goro II to Concordia',desc:'Approach Concordia, where glaciers meet beneath dramatic Karakoram peaks. Conditions may alter the camp location.',stay:'Concordia: tented camp',method:'trek',from:'Goro II',to:'Concordia',photo:'/images/adventure-types/indus-trekking.jpg'},
 {title:'Acclimatization / approach planning',desc:'Use the day for acclimatization and assessment of conditions for the upper glacier approach. An optional move toward Broad Peak Base Camp may be planned.',stay:'Concordia / upper glacier: tented camp',method:'rest'},
 {title:'K2 Base Camp objective',desc:'Subject to fitness, acclimatization and safe glacier conditions, walk toward the K2 Base Camp area and return to an agreed upper-glacier camp.',stay:'Upper glacier / Concordia: tented camp',method:'trek',from:'Concordia area',to:'K2 Base Camp area'},
 {title:'Return trek to Goro II',desc:'Begin the out-and-back return over the Baltoro Glacier.',stay:'Goro II: tented camp',method:'trek',from:'Concordia',to:'Goro II'},
 {title:'Return trek to Urdukas',desc:'Continue down the glacier and moraine toward the Urdukas area.',stay:'Urdukas: tented camp',method:'trek'},
 {title:'Return trek to Paiju',desc:'Descend toward Paiju; exact camping stages can change with weather and group conditions.',stay:'Paiju area: tented camp',method:'trek'},
 {title:'Return trek to Jhola',desc:'Continue along the Braldu corridor toward the approach valley.',stay:'Jhola area: tented camp',method:'trek'},
 {title:'Trek to Askole and transfer to Skardu',desc:'Complete the trek and return by vehicle to Skardu if the road is accessible and time allows.',stay:'Skardu hotel (subject to booking)',method:'jeep'},
 {title:'Return from Skardu to Islamabad',desc:'Fly if flights operate; mountain-weather cancellations may require a road alternative.',stay:'Islamabad hotel (subject to booking)',method:'flight'},
 {title:'Weather and travel contingency',desc:'A reserve day may absorb flight disruptions or other journey changes; it is not a guarantee that delays will fit within one day.',stay:'As required by revised itinerary',method:'rest'},
 {title:'Departure from Islamabad',desc:'Trip concludes in Islamabad. International departure arrangements are confirmed separately.',stay:'No overnight included in this sample',method:'city'}
];
