/**
 * Version 3 — Vision Journeys (`data/visions.js`).
 *
 * Long-form, balanced, educational founder & company vision stories following the
 * exact 6-chapter arc for 1st/2nd-year Indian students:
 *   1. Early life & starting point
 *   2. How the vision was formed
 *   3. Key milestones & struggles
 *   4. How the vision evolved over time
 *   5. Current vision & future plans
 *   6. Lessons students can learn
 *
 * Dates and milestones checked against official bios / Nobel / CHM / Wikipedia (2026-12-27).
 * Zero invented quotes or unverified claims.
 */

export const VISION_JOURNEYS = [
  {
    id: "elon-musk",
    person: "Elon Musk",
    companies: "Zip2 • PayPal • SpaceX • Tesla • xAI",
    domain: "Space, EVs & AI",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    headline: "Using first-principles physics to tackle multi-industry problems — from rockets to EVs.",
    summary:
      "Born in Pretoria, South Africa, Elon Musk moved to Canada and the U.S. for university, built early web companies (Zip2, X.com/PayPal), and risked his exit capital on capital-intensive hardware bets — SpaceX and Tesla — that most investors considered nearly impossible.",
    chapters: [
      {
        heading: "1. Early Life & Starting Point",
        body: "Musk taught himself basic programming as a child, left South Africa at 17 to study in Canada, and transferred to the University of Pennsylvania (earning bachelor's degrees in economics and physics). He briefly enrolled in a PhD program in energy physics at Stanford in 1995 before dropping out after two days to build internet software.",
      },
      {
        heading: "2. How the Vision Was Formed",
        body: "While reading physics and engineering fundamentals, Musk gravitated toward areas where technology could reshape long-term human trajectory: the internet, sustainable energy, and space access. Rather than copying competitor price sheets, he applied 'first-principles reasoning' — breaking rockets and batteries down to raw material costs and physics limits.",
      },
      {
        heading: "3. Key Milestones & Struggles",
        body: "Founded SpaceX in May 2002 as CEO and Chief Engineer. The first three Falcon 1 rocket launches failed (2006–2008), pushing SpaceX dangerously close to bankruptcy until the fourth launch succeeded in September 2008. At the same time, he had joined Tesla in February 2004 as lead Series A investor and Chairman, then stepped in as CEO in October 2008 during the global financial crisis — struggling through severe cash shortages and manufacturing bottlenecks ('production hell' on the Model 3 years later).",
      },
      {
        heading: "4. How the Vision Evolved Over Time",
        body: "SpaceX shifted from 'build one cheap small rocket' to landing and reusing orbital boosters (Falcon 9) — transforming launch economics — and building Starlink satellite internet to fund larger reusable spacecraft (Starship). Tesla evolved from a niche sports car (Roadster) into mass-market EVs, battery storage, charging infrastructure, and autonomous driving / robotics research.",
      },
      {
        heading: "5. Current Vision & Future Plans",
        body: "Musk's stated long-term themes across his companies center on reusable heavy-lift spaceflight toward Mars (SpaceX/Starship), accelerating sustainable energy and autonomous transport/robotics (Tesla), brain-computer interfaces (Neuralink), and AI research (xAI). Public timelines on complex hardware and autonomy products have frequently slipped behind initial targets, so students should track real delivered milestones separately from announcements.",
      },
      {
        heading: "6. Lessons Students Can Learn",
        body: "Learn fundamentals deeply enough to question 'that's just how it's always done' (first principles). High-conviction engineering problems require surviving repeated failures and execution grit — not just pitch decks. Always pair big ambition with honest reality checks on timelines and trade-offs.",
      },
    ],
    milestones: [
      { year: "1995–1999", event: "Co-founded Zip2 (acquired 1999) and X.com, which merged into PayPal." },
      { year: "2002", event: "Founded SpaceX in May 2002 to lower the cost of reaching space." },
      { year: "2004", event: "Joined Tesla as lead Series A investor and Chairman in February 2004." },
      { year: "2008", event: "Falcon 1 reached orbit on its 4th attempt; Musk became Tesla CEO in October 2008." },
      { year: "2015+", event: "SpaceX pioneered routine orbital booster landings and scaled Starlink; Tesla scaled Model 3/Y." },
    ],
    studentTakeaways: [
      "Break intimidating problems down to basic physics/math constraints before assuming they are impossible.",
      "Execution (manufacturing, debugging, iteration) is often 10× harder than the initial idea.",
      "Separate official shipped milestones from optimistic public timelines when evaluating any tech leader.",
    ],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "system-design"],
    relatedConceptIds: ["cloud-gpus", "building-projects-portfolio"],
    sources: [
      { label: "Tesla Investor Relations — Elon Musk Bio", url: "https://ir.tesla.com/corporate-governance/board-of-directors/elon-musk" },
      { label: "Computer History Museum — Elon Musk", url: "https://www.computerhistory.org/profile/elon-musk/" },
      { label: "Encyclopædia Britannica — Elon Musk", url: "https://www.britannica.com/biography/Elon-Musk" },
    ],
  },
  {
    id: "jensen-huang",
    person: "Jensen Huang",
    companies: "NVIDIA",
    domain: "Hardware & AI Compute",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    headline: "Betting billions on parallel GPU computing (CUDA) a decade before modern deep learning arrived.",
    summary:
      "Co-founder and CEO of NVIDIA, Jensen Huang spent decades turning a 3D gaming graphics company into the parallel-compute backbone powering modern AI, scientific simulation, and data centers.",
    chapters: [
      {
        heading: "1. Early Life & Starting Point",
        body: "Born in Taiwan, Jensen Huang immigrated to the U.S. as a child, studied electrical engineering at Oregon State University, earned a master's degree at Stanford, and worked as a microprocessor designer at LSI Logic and AMD before founding NVIDIA in a Denny's diner in April 1993 alongside Chris Malachowsky and Curtis Priem.",
      },
      {
        heading: "2. How the Vision Was Formed",
        body: "The founders noticed that video games and 3D visualization required processing millions of pixels simultaneously — a task CPUs struggled with because CPUs focus on fast sequential tasks. They envisioned a specialized processor for massively parallel computing.",
      },
      {
        heading: "3. Key Milestones & Struggles",
        body: "NVIDIA's first chip (NV1) nearly bankrupted the company because it used an incompatible geometry standard. Pivoting quickly to industry-standard Direct3D saved the firm. In 1999 NVIDIA introduced the GeForce 256 (widely called the world's first GPU). Then in 2006 came the riskiest bet: launching CUDA, a software platform letting researchers write general-purpose parallel programs on GPUs — which cut short-term profit margins for years while Wall Street doubted its payoff.",
      },
      {
        heading: "4. How the Vision Evolved Over Time",
        body: "When AlexNet (2012) crushed the ImageNet benchmark using NVIDIA GPUs, academic labs suddenly flooded toward CUDA. NVIDIA expanded from gaming cards into full-stack AI infrastructure: specialized data-center GPUs, fast interconnects, cuDNN libraries, and developer ecosystems spanning robotics, biotech, and LLMs.",
      },
      {
        heading: "5. Current Vision & Future Plans",
        body: "NVIDIA positions itself as a full-stack 'accelerated computing' platform combining chips, networking, and software libraries for AI factories, simulation/digital twins, and robotics — while facing growing competition from custom cloud accelerators and open software stacks.",
      },
      {
        heading: "6. Lessons Students Can Learn",
        body: "Hardware alone isn't the moat — developer software (CUDA) won the decade. Making an early bet on a hard foundational skill (parallel computing, systems, C++/CUDA, ML infrastructure) pays off dramatically when an ecosystem wave finally hits.",
      },
    ],
    milestones: [
      { year: "1993", event: "Co-founded NVIDIA on April 5, 1993, with Chris Malachowsky and Curtis Priem." },
      { year: "1999", event: "Launched the GeForce 256 — widely recognized as the first GPU." },
      { year: "2006", event: "Introduced CUDA, unlocking GPUs for scientific & general parallel programming." },
      { year: "2012+", event: "Deep learning explosion (starting with AlexNet) adopted CUDA GPUs globally." },
    ],
    studentTakeaways: [
      "Don't chase only shiny UIs — infrastructure, compilers, and software tooling build long-lasting moats.",
      "Near-death mistakes (like NV1) can be survived if you admit errors early and pivot fast.",
      "Patient bets with real technical merit often look 'wrong' to crowds for years before proving right.",
    ],
    relatedRoadmapIds: ["mlops", "ml-engineer", "computer-science"],
    relatedConceptIds: ["cloud-gpus", "neural-networks", "latency-throughput"],
    sources: [
      { label: "NVIDIA Corporate Timeline", url: "https://www.nvidia.com/en-us/about-nvidia/corporate-timeline/" },
      { label: "Computer History Museum — Jensen Huang", url: "https://www.computerhistory.org/profile/jensen-huang/" },
    ],
  },
  {
    id: "demis-hassabis",
    person: "Demis Hassabis",
    companies: "DeepMind (Google DeepMind)",
    domain: "AI Research & Science",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    headline: "From chess games to solving 50-year-old biology problems with AlphaFold.",
    summary:
      "Combining childhood mastery of games, video-game AI engineering, cognitive neuroscience, and deep reinforcement learning, Demis Hassabis co-founded DeepMind and jointly won the 2024 Nobel Prize in Chemistry for AlphaFold.",
    chapters: [
      {
        heading: "1. Early Life & Starting Point",
        body: "Growing up in London, Hassabis became a chess master as a teenager, skipped ahead to study computer science at Cambridge, and designed game AI (including work at Bullfrog Productions on Theme Park). He later completed a PhD in cognitive neuroscience at UCL studying memory and imagination.",
      },
      {
        heading: "2. How the Vision Was Formed",
        body: "Hassabis saw that games offered clean, measurable testbeds for intelligence, while neuroscience revealed how biological brains generalize across tasks. His stated two-step mission for DeepMind was simple yet enormous: first solve intelligence, then use it to accelerate scientific discovery.",
      },
      {
        heading: "3. Key Milestones & Struggles",
        body: "Co-founded DeepMind in 2010 and joined Google via acquisition in 2014 to secure massive compute resources. DeepMind surprised the AI world with DQN (learning Atari games from pixels), then AlphaGo (defeating champion Lee Sedol in 2016) — a game long thought decades away for computers. Applying AI to messy real-world biology was far harder, requiring years of structural-biology collaboration alongside John Jumper and team.",
      },
      {
        heading: "4. How the Vision Evolved Over Time",
        body: "DeepMind transitioned from proving reinforcement learning on board games to tackling high-impact science: AlphaFold predicted 3D protein structures with breakthrough accuracy (earning Hassabis and John Jumper a share of the 2024 Nobel Prize in Chemistry alongside David Baker) and openly shared predictions for millions of proteins with researchers worldwide.",
      },
      {
        heading: "5. Current Vision & Future Plans",
        body: "Now leading Google DeepMind, Hassabis focuses on combining reasoning, multimodal foundation models (Gemini), and scientific AI tools spanning materials, weather forecasting, and drug discovery — emphasizing careful safety evaluation alongside rapid research.",
      },
      {
        heading: "6. Lessons Students Can Learn",
        body: "Interdisciplinary knowledge (CS + math + neuroscience/biology) creates breakthroughs that narrow specialists miss. Use small, testable playgrounds (like games or toy datasets) to verify ideas before aiming at massive real-world problems.",
      },
    ],
    milestones: [
      { year: "2010", event: "Co-founded DeepMind in London." },
      { year: "2014", event: "DeepMind acquired by Google for long-term AI research scale." },
      { year: "2016", event: "AlphaGo defeated 18-time world champion Lee Sedol 4–1." },
      { year: "2020–2021", event: "AlphaFold 2 transformed protein structure prediction; database opened to science." },
      { year: "2024", event: "Awarded Nobel Prize in Chemistry (jointly with John Jumper & David Baker)." },
    ],
    studentTakeaways: [
      "Pair AI skills with one real scientific or domain interest (healthcare, climate, finance, agriculture).",
      "Measure progress with honest benchmarks before scaling up.",
      "Deep curiosity across two fields creates rare career advantages.",
    ],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    relatedConceptIds: ["rl-and-rlhf", "research-paper", "benchmarks-leaderboards"],
    sources: [
      { label: "Nobel Prize 2024 — Chemistry Summary", url: "https://www.nobelprize.org/prizes/chemistry/2024/summary/" },
      { label: "Nobel Prize — Demis Hassabis Facts", url: "https://www.nobelprize.org/prizes/chemistry/2024/hassabis/facts/" },
      { label: "Google DeepMind — AlphaFold Nobel Announcement", url: "https://deepmind.google/discover/blog/demis-hassabis-john-jumper-awarded-nobel-prize-in-chemistry/" },
    ],
  },
  {
    id: "larry-page-sergey-brin",
    person: "Larry Page & Sergey Brin",
    companies: "Google / Alphabet",
    domain: "Search & Information Access",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    headline: "How a Stanford PhD research idea ('BackRub') organized the entire public web.",
    summary:
      "Meeting as Stanford computer science PhD students in 1995, Larry Page and Sergey Brin turned a mathematical insight about academic citations into PageRank, Google Search, and Alphabet.",
    chapters: [
      {
        heading: "1. Early Life & Starting Point",
        body: "Both grew up around computer science and math professors — Page at Michigan State and Brin at the University of Maryland. They met at Stanford in 1995 as PhD candidates exploring data mining on the rapidly growing, messy early web.",
      },
      {
        heading: "2. How the Vision Was Formed",
        body: "In academic research, the importance of a paper is reflected by how many other respected papers cite it. Page wondered: what if web hyperlinks worked the same way? Together they built 'BackRub' (later renamed Google, a play on 'googol') to measure link authority across the web.",
      },
      {
        heading: "3. Key Milestones & Struggles",
        body: "Running BackRub consumed huge chunks of Stanford's bandwidth and storage on improvised racks of cheap PCs. Early web portals passed on buying PageRank because they wanted users to stay on portal homepages rather than leave quickly for good answers. Page and Brin incorporated Google in September 1998 in a friend's garage after securing an early check from Andy Bechtolsheim, then hired experienced executives to scale engineering and ads.",
      },
      {
        heading: "4. How the Vision Evolved Over Time",
        body: "From simple text search, Google broadened its mission to 'organize the world's information and make it universally accessible and useful' — expanding into Gmail, Maps, Android, Chrome, YouTube, cloud computing, and foundational AI research (including the 2017 Transformer paper).",
      },
      {
        heading: "5. Current Vision & Future Plans",
        body: "Under parent company Alphabet (created in 2015), Page and Brin stepped back from day-to-day CEO/President roles in 2019 (with Sundar Pichai leading Alphabet & Google), remaining major board stakeholders while Alphabet invests heavily in AI search, Gemini, cloud infrastructure, and Waymo autonomous vehicles.",
      },
      {
        heading: "6. Lessons Students Can Learn",
        body: "A great college project or research paper can become a global product when it solves a real pain point 10× cleaner than existing clutter. Notice the power of cross-domain ideas (citation graphs applied to web pages).",
      },
    ],
    milestones: [
      { year: "1996", event: "Built BackRub research crawler & PageRank at Stanford." },
      { year: "1998", event: "Incorporated Google in September 1998." },
      { year: "2004", event: "Google went public (IPO) and launched Gmail." },
      { year: "2015", event: "Reorganized under parent company Alphabet Inc." },
    ],
    studentTakeaways: [
      "Don't underestimate university projects and data-structures fundamentals — PageRank began as a PhD research project.",
      "Speed and simplicity beat cluttered feature-bloated competitors.",
      "Borrowing a proven concept from one domain (academic citations) to solve another (web ranking) unlocks creativity.",
    ],
    relatedRoadmapIds: ["backend", "system-design", "ai-engineer"],
    relatedConceptIds: ["hybrid-search", "transformers-attention", "research-paper"],
    sources: [
      { label: "Larry Page — Wikipedia", url: "https://en.wikipedia.org/wiki/Larry_Page" },
      { label: "Sergey Brin — Wikipedia", url: "https://en.wikipedia.org/wiki/Sergey_Brin" },
    ],
  },
  {
    id: "sam-altman",
    person: "Sam Altman",
    companies: "Loopt • Y Combinator • OpenAI",
    domain: "Startups & Generative AI",
    region: "Global",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    headline: "From early mobile startup struggles to Y Combinator and bringing AI research to everyday users.",
    summary:
      "After building a location-sharing startup (Loopt) and leading Y Combinator (2014–2019), Sam Altman helped co-found OpenAI in 2015 and oversaw the shift from open research lab to consumer AI products like ChatGPT.",
    chapters: [
      {
        heading: "1. Early Life & Starting Point",
        body: "Growing up in St. Louis, Missouri, Altman learned coding early and attended Stanford to study computer science before leaving in 2005 to join Y Combinator's very first startup batch.",
      },
      {
        heading: "2. How the Vision Was Formed",
        body: "Running Loopt taught him painful lessons about product-market fit and distribution. Later, advising hundreds of startups as YC President convinced him that the biggest future compounding leverage would come from general-purpose artificial intelligence and clean energy.",
      },
      {
        heading: "3. Key Milestones & Struggles",
        body: "Loopt never reached breakout consumer scale despite raising venture funding, eventually getting acquired in 2012. In 2015, Altman co-founded OpenAI alongside researchers and backers to pursue safe AI. Compute costs quickly dwarfed nonprofit donations — pushing OpenAI toward a capped-profit partnership structure with Microsoft, and later triggering intense governance debates including a brief board removal and reinstatement in November 2023.",
      },
      {
        heading: "4. How the Vision Evolved Over Time",
        body: "OpenAI began with broad open research (games, robotics, language). After GPT-2 and GPT-3 demonstrated unexpected scaling behavior, the focus narrowed tightly onto large language models, RLHF alignment (InstructGPT), and developer/consumer products — releasing ChatGPT in late 2022.",
      },
      {
        heading: "5. Current Vision & Future Plans",
        body: "OpenAI publicly describes its mission as ensuring artificial general intelligence (AGI) benefits humanity, balancing frontier reasoning/multimodal models, developer APIs, and ongoing public scrutiny over safety, copyright, compute energy use, and governance.",
      },
      {
        heading: "6. Lessons Students Can Learn",
        body: "Even founders whose first startup falls short gain huge judgment and networks by staying close to builders. Learn to spot technological inflection points early — and understand both the upside and governance responsibility of powerful AI systems.",
      },
    ],
    milestones: [
      { year: "2005", event: "Co-founded Loopt in Y Combinator's inaugural batch." },
      { year: "2014–2019", event: "Served as President of Y Combinator." },
      { year: "2015", event: "Co-founded OpenAI." },
      { year: "2022", event: "OpenAI launched ChatGPT, sparking global mainstream AI adoption." },
    ],
    studentTakeaways: [
      "Your first project doesn't need to be a unicorn — learning speed and builder network compound over time.",
      "Distribution + simple UX (a chat box) can unlock adoption even for complex deep research.",
      "Think critically about AI ethics, governance, and compute sustainability as well as model capability.",
    ],
    relatedRoadmapIds: ["ai-engineer", "ai-agents", "product-manager"],
    relatedConceptIds: ["llm", "rl-and-rlhf", "open-weights-vs-api"],
    sources: [
      { label: "Sam Altman — Wikipedia", url: "https://en.wikipedia.org/wiki/Sam_Altman" },
      { label: "OpenAI — InstructGPT Alignment Post", url: "https://openai.com/index/aligning-language-models-to-follow-instructions/" },
    ],
  },
  {
    id: "deepinder-goyal",
    person: "Deepinder Goyal",
    companies: "Zomato / Eternal • Blinkit",
    domain: "India Consumer Tech & Logistics",
    region: "India",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    headline: "From scanning office cafeteria menus in Delhi to building India's food and quick-commerce giant.",
    summary:
      "An IIT Delhi alumnus working as an analyst at Bain & Company, Deepinder Goyal noticed colleagues queuing every lunch just to view paper menus — turning that simple frustration into Foodiebay (2008), Zomato (2010), and parent group Eternal (including Blinkit).",
    chapters: [
      {
        heading: "1. Early Life & Starting Point",
        body: "Deepinder Goyal graduated from IIT Delhi in Mathematics and Computing and joined Bain & Company in New Delhi as a consultant/analyst. He started the project as an internal side experiment while still working his day job.",
      },
      {
        heading: "2. How the Vision Was Formed",
        body: "Every afternoon, coworkers crowded around a single physical binder of local restaurant menus. Alongside colleague Pankaj Chaddah, Goyal scanned the menus and uploaded them to an internal intranet site — immediately seeing traffic surge and realizing the same pain existed for everyone across Indian cities.",
      },
      {
        heading: "3. Key Milestones & Struggles",
        body: "Launched Foodiebay publicly in July 2008 and rebranded to Zomato in 2010 to avoid trademark conflict with eBay and expand beyond dining reviews. Early growth required scrappy street-level teams physically photographing restaurant menus. Later, entering food delivery (2015) put Zomato into brutal unit-economics competition, requiring tough pivots, scaling logistics reliability, acquiring Uber Eats India (2020), and going public on Indian stock exchanges in 2021.",
      },
      {
        heading: "4. How the Vision Evolved Over Time",
        body: "Zomato moved from 'static restaurant menu directory' -> 'online ordering marketplace & delivery fleet' -> 'multi-business food & quick-commerce ecosystem' (acquiring Blinkit — formerly Grofers — in 2022, reorganized under Eternal Limited).",
      },
      {
        heading: "5. Current Vision & Future Plans",
        body: "Eternal's businesses focus on dense urban Indian logistics across food delivery, B2B kitchen supplies (Hyperpure), quick-commerce dark stores (Blinkit), and going-out/ticketing experiences — competing fiercely on speed, unit economics, and delivery trust.",
      },
      {
        heading: "6. Lessons Students Can Learn",
        body: "Huge Indian startups often start by solving one tiny boring friction right in front of you (a cafeteria menu queue). Real software engineers must pair code with ground truth — understanding local city constraints, customer trust, and profitability.",
      },
    ],
    milestones: [
      { year: "2008", event: "Founded Foodiebay on July 10, 2008, with Pankaj Chaddah." },
      { year: "2010", event: "Rebranded Foodiebay to Zomato." },
      { year: "2015", event: "Launched food delivery operations in India." },
      { year: "2020–2021", event: "Acquired Uber Eats India (2020) and completed Indian IPO (2021)." },
      { year: "2022+", event: "Acquired Blinkit (~$569M all-stock deal) and reorganized under Eternal Limited." },
    ],
    studentTakeaways: [
      "Look at daily campus or hostel bottlenecks — great products often begin as tiny side tools.",
      "Do the unscalable work early (scanning menus, talking to users) before writing fancy ML.",
      "In India, hyperlocal execution and unit economics decide long-term winners.",
    ],
    relatedRoadmapIds: ["data-scientist", "backend", "product-manager"],
    relatedConceptIds: ["system-design-basics", "building-projects-portfolio"],
    sources: [
      { label: "Zomato — Wikipedia", url: "https://en.wikipedia.org/wiki/Zomato" },
      { label: "Blinkit — Wikipedia", url: "https://en.wikipedia.org/wiki/Blinkit" },
    ],
  },
];
