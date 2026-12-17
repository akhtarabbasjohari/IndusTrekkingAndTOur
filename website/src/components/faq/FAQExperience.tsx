"use client";

import { useMemo, useState } from "react";
import { Search, ChevronDown, X, BookOpen, BadgeHelp } from "lucide-react";
import styles from "@/app/(public)/faq/faq.module.css";

type Question = { q: string; a: string };
type Section = { title: string; key: string; questions: Question[] };
const originalGroups: Section[] = [
  {
    "title": "Booking, payments & cancellations",
    "key": "booking",
    "questions": [
      {
        "q": "How do I book a trek, expedition or tour?",
        "a": "Start by sending your preferred trip, dates, group size and experience details through Plan Your Trip or the Contact page. Ask for a written itinerary, itemized quotation, inclusions, exclusions and booking terms. Your place is not confirmed merely by submitting an enquiry."
      },
      {
        "q": "Can I arrange a private trip on my own dates?",
        "a": "You can request private dates through Plan Your Trip. Whether the itinerary can operate depends on the season, group size, route access, guide availability and logistics; request written confirmation."
      },
      {
        "q": "What is included and excluded in the trip price?",
        "a": "Inclusions vary by itinerary. Ask for a line-by-line list of accommodation, meals, domestic transport, airport transfers, guides, porters, permits and any equipment. Also confirm international flights, personal expenses, insurance, tips and rescue costs."
      },
      {
        "q": "How much deposit is required, and when is the balance due?",
        "a": "Deposits and payment deadlines have not been published as confirmed company policy. Ask for written payment terms, an official invoice and verification of the receiving account before transferring funds."
      },
      {
        "q": "Which payment methods and currencies do you accept?",
        "a": "Payment methods and currencies must be confirmed directly with Indus Trekking & Tour. Do not transfer money based only on social-media messages; verify beneficiary details using an independently confirmed company contact."
      },
      {
        "q": "What happens if I cancel, postpone or need a refund?",
        "a": "Cancellation charges, refund eligibility and postponement options depend on the agreed written booking terms. Request these before paying, including treatment of non-refundable permits, flights and other supplier costs."
      },
      {
        "q": "What if weather, road closures or flight disruptions change the itinerary?",
        "a": "Mountain travel can be affected by weather, landslides and flight cancellations. Ask about contingency days, alternative routes, refund eligibility, unused services and who pays any additional transport or accommodation costs."
      }
    ]
  },
  {
    "title": "Visas, permits & entry requirements",
    "key": "visas",
    "questions": [
      {
        "q": "Do I need a visa to visit Pakistan?",
        "a": "Visa requirements depend on your passport, travel purpose and current government rules. Verify eligibility and application instructions using the official Pakistan online visa service before booking travel."
      },
      {
        "q": "Is a special visa required for trekking or mountaineering?",
        "a": "Depending on your nationality and activity, a trekking or mountaineering visa category or supporting documentation may be required. Confirm the correct category with official Pakistani authorities before applying."
      },
      {
        "q": "Who arranges trekking and climbing permits?",
        "a": "Permit requirements vary by route and peak. Before booking, ask Indus Trekking & Tour which permits it will arrange, which documents you must provide, when applications are submitted, and whether fees are included."
      },
      {
        "q": "How early should I apply for visas and permits?",
        "a": "Begin planning well ahead of your intended departure, especially for remote trekking or mountaineering routes. Processing times and approvals vary; no operator can guarantee a government decision."
      },
      {
        "q": "Are any trekking routes or border regions restricted?",
        "a": "Some areas require additional permissions or have access restrictions. Check official rules and current travel advice for the exact destination, not just Pakistan in general."
      }
    ]
  },
  {
    "title": "Safety, altitude & insurance",
    "key": "safety",
    "questions": [
      {
        "q": "Is Pakistan safe for international travelers?",
        "a": "Safety conditions vary by region and can change. Check your government travel advisory for the specific destinations and route, discuss local conditions with the operator, and check whether your insurance remains valid."
      },
      {
        "q": "How is altitude sickness managed on high-altitude treks?",
        "a": "Ask for the proposed ascent profile, acclimatization days, symptom-monitoring approach and descent plan. Altitude illness can affect fit travelers too; prompt descent and medical assessment may be necessary when symptoms develop."
      },
      {
        "q": "What happens during a medical emergency or evacuation?",
        "a": "Ask for the actual emergency communication methods, medical resources, evacuation decision process, rescue arrangements and cost responsibilities. Helicopter rescue and immediate evacuation cannot be guaranteed in remote areas."
      },
      {
        "q": "What insurance do I need?",
        "a": "Choose insurance that explicitly covers your planned activity, maximum altitude, emergency medical treatment and evacuation or rescue where relevant. Standard travel insurance may exclude mountaineering and high-altitude trekking."
      },
      {
        "q": "What qualifications and experience do your guides have?",
        "a": "Request the names and experience of guides assigned to your departure, along with any applicable training, language capabilities and emergency-response qualifications. Do not assume every trip has the same personnel."
      },
      {
        "q": "What if I become unwell or cannot finish the trek?",
        "a": "Ask in advance who will accompany you, what transport or evacuation options exist, whether the group continues, and which extra costs are yours. Decisions should prioritize health and conditions over reaching the destination."
      }
    ]
  },
  {
    "title": "Fitness, difficulty & preparation",
    "key": "fitness",
    "questions": [
      {
        "q": "How fit must I be for K2 Base Camp or similar treks?",
        "a": "High-altitude treks may involve repeated long walking days on uneven or glacial terrain. Review the actual itinerary, elevations and daily walking hours, and discuss appropriate conditioning and medical considerations with a qualified professional."
      },
      {
        "q": "Can beginners join trekking trips in Pakistan?",
        "a": "Some valley tours and shorter hikes may suit first-time travelers, while remote high-altitude treks and technical climbs may not. Match the itinerary to your ability, health, preparation and guide recommendations."
      },
      {
        "q": "Do I need mountaineering experience for expeditions?",
        "a": "Technical requirements differ substantially between peaks and routes. Ask for specific prerequisites for rope work, glacier travel, high-altitude exposure and equipment before considering an expedition."
      },
      {
        "q": "What clothing and equipment should I pack?",
        "a": "Packing lists vary by season, destination and accommodation. Typical items include appropriate layers, weather protection, sturdy footwear and personal essentials. Request an itinerary-specific list and check what equipment is supplied."
      },
      {
        "q": "Can I rent trekking or climbing equipment locally?",
        "a": "Availability, condition, sizing and rental prices must be confirmed for your specific departure. For safety-critical equipment, ask what inspections and standards apply and what you should bring yourself."
      }
    ]
  },
  {
    "title": "Accommodation, meals & logistics",
    "key": "logistics",
    "questions": [
      {
        "q": "Where does the trip start, and are airport transfers included?",
        "a": "Meeting points differ by itinerary. Confirm the starting city, arrival date, pickup arrangements, domestic connections and airport transfer inclusions in the written trip proposal."
      },
      {
        "q": "Will I stay in hotels, guesthouses or tents?",
        "a": "It depends on the route. Valley tours often use lodging, while remote treks may involve camping. Ask for room or tent sharing details, toilet and washing arrangements, and realistic standards at each stop."
      },
      {
        "q": "Can dietary preferences be accommodated?",
        "a": "Tell the operator about dietary needs before booking. Options may be limited on remote routes, and no particular meal arrangement should be assumed without written confirmation."
      },
      {
        "q": "Are porters included, and what is the baggage allowance?",
        "a": "Porter support and maximum permitted bag weight are itinerary-specific. Confirm the allowance, luggage restrictions, extra charges and whether you must carry a separate daypack."
      },
      {
        "q": "Is there phone service, Wi-Fi or electricity on the trek?",
        "a": "Connectivity and charging may be unreliable or unavailable in remote mountain areas. Plan for periods without communication; ask what equipment and contact arrangements the trip uses."
      },
      {
        "q": "What is the best time for trekking, climbing and cultural tours?",
        "a": "It depends on route altitude, weather and purpose. Many high-mountain routes are planned for warmer months, while spring blossom and autumn foliage attract valley visitors. Confirm the seasonal window of your chosen itinerary."
      }
    ]
  },
  {
    "title": "Private trips, solo travel & customization",
    "key": "custom",
    "questions": [
      {
        "q": "Can I travel solo or join a group departure?",
        "a": "Ask whether a confirmed group departure exists for the trip and date you want. Private arrangements may be possible at a different price, subject to logistics and availability."
      },
      {
        "q": "Can women travel solo or join mixed groups?",
        "a": "Ask about guide and group composition, accommodation privacy, local customs and safety arrangements for the exact itinerary. No trip should be represented as risk-free."
      },
      {
        "q": "Can you design a trip for couples, families or photographers?",
        "a": "Use Plan Your Trip to share your preferred destinations, travel dates, group size, comfort preferences, photography stops and available time. The operator can then discuss whether a suitable itinerary can be arranged."
      }
    ]
  }
];


