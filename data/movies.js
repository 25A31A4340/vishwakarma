/**
 * Version 3 — Movies & Biographies (`data/movies.js`).
 *
 * Strictly educational, legal guide: Title + Original Short Summary + Key Lessons
 * for Students + Official Reference Link (Wikipedia / IMDb) + Last Verified Date.
 * NEVER links to full movies, torrents, streams, or copyrighted scripts.
 */

export const MOVIES_AND_SERIES = [
  {
    id: "the-social-network",
    title: "The Social Network",
    type: "Movie",
    year: "2010",
    genre: "Tech Startup Drama",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    shortSummary:
      "A dramatized account of how Facebook grew from a Harvard dorm-room site into a global social network — and the legal battles, broken friendships, and scaling pressures that followed its explosive campus launch.",
    lessons: [
      "Shipping a clean product fast matters — campus users adopted a working prototype immediately.",
      "Co-founder agreements, equity clarity, and trust matter early before money and fame amplify small cracks.",
      "Keep in mind the film is dramatized cinema, not a literal courtroom documentary.",
    ],
    whyStudentsShouldWatch:
      "Sharpens how you think about viral product loops, dorm-room MVP shipping, and co-founder ethics.",
    relatedRoadmapIds: ["full-stack", "product-manager", "frontend"],
    sources: [
      { label: "Wikipedia — The Social Network (2010)", url: "https://en.wikipedia.org/wiki/The_Social_Network" },
      { label: "IMDb — The Social Network", url: "https://www.imdb.com/title/tt1285016/" },
    ],
  },
  {
    id: "blackberry",
    title: "BlackBerry",
    type: "Movie",
    year: "2023",
    genre: "Tech History / Hardware",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    shortSummary:
      "A fast-paced dramatization tracing the rise and fall of Research In Motion (BlackBerry) — showing how a small team of brilliant engineers invented the smartphone market, then lost it when touchscreen software ecosystems (iPhone/Android) shifted the rules.",
    lessons: [
      "Great engineering without sales/distribution stalls — and aggressive growth without listening to market shifts kills giants.",
      "Never mock a disruptive new platform (full touchscreens / app stores) just because your current product dominates.",
      "Protect engineering culture and honesty inside teams when pressure climbs.",
    ],
    whyStudentsShouldWatch:
      "One of the clearest warnings on why companies fail to adapt during platform shifts — directly relevant in the AI era.",
    relatedRoadmapIds: ["product-manager", "system-design", "backend"],
    sources: [
      { label: "Wikipedia — BlackBerry (film)", url: "https://en.wikipedia.org/wiki/BlackBerry_(film)" },
      { label: "IMDb — BlackBerry", url: "https://www.imdb.com/title/tt21867434/" },
    ],
  },
  {
    id: "the-imitation-game",
    title: "The Imitation Game",
    type: "Movie",
    year: "2014",
    genre: "Computer Science History",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    shortSummary:
      "Based on the life of mathematician Alan Turing during World War II at Bletchley Park, dramatizing his team's effort to crack the German Enigma cipher by building an electromechanical decryption machine — laying foundations for modern computing.",
    lessons: [
      "When brute-force manual work hits a wall, automate the search space mathematically (algorithmic thinking).",
      "Breakthroughs rarely happen solo — Turing's team collaborated closely under pressure.",
      "Note that Hollywood compresses timelines and exaggerates parts; read Turing's real papers afterward for accurate history.",
    ],
    whyStudentsShouldWatch:
      "Connects 1st-year CS theory (state machines, combinatorics, cryptography) to real human history.",
    relatedRoadmapIds: ["computer-science", "ai-engineer", "python"],
    sources: [
      { label: "Wikipedia — The Imitation Game", url: "https://en.wikipedia.org/wiki/The_Imitation_Game" },
    ],
  },
  {
    id: "hidden-figures",
    title: "Hidden Figures",
    type: "Movie",
    year: "2016",
    genre: "Math, Computing & Grit",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    shortSummary:
      "Based on Margot Lee Shetterly's non-fiction book, following NASA mathematicians Katherine Johnson, Dorothy Vaughan, and Mary Jackson during the Space Race as they overcame segregation while delivering essential orbital calculations and embracing early IBM computers.",
    lessons: [
      "When new tools arrive (Dorothy Vaughan self-teaching Fortran for IBM mainframes), adapt early instead of fearing automation.",
      "Rock-solid math fundamentals create undeniable credibility even in skeptical rooms.",
      "Lift your team up — teaching peers multiplies collective impact.",
    ],
    whyStudentsShouldWatch:
      "Timeless lesson for students watching AI tools reshape jobs: learn the new computing stack before everyone else.",
    relatedRoadmapIds: ["data-scientist", "computer-science", "ml-engineer"],
    sources: [
      { label: "Wikipedia — Hidden Figures", url: "https://en.wikipedia.org/wiki/Hidden_Figures" },
    ],
  },
  {
    id: "alphago-documentary",
    title: "AlphaGo",
    type: "Documentary",
    year: "2017",
    genre: "AI & Deep Learning",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    shortSummary:
      "A documentary following DeepMind's team as their AlphaGo reinforcement-learning system prepares for and plays 18-time world champion Lee Sedol in the ancient board game Go — revealing both the power of AI and deep human emotion around discovery.",
    lessons: [
      "Narrow AI can uncover creative strategies (like the famous Move 37) humans never tried over millennia.",
      "Clean benchmarks and honest evaluation loops drive genuine AI breakthroughs.",
      "Technology should amplify human curiosity and respect domain experts.",
    ],
    whyStudentsShouldWatch:
      "A genuine documentary look inside a landmark AI research milestone — ideal before reading the RL/AlphaGo papers.",
    relatedRoadmapIds: ["ai-engineer", "ml-engineer"],
    sources: [
      { label: "Wikipedia — AlphaGo (film)", url: "https://en.wikipedia.org/wiki/AlphaGo_(film)" },
      { label: "IMDb — AlphaGo", url: "https://www.imdb.com/title/tt6700738/" },
    ],
  },
  {
    id: "rocket-boys",
    title: "Rocket Boys",
    type: "Series",
    year: "2022–2023",
    genre: "Indian Science Biography",
    region: "India",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    shortSummary:
      "A SonyLIV biographical drama inspired by the lives of Indian scientists Homi J. Bhabha and Vikram Sarabhai — portraying their ambition to build India's foundational nuclear and space programs (leading to organizations like BARC and ISRO) under scarce resources.",
    lessons: [
      "Resource constraints don't stop world-class scientific ambition — starting small with deep fundamentals builds institutions.",
      "Nation-scale science depends on mentoring younger engineers and building labs, not just solo brilliance.",
      "Keep creative dramatization separate from historical archives while using the story to spark curiosity.",
    ],
    whyStudentsShouldWatch:
      "Essential India-context inspiration for STEM students wondering how ambitious science gets built from India.",
    relatedRoadmapIds: ["computer-science", "ai-engineer", "data-scientist"],
    sources: [
      { label: "Wikipedia — Rocket Boys (TV series)", url: "https://en.wikipedia.org/wiki/Rocket_Boys_(TV_series)" },
      { label: "IMDb — Rocket Boys", url: "https://www.imdb.com/title/tt17333538/" },
    ],
  },
  {
    id: "silicon-valley",
    title: "Silicon Valley",
    type: "Series",
    year: "2014–2019",
    genre: "Startup Satire Comedy",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    shortSummary:
      "A six-season HBO satire following a shy programmer who discovers a lossless compression algorithm ('Pied Piper') and stumbles through venture capital, hype buzzwords, pivots, acquisitions, and server outages with a quirky team.",
    lessons: [
      "Behind every funny joke lies a real startup pitfall: premature scaling, unclear user UX, hype over substance, and ego clashes.",
      "Algorithms only matter if normal users can understand and adopt the product.",
      "Learn to spot empty tech buzzwords in industry pitches and interviews.",
    ],
    whyStudentsShouldWatch:
      "Entertaining crash course in startup jargon (term sheets, pivots, Weissman-style benchmarks, growth vs. revenue).",
    relatedRoadmapIds: ["full-stack", "backend", "product-manager"],
    sources: [
      { label: "Wikipedia — Silicon Valley (TV series)", url: "https://en.wikipedia.org/wiki/Silicon_Valley_(TV_series)" },
    ],
  },
  {
    id: "the-founder",
    title: "The Founder",
    type: "Movie",
    year: "2016",
    genre: "Business & Systems Scaling",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    shortSummary:
      "Dramatizes how traveling salesman Ray Kroc discovered the McDonald brothers' hyper-efficient burger kitchen system and scaled it into a global franchise real-estate empire — ultimately pushing out the original founders.",
    lessons: [
      "Study process engineering: the 'Speedee Service System' applied assembly-line repeatability to everyday food — much like good software pipelines.",
      "A brilliant invention doesn't automatically win the market; distribution, repeatability, and business-model leverage decide scale.",
      "Read contracts carefully and stay ethically grounded when partnering with ambitious operators.",
    ],
    whyStudentsShouldWatch:
      "Teaches systems efficiency, scalability, and why understanding business models protects engineers.",
    relatedRoadmapIds: ["product-manager", "system-design", "backend"],
    sources: [
      { label: "Wikipedia — The Founder", url: "https://en.wikipedia.org/wiki/The_Founder" },
    ],
  },
  {
    id: "steve-jobs-2015",
    title: "Steve Jobs",
    type: "Movie",
    year: "2015",
    genre: "Product Vision Biography",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    shortSummary:
      "Written by Aaron Sorkin and adapted from Walter Isaacson's biography, this film unfolds backstage right before three landmark launches — Macintosh (1984), NeXT (1988), and iMac (1998) — exploring product obsession, design simplicity, and complicated human relationships.",
    lessons: [
      "End-to-end product polish and clear taste separate tools people love from forgettable spec sheets.",
      "Respect the builders doing the real engineering (like Steve Wozniak) — vision needs craft behind it.",
      "Brutal perfectionism carries real human cost; empathy and clarity build healthier teams.",
    ],
    whyStudentsShouldWatch:
      "Sharpens product taste, presentation storytelling, and balanced awareness of leadership flaws.",
    relatedRoadmapIds: ["frontend", "product-manager", "full-stack"],
    sources: [
      { label: "Wikipedia — Steve Jobs (film)", url: "https://en.wikipedia.org/wiki/Steve_Jobs_(film)" },
    ],
  },
  {
    id: "air",
    title: "Air",
    type: "Movie",
    year: "2023",
    genre: "Strategy & Conviction",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    shortSummary:
      "Set in 1984, dramatizing how Nike's struggling basketball division risked its budget on one rookie player — Michael Jordan — and changed product branding forever by building a line centered around one bold identity instead of spreading bets thinly.",
    lessons: [
      "Focused conviction (betting deeply on one exceptional project) often beats spreading effort across ten mediocre ones.",
      "Know your user's real decision-maker and listen carefully before pitching.",
      "Storytelling turns good engineering or design into an unforgettable brand.",
    ],
    whyStudentsShouldWatch:
      "Great reminder for students choosing 1–2 flagship portfolio projects instead of 12 shallow tutorials.",
    relatedRoadmapIds: ["product-manager", "frontend"],
    sources: [
      { label: "Wikipedia — Air (2023 American film)", url: "https://en.wikipedia.org/wiki/Air_(2023_American_film)" },
    ],
  },
];
