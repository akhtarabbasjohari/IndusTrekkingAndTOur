
export type EditorialArticle = {
 title:string;
 text:string;
 source:string;
 url:string;
};

export type EditorialCategory = {
 eyebrow:string;
 title:string;
 accent:string;
 articles:EditorialArticle[];
};

export const categoryEditorial:Record<string,EditorialCategory> =
{
  "trekking": {
    "eyebrow": "UNDERSTANDING THE MOUNTAINS",
    "title": "Beyond the trail.",
    "accent": "A living landscape.",
    "articles": [
      {
        "title": "Mountains as water reserves",
        "text": "Snow and glacier melt contribute to the Indus River system, connecting the high mountain environment with communities far downstream. Hydrological research on Biafo Glacier demonstrates why the Karakoram is important not only for exploration but also for regional water resources.",
        "source": "Annals of Glaciology",
        "url": "https://www.cambridge.org/core/journals/annals-of-glaciology/article/hydrological-investigations-at-biafo-glacier-karakoram-range-himalaya-an-important-source-of-water-for-the-indus-river/43D233BB5EDCA3000431DBF28EC083E2"
      },
      {
        "title": "A landscape that never stands still",
        "text": "Karakoram glaciers do not all behave in the same way. Scientific research documents glaciers that periodically accelerate and advance, a phenomenon known as surging. These contrasting behaviours make northern Pakistan an important region for understanding mountain ice dynamics.",
        "source": "Scientific Reports",
        "url": "https://www.nature.com/articles/s41598-017-15473-8"
      },
      {
        "title": "Reading mountains from space",
        "text": "Researchers use historical maps, satellite imagery and measurements of glacier movement to reconstruct changes across the Karakoram. These records provide perspectives that cannot be obtained from a single visit or photograph.",
        "source": "Journal of Geomorphology research",
        "url": "https://www.sciencedirect.com/science/article/pii/S0169555X19304842"
      }
    ]
  },
  "expeditions": {
    "eyebrow": "THE HUMAN STORY OF MOUNTAINEERING",
    "title": "Beyond the summit.",
    "accent": "A shared heritage.",
    "articles": [
      {
        "title": "Pakistan's mountaineering pioneers",
        "text": "The American Alpine Journal records the successful 1976 Payu expedition, including Pakistani climbers Bashir Ahmed, Manzoor Hussain and Nazir Ahmed Sabir. Their achievement forms part of Pakistan's own mountaineering heritage and deserves recognition alongside international expedition history.",
        "source": "American Alpine Journal - Payu, Karakoram",
        "url": "https://publications.americanalpineclub.org/articles/12197704200/Payu-Karakoram"
      },
      {
        "title": "An evolving national climbing community",
        "text": "The Alpine Club of Pakistan maintains records of expeditions organised over several decades. These records reveal the development of Pakistani mountaineering institutions, national teams and international partnerships.",
        "source": "Alpine Club of Pakistan expedition archive",
        "url": "https://alpineclub.pk/?page_id=2"
      },
      {
        "title": "The people behind exploration",
        "text": "Historical expedition accounts record the participation of substantial teams of Balti porters and mountain workers. Their contribution is an essential part of understanding the history of exploration in the Karakoram, rather than viewing expeditions solely through summit achievements.",
        "source": "American Alpine Journal expedition history",
        "url": "https://publications.americanalpineclub.org/articles/12197704200/Payu-Karakoram"
      }
    ]
  },
  "climbing": {
    "eyebrow": "THE CULTURE OF VERTICAL EXPLORATION",
    "title": "More than climbing.",
    "accent": "A mountain philosophy.",
    "articles": [
      {
        "title": "Respecting climbing traditions",
        "text": "The UIAA recognises that climbing takes place within different local traditions. Decisions about permanent equipment and modifications to rock should respect established local ethics and the character of the climbing environment.",
        "source": "UIAA Mountain Ethics Declaration",
        "url": "https://www.theuiaa.org/mountain-ethic-declaration/"
      },
      {
        "title": "Responsibility beyond the wall",
        "text": "International mountaineering ethics extend beyond the individual ascent. The UIAA declaration includes environmental responsibility and consideration for communities whose lives and livelihoods are connected to mountain activities.",
        "source": "UIAA Declaration",
        "url": "https://www.theuiaa.org/uiaa-declaration/"
      },
      {
        "title": "Preserving climbing knowledge",
        "text": "Published expedition journals preserve observations, photographs and personal accounts of mountain exploration. They provide a historical record of different climbing philosophies, allowing future generations to understand how the sport has developed.",
        "source": "American Alpine Journal - The Trango Towers in Review",
        "url": "https://publications.americanalpineclub.org/articles/12200008700"
      }
    ]
  },
  "journeys": {
    "eyebrow": "UNDERSTANDING PAKISTAN",
    "title": "Beyond sightseeing.",
    "accent": "A living heritage.",
    "articles": [
      {
        "title": "Culture is more than architecture",
        "text": "UNESCO describes living heritage through knowledge, creative expression and practices carried across generations. In Pakistan, artisans, musicians, families and other community members sustain traditions through craftsmanship, performance, oral knowledge and everyday life.",
        "source": "UNESCO Pakistan - Living Heritage",
        "url": "https://www.unesco.org/en/articles/pakistans-living-heritage-sustaining-communities-livelihoods-nature-and-peace"
      },
      {
        "title": "The sound of cultural memory",
        "text": "Pakistan's intangible heritage includes the Boreendo, also known as Bhorindo, a traditional folk musical instrument. Its associated melodies and knowledge illustrate how cultural heritage can survive through sound, artistic practice and the transfer of skills.",
        "source": "UNESCO Intangible Cultural Heritage - Pakistan",
        "url": "https://ich.unesco.org/en/state/pakistan-PK"
      },
      {
        "title": "Conservation as a living process",
        "text": "Heritage conservation can connect historic buildings with contemporary community needs. Conservation programmes in northern Pakistan illustrate an approach that considers traditional settlements, local construction knowledge and the continued use of historic spaces.",
        "source": "Aga Khan Development Network",
        "url": "https://the.akdn/en/conservation-and-development-in-gilgit-baltistan-pakistan"
      }
    ]
  }
};

