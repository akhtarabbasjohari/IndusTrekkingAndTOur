/**
 * Indus Journal editorial content.
 * Drafts are shown only as clearly-labelled previews on the journal landing page.
 * A story is publicly readable ONLY when status='published', author is a verified
 * real byline, publishedAt is a real ISO date, and sections contain reviewed copy.
 * Never enter invented trip reports, credentials, dates, or claims.
 */
export type JournalCategory = 'Destinations' | 'Trekking' | 'Expeditions' | 'Climbing' | 'Travel Tips' | 'Culture' | 'Seasons';
export type JournalPhoto={src:string;alt:string;caption?:string};
export type JournalVideo={type:'video';provider:'youtube'|'vimeo';id:string;embed:string;url:string;title:string;description:string;caption:string;thumbnail:string;uploadDate:string};
export type JournalBlock=
 | {type:'paragraph'|'heading'|'quote';text:string}
 | ({type:'image'} & JournalPhoto)
 | {type:'gallery';images:JournalPhoto[]}
 | JournalVideo
 | {type:'link';href:string;text:string}
 | {type:'list';items:string[];ordered:boolean}
 | {type:'table';rows:string[][]};
export type JournalSection = { heading: string; paragraphs: string[]; blocks?:JournalBlock[] };
export type JournalStory = {
  slug: string;
  title: string;
  category: JournalCategory;
  excerpt: string;
  destination: string;
  cover: string;
  status: 'draft' | 'published';
  author?: string;
  publishedAt?: string;
  updatedAt?: string;
  sections: JournalSection[];
  sources?: { label: string; url: string }[];
};

export const journalCategories: Array<'All Stories' | JournalCategory> = [
  'All Stories', 'Destinations', 'Trekking', 'Expeditions', 'Climbing', 'Travel Tips', 'Culture', 'Seasons'
];