export default function FAQExperience({overrides={}}:{overrides?:Record<string,{visible?:boolean;title?:string;questions?:{q:string;a:string}[]}>}) {
 const groups=useMemo(()=>[...originalGroups.filter(g=>overrides[g.key]?.visible!==false).map(g=>({...g,title:overrides[g.key]?.title??g.title,questions:overrides[g.key]?.questions??g.questions})),...Object.entries(overrides).flatMap(([key,p])=>!originalGroups.some(g=>g.key===key)&&p.visible!==false&&p.title&&p.questions?[{key,title:p.title,questions:p.questions}]:[])],[overrides]);
 const total=groups.reduce((sum,g)=>sum+g.questions.length,0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [expanded, setExpanded] = useState<string | null>(null);
  const shown = useMemo(() => {
    const query = search.trim().toLowerCase();
    return groups.filter(g => category === "all" || category === g.key).map(g => ({
      ...g,
      questions: g.questions.filter(item => !query || (item.q + " " + item.a).toLowerCase().includes(query)),
    })).filter(g => g.questions.length > 0);
  }, [search, category,groups]);
  const count = shown.reduce((sum,g) => sum + g.questions.length, 0);
  return <div className={styles.shell}>
    <div className={styles.finder}>
      <label className={styles.searchLabel} htmlFor="faq-search"><Search size={20} aria-hidden="true"/><input id="faq-search" type="search" autoComplete="off" value={search} onChange={event => { setSearch(event.target.value); setExpanded(null); }} placeholder="Search visas, refunds, altitude, insurance..." />{search && <button type="button" onClick={() => { setSearch(""); setExpanded(null); }} aria-label="Clear search"><X size={18}/></button>}</label>
      <div className={styles.chips} role="group" aria-label="Filter FAQs by category">
        <button type="button" onClick={() => { setCategory("all"); setExpanded(null); }} aria-pressed={category === "all"} className={category === "all" ? styles.chipActive : styles.chip}>All Questions</button>
        {groups.map(group => <button type="button" key={group.key} aria-pressed={category === group.key} onClick={() => { setCategory(group.key); setExpanded(null); }} className={category === group.key ? styles.chipActive : styles.chip}>{group.title}</button>)}
      </div>
      <p className={styles.count} aria-live="polite">Showing {count} of {total} essential questions</p>
    </div>
    {shown.length ? <div className={styles.groups}>
      {shown.map((group,index) => <section className={styles.group} aria-labelledby={"faq-group-"+group.key} key={group.key}>
        <div className={styles.groupIntro}><span className={styles.number}>{String(index+1).padStart(2,"0")}</span><div><h2 id={"faq-group-"+group.key}>{group.title}</h2><p>{group.questions.length} questions</p></div></div>
        <div className={styles.questionList}>
          {group.questions.map((entry,i) => {
            const id = group.key + "-" + i;
            const open = expanded === id;
            return <div className={styles.question} key={id}>
              <h3><button type="button" className={styles.questionTrigger} aria-expanded={open} aria-controls={"faq-answer-" + id} onClick={() => setExpanded(open ? null : id)}><span>{entry.q}</span><ChevronDown size={19} className={open ? styles.rotated : styles.arrow} aria-hidden="true"/></button></h3>
              <div id={"faq-answer-"+id} hidden={!open} className={styles.answer}><p>{entry.a}</p></div>
            </div>;
          })}
        </div>
      </section>)}
    </div> : <div className={styles.noResults}><BadgeHelp size={34}/><h2>No matching questions</h2><p>Try a shorter search or browse all FAQ categories.</p><button type="button" onClick={() => { setSearch(""); setCategory("all"); }}>Show all questions</button></div>}
    <div className={styles.infoNote}><BookOpen size={18} aria-hidden="true"/><p>Information here is general planning guidance. Visa rules, access restrictions, safety advice, insurance terms and company booking conditions should be reconfirmed before travel.</p></div>
  </div>;
}
