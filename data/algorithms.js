/**
 * Version 3 — Algorithms Library (`data/algorithms.js`).
 *
 * Handwritten-notes style, 1st/2nd-year-student-friendly breakdowns of real-world
 * product algorithms: numbered Phases -> visual Flow -> simple Key Terms ->
 * How the company grew -> Why it matters for Indian students -> Primary Sources.
 *
 * Every source URL is an official engineering blog, documentation guide, or peer-reviewed
 * paper checked on 2026-12-27. Explanations are 100% original student summaries.
 */

export const ALGORITHMS = [
  {
    id: "google-search",
    product: "Google Search",
    company: "Google",
    category: "Search & Information Retrieval",
    difficulty: "Beginner",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    tagline: "How Google turns billions of messy web pages into ranked answers in under a second.",
    coreAlgorithms: ["Crawling", "Inverted Indexing", "PageRank", "RankBrain", "BERT"],
    flowSummary: ["Crawl web links", "Build inverted index", "Understand query intent", "Rank candidates", "Filter spam & serve"],
    phases: [
      {
        phase: 1,
        title: "Crawling — Discovering Pages",
        what: "Automated programs called crawlers (Googlebot) start from known URLs, fetch the page HTML, read its outbound links, and queue new URLs to visit later.",
        simpleAnalogy: "Think of a librarian walking from book to book and copying down every footnote pointing to another book.",
        steps: [
          "Pick URLs from sitemaps and previously seen links (crawl queue).",
          "Respect site rules (`robots.txt`) and crawl politely so servers do not crash.",
          "Render JavaScript when needed so modern web apps are readable.",
        ],
      },
      {
        phase: 2,
        title: "Indexing — Organizing the Library",
        what: "Instead of scanning every page when you search, Google flips the data into an Inverted Index: each word points to the list of pages containing it, plus positions and headings.",
        simpleAnalogy: "Just like the index at the back of your textbook tells you 'Binary Search -> pages 42, 118' instead of reading the whole book.",
        steps: [
          "Strip noise (duplicate boilerplate) and tokenize text into searchable terms.",
          "Store word locations, page title, headings, language, and freshness signals.",
          "Detect near-duplicate pages and pick one canonical URL.",
        ],
      },
      {
        phase: 3,
        title: "Understanding Your Query (BERT & Synonyms)",
        what: "Early search matched exact keywords. Modern models like BERT read words in both directions so small words like 'to', 'for', or 'without' change meaning accurately.",
        simpleAnalogy: "'visa to India' and 'visa for US students' share words, yet BERT understands the direction completely changes what you want.",
        steps: [
          "Fix spelling mistakes and map synonyms ('laptop RAM' ≈ 'computer memory').",
          "Use Transformer encoders (BERT) to interpret context across the full sentence.",
          "Classify intent: fact lookup, local map, news, tutorial, or shopping.",
        ],
      },
      {
        phase: 4,
        title: "Ranking — PageRank & Multi-Signal Scoring",
        what: "When millions of pages match, Google scores them using link authority (originally PageRank), relevance, page quality, usability, and location freshness.",
        simpleAnalogy: "In PageRank, a link from an IIT research page or official docs counts as a stronger 'vote' than links from 50 random spam blogs.",
        steps: [
          "Retrieve a fast shortlist from the inverted index.",
          "Score authority (link graph inspired by PageRank), topical match, and helpfulness.",
          "Apply machine-learned re-ranking (e.g., RankBrain) and demote spammy pages.",
        ],
      },
    ],
    keyTerms: [
      { term: "Crawler (Googlebot)", def: "Automated software that follows hyperlinks across the web to discover new and updated pages." },
      { term: "Inverted Index", def: "A giant lookup dictionary mapping every word to the exact list of documents where it appears." },
      { term: "PageRank", def: "Link-analysis idea where a page earns importance when other important pages link to it." },
      { term: "BERT", def: "Bidirectional Transformer language model that understands word context using both left and right neighbors." },
      { term: "Canonical URL", def: "The single 'main' version of a page kept when multiple duplicate URLs exist." },
    ],
    howCompanyGrew:
      "In the late 1990s, older portals ranked pages mostly by counting repeated keywords — easy for spammers to game. Using link structure (PageRank) delivered dramatically cleaner answers fast. That trust brought repeat daily users, which powered Google's search-ads business and funded Android, YouTube, Maps, and Cloud.",
    whyItMattersForStudents:
      "Inverted indexes, graph algorithms (PageRank is essentially matrix/random-walk math from 1st-year linear algebra), and BERT/Transformers show up in system design interviews, RAG search engines, and AI Engineer roles.",
    miniProjectIdea:
      "Build a tiny Python search engine over 50 college PDFs/notes using an inverted index + TF-IDF ranking (under 100 lines of code).",
    relatedRoadmapIds: ["ai-engineer", "backend", "system-design"],
    relatedConceptIds: ["hybrid-search", "reranking", "transformers-attention", "vector-search"],
    sources: [
      { label: "Google Search — How Search Works", url: "https://www.google.com/search/howsearchworks/" },
      { label: "Google Search Central Blog", url: "https://developers.google.com/search/blog" },
    ],
  },
  {
    id: "spotify-recommendations",
    product: "Spotify",
    company: "Spotify",
    category: "Recommendations & Personalization",
    difficulty: "Beginner",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    tagline: "How Discover Weekly blends listening habits, lyrics/articles, and raw audio into one playlist.",
    coreAlgorithms: ["Collaborative Filtering", "Content-Based Filtering", "NLP", "Audio CNNs", "Data Triangulation"],
    flowSummary: ["Track listening matrix", "Compare taste twins", "Read web text (NLP)", "Analyze raw audio", "Triangulate & serve 30 songs"],
    phases: [
      {
        phase: 1,
        title: "Collaborative Filtering — 'People Like You'",
        what: "Spotify builds a giant grid of users vs. songs (plays, saves, playlist additions, skips). If your playlist overlaps heavily with another student's playlist, songs only they played get recommended to you.",
        simpleAnalogy: "If you and your hostel friend share 8 out of 10 favorite Arijit Singh songs, you will probably like their 9th and 10th picks too.",
        steps: [
          "Collect implicit signals: full plays, repeats, likes, playlist adds, and early skips.",
          "Compress the sparse user–song matrix into vector embeddings (matrix factorization).",
          "Find nearby users and songs using cosine/dot-product similarity.",
        ],
      },
      {
        phase: 2,
        title: "NLP — Reading How Humans Describe Music",
        what: "Spotify's NLP systems scan public music blogs, reviews, news articles, and playlist titles to learn descriptive words ('chill lo-fi', 'gym workout', 'rainy night') attached to each artist or track.",
        simpleAnalogy: "Instead of only knowing genre labels, Spotify learns the 'vibe words' listeners actually write online.",
        steps: [
          "Extract adjectives, moods, and cultural descriptors around artist and song names.",
          "Weight terms that co-occur frequently (similar to TF-IDF / word vectors).",
          "Connect unfamiliar artists who share similar descriptions.",
        ],
      },
      {
        phase: 3,
        title: "Audio Analysis — Solving the Cold-Start Problem",
        what: "Brand-new indie tracks have zero plays and zero blog mentions. Content-based audio models inspect the sound waveform/spectrogram directly for tempo, key, loudness, energy, and danceability.",
        simpleAnalogy: "Even before anyone reviews a song, listening to the first 30 seconds tells you if it sounds like soft acoustic guitar or heavy EDM.",
        steps: [
          "Convert raw audio into time–frequency spectrograms.",
          "Estimate BPM, rhythm, loudness, brightness, and musical key.",
          "Place new tracks near older songs that sound alike.",
        ],
      },
      {
        phase: 4,
        title: "Data Triangulation — Building Discover Weekly",
        what: "No single method is perfect alone. Spotify blends Collaborative Filtering + NLP + Audio Analysis ('triangulation') to pick ~30 fresh songs each Monday — balancing familiar comfort with new discoveries.",
        simpleAnalogy: "Three friends voting together: one knows your playlists, one reads music reviews, and one plays by ear.",
        steps: [
          "Intersect candidate songs across all three recommendation models.",
          "Exclude tracks you already streamed heavily so the playlist feels fresh.",
          "Rank final 30 tracks and monitor Monday save/skip feedback to improve next week.",
        ],
      },
    ],
    keyTerms: [
      { term: "Collaborative Filtering", def: "Recommending items based on overlapping behavior patterns between similar users." },
      { term: "Content-Based Filtering", def: "Recommending items that share intrinsic attributes (sound, tempo, text tags) with items you liked." },
      { term: "Cold-Start Problem", def: "When a brand-new user or brand-new song has no past interaction data yet." },
      { term: "Data Triangulation", def: "Combining multiple independent signal types (behavior + text + audio) so one model's blind spot is covered by another." },
      { term: "Implicit Feedback", def: "Actions like skips, repeats, or finishes that show preference without asking for star ratings." },
    ],
    howCompanyGrew:
      "Every music app can license a similar song catalog. Spotify's moat became personalization — Discover Weekly (launched in 2015) turned a massive catalog into a weekly habit where users felt understood, lowering subscription churn and powering organic sharing (like Spotify Wrapped).",
    whyItMattersForStudents:
      "Hybrid recommendation (triangulating behavior + text + media features) is one of the highest-impact ML project patterns — far stronger on a student resume than a bare movie-CSV notebook.",
    miniProjectIdea:
      "Build a small hybrid music/book recommender in Python combining cosine similarity over descriptions (content-based) with user–item overlap (collaborative filtering).",
    relatedRoadmapIds: ["ml-engineer", "data-scientist", "ai-engineer"],
    relatedConceptIds: ["embeddings", "vector-search", "nlp-basics", "supervised-vs-unsupervised"],
    sources: [
      { label: "Spotify Engineering Blog", url: "https://engineering.atspotify.com/" },
      { label: "Spotify Engineering — Discover Weekly Launch Notes", url: "https://engineering.atspotify.com/2015/11/what-made-discover-weekly-one-of-our-most-successful-feature-launched-to-date/" },
    ],
  },
  {
    id: "instagram-feed-reels",
    product: "Instagram",
    company: "Meta (Instagram)",
    category: "Social Feeds & Ranking",
    difficulty: "Beginner",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    tagline: "Why Instagram uses separate ranking pipelines for Feed, Stories, Explore, and Reels.",
    coreAlgorithms: ["Candidate Retrieval", "Action Prediction", "Multi-Signal Ranking", "Diversity & Integrity Filtering"],
    flowSummary: ["Gather eligible posts", "Collect signals", "Predict likely actions", "Apply weighted score", "Ensure variety & safety"],
    phases: [
      {
        phase: 1,
        title: "Not One Algorithm — Separate Pipelines per Surface",
        what: "Instagram openly explains that it does not run a single global algorithm. People use Stories to keep up with close friends, Feed for mixed updates, and Reels/Explore for entertainment discovery — so each surface optimizes different signals.",
        simpleAnalogy: "A college notice board, a close-friends WhatsApp group, and a campus fest stage each follow different rules.",
        steps: [
          "Stories prioritize viewing history, replies, and relationship closeness.",
          "Feed balances people you follow with recommended accounts you might enjoy.",
          "Explore & Reels widen the pool to unconnected creators worldwide.",
        ],
      },
      {
        phase: 2,
        title: "Collecting Signals (Activity, Post & Creator)",
        what: "For every candidate post, the ranker gathers context clues across four groups: post metadata (audio, caption, popularity), creator history, your recent activity, and your interaction history with that creator.",
        simpleAnalogy: "Deciding whether to hand you a flyer depends on the flyer topic, how fast others kept it, who printed it, and whether you read their last 3 flyers.",
        steps: [
          "Track watch completion, replays, saves, shares via DM, comments, and likes.",
          "Record negative signals: fast swipes, 'Not Interested', hides, and mutes.",
          "Compute recency and media format preferences (carousel vs. video).",
        ],
      },
      {
        phase: 3,
        title: "Predicting Actions with ML Models",
        what: "Instead of ranking purely by total likes, prediction models estimate probabilities for YOUR specific next action: probability you will watch to the end, share to a friend, comment, or tap the audio page.",
        simpleAnalogy: "A cricket reel with 1M likes means little if you always scroll past cricket in 0.5 seconds.",
        steps: [
          "Estimate P(watch), P(like), P(comment), P(save), and P(share) per user–post pair.",
          "Combine probabilities using weighted scoring tuned per product surface.",
          "Give newer Reels early test distribution to measure initial retention.",
        ],
      },
      {
        phase: 4,
        title: "Re-Ranking, Diversity & Safety Checks",
        what: "Even high-scoring candidates get filtered so your screen doesn't show 10 posts from one account or violate community integrity guidelines.",
        simpleAnalogy: "A DJ mixes different tempos and artists instead of repeating the exact same chorus back-to-back.",
        steps: [
          "Deduplicate and spread out consecutive posts from the same creator.",
          "Filter out policy-violating, watermarked, or low-originality content.",
          "Serve the final ordered batch with low latency as you scroll.",
        ],
      },
    ],
    keyTerms: [
      { term: "Multi-Task Prediction", def: "One ranking pipeline estimating multiple action probabilities (watch, save, share, skip) simultaneously." },
      { term: "Negative Signal", def: "Actions like rapid scroll-away, hide, or mute that push similar content down." },
      { term: "Candidate Pool", def: "The narrowed set of hundreds or thousands of eligible posts scored in real time." },
      { term: "Surface Optimization", def: "Tuning separate ranking goals for Stories vs. Feed vs. Reels based on user intent." },
    ],
    howCompanyGrew:
      "By shifting from a reverse-chronological timeline to intent-aware ranking and short-form Reels discovery, Instagram kept users discovering creators even outside their friend circle — turning passive photo browsing into high-retention creator distribution.",
    whyItMattersForStudents:
      "This teaches a crucial real-world ML lesson: business goals determine the ranking formula. Defining the right label (watch completion vs. raw click/like) matters more than swapping model architectures.",
    miniProjectIdea:
      "Design a mock Feed Ranker in Python on 200 synthetic posts using tunable weights for P(like), P(save), P(share), recency decay, and creator diversity capping.",
    relatedRoadmapIds: ["ml-engineer", "data-scientist", "product-manager"],
    relatedConceptIds: ["feature-engineering-leakage", "supervised-vs-unsupervised", "latency-throughput"],
    sources: [
      { label: "Instagram Ranking Explained (Official)", url: "https://about.instagram.com/blog/announcements/instagram-ranking-explained" },
      { label: "Engineering at Meta Tech Blog", url: "https://engineering.fb.com/" },
    ],
  },
  {
    id: "snapchat-spotlight-lens",
    product: "Snapchat",
    company: "Snap Inc.",
    category: "Computer Vision & AR Systems",
    difficulty: "Intermediate",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    tagline: "How real-time AR Lenses track faces at mobile frame rates alongside ephemeral social graphs.",
    coreAlgorithms: ["Face Landmark Detection", "3D Mesh Tracking", "On-Device ML Quantization", "Ephemeral Messaging Graph"],
    flowSummary: ["Capture camera frame", "Detect face & landmarks", "Fit 3D head mesh", "Composite AR lens effect", "Deliver at 30–60 FPS"],
    phases: [
      {
        phase: 1,
        title: "Real-Time Camera Pipeline (On-Device)",
        what: "Sending video frames to the cloud for AR filters would add noticeable lag. Snapchat runs compact computer-vision models directly on your phone's CPU/GPU/NPU so masks stick to your face with minimal delay.",
        simpleAnalogy: "Like drawing on a clear sheet right over the mirror instead of mailing your photo to an artist and waiting for it back.",
        steps: [
          "Grab live camera frame buffers at 30–60 frames per second.",
          "Resize and normalize frames on the mobile GPU for low-power inference.",
          "Keep per-frame inference within a tiny ~16–33 millisecond budget.",
        ],
      },
      {
        phase: 2,
        title: "Facial Landmark & 3D Pose Tracking",
        what: "A lightweight neural detector locates the face bounding box first, then a tracking model tracks dozens of 2D/3D keypoints around eyes, eyebrows, nose bridge, jawline, and lips frame by frame.",
        simpleAnalogy: "Instead of re-scanning the entire photo every millisecond, once you spot where the eyes and chin are, you only check how far they shifted.",
        steps: [
          "Run fast face detection when no face is locked yet.",
          "Switch to cheaper landmark tracking + temporal smoothing to prevent jitter.",
          "Estimate 3D pitch, yaw, and roll so glasses or hats rotate realistically.",
        ],
      },
      {
        phase: 3,
        title: "AR Rendering & Lighting Composition",
        what: "Once the 3D head mesh matches your pose and expression (blink, smile, open mouth), Lens Studio shaders warp textures, attach physics objects, and match ambient lighting in real time.",
        simpleAnalogy: "Putting a digital costume onto an invisible moving mannequin aligned with your face.",
        steps: [
          "Bind 3D assets or shader warps to facial anchor coordinates.",
          "Detect expression triggers (mouth open, eyebrow raise) for interactive effects.",
          "Blend shadows and skin smoothing cleanly onto the camera feed.",
        ],
      },
      {
        phase: 4,
        title: "Social Graph & Spotlight Delivery",
        what: "On the messaging side, Snapchat models close-friend interactions (Snap frequency, streaks, groups) and ephemerality; for Spotlight, recommendation ranking evaluates completion, replays, and creator safety.",
        simpleAnalogy: "Fast private postcards for your closest friends, plus a curated talent stage for short vertical videos.",
        steps: [
          "Deliver private snaps over low-latency encrypted pipelines designed for short TTL.",
          "Rank Spotlight clips using watch-through, shares, and originality signals.",
          "Keep on-device AR execution separate from server-side discovery ranking.",
        ],
      },
    ],
    keyTerms: [
      { term: "Facial Landmarks", def: "Specific anchor coordinates (eye corners, nose tip, lip edges) used to align AR overlays." },
      { term: "On-Device Inference", def: "Running a compressed AI model locally on a phone chip instead of calling a remote cloud server." },
      { term: "Frame Budget", def: "Maximum allowed processing time per camera frame (e.g., ~16.7 ms for 60 FPS)." },
      { term: "Temporal Smoothing", def: "Blending consecutive frame predictions so AR filters do not jitter or flicker." },
    ],
    howCompanyGrew:
      "Snapchat differentiated early by making the camera the home screen and turning computer vision into playful everyday communication (Lenses + Streaks) — growing heavily among college and teen cohorts who shared funny snaps organically.",
    whyItMattersForStudents:
      "AR Lenses show that AI engineering is not just giant cloud LLMs. Optimizing tiny vision models (quantization, pruning, frame-rate budgets) is a huge career niche across mobile, robotics, and wearables.",
    miniProjectIdea:
      "Use Python + OpenCV + MediaPipe Face Mesh on your webcam to place simple 2D sunglasses aligned dynamically to your eye landmarks in real time.",
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "frontend"],
    relatedConceptIds: ["computer-vision-basics", "latency-throughput", "neural-networks"],
    sources: [
      { label: "Snap Engineering", url: "https://eng.snap.com/" },
      { label: "Lens Studio Official Platform", url: "https://lensstudio.com/" },
    ],
  },
  {
    id: "uber-matching-dispatch",
    product: "Uber",
    company: "Uber",
    category: "Geospatial & Optimization",
    difficulty: "Intermediate",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    tagline: "How Uber indexes Earth with hexagons (H3), predicts ETAs, and matches drivers globally.",
    coreAlgorithms: ["H3 Hexagonal Grid", "Shortest-Path Routing & ETA", "Batched Matching", "Dynamic Surge Pricing"],
    flowSummary: ["GPS pings into H3 hexes", "Filter nearby drivers", "Compute real road ETA", "Batch-match riders & drivers", "Balance supply/demand"],
    phases: [
      {
        phase: 1,
        title: "H3 — Dividing Cities into Hexagons",
        what: "Checking exact road distance to every driver in a city is far too slow. Uber created H3, an open-source hierarchical grid of hexagons over the globe so finding neighbors becomes an instant integer-ID lookup.",
        simpleAnalogy: "Honeycomb tiles beat square chessboards because every neighboring tile's center is the exact same distance away — no awkward long diagonal corners!",
        steps: [
          "Convert rider and driver latitude/longitude pings into H3 hexagon cell IDs.",
          "Look up nearby cells (k-ring neighbors) in microseconds.",
          "Switch grid resolutions dynamically (bigger cells for city stats, smaller for pickup zones).",
        ],
      },
      {
        phase: 2,
        title: "Road-Network Routing & ML ETA Prediction",
        what: "Straight-line distance lies in real traffic (one-ways, flyovers, monsoon jams). Uber runs fast graph routing on road segments, then layers ML correction models trained on historical & live GPS speeds.",
        simpleAnalogy: "Two points across a railway line look 200 m apart on a map, yet take 15 minutes via the nearest bridge.",
        steps: [
          "Build directed road graphs weighted by live segment travel speeds.",
          "Compute initial route ETA using optimized shortest-path search.",
          "Apply ML adjustments for turn delays, weather, pickup curbs, and time of day.",
        ],
      },
      {
        phase: 3,
        title: "Batched Matching — Smarter Than Greedy",
        what: "Always assigning the closest driver immediately can create worse wait times overall. Uber briefly collects pending ride requests in a short window and solves a joint assignment to reduce TOTAL city-wide wait time.",
        simpleAnalogy: "If Rider A is 2 min from Driver 1 and 3 min from Driver 2, while Rider B is 10 min from Driver 2 — giving Driver 1 to Rider B saves everyone time.",
        steps: [
          "Collect unmatched riders and nearby free drivers in a few-second batch window.",
          "Build a cost matrix of pickup ETAs across rider–driver pairs.",
          "Run global bipartite optimization to minimize overall wait time & deadhead driving.",
        ],
      },
      {
        phase: 4,
        title: "Dynamic Surge Pricing",
        what: "When requests inside a cluster of H3 hexagons sharply outpace available drivers, pricing signals temporarily adjust so supply moves toward high-demand areas and urgent riders can still find a cab.",
        simpleAnalogy: "Like festival-evening demand management — price signals attempt to rebalance drivers toward crowded pickup zones.",
        steps: [
          "Aggregate live demand vs. open driver supply per H3 hexagon zone.",
          "Smooth noisy spikes across neighboring cells so prices don't jump wildly block-to-block.",
          "Update quotes transparently before ride confirmation.",
        ],
      },
    ],
    keyTerms: [
      { term: "H3 Spatial Index", def: "Uber's open-source hexagonal global grid system for fast spatial lookups and regional aggregation." },
      { term: "Bipartite Matching", def: "Pairing two separate groups (riders and drivers) to optimize total system cost instead of one pair at a time." },
      { term: "Deadhead Distance", def: "Empty driving time/distance a driver travels just to reach the next pickup point." },
      { term: "Directed Graph", def: "Road network represented as nodes (intersections) and one-way/two-way weighted edges (roads)." },
    ],
    howCompanyGrew:
      "By turning messy city supply-and-demand into reliable ETA promises and instant tap-to-ride matching, Uber unlocked global network effects: more riders attracted more drivers, which lowered pickup times and attracted even more riders.",
    whyItMattersForStudents:
      "Every DSA class teaches graphs, hash maps, and greedy vs. optimal matching — Uber proves those exact fundamentals drive real-world engineering at scale. Plus H3 is open source and fun to visualize in Python!",
    miniProjectIdea:
      "Install Python `h3`, plot your college town divided into hexagons, and compare greedy nearest-driver assignment vs. optimal assignment (`scipy.optimize.linear_sum_assignment`).",
    relatedRoadmapIds: ["backend", "system-design", "data-engineer", "ml-engineer"],
    relatedConceptIds: ["dsa-for-ai", "system-design-basics", "latency-throughput", "time-series-basics"],
    sources: [
      { label: "Uber Engineering Blog — H3", url: "https://www.uber.com/blog/h3/" },
      { label: "H3 Open-Source Geospatial Index Docs", url: "https://h3geo.org/" },
    ],
  },
  {
    id: "zomato-swiggy-delivery",
    product: "Zomato / Swiggy",
    company: "Zomato & Swiggy (India)",
    category: "Hyperlocal Logistics & ML",
    difficulty: "Beginner",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    tagline: "How India's food-delivery platforms estimate prep times, batch orders, and predict live ETAs.",
    coreAlgorithms: ["Hyperlocal Search", "Kitchen Prep-Time Prediction", "Multi-Order Batching", "Probabilistic ETA"],
    flowSummary: ["Rank local restaurants", "Predict kitchen prep time", "Estimate rider travel", "Batch nearby orders", "Update live ETA"],
    phases: [
      {
        phase: 1,
        title: "Hyperlocal Search & Cart Ranking",
        what: "Unlike global e-commerce, food only travels a few kilometers before getting cold. Search ranks dishes/restaurants by distance, user craving history, time of day (breakfast vs. midnight biryani), ratings, and current kitchen load.",
        simpleAnalogy: "A 5-star biryani place 12 km away in peak Bangalore traffic ranks below a great 4.4-star spot 2 km away that can actually deliver hot.",
        steps: [
          "Filter serviceable restaurants within delivery radius.",
          "Combine query relevance (typo-tolerant dish search) with past order preferences.",
          "Factor in real-time kitchen availability and estimated delivery fee/time.",
        ],
      },
      {
        phase: 2,
        title: "Predicting Food Prep Time (Before & After Order)",
        what: "Total delivery time = Kitchen Prep Time + Rider Pickup + Last-Mile Drop. Swiggy Bytes documents predicting prep time right at the cart page using item count, dish type, restaurant history, and real-time kitchen congestion.",
        simpleAnalogy: "A single masala dosa cooks in 5 minutes; a 10-item family dinner during Sunday 8 PM rush takes 35 minutes.",
        steps: [
          "Extract order features: number of items, veg/bread/curry mix, peak-hour load.",
          "Train ML regressors on historical 'order accepted -> food marked ready' gaps.",
          "Continuously adjust using restaurant readiness signals and rider wait logs.",
        ],
      },
      {
        phase: 3,
        title: "Fleet Dispatch & Multi-Order Batching",
        what: "If two students in the same hostel lane order from restaurants 300 m apart, one delivery partner can carry both — lowering cost and keeping idle wait times low, while guarding against cold-food delays.",
        simpleAnalogy: "Just like a smart auto-pool that only combines riders actually heading down the same road.",
        steps: [
          "Wait briefly to find compatible orders going along similar vectors.",
          "Dispatch rider so arrival lines up close to 'food ready' time (not 15 min too early).",
          "Enforce strict extra-delay caps so order #1 isn't delayed unreasonably.",
        ],
      },
      {
        phase: 4,
        title: "Deep Probabilistic Live ETA Tracking",
        what: "Instead of showing one fragile guess, Swiggy's engineering team described modeling regional ETA distributions so estimates remain consistent across checkout, live map tracking, and monsoon/traffic spikes.",
        simpleAnalogy: "Predicting a realistic range ('26–32 min') and narrowing it smoothly beats promising '18 min' and jumping wildly to '42 min'.",
        steps: [
          "Combine live rider GPS pings with road-segment speeds and signal stops.",
          "Blend expected remaining prep + pickup handoff + drop walk time.",
          "Monitor ETA error metrics carefully (both under-promises and late surprises hurt trust).",
        ],
      },
    ],
    keyTerms: [
      { term: "Prep-Time (KPT)", def: "Kitchen Preparation Time — minutes from order confirmation until the restaurant hands off the packed bag." },
      { term: "Order Batching", def: "Assigning two or more compatible orders along a similar route to one delivery partner." },
      { term: "First-Mile vs. Last-Mile", def: "First-mile: rider traveling to the restaurant. Last-mile: restaurant to your doorstep/hostel gate." },
      { term: "Probabilistic ETA", def: "Predicting a distribution of likely delivery times rather than one rigid point estimate." },
    ],
    howCompanyGrew:
      "In India, trust in accurate ETAs and low delivery fees turned occasional weekend treats into daily habits — unlocking massive order density that also enabled quick-commerce extensions (like Blinkit and Instamart) on the same hyperlocal instinct.",
    whyItMattersForStudents:
      "Indian engineering blogs like Swiggy Bytes show production ML directly tied to everyday Indian city realities (rain, hostel gates, festival peaks, dense traffic) — awesome material for Indian campus & off-campus interviews.",
    miniProjectIdea:
      "Create a small CSV of sample order features (distance, items, hour, rain flag) and compare a simple formula vs. Gradient Boosting (`scikit-learn`) for predicting delivery ETA error.",
    relatedRoadmapIds: ["data-scientist", "ml-engineer", "backend", "system-design"],
    relatedConceptIds: ["feature-engineering-leakage", "time-series-basics", "supervised-vs-unsupervised"],
    sources: [
      { label: "Swiggy Bytes — Predicting Food Delivery Time at Cart", url: "https://bytes.swiggy.com/predicting-food-delivery-time-at-cart-1048dba5e703" },
      { label: "Swiggy Bytes — Where is My Order? (Part I)", url: "https://medium.com/swiggy-bytes/where-is-my-order-part-i-3a2155ff35ce" },
      { label: "Swiggy Bytes — Deep Probabilistic Delivery ETA", url: "https://medium.com/swiggy-bytes/solving-regional-consistency-of-delivery-eta-with-a-deep-probabilistic-framework-0b5ae7976e3c" },
    ],
  },
  {
    id: "youtube-recommendations",
    product: "YouTube",
    company: "Google (YouTube)",
    category: "Recommendations & Personalization",
    difficulty: "Intermediate",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    tagline: "The classic two-stage architecture (Candidate Generation + Ranking) from YouTube's RecSys paper.",
    coreAlgorithms: ["Two-Stage Funnel", "Candidate Generation DNN", "Ranking DNN", "Watch-Time Weighting"],
    flowSummary: ["Millions of videos", "Stage 1: Narrow to ~hundreds", "Stage 2: Score richly", "Mix fresh & diverse picks", "Serve home feed"],
    phases: [
      {
        phase: 1,
        title: "Why a Two-Stage Funnel Is Essential",
        what: "Running a heavy, feature-rich neural network on every single YouTube video for every user reload is impossible. YouTube splits the job: a super-fast filter narrows millions down to hundreds, then a smarter ranker sorts those hundreds.",
        simpleAnalogy: "Hiring managers don't run 3-hour interviews with 10,000 applicants — first a quick shortlist narrows to 20, then deep interviews pick the top 3.",
        steps: [
          "Stage 1 (Candidate Generation): fast approximate nearest-neighbor retrieval.",
          "Stage 2 (Ranking): rich scoring using dozens of interaction & video features.",
          "Stage 3 (Re-ranking): diversity, freshness, and satisfaction guardrails.",
        ],
      },
      {
        phase: 2,
        title: "Stage 1 — Candidate Generation",
        what: "Treats recommendation as predicting 'which video out of millions will this user watch next?' using embedded watch history, search tokens, language/region, and video age.",
        simpleAnalogy: "Creating one numeric 'taste fingerprint' vector for you and pulling the closest video vectors from a library.",
        steps: [
          "Average embeddings of your recent watched videos + search queries.",
          "Feed user context (including video age so new uploads surface fairly).",
          "Retrieve top ~hundreds of nearest videos via fast vector/dot-product lookup.",
        ],
      },
      {
        phase: 3,
        title: "Stage 2 — Ranking by Expected Watch Time (Not Just Clicks)",
        what: "Optimizing clicks alone rewards misleading clickbait thumbnails. In Covington et al. (2016), YouTube trained the ranker with expected watch-time weighting alongside fine-grained context (channel history, upload recency, thumbnail/device features).",
        simpleAnalogy: "A 15-minute Python tutorial you actually finish beats a flashy 2-minute clickbait clip you close after 8 seconds.",
        steps: [
          "Feed rich cross-features (how often you watched this channel before, last click time).",
          "Weight positive training examples by watch duration (later systems also add satisfaction surveys).",
          "Produce the final top-N slate tailored for home feed or 'Up Next'.",
        ],
      },
      {
        phase: 4,
        title: "Freshness, Exploration & 'Example Age'",
        what: "Without freshness cues, models keep pushing old viral videos forever. Injecting upload age lets fresh news, exam solutions, and new creators compete honestly.",
        simpleAnalogy: "A good librarian puts today's newspaper at the front desk instead of burying it behind a 2018 bestseller.",
        steps: [
          "Include 'example age' during training and set it to 0 at serving time for freshness.",
          "Explore small fractions of novel creators to gather fresh feedback.",
          "Prevent repetitive loops of near-identical thumbnails.",
        ],
      },
    ],
    keyTerms: [
      { term: "Candidate Generation", def: "Fast first stage narrowing millions of items down to a few hundred plausible picks." },
      { term: "Two-Tower / Vector Lookup", def: "Mapping users and items into the same vector space so nearest-neighbor search runs in milliseconds." },
      { term: "Expected Watch Time", def: "Predicting how long a viewer will stay engaged rather than raw click probability alone." },
      { term: "Clickbait Bias", def: "The trap where optimizing clicks pushes sensational titles that leave users disappointed." },
    ],
    howCompanyGrew:
      "YouTube's home feed moved people from 'search one video and leave' to continuous personalized learning and entertainment — driving billions of hours of viewing and turning educational creators (including thousands of Indian coding/GATE/JEE channels) into massive communities.",
    whyItMattersForStudents:
      "Covington et al. (2016) is arguably the most famous industry ML system-design paper ever written. Knowing the Retrieve -> Rank -> Re-rank pattern helps in BOTH recommender roles and modern RAG systems.",
    miniProjectIdea:
      "Implement a tiny 2-stage recommender on a sample course/video dataset: Stage 1 pulls top-20 via embedding cosine similarity; Stage 2 re-ranks by watch-ratio + recency.",
    relatedRoadmapIds: ["ml-engineer", "ai-engineer", "system-design"],
    relatedConceptIds: ["embeddings", "vector-search", "reranking", "neural-networks"],
    sources: [
      { label: "Google Research — Deep Neural Networks for YouTube Recommendations (2016)", url: "https://research.google/pubs/deep-neural-networks-for-youtube-recommendations/" },
      { label: "Direct Paper PDF (Covington et al., ACM RecSys 2016)", url: "https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/45530.pdf" },
    ],
  },
  {
    id: "chatgpt-llms",
    product: "ChatGPT / LLMs",
    company: "OpenAI & LLM Research",
    category: "Generative AI & Transformers",
    difficulty: "Beginner",
    reviewStatus: "verified",
    lastCheckedDate: "2026-12-27",
    tagline: "From raw text tokens to self-attention, pre-training, RLHF alignment, and token-by-token replies.",
    coreAlgorithms: ["Tokenization (BPE)", "Embeddings", "Transformer Self-Attention", "Next-Token Pre-training", "SFT & RLHF"],
    flowSummary: ["Split into tokens", "Map to embeddings", "Self-attention context", "Predict next token", "Align with SFT/RLHF"],
    phases: [
      {
        phase: 1,
        title: "Tokenization & Embeddings — Turning Words into Numbers",
        what: "LLMs cannot read letters like humans. A tokenizer (such as Byte-Pair Encoding) splits text into chunks called tokens, then converts each token ID into a dense vector (embedding) capturing meaning.",
        simpleAnalogy: "Like breaking 'unbelievable' into reusable LEGO bricks ('un', 'believ', 'able') and assigning each brick coordinates on a meaning map.",
        steps: [
          "Split prompt into sub-word tokens (note: non-English scripts often take more tokens).",
          "Look up a learned embedding vector + positional signal for every token.",
          "Pack tokens into the model's context window.",
        ],
      },
      {
        phase: 2,
        title: "Transformer Self-Attention — Reading Relationships",
        what: "Introduced in 'Attention Is All You Need' (2017), self-attention lets every token look at earlier tokens in parallel and weigh which words matter most for understanding the current word.",
        simpleAnalogy: "In 'The student closed the laptop because IT was overheating', attention links 'IT' strongly to 'laptop', not 'student'.",
        steps: [
          "Project each token into Query (Q), Key (K), and Value (V) vectors.",
          "Compute similarity scores (Q·Kᵀ), apply softmax weights, and sum Values.",
          "Stack dozens of attention + feed-forward layers so concepts build abstractly.",
        ],
      },
      {
        phase: 3,
        title: "Pre-Training vs. Post-Training (SFT & RLHF)",
        what: "Pre-training teaches the base model language, code, and world patterns by predicting the next token across vast text. Post-training (Supervised Fine-Tuning + RLHF, popularized in InstructGPT) turns a raw autocomplete engine into a helpful, safer assistant.",
        simpleAnalogy: "Pre-training is reading thousands of library books; SFT/RLHF is coaching that knowledgeable reader on how to answer students politely and directly.",
        steps: [
          "Pre-training: predict token t+1 across massive text & code corpora.",
          "SFT: fine-tune on high-quality human-written prompt/answer pairs.",
          "RLHF: train a reward model from human preference rankings and optimize responses.",
        ],
      },
      {
        phase: 4,
        title: "Inference & Sampling — Generating One Token at a Time",
        what: "When you press Send, the model outputs a probability distribution over the whole vocabulary for the next token, samples one token (controlled by temperature / top-p), appends it, and repeats — reusing KV-cache for speed.",
        simpleAnalogy: "Writing a sentence word by word while keeping your notes open (KV-cache) so you don't re-read the entire notebook from page 1 for every word.",
        steps: [
          "Run prefill pass on the user prompt and cache Key/Value matrices.",
          "Decode one new token at a time using temperature/top-p sampling.",
          "Stop when an end-of-sequence token or max length is reached.",
        ],
      },
    ],
    keyTerms: [
      { term: "Token", def: "A word or sub-word chunk processed by an LLM (roughly 3–4 English characters on average)." },
      { term: "Self-Attention", def: "Mechanism allowing each token to weigh the importance of other tokens in the same prompt." },
      { term: "RLHF", def: "Reinforcement Learning from Human Feedback — aligning models to prefer helpful, safe answers." },
      { term: "Hallucination", def: "When next-token probability generates a confident-sounding sentence that is factually false." },
      { term: "KV-Cache", def: "Memory optimization reusing previously computed attention Keys/Values during fast generation." },
    ],
    howCompanyGrew:
      "Combining massive Transformer scaling with instruction alignment (InstructGPT -> ChatGPT in Nov 2022) turned specialist research models into a simple chat box anyone could use — driving one of the fastest consumer and developer adoption waves in tech history.",
    whyItMattersForStudents:
      "Knowing how tokens, context windows, attention, and RLHF actually work stops you from treating AI like magic — and equips you to build reliable RAG apps, evaluate outputs honestly, and pass modern AI interviews.",
    miniProjectIdea:
      "Inspect how a tokenizer splits English vs. Hindi/Telugu/Tamil sentences in Python (`tiktoken`), then measure token counts and prompt cost trade-offs.",
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "ai-agents"],
    relatedConceptIds: ["llm", "tokens", "transformers-attention", "rl-and-rlhf", "rag"],
    sources: [
      { label: "Attention Is All You Need (arXiv:1706.03762)", url: "https://arxiv.org/abs/1706.03762" },
      { label: "OpenAI — Aligning Language Models (InstructGPT)", url: "https://openai.com/index/aligning-language-models-to-follow-instructions/" },
      { label: "InstructGPT Paper (arXiv:2203.02155)", url: "https://arxiv.org/abs/2203.02155" },
    ],
  },
];

export const ALGORITHM_CATEGORIES = [
  "Search & Information Retrieval",
  "Recommendations & Personalization",
  "Social Feeds & Ranking",
  "Computer Vision & AR Systems",
  "Geospatial & Optimization",
  "Hyperlocal Logistics & ML",
  "Generative AI & Transformers",
];