export const adventureEditorial:Record<string,EditorialArticle> =
{
  "k2-base-camp-trek": {
    "title": "The changing world of Baltoro",
    "text": "Baltoro Glacier is an important subject of scientific research. A study examining its surface between 2016 and 2020 investigated the seasonal development of lakes formed on the glacier. These features demonstrate that a glacier is an active system in which ice, rock debris and meltwater interact. The landscape is constantly evolving rather than remaining a permanent, unchanging field of ice.",
    "source": "Frontiers in Earth Science - Baltoro glacier lake research",
    "url": "https://www.frontiersin.org/journals/earth-science/articles/10.3389/feart.2021.725394/full"
  },
  "k2-gondogoro-la-trek": {
    "title": "Understanding the movement of mountain ice",
    "text": "Research published in The Cryosphere in 2024 examined glacier movement, melting and drainage across Baltoro using satellite observations collected between 2016 and 2022. The work illustrates how modern earth observation can reveal processes that are difficult to measure directly in remote mountain landscapes. The Karakoram is consequently a landscape of scientific interest as well as adventure.",
    "source": "The Cryosphere - Velocity variations and hydrological drainage",
    "url": "https://tc.copernicus.org/articles/18/1085/2024/tc-18-1085-2024.html"
  },
  "snow-lake-hispar-la-trek": {
    "title": "A historical landscape of exploration",
    "text": "An account published in Nature in 1892 documented Martin Conway's journey across the Hispar and Biafo glacier system. The historical record provides a glimpse into nineteenth-century geographical exploration and the gradual development of published knowledge about the interior Karakoram. Modern visitors encounter a landscape that has inspired scientific and geographical inquiry for generations.",
    "source": "Nature - The Mustakh Exploration, 1892",
    "url": "https://www.nature.com/articles/046464b0"
  },
  "patundas-trek": {
    "title": "Different glaciers, different characteristics",
    "text": "A scientific study of Karakoram glaciers identified Passu as an example of a glacier with relatively clean ice compared with the extensive debris-covered surfaces found elsewhere in the Hunza region. These differences are important to glaciologists because surface characteristics influence how mountain ice interacts with its environment.",
    "source": "Scientific Reports - Karakoram glacier characteristics",
    "url": "https://www.nature.com/articles/s41598-017-15473-8"
  },
  "nanga-parbat-base-camp-trek": {
    "title": "A window into the Earth's crust",
    "text": "Nanga Parbat is of exceptional interest to geologists studying the exposure of rocks that were once buried deep within the continental crust. Research into the massif combines mineral dating and thermal modelling to investigate its geological development. The surrounding mountains therefore preserve evidence of processes operating over immense geological timescales.",
    "source": "Science Advances - Nanga Parbat geological research",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9355356/"
  },
  "k2-expedition": {
    "title": "The history behind the name K2",
    "text": "The name K2 originated in nineteenth-century geographical surveying. Historical Himalayan Journal records describe how Thomas Montgomerie used numbered K designations for Karakoram summits during observations from Kashmir in 1856. A later proposal to name K2 after Godwin-Austen was not officially adopted. The familiar survey designation survived and became internationally recognised.",
    "source": "Himalayan Journal - Himalayan Notes",
    "url": "https://himalayanclub.org/hj/1/15/himalayan-notes/"
  },
  "nanga-parbat-expedition": {
    "title": "A mountain at the centre of geological debate",
    "text": "Scientists studying the Nanga Parbat massif have investigated the relationship between tectonic deformation and erosion. Recent research combines ground-based positioning measurements with satellite radar observations to examine this dynamic region. The mountain provides a remarkable natural setting for understanding how continental mountain belts develop.",
    "source": "Journal of Geophysical Research - Solid Earth",
    "url": "https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025JB032286"
  },
  "great-trango-tower": {
    "title": "Climbing as an international creative pursuit",
    "text": "The American Alpine Journal preserves an account of the 1999 Russian expedition to Great Trango Tower. The team included a high-altitude cameraman, demonstrating the importance of visual documentation alongside climbing itself. Such expedition records allow international audiences to experience the human story behind otherwise inaccessible mountain environments.",
    "source": "American Alpine Journal - The Russian Way",
    "url": "https://publications.americanalpineclub.org/articles/12200010800"
  },
  "latok-ogre-peaks": {
    "title": "The human meaning of mountain partnership",
    "text": "Chris Bonington's published account of the Ogre expedition describes the assistance of expedition companions and local porters during the difficult return from the mountain in 1977. The historical experience illustrates the importance of solidarity and shared responsibility, giving the mountain significance beyond the achievement of reaching a summit.",
    "source": "American Alpine Journal - The Ogre",
    "url": "https://publications.americanalpineclub.org/articles/12197841200/The-Ogre"
  },
  "hunza-valley-tour": {
    "title": "Heritage that supports community life",
    "text": "The restoration of Baltit Fort became the starting point for broader conservation efforts in Hunza. The Aga Khan Historic Cities Programme subsequently addressed the preservation of the historic settlement below the fort. Its work illustrates how protecting traditional buildings and existing village environments can support cultural identity while responding to contemporary community needs.",
    "source": "Aga Khan Historic Cities Programme",
    "url": "https://the.akdn/en/resources-media/resources/publications/aga-khan-historic-cities-programme-conservation-and-development-hunza-and-baltistan"
  },
  "skardu-valley-tour": {
    "title": "Preserving traditional construction knowledge",
    "text": "Conservation of Shigar Fort contributed to renewed awareness of traditional building methods and the revival of local crafts. This broader approach treats architecture as a living source of practical knowledge rather than simply an object from the past. It helps explain the continuing importance of Baltistan's architectural heritage to local communities.",
    "source": "Aga Khan Development Network - Cultural Development",
    "url": "https://the.akdn/en/conservation-and-development-in-gilgit-baltistan-pakistan"
  },
  "deosai-national-park-tour": {
    "title": "Conservation measured over generations",
    "text": "Scientific research on Deosai documented annual monitoring of its brown bear population between 1993 and 2006. The study examined how conservation management and community participation could contribute to protecting the species. This historical research demonstrates the importance of long-term observation rather than judging conservation success through individual wildlife encounters.",
    "source": "Biological Conservation - Pragmatic management and Deosai",
    "url": "https://www.sciencedirect.com/science/article/pii/S0006320708002206"
  },
  "kalash-valley-cultural-tour": {
    "title": "Language as cultural memory",
    "text": "The Kalasha language belongs to the northwestern Indo-Aryan linguistic group and has historical connections with neighbouring Khowar. Linguistic documentation has preserved traditional expressions and texts that contribute to understanding the cultural history of Chitral. Language is therefore an important part of living heritage, carrying meanings that cannot always be conveyed through photographs or translation alone.",
    "source": "Encyclopaedia Iranica - Languages of Chitral",
    "url": "https://www.iranicaonline.org/articles/chitral-ii-languages/"
  }
};