export const journalStories: JournalStory[] = [
  {
    slug: 'k2-base-camp-journey-guide', title: 'The Journey to K2 Base Camp: What to Know',
    category: 'Trekking', destination: 'Karakoram',
    excerpt: 'A future route guide exploring the Baltoro approach, preparation, trekking conditions and questions to ask before booking.',
    cover: '/images/adventure-types/indus-trekking.jpg', status: 'draft', sections: [
      { heading: 'Understanding the route', paragraphs: ['Explain the approach route, notable landmarks and major walking days using a verified, trip-specific itinerary.'] },
      { heading: 'Before you commit', paragraphs: ['Document expected fitness, acclimatization, relevant permits, camp facilities, insurance requirements and contingency days.'] },
      { heading: 'Planning resources', paragraphs: ['Provide official permit sources and link to the corresponding trekking package after itinerary review.'] }
    ]
  },
  {
    slug: 'hunza-first-time-travel-guide', title: 'A First-Time Traveler’s Guide to Hunza',
    category: 'Destinations', destination: 'Hunza',
    excerpt: 'A destination guide in preparation covering the valleys, seasonal landscapes, cultural highlights and practical planning.',
    cover: '/images/adventure-types/indus-tours.jpg', status: 'draft', sections: [
      { heading: 'Why Hunza', paragraphs: ['Describe confirmed points of interest and travel conditions with location-specific details.'] },
      { heading: 'Making an itinerary', paragraphs: ['Add practical road-access guidance, travel durations and arrival choices after fact-checking.'] }
    ]
  },
  {
    slug: 'skardu-travel-planning-guide', title: 'Planning Your First Journey to Skardu',
    category: 'Destinations', destination: 'Skardu',
    excerpt: 'Travel planning notes on airport arrivals, road contingencies, landscapes and the essentials of a realistic itinerary.',
    cover: '/images/adventure-types/indus-tours.jpg', status: 'draft', sections: [
      { heading: 'Arrival and transport', paragraphs: ['Verify arrival options, seasonal disruptions and local transfer arrangements.'] },
      { heading: 'Beyond the main viewpoints', paragraphs: ['Select genuinely accessible destinations and confirm season, distance and permissions.'] }
    ]
  },
  {
    slug: 'fairy-meadows-trek-guide', title: 'Fairy Meadows: Planning a Mountain Escape',
    category: 'Trekking', destination: 'Nanga Parbat',
    excerpt: 'A practical future guide to reaching Fairy Meadows, trail realities and planning an active mountain stay.',
    cover: '/images/adventure-types/indus-trekking.jpg', status: 'draft', sections: [
      { heading: 'What the journey involves', paragraphs: ['Describe the approach road and walking section clearly, including any transport limitations.'] },
      { heading: 'What to prepare', paragraphs: ['Confirm trail conditions, clothing, accommodation, weather and visitor responsibilities.'] }
    ]
  },
  {
    slug: 'altitude-preparation-for-trekkers', title: 'Getting Ready for High Altitude',
    category: 'Travel Tips', destination: 'Mountain preparation',
    excerpt: 'A forthcoming safety-focused explainer about acclimatization, travel insurance and preparing for mountain conditions.',
    cover: '/images/adventure-types/indus-expeditions.jpg', status: 'draft', sections: [
      { heading: 'Understanding altitude risk', paragraphs: ['Use medical authority sources and avoid presenting generalized guidance as a personal medical assessment.'] },
      { heading: 'Travel and insurance planning', paragraphs: ['Explain questions to check with an insurer and the trip operator before departure.'] }
    ], sources: [{label:'CDC — High-altitude travel',url:'https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html'}]
  },
  {
    slug: 'hunza-spring-blossom-season', title: 'Spring Blossom in Northern Pakistan',
    category: 'Seasons', destination: 'Northern Pakistan',
    excerpt: 'A photographic editorial preview about spring landscapes, seasonal variability and itinerary inspiration.',
    cover: '/images/adventure-types/indus-tours.jpg', status: 'draft', sections: [
      { heading: 'The appeal of spring', paragraphs: ['Introduce photographic locations using original images and actual travel observations.'] },
      { heading: 'Planning around the season', paragraphs: ['Avoid guaranteed bloom dates; explain that weather, altitude and local conditions vary.'] }
    ]
  },
  {
    slug: 'trango-towers-granite-climbing', title: 'Inside the Karakoram’s Granite Kingdom',
    category: 'Climbing', destination: 'Baltoro',
    excerpt: 'An editorial guide in development about technical granite climbing areas and the importance of route-specific expertise.',
    cover: '/images/adventure-types/indus-climbing.jpg', status: 'draft', sections: [
      { heading: 'The granite towers', paragraphs: ['Identify the climbing areas and route history only after verification from climbing publications.'] },
      { heading: 'Climbing preparation', paragraphs: ['Distinguish technical abilities and equipment requirements from general trekking fitness.'] }
    ]
  },
  {
    slug: 'karakoram-expedition-planning', title: 'An Introduction to Karakoram Expedition Planning',
    category: 'Expeditions', destination: 'Karakoram',
    excerpt: 'A forthcoming guide to expedition logistics, permissions, preparation and written service agreements.',
    cover: '/images/adventure-types/indus-expeditions.jpg', status: 'draft', sections: [
      { heading: 'An expedition is a major commitment', paragraphs: ['Describe the planning timeline, physical demands and roles of the climbing team with verified information.'] },
      { heading: 'Clarifying the scope of support', paragraphs: ['Explain what the service agreement includes and excludes, including rescue and insurance responsibilities.'] }
    ]
  },
  {
    slug: 'people-and-culture-of-gilgit-baltistan', title: 'People, Places and Traditions of Gilgit-Baltistan',
    category: 'Culture', destination: 'Gilgit-Baltistan',
    excerpt: 'A future feature highlighting local stories and communities through accurate reporting and consented photography.',
    cover: '/images/adventure-types/indus-tours.jpg', status: 'draft', sections: [
      { heading: 'Listening to local voices', paragraphs: ['Use interviews, attributed statements and consented photographs.'] },
      { heading: 'Responsible travel', paragraphs: ['Present cultural information respectfully and avoid overgeneralizing diverse communities.'] }
    ]
  }
];

export function isPublished(story: JournalStory): boolean {
  return story.status === 'published' && Boolean(story.author?.trim()) &&
    Boolean(story.publishedAt && /^\d{4}-\d{2}-\d{2}$/.test(story.publishedAt)) &&
    story.sections.some(section => section.paragraphs.some(paragraph => paragraph.trim().length > 100));
}
export const publishedJournalStories = journalStories.filter(isPublished);
