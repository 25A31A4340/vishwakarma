/**
 * Version 3 — Deep Slide-Over Drawer Guides (`data/v3DeepGuides.js`).
 *
 * Powers the exact same smooth white slide-over Topic Drawer used in Roadmaps
 * for EVERY clickable element across:
 *   - Algorithms Library (Flow steps, Phase 1–4 cards, Key Terms, Growth, Why It Matters, Mini-Project)
 *   - Vision Journeys (Milestones, Chapters 1–6, Key Takeaways)
 *   - Movies & Biographies (Short Summary, Individual Student Lessons, Why Watch It)
 *
 * Written in clear, simple language for 1st and 2nd year students in India.
 * Zero invented statistics, URLs, or copyrighted text.
 */

import { MOVIE_LESSONS } from "./movieLessons.js";
import { MOVIE_EXTRA_LESSONS } from "./movieExtraLessons.js";
import { VISION_CHAPTER_NOTES } from "./visionChapters.js";

const TERM_DEEP_DIVES = {
  "Crawler (Googlebot)": {
    why: "Without crawlers constantly visiting public links, a search engine would only know about websites someone manually typed into a spreadsheet.",
    example: "If your college launches a new coding-club website and posts its link on GitHub or LinkedIn, Googlebot follows that link, reads the HTML, and discovers your club's pages automatically.",
    faqs: [
      { q: "Does Googlebot crawl private pages like Gmail or WhatsApp?", a: "No. Crawlers only visit publicly reachable links without logins — private inboxes, password-protected portals, and pages blocked in `robots.txt` are not indexed." },
      { q: "What happens if a crawler hits one website too fast?", a: "It could overload that small server. Polite crawlers enforce a crawl rate limit and follow `robots.txt` instructions." },
      { q: "How is crawling different from indexing?", a: "Crawling is discovering and downloading pages. Indexing is reading, cleaning, and organizing those words into a fast lookup dictionary." },
    ],
  },
  "Inverted Index": {
    why: "Linearly searching billions of web pages word-by-word on every keystroke would take hours. Flipping the mapping (`word -> list of page IDs`) lets search return matches in milliseconds.",
    example: "Instead of opening 1,000 PDFs to find 'recursion', an inverted index looks up the key `recursion` directly and returns `[doc12, doc88, doc204]` plus word positions.",
    faqs: [
      { q: "Why is it called 'inverted'?", a: "A normal index maps `Document -> Words inside it`. Flipping it to `Word -> Documents containing it` is called an inverted index." },
      { q: "Where else do engineers use inverted indexes?", a: "Elasticsearch, OpenSearch, PostgreSQL full-text search, IDE 'Search in Files', and hybrid RAG pipelines (BM25) all rely on inverted indexes." },
      { q: "Is this asked in coding/system-design interviews?", a: "Yes! Building a mini inverted index with a Python dictionary (`dict[str, set[int]]`) is a classic beginner DSA + system-design exercise." },
    ],
  },
  "PageRank": {
    why: "Early search engines only counted keyword repeats — so spammers stuffed hidden keywords onto junk pages. PageRank measured trust using the link graph of the entire web.",
    example: "If 50 random spam blogs link to a site, it means little. If an official university domain or W3C spec links to it, that single link carries much stronger authority.",
    faqs: [
      { q: "Is PageRank the only factor Google uses today?", a: "No. Modern Google Search combines link signals with relevance, page helpfulness, mobile usability, spam defense, language/location, and ML ranking models like BERT and RankBrain." },
      { q: "Which college math topic connects directly to PageRank?", a: "Linear algebra (eigenvectors / Markov chains / random walks) and graph theory (directed graphs with incoming & outgoing edges)." },
      { q: "What is a 'damping factor' in PageRank?", a: "It models a random reader who clicks links ~85% of the time and jumps to a completely random page ~15% of the time, preventing rank from getting trapped in dead-end loops." },
    ],
  },
  "BERT": {
    why: "Keyword search treats 'to' and 'for' as disposable stop words. BERT reads the whole sentence left-to-right AND right-to-left together so tiny context clues change meaning accurately.",
    example: "Compare '2019 Brazil traveler to USA need a visa' vs. 'USA traveler to Brazil need a visa' — exact same keywords, completely opposite answers. BERT distinguishes direction.",
    faqs: [
      { q: "Does BERT write paragraphs like ChatGPT?", a: "No. BERT is an encoder-only Transformer built mainly for understanding/classifying text and matching meaning, whereas GPT models are decoder-only Transformers built to generate text." },
      { q: "Why was BERT important for Search?", a: "It helped Google better understand long, conversational queries typed like normal spoken questions instead of stiff robot keywords." },
      { q: "Can students run BERT on a normal laptop?", a: "Yes! Small BERT models (`distilbert`, `bert-base`, MiniLM sentence embeddings) run easily on CPU or free Colab GPUs for classification and search projects." },
    ],
  },
  "Canonical URL": {
    why: "E-commerce and blogs often serve the exact same article under 5 slightly different URLs (`http`, `https`, `?utm_source=x`, mobile URL). Picking one canonical URL keeps ranking signals consolidated.",
    example: "If `site.com/python` and `site.com/python?ref=whatsapp` show identical notes, declaring one `<link rel='canonical'>` tells crawlers which single address to show in Search.",
    faqs: [
      { q: "Why shouldn't a search engine index duplicate URLs?", a: "Duplicates clutter search results with identical links and split authority signals across copies." },
      { q: "How can website owners hint the canonical URL?", a: "Use a canonical HTML tag, clean internal links, XML sitemaps, and 301 redirects for retired addresses." },
    ],
  },
  "Collaborative Filtering": {
    why: "It discovers surprising taste patterns without needing humans to manually tag every song or product with genres or moods.",
    example: "If you and 500 other students all listen to both 'Song A' and 'Song B', Spotify learns that a new student who plays 'Song A' will likely enjoy 'Song B' too.",
    faqs: [
      { q: "What is its biggest weakness?", a: "The cold-start problem: if a brand-new song has zero plays or a brand-new user has zero history, collaborative filtering has no overlap to work with." },
      { q: "User-based vs. Item-based collaborative filtering?", a: "User-based finds similar people ('students like you'); item-based finds similar items ('songs played together'). Item-based usually scales better and changes less erratically." },
      { q: "Is this used outside music?", a: "Yes — Amazon ('customers also bought'), Netflix, YouTube, Flipkart, and LinkedIn courses all use variants of collaborative filtering." },
    ],
  },
  "Content-Based Filtering": {
    why: "Unlike collaborative filtering, content-based models inspect the actual item itself (audio waveform, lyrics, course description, tags) — so brand-new items can still be matched on day one.",
    example: "A new indie Tamil acoustic track uploaded 5 minutes ago has zero streams, yet audio analysis immediately sees its slow tempo, soft energy, and acoustic guitar texture.",
    faqs: [
      { q: "What is the downside of pure content-based filtering?", a: "Filter bubbles: it can get repetitive and keep showing tracks that sound identical to what you already played, missing fun cross-genre surprises." },
      { q: "How do companies fix that weakness?", a: "By combining it with collaborative filtering and NLP descriptors (hybrid recommendation / triangulation)." },
    ],
  },
  "Cold-Start Problem": {
    why: "Every recommendation system faces the 'Day 0' puzzle: how do you personalize for a user who just signed up, or promote a creator who just uploaded their very first video or song?",
    example: "That's why Spotify and YouTube ask you to pick 3–5 favorite artists/topics right during sign-up — seeding your first taste vector before you have any play history.",
    faqs: [
      { q: "What are the 3 standard ways apps solve cold start?", a: "1) Onboarding preference quizzes, 2) Content features (audio/text/thumbnails), and 3) Showing safe regional/trending starter picks while collecting early clicks and skips." },
      { q: "Why do interviewers love asking about cold start?", a: "Because textbook ML metrics assume clean existing data — cold start tests whether you actually think about real product launches." },
    ],
  },
  "Data Triangulation": {
    why: "Any single data source has blind spots: play history misses new songs, web text misses quiet indie bands, and raw audio misses cultural context (like 'festival anthem'). Combining all three builds trust.",
    example: "Think of picking a college laptop: you check specs (audio/content), ask friends who own it (collaborative), AND read reviews online (NLP).",
    faqs: [
      { q: "How does triangulation power Discover Weekly?", a: "Spotify intersects candidates across user–song overlap, web/playlist text embeddings, and audio models so the 30 Monday songs feel both familiar and freshly discovered." },
      { q: "Can students use triangulation in portfolio projects?", a: "Yes! Combining TF-IDF/embedding text match + simple user-overlap scores + metadata filters makes a standout hybrid recommender project." },
    ],
  },
  "Implicit Feedback": {
    why: "Almost nobody clicks a 1–5 star rating after every song or reel. Apps learn far more accurately from natural actions you already take while listening or scrolling.",
    example: "Replaying a chorus twice and adding the track to 'Coding Late Night' is a massive positive signal; hitting Skip at 0:06 is a strong negative signal.",
    faqs: [
      { q: "Is a skip always a negative signal?", a: "Not always — sometimes a user skips simply because they're in a hurry or not in that mood right now. Models average behavior across many sessions to reduce noise." },
      { q: "Explicit vs. implicit feedback?", a: "Explicit: thumbs up/down, star ratings, surveys. Implicit: watch time, replays, saves, shares, skips, and search clicks." },
    ],
  },
  "Multi-Task Prediction": {
    why: "If a feed only predicted 'likes', memes and clickbait would drown out thoughtful tutorials people actually save and share with classmates.",
    example: "For each reel candidate, the model simultaneously estimates `P(watch to end)`, `P(share to DM)`, `P(save)`, `P(comment)`, and `P(quick skip)` — then blends them with product weights.",
    faqs: [
      { q: "Why does sharing/saving often weigh differently than liking?", a: "Sending a post to a friend in DM or saving it to revisit later signals stronger real utility than a casual double-tap while scrolling." },
      { q: "Do weights stay fixed forever?", a: "No — teams run A/B experiments and tune weights carefully so the feed balances short-term engagement with long-term user satisfaction." },
    ],
  },
  "Negative Signal": {
    why: "Knowing what you dislike or regret seeing is just as valuable as knowing what you like — otherwise one accidental click locks your feed forever.",
    example: "Scrolling away in under 1 second, tapping 'Not Interested', muting an account, or reporting spam pushes similar clusters down quickly.",
    faqs: [
      { q: "How quickly should negative signals take effect?", a: "Fast enough to stop annoying repeats inside the same session, without erasing broader topics permanently from a single hurried swipe." },
      { q: "What happens in student ML projects without negative signals?", a: "Models only learn what was popular — treating 'never shown' the same as 'disliked', which biases recommendations heavily." },
    ],
  },
  "Candidate Pool": {
    why: "Modern social apps store billions of posts; scoring every post with a giant deep network per refresh would blow up servers and lag phones.",
    example: "Instagram first narrows eligible posts down to a fast candidate pool (people you follow + similar-interest discovery picks), then runs rich ML ranking only on that shortlist.",
    faqs: [
      { q: "How many items typically enter ranking?", a: "Hundreds to a few thousand candidates — small enough to score in tens of milliseconds before you finish pulling down to refresh." },
      { q: "Where does this same idea appear in LLMs/RAG?", a: "Retrieving top 20–50 chunks with vector/BM25 search (candidate pool) and then using a slower cross-encoder reranker to pick the top 5!" },
    ],
  },
  "Surface Optimization": {
    why: "Users come to Stories, Feed, Explore, and Reels with totally different moods — using one single formula for all four would make every tab feel awkward.",
    example: "Stories prioritizes your closest friends' daily updates; Reels prioritizes entertainment discovery from creators you don't follow yet.",
    faqs: [
      { q: "Why do Instagram creators say 'there is no single algorithm'?", a: "Because each tab maintains its own candidate sources, signals, and ranking weights tailored to what people expect on that specific tab." },
      { q: "What product lesson does this teach students?", a: "Always define the user's intent per screen before choosing an ML metric." },
    ],
  },
  "Facial Landmarks": {
    why: "A simple face box only says 'there is a face somewhere here'. Landmarks pinpoint the exact eye corners, nose tip, brow arch, and lip contour needed so AR glasses or masks move naturally.",
    example: "Opening your mouth increases the vertical gap between upper-lip and lower-lip landmarks — triggering the classic AR rainbow or animation effect!",
    faqs: [
      { q: "How can I experiment with facial landmarks for free?", a: "Python + OpenCV + MediaPipe Face Mesh runs smoothly on any student laptop webcam in under 40 lines of code." },
      { q: "How many landmarks do AR trackers typically use?", a: "Often dozens to several hundred 2D/3D points — enough to fit eyebrows, cheeks, jawline, and expression changes cleanly." },
    ],
  },
  "On-Device Inference": {
    why: "Uploading live camera video to a cloud server, waiting for inference, and sending it back would lag visibly and burn student mobile data.",
    example: "Quantizing a vision model down to small INT8/FP16 weights lets Snapchat track faces directly on your phone's CPU/GPU/NPU even with weak mobile signal.",
    faqs: [
      { q: "What is the trade-off of on-device vs. cloud AI?", a: "On-device gives instant speed, offline reliability, and better privacy, but must fit inside tight phone RAM, battery, and thermal limits." },
      { q: "What tools do engineers use for on-device ML?", a: "Core ML (iOS), LiteRT / TensorFlow Lite, ONNX Runtime Mobile, PyTorch ExecuTorch, and custom GPU shaders." },
    ],
  },
  "Frame Budget": {
    why: "If a camera runs at 60 FPS, the entire AR pipeline (read frame -> detect/track -> render effect) must finish inside ~16.7 milliseconds — otherwise the screen visibly stutters.",
    example: "Think of catching a cricket ball every second vs. catching 60 balls per second — even a tiny 10ms hiccup causes visible lag.",
    faqs: [
      { q: "What happens if an ML step exceeds the frame budget?", a: "Frames drop, the AR mask slides behind your face, and the phone heats up while draining battery fast." },
      { q: "How do teams stay inside the budget?", a: "Run heavy detection once to lock the face, then use lightweight tracking on intermediate frames plus GPU/NPU acceleration." },
    ],
  },
  "Temporal Smoothing": {
    why: "Tiny pixel noise from phone cameras makes raw per-frame landmark predictions jitter back and forth by 1–2 pixels, making AR glasses vibrate unnaturally.",
    example: "A moving average or Kalman-style filter blends 70% of the current frame with 30% of the previous smoothed position — keeping filters silky steady.",
    faqs: [
      { q: "What happens if smoothing is TOO strong?", a: "The filter lags behind when you turn your head quickly ('rubber-band' delay). Engineers carefully tune smoothness vs. responsiveness." },
    ],
  },
  "H3 Spatial Index": {
    why: "Scanning latitude/longitude math against every driver in Bangalore or Delhi is slow. Dividing Earth into nested hexagons turns neighborhood lookup into fast integer hash-map lookups.",
    example: "On a square grid, diagonal neighbors are √2× farther than side neighbors. On a hexagon honeycomb grid, ALL 6 neighbors are the exact same distance from your center!",
    faqs: [
      { q: "Is H3 open source and free for students?", a: "Yes! Uber open-sourced H3 (`pip install h3`), and it's widely used in logistics, urban planning, food delivery, and geospatial data science." },
      { q: "Why does H3 support multiple resolutions?", a: "Big hexagons summarize city-wide surge heatmaps efficiently; tiny hexagons pinpoint exact pickup streets or hostel gates." },
      { q: "What DSA concept makes H3 lookups blazing fast?", a: "Hashing / 64-bit integer cell IDs — `drivers_by_hex[cell_id]` runs in O(1) average lookup time." },
    ],
  },
  "Bipartite Matching": {
    why: "Always grabbing the closest single driver (greedy) can leave another rider waiting 15 minutes right around the corner. Joint matching lowers total wait time for the whole batch.",
    example: "Think of pairing 3 autos with 3 students after an evening lecture — one clever swap often saves 10 minutes combined.",
    faqs: [
      { q: "Which classic algorithm solves small bipartite cost matrices?", a: "The Hungarian Algorithm (`scipy.optimize.linear_sum_assignment` in Python) finds the exact minimum-cost pairing." },
      { q: "What happens if a batch window waits too long?", a: "Passengers get annoyed staring at 'Finding your driver…', so apps cap batching to just a few seconds." },
    ],
  },
  "Deadhead Distance": {
    why: "Every minute a driver drives empty toward a pickup burns fuel, earns zero fare, and slows down city-wide availability.",
    example: "Matching a driver dropping off a passenger 300m away from your gate saves far more deadhead distance than dispatching someone 3 km across traffic.",
    faqs: [
      { q: "How does lowering deadhead distance help both riders and drivers?", a: "Riders wait fewer minutes, drivers earn more per hour on active trips, and cities see less wasted empty traffic." },
    ],
  },
  "Directed Graph": {
    why: "Real roads have one-way lanes, flyover ramps, U-turn bans, and peak-hour jams — so the drive from A → B can take twice as long as B → A.",
    example: "Nodes represent intersections, directed edges represent legal road directions, and live edge weights represent current travel time.",
    faqs: [
      { q: "Which DSA algorithms run on road graphs?", a: "Dijkstra's algorithm, A* heuristic search, and specialized preprocessing (like contraction hierarchies) for ultra-fast nationwide routing." },
      { q: "Why aren't raw map distances enough for ETA?", a: "A 2 km jam at a railway crossing takes longer than an open 6 km highway stretch — edge weights must reflect live speed, not just meters." },
    ],
  },
  "Prep-Time (KPT)": {
    why: "Sending a rider too early means they sit idle outside the restaurant (wasting fleet capacity). Sending them too late means hot food gets cold on the counter.",
    example: "1 cold drink takes ~2 minutes to pack; 6 biryanis + tandoori rotis on a Sunday night can take 30+ minutes.",
    faqs: [
      { q: "Why is Kitchen Prep Time harder to predict than road travel?", a: "Because apps have live GPS on riders on the road, but kitchens are busy indoor spaces with walk-in diners, staff shortages, and delayed 'food ready' taps." },
      { q: "How do platforms handle noisy restaurant 'food ready' buttons?", a: "They learn historical restaurant bias + rider geofence wait times rather than blindly trusting a single tap." },
    ],
  },
  "Order Batching": {
    why: "Delivering every single ₹150 order on a separate bike gets expensive fast. Combining two nearby orders along the same corridor makes delivery affordable for students and profitable for platforms.",
    example: "Two hostel orders picked up near the same food street and dropped 200m apart save time, fuel, and delivery fees.",
    faqs: [
      { q: "When should an app refuse to batch two orders?", a: "When the second stop adds excessive extra delay, moves in opposite directions, or risks melting ice cream / cooling hot items." },
      { q: "Which CS topics power batching?", a: "Vehicle Routing Problem (VRP), graph heuristics, constraint optimization, and real-time ETA bounds." },
    ],
  },
  "First-Mile vs. Last-Mile": {
    why: "Splitting total delivery into distinct legs lets engineering teams diagnose exactly where delays occur — slow pickup vs. slow kitchen vs. confusing hostel gate drop.",
    example: "First-mile = rider heading to the restaurant. Last-mile = rider leaving the restaurant to reach your hostel gate or apartment tower.",
    faqs: [
      { q: "Why is last-mile often tricky in Indian cities?", a: "Narrow lanes, unmarked society gates, monsoon puddles, parking barriers, and calling for pin confirmation all add minutes invisible on raw highway maps." },
    ],
  },
  "Probabilistic ETA": {
    why: "A single rigid number ('24 min') feels like a broken promise whenever traffic shifts by 3 minutes. Modeling a probability distribution helps pick stable, honest estimates across checkout and live tracking.",
    example: "Predicting both the typical time and the uncertainty band (like P50 median vs. P90 worst-case rain delay) prevents wild jumping clocks.",
    faqs: [
      { q: "What is the difference between ETA accuracy and regional consistency?", a: "Accuracy asks 'was the guess close to actual time?'; consistency asks 'do neighboring zones and cart -> checkout -> live map tell a smooth, trustworthy story?'" },
      { q: "What ML models predict distributions?", a: "Quantile regression, deep probabilistic networks, and gradient boosting trained with pinball/quantile loss." },
    ],
  },
  "Candidate Generation": {
    why: "It's the fast 'wide-net' stage that narrows millions of videos down to a few hundred relevant picks in milliseconds — making heavy Stage-2 ranking feasible.",
    example: "Like searching a college library catalog to pull 10 shelf books first before sitting down to read their tables of contents closely.",
    faqs: [
      { q: "What happens if Stage 1 misses a great video?", a: "Stage 2 (Ranking) never even sees it! So Stage 1 prioritizes high **recall** (catching good options), while Stage 2 prioritizes high **precision** (ordering the very best on top)." },
      { q: "Where else do you see Retrieve -> Rank?", a: "Google Search, e-commerce search (Amazon/Flipkart), job feeds, and modern RAG document pipelines." },
    ],
  },
  "Two-Tower / Vector Lookup": {
    why: "By encoding users in one neural 'tower' and videos in a second 'tower', item vectors can be pre-computed offline so live serving only computes one quick user vector + nearest-neighbor lookup.",
    example: "Imagine placing every user and every YouTube video on the same 3D taste map — finding recommendations is just pulling the closest pins around your dot.",
    faqs: [
      { q: "Why can't we feed cross-features into a pure two-tower lookup?", a: "Because both towers stay separate until the final dot product so item embeddings stay cacheable! Cross-features wait for Stage 2 Ranking." },
      { q: "What open-source libraries do fast nearest-neighbor search?", a: "FAISS, HNSWlib, Qdrant, Milvus, and pgvector." },
    ],
  },
  "Expected Watch Time": {
    why: "If YouTube optimized only clicks, dramatic fake thumbnails would dominate even if viewers quit angrily after 5 seconds.",
    example: "A 12-minute coding tutorial you watch for 10 minutes beats a misleading 1-minute clip you close in 4 seconds.",
    faqs: [
      { q: "Does raw watch time alone have any flaw?", a: "Yes — blindly maximizing watch time can over-favor ultra-long videos or mindless rabbit holes. Modern systems also mix satisfaction signals (likes, surveys, shares, completion ratio)." },
    ],
  },
  "Clickbait Bias": {
    why: "When a model learns from shallow proxies (raw clicks) instead of true user value, creators are unintentionally rewarded for shocking titles rather than helpful content.",
    example: "Title: 'You WON'T believe this Python trick!' -> 1M clicks, 80% exit in 6 seconds. High click rate, terrible learning value.",
    faqs: [
      { q: "How do platforms fight clickbait?", a: "Combine click probability with watch duration, completion %, quick-back bounce rates, 'Not Interested' clicks, and user satisfaction surveys." },
    ],
  },
  "Token": {
    why: "LLMs process integer token IDs from a fixed vocabulary (often ~50k–100k+ sub-word pieces) instead of raw strings or whole dictionaries.",
    example: "A common English word like `Python` is usually 1 token; rare words or regional Indian language scripts often split into multiple tokens — increasing API cost and latency.",
    faqs: [
      { q: "How many characters is 1 English token?", a: "Roughly 3–4 English characters on average (about 0.75 words). Always measure exact counts with a tokenizer instead of guessing!" },
      { q: "Why do LLMs sometimes struggle to count letters like 'r' in 'strawberry'?", a: "Because they see sub-word token chunks rather than individual letter characters directly." },
    ],
  },
  "Self-Attention": {
    why: "Older RNNs read one word at a time sequentially (slow, forgot early words). Self-attention lets every token inspect earlier tokens simultaneously on GPUs — unlocking massive scaling.",
    example: "In 'The server crashed because IT ran out of memory', attention weights strongly link `IT` back to `server`.",
    faqs: [
      { q: "What do Query (Q), Key (K), and Value (V) mean simply?", a: "Like searching YouTube: Query is what you look for, Key is each video's title tag, and Value is the actual video content returned when Q matches K strongly." },
      { q: "Why do super-long context windows cost more compute?", a: "Standard full self-attention compares tokens pairwise — doubling length makes naive attention work roughly 4× more (`O(n²)`), though optimizations like FlashAttention cut memory sharply." },
    ],
  },
  "RLHF": {
    why: "A raw pre-trained LLM just predicts whatever text looks plausible online — it might ramble, refuse poorly, or hallucinate. RLHF shapes it into a helpful, direct, safer assistant.",
    example: "Human reviewers compare two draft answers (A vs. B) and rank the clearer, safer answer higher; that preference trains a reward score guiding fine-tuning.",
    faqs: [
      { q: "What are simpler modern alternatives to classic RLHF/PPO?", a: "Direct Preference Optimization (DPO) skips a separate reward model stage and trains directly on chosen vs. rejected response pairs." },
      { q: "Does RLHF add lots of brand-new factual knowledge?", a: "Mostly no! Knowledge mainly comes from pre-training (or external RAG tools); RLHF mainly teaches style, instruction-following, and safety judgment." },
    ],
  },
  "Hallucination": {
    why: "LLMs optimize for fluent, statistically likely next tokens — not verified database lookups. If asked about obscure dates or fake APIs, a model may write a polished wrong answer.",
    example: "A model confidently citing a Python flag or research paper URL that never existed.",
    faqs: [
      { q: "How do production apps reduce hallucinations?", a: "Ground answers with RAG (real retrieved sources), tool calls, strict prompt instructions ('say I don't know if missing'), low temperature, and automated evals." },
      { q: "Should students trust AI answers blindly for exams or resumes?", a: "Never — verify formulas, official docs, dates, and URLs against primary sources directly (that's why Project S links sources on every page!)." },
    ],
  },
  "KV-Cache": {
    why: "Generating a 300-word reply requires 300 forward passes. Without KV-cache, the model would recompute attention Keys and Values for the entire prompt 300 redundant times!",
    example: "Like keeping solved homework steps open on your desk instead of erasing and re-solving step 1 every time you move to step 2.",
    faqs: [
      { q: "What is the trade-off of KV-cache?", a: "It makes token generation dramatically faster, at the cost of extra GPU VRAM growing with context length and concurrent users." },
      { q: "Is KV-cache asked in AI Engineer interviews?", a: "Yes — especially when discussing LLM latency (TTFT vs. tokens/sec), prompt caching, and serving memory limits." },
    ],
  },
};

const ALGO_COMPARISONS = {
  "google-search": {
    title: "Crawling vs Indexing vs Ranking (at a glance)",
    headers: ["Stage", "Main Job", "Output Produced", "Biggest Challenge"],
    rows: [
      ["Crawling", "Discover & fetch public web URLs", "Downloaded HTML + discovered links", "Infinite traps, politeness & JS rendering"],
      ["Indexing", "Clean, tokenize & organize text", "Inverted index (`word -> docs`)", "Duplicates, spam & storage scale"],
      ["Query Understanding", "Interpret user intent & direction", "Expanded/contextual representation", "Ambiguous queries & typos"],
      ["Ranking", "Score & order matching pages", "Top results in milliseconds", "Spam defense, freshness & helpfulness"],
    ],
  },
  "spotify-recommendations": {
    title: "Collaborative vs Content-Based vs NLP Triangulation",
    headers: ["Method", "What Data It Reads", "Strength", "Blind Spot"],
    rows: [
      ["Collaborative Filtering", "Plays, saves, playlists, skips", "Finds surprising cross-genre tastes", "Cold-start on brand-new songs"],
      ["Content-Based (Audio)", "Raw audio waveform & spectrogram", "Works on day 0 with zero plays", "Can feel repetitive (same sound)"],
      ["NLP (Web & Playlists)", "Blogs, reviews, playlist titles", "Captures mood & cultural vibe", "Misses obscure tracks with no text"],
    ],
  },
  "instagram-feed-reels": {
    title: "Stories vs Feed vs Reels Ranking Goals",
    headers: ["Surface", "Primary User Goal", "Key Pool", "Strongest Positive Signals"],
    rows: [
      ["Stories", "Keep up with close friends", "People you already follow", "Viewing history, replies & closeness"],
      ["Feed", "Mix of updates & discovery", "Follows + suggested posts", "Time spent, likes, comments, saves"],
      ["Explore / Reels", "Entertainment & new creators", "Wide global creator pool", "Watch completion, replays, DM shares"],
    ],
  },
  "snapchat-spotlight-lens": {
    title: "On-Device AR vs Cloud Inference",
    headers: ["Aspect", "On-Device (Phone GPU/NPU)", "Remote Cloud Server"],
    rows: [
      ["Latency", "Instant (~16–33 ms per frame)", "Network lag + upload delay"],
      ["Mobile Data", "Near zero ongoing video upload", "Heavy continuous video upload"],
      ["Model Size", "Compact & quantized (tiny RAM)", "Can run giant models"],
      ["Best For", "Live AR face filters & tracking", "Heavy batch video generation"],
    ],
  },
  "uber-matching-dispatch": {
    title: "Greedy Nearest-Driver vs Batched Matching",
    headers: ["Aspect", "Greedy (Immediate)", "Batched (Short Window)"],
    rows: [
      ["How It Picks", "Assigns closest free driver instantly", "Collects requests briefly & optimizes together"],
      ["Wait Time", "Good for rider #1, poor globally", "Lowers TOTAL city-wide pickup wait"],
      ["Deadhead Driving", "Higher empty travel at peaks", "Lower empty pickup distance"],
      ["DSA Equivalent", "Simple linear min-search", "Bipartite / Hungarian-style assignment"],
    ],
  },
  "zomato-swiggy-delivery": {
    title: "3 Legs of Total Food Delivery ETA",
    headers: ["Leg", "What Happens", "Key Uncertainty", "Fix"],
    rows: [
      ["Kitchen Prep (KPT)", "Order accepted → bag packed", "Walk-in rush & noisy ready taps", "ML regression + restaurant bias history"],
      ["First-Mile", "Rider rides to restaurant", "Traffic & parking delays", "Live GPS speed + staggered dispatch"],
      ["Last-Mile", "Restaurant → hostel/home gate", "Rain, narrow lanes & gate drops", "Probabilistic ETA bands + pin accuracy"],
    ],
  },
  "youtube-recommendations": {
    title: "Stage 1 Candidate Gen vs Stage 2 Ranking",
    headers: ["Aspect", "Stage 1 (Retrieval)", "Stage 2 (Ranking)"],
    rows: [
      ["Pool Size", "Millions → ~hundreds", "~Hundreds → top feed slate"],
      ["Goal", "High Recall (don't miss good videos)", "High Precision (best order on top)"],
      ["Speed Trick", "Two-tower vector lookup", "Rich cross-features + deep ranker"],
      ["Training Target", "Next video watched", "Expected watch time & satisfaction"],
    ],
  },
  "chatgpt-llms": {
    title: "Pre-Training vs SFT vs RLHF (LLM Training Stages)",
    headers: ["Stage", "Data Used", "What It Teaches", "Compute Cost"],
    rows: [
      ["Pre-Training", "Massive web, books & code corpora", "Grammar, facts, patterns & code", "Very High (clusters of GPUs)"],
      ["SFT", "Curated prompt–answer examples", "How to follow instructions clearly", "Moderate"],
      ["RLHF / DPO", "Human preference rankings (A vs B)", "Helpfulness, tone & safety judgment", "Moderate"],
    ],
  },
};

function buildPhaseDeepDive(algo, ph) {
  const prevPhase = ph.phase > 1 ? algo.phases[ph.phase - 2] : null;
  const nextPhase = ph.phase < algo.phases.length ? algo.phases[ph.phase] : null;
  const naiveProblem =
    ph.phase === 1
      ? `Without a structured Phase 1, downstream models either choke on raw unstructured input or miss critical candidates completely.`
      : ph.phase === 2
      ? `Doing Phase 2 naively on every user request would blow up latency and server cost — pre-computing representations, indexes, or fast trackers keeps response times snappy.`
      : ph.phase === 3
      ? `Simple rules break down quickly with real users, noisy inputs, and peak-hour spikes — this stage balances competing signals instead of trusting just one number.`
      : `Even great upstream scores need a final layer of sanity checks, diversity, caching, or continuous feedback loops so quality stays high as conditions shift.`;

  return (
    `**How Phase ${ph.phase} fits into ${algo.product}:**\n` +
    (prevPhase
      ? `It receives structured output directly from **Phase ${prevPhase.phase} (${prevPhase.title.split("—")[0].trim()})** `
      : `It kicks off the entire **${algo.product}** pipeline (`) +
    (prevPhase ? `and transforms it ` : `\`${algo.flowSummary.join(" → ")}\`) `) +
    (nextPhase
      ? `before handing clean signals into **Phase ${nextPhase.phase} (${nextPhase.title.split("—")[0].trim()})**.`
      : `before serving the final answer/feed directly to the user and logging feedback to improve future iterations.`) +
    `\n\n**Why naive approaches fail at scale:** ${naiveProblem}` +
    `\n\n**Key engineering trade-off:** Every design choice here balances **accuracy / quality** against **speed (latency)**, **compute cost**, and **freshness** as millions of requests arrive concurrently.`
  );
}

function buildPhaseFaqs(algo, ph) {
  return [
    {
      q: `What happens right after Phase ${ph.phase} (${ph.title.split("—")[0].trim()})?`,
      a:
        ph.phase < algo.phases.length
          ? `Its output flows straight into **Phase ${algo.phases[ph.phase].phase}: ${algo.phases[ph.phase].title}**.`
          : `That completes the core pipeline and delivers the ranked/generated response back to the user with continuous feedback monitoring.`,
    },
    {
      q: `Why can't ${algo.product} skip Phase ${ph.phase} to run faster?`,
      a: `Skipping **${ph.title.split("—")[0].trim()}** removes crucial signals or speed indexes that later phases depend on — saving a few milliseconds upfront usually ruins answer quality or crashes latency under peak traffic.`,
    },
    {
      q: `How should a 1st or 2nd year student remember this phase easily?`,
      a: ph.simpleAnalogy
        ? `Keep this analogy in mind: ${ph.simpleAnalogy}`
        : `Focus on the input -> core step -> output shown in the flow ribbon above instead of memorizing math formulas first.`,
    },
    {
      q: `Which real interview question could come from ${algo.product} Phase ${ph.phase}?`,
      a: `"Walk me through how ${algo.product} handles **${ph.title.split("—")[0].trim()}** at scale — what breaks first if you do it naively, and what data structure or ML idea keeps it fast?"`,
    },
    {
      q: `Which Roadmap & Basics topics help me master this phase?`,
      a: `Check **Connected Roadmaps & Basics** at the bottom of the ${algo.product} page — mastering the core DSA, data, or ML concepts there directly unlocks how Phase ${ph.phase} is implemented in production.`,
    },
  ];
}

export function buildAlgorithmDrawerGuide(algo, activeKey) {
  const items = [];
  const productComparison = ALGO_COMPARISONS[algo.id] || null;
  const sharedMistakes = [
    `Thinking **${algo.product}** runs one giant magic formula instead of distinct phases (${algo.flowSummary.join(" → ")}).`,
    "Jumping straight to deep learning math before understanding the simple baseline data structure or heuristic.",
    "Ignoring production trade-offs like latency, freshness, cold-start items, spam, or noisy user feedback.",
  ];
  const sharedPractice = [
    `Draw the ${algo.flowSummary.length}-box flow (\`${algo.flowSummary.join(" → ")}\`) on paper from memory without peeking.`,
    `Try writing a 1-sentence "What breaks without it?" note for each of the ${algo.phases.length} phases.`,
    algo.miniProjectIdea
      ? `Build a tiny weekend proof-of-concept: ${algo.miniProjectIdea}`
      : `Implement one phase in ~50 lines of Python using a small sample dataset.`,
  ];

  // 1. Flow ribbon quick nodes (deeply linked into phases & overview)
  algo.flowSummary.forEach((stepLabel, idx) => {
    const mappedPhase = algo.phases[Math.min(idx, algo.phases.length - 1)];
    items.push({
      key: `flow-${idx}`,
      pillLabel: `${idx + 1}. ${stepLabel}`,
      title: `Step ${idx + 1}: ${stepLabel}`,
      summary: `In **${algo.product}**, **${stepLabel}** is step ${idx + 1} of ${algo.flowSummary.length} in the end-to-end flow: \`${algo.flowSummary.join(" → ")}\`.\n\nIt connects directly with **${mappedPhase.title}**: ${mappedPhase.what}`,
      deepDive: buildPhaseDeepDive(algo, mappedPhase),
      deepDiveHeading: "Under the hood & why it scales",
      comparison: idx === 0 || idx === algo.flowSummary.length - 1 ? productComparison : null,
      keyPoints: [
        ...(mappedPhase.steps || []),
        `Part of **${algo.product}** (${algo.category} • ${algo.difficulty}).`,
        `Key algorithms nearby: ${algo.coreAlgorithms.join(", ")}.`,
      ],
      mistakes: sharedMistakes,
      practiceSteps: sharedPractice,
      example: mappedPhase.simpleAnalogy || "",
      faqs: buildPhaseFaqs(algo, mappedPhase),
    });
  });

  // 2. Every Phase card (1–4)
  algo.phases.forEach((ph) => {
    items.push({
      key: `phase-${ph.phase}`,
      pillLabel: `Phase ${ph.phase}`,
      title: `Phase ${ph.phase}: ${ph.title}`,
      summary: `${ph.what}\n\nThis phase is a core pillar of **${algo.product}** (${algo.category}). Reading the full breakdown, trade-off comparison, and common mistakes below should clear up almost everything before you even need to ask a follow-up doubt.`,
      deepDive: buildPhaseDeepDive(algo, ph),
      deepDiveHeading: "How it actually works & why naive code breaks",
      comparison: productComparison,
      keyPoints: [
        ...(ph.steps || []),
        `Next in pipeline: ${
          ph.phase < algo.phases.length
            ? `Phase ${algo.phases[ph.phase].phase} (${algo.phases[ph.phase].title})`
            : "Serve result to user & log feedback signals."
        }`,
      ],
      mistakes: [
        ...sharedMistakes.slice(0, 2),
        `Assuming Phase ${ph.phase} works cleanly forever with static data — real products continuously monitor errors, freshness, and shifting user habits.`,
      ],
      practiceSteps: sharedPractice,
      example: ph.simpleAnalogy || "",
      faqs: buildPhaseFaqs(algo, ph),
    });
  });

  // 3. Every Key Term card
  algo.keyTerms.forEach((kt, idx) => {
    const deep = TERM_DEEP_DIVES[kt.term];
    items.push({
      key: `term-${idx}`,
      pillLabel: kt.term,
      title: kt.term,
      summary: `${kt.def}${deep?.why ? `\n\n**Why engineers need it:** ${deep.why}` : ""}`,
      deepDive:
        `**Where you'll encounter ${kt.term}:** Inside **${algo.product}** (${algo.company}) alongside ${algo.coreAlgorithms.join(", ")}. Knowing how to explain **${kt.term}** in plain language — plus one concrete example and one limitation — is far stronger in interviews than memorizing a dictionary sentence.\n\n` +
        `**Mental checklist:** What problem does it solve? What is its speed or memory cost? What breaks when data is brand-new, messy, or huge?`,
      deepDiveHeading: "Mental model & interview intuition",
      comparison: idx === 0 ? productComparison : null,
      keyPoints: [
        `Used inside **${algo.product}** (${algo.company}).`,
        `Category: **${algo.category}** • Level: **${algo.difficulty}**.`,
        `Core algorithms nearby: ${algo.coreAlgorithms.join(", ")}.`,
      ],
      mistakes: [
        `Using the buzzword **${kt.term}** without being able to name the exact problem it solves.`,
        `Treating **${kt.term}** as a standalone silver bullet — real systems always pair it with guardrails and fallbacks.`,
      ],
      practiceSteps: [
        `Explain **${kt.term}** aloud in 2 simple sentences using the example above.`,
        `Spot which Phase card (1–${algo.phases.length}) in **${algo.product}** depends on **${kt.term}**.`,
        algo.miniProjectIdea ? `Apply it in a tiny demo: ${algo.miniProjectIdea}` : `Write a 15-line toy Python snippet demonstrating the idea.`,
      ],
      example: deep?.example || `See how **${kt.term}** plugs into **${algo.product}** across the numbered phases on the main page.`,
      faqs: [
        ...(deep?.faqs || [
          { q: `Why does ${kt.term} matter inside ${algo.product}?`, a: `${kt.def} Understanding it helps you explain system trade-offs clearly instead of treating ${algo.product} like a black box.` },
          { q: `How can I practice ${kt.term} as a student?`, a: algo.miniProjectIdea || `Try implementing a tiny toy simulation in Python using the steps in ${algo.product}'s phase notes.` },
        ]),
        {
          q: `Could ${kt.term} appear in fresher/internship interviews?`,
          a: `Yes — interviewers often ask about practical product concepts from **${algo.product}** to see whether you understand how CS fundamentals map to real software.`,
        },
      ],
    });
  });

  // 4. Business growth, Student impact & Mini-Project
  items.push({
    key: "growth",
    pillLabel: "How It Grew",
    title: `How ${algo.company} Grew Using These Algorithms`,
    summary: algo.howCompanyGrew,
    deepDive:
      `**The growth flywheel:** Great algorithms don't just raise offline benchmark accuracy by 2%. Inside **${algo.product}**, better results built **user trust**, which drove **repeat daily habits**, which generated **more feedback data**, which made the system even better over time.`,
    deepDiveHeading: "Algorithm + Product Flywheel",
    comparison: productComparison,
    keyPoints: [
      `Core stack: ${algo.coreAlgorithms.join(" • ")}.`,
      `Notice how the algorithm improved **user trust & habit loops**, not just technical accuracy.`,
    ],
    mistakes: [
      "Thinking better model scores alone automatically win users — latency, clean UI, and trust matter just as much.",
    ],
    practiceSteps: [
      `Write one sentence answering: "Why would a student pick ${algo.product} over a simpler competitor?"`,
      "Compare this growth loop with one Indian product inside Dream Companies (Zomato, Swiggy, Flipkart, Razorpay).",
    ],
    example: `Product flow: ${algo.flowSummary.join(" → ")}.`,
    faqs: [
      { q: `Is the algorithm alone enough to make a product win?`, a: `Rarely! Great UX, speed, distribution, and trust (like clean results in Search or reliable ETAs in food delivery) turn an algorithm into real growth.` },
      { q: `What question should students ask when studying any tech company?`, a: `"What hard user frustration did this algorithm remove better than older alternatives?"` },
      { q: `How does this help in product/behavioral interviews?`, a: `Connecting engineering choices to user trust and business outcomes immediately sets you apart from candidates who only recite API names.` },
    ],
  });

  items.push({
    key: "student-why",
    pillLabel: "Why It Matters",
    title: `Why ${algo.product} Matters for Indian Students`,
    summary: algo.whyItMattersForStudents,
    deepDive:
      `**Connecting college theory to real jobs:** Most 1st/2nd-year syllabi teach hash maps, graphs, linear algebra, probability, and SQL as isolated exam topics. Studying **${algo.product}** lets you point at a famous live app and say: *"That exact idea powers this real feature!"*`,
    deepDiveHeading: "Turning exam topics into career proof",
    comparison: productComparison,
    keyPoints: [
      `Strong interview talking point for **backend, ML, data science, and AI engineer** roles.`,
      `Links directly to core algorithms: ${algo.coreAlgorithms.join(", ")}.`,
      `Practice project ready below to turn theory into a GitHub demo.`,
    ],
    mistakes: [
      "Reading system breakdowns passively without connecting them to at least one DSA or ML concept you're learning this semester.",
    ],
    practiceSteps: [
      "Pick one Phase above and map it to one subject in your current college semester.",
      "Prepare a 60-second explanation of the full pipeline for your next mock interview.",
    ],
    example: algo.miniProjectIdea || "",
    faqs: [
      { q: `How should I talk about ${algo.product} in an interview?`, a: `Walk cleanly from left to right: problem scale -> end-to-end flow (${algo.flowSummary.join(" → ")}) -> one trade-off (latency vs. quality or cold start) -> one small project you built.` },
      { q: `Do I need advanced PhD math to understand this?`, a: `No! Most real product architectures stack simple 1st/2nd-year ideas (hash maps, graphs, cosine similarity, clean logs) carefully before adding heavy deep learning.` },
    ],
  });

  if (algo.miniProjectIdea) {
    items.push({
      key: "project",
      pillLabel: "Mini-Project",
      title: `Student Mini-Project: ${algo.product}`,
      summary: `${algo.miniProjectIdea}\n\nKeep the dataset small (50–500 sample rows) so you finish a clean, working GitHub repo with screenshots and a short README in one weekend.`,
      deepDive:
        `**Why tiny finished projects beat huge unfinished ones:** Recruiters rarely clone a 5,000-line tutorial copy. Seeing your own clean baseline, one measurable improvement, 2–3 real screenshots, and honest notes on what failed proves genuine engineering maturity.`,
      deepDiveHeading: "How to make this stand out on your resume",
      keyPoints: [
        "Weekend Scope: 50–500 clean sample rows on a normal 8 GB RAM laptop.",
        "Measure Before & After: compare a naive rule vs. your upgraded algorithm.",
        "Include one crisp diagram of your data flow in the README.",
      ],
      mistakes: [
        "Spending 4 days scraping 100,000 rows instead of shipping a working demo on 100 clean sample rows first.",
        "Forgetting to document limitations, run commands, and sample outputs in `README.md`.",
      ],
      practiceSteps: [
        "Create a small clean sample dataset (JSON or CSV) inside a new GitHub repo.",
        "Implement a super-simple naive baseline first and record its output on 5 test queries.",
        "Upgrade using one core idea from this guide (e.g., inverted index, cosine similarity, batch matching) and compare results side-by-side.",
        "Write a crisp 5-bullet README + 1 screenshot so anyone can demo it in 60 seconds.",
      ],
      example: `Goal: be able to demo your mini-${algo.product} clone live in 60 seconds during campus placements or hackathon judging.`,
      faqs: [
        { q: "Does a small toy clone actually impress recruiters?", a: "Yes — far more than copying a giant tutorial blindly! Explaining your own baseline, bug fixes, and trade-offs proves real engineering understanding." },
        { q: "Can I build this on a normal 8 GB RAM laptop?", a: "Yes — keep datasets small or use free Colab/Kaggle notebooks if an embedding step needs extra RAM/GPU." },
        { q: "Should I deploy it or keep it on GitHub?", a: "A clean GitHub repo with screenshots is already great — deploying a tiny live link is a bonus when time permits." },
      ],
    });
  }

  return {
    crumbTitle: algo.product,
    sectionLabel: "Deep Guide & Doubts",
    siblingHeading: `Explore every part of ${algo.product}`,
    contextType: "algorithm",
    contextId: algo.id,
    contextTitle: algo.product,
    statusStepId: `algo-${algo.id}`,
    reviewStatus: algo.reviewStatus,
    lastCheckedDate: algo.lastCheckedDate,
    sources: algo.sources,
    exampleLabel: "Simple analogy / example",
    starterDoubts: (item) => [
      `Explain ${item.title} even more simply`,
      `Give a real Indian student example for ${item.title}`,
      `What interview question could be asked about ${item.title}?`,
    ],
    items,
    activeKey: items.some((x) => x.key === activeKey) ? activeKey : items[0]?.key,
  };
}

export function buildVisionDrawerGuide(entry, activeKey) {
  const richChapters = VISION_CHAPTER_NOTES[entry.id] || [];
  const items = [];

  entry.milestones.forEach((m, idx) => {
    const linkedChIdx = Math.min(idx, entry.chapters.length - 1);
    const linkedCh = entry.chapters[linkedChIdx];
    const linkedNote = richChapters[linkedChIdx];
    items.push({
      key: `milestone-${idx}`,
      pillLabel: m.year,
      title: `${entry.person} — ${m.year}`,
      summary: `**Milestone ${idx + 1} of ${entry.milestones.length}:** ${m.event}${
        linkedCh ? `\n\nConnects directly to **${linkedCh.heading}**.` : ""
      }`,
      deepDive: linkedNote?.deepDive || linkedCh?.body || "",
      deepDiveHeading: `Context behind ${m.year} (${entry.companies})`,
      keyPoints: [
        `Timeline position: **${m.year}** (${idx > 0 ? `follows ${entry.milestones[idx - 1].year}` : "early founding phase"}).`,
        ...(idx < entry.milestones.length - 1
          ? [`Next turning point: **${entry.milestones[idx + 1].year}** — ${entry.milestones[idx + 1].event}`]
          : [`Latest chapter in this journey — compare delivered milestones with stated future goals.`]),
        ...(linkedNote?.keyPoints?.[0] ? [linkedNote.keyPoints[0]] : []),
      ],
      mistakes: linkedNote?.mistakes || [
        `Viewing **${m.year}** in isolation instead of seeing the years of groundwork before it.`,
      ],
      practiceSteps: linkedNote?.practiceSteps || [
        `Check the linked official timeline below for **${m.year}** to confirm exact context.`,
      ],
      example: linkedNote?.example || `Study tip: compare what was planned publicly in ${m.year} vs. what shipped in the following years.`,
      faqs: [
        {
          q: `Why was ${m.year} a turning point for ${entry.person}?`,
          a: `${m.event} It paved the way directly toward ${idx < entry.milestones.length - 1 ? `**${entry.milestones[idx + 1].year}**` : "their present-day direction"}.`,
        },
        ...(linkedNote?.faqs?.[0] ? [linkedNote.faqs[0]] : []),
      ],
    });
  });

  entry.chapters.forEach((ch, idx) => {
    const note = richChapters[idx];
    items.push({
      key: `chapter-${idx}`,
      pillLabel: `${idx + 1}. ${ch.heading.replace(/^\d+\.\s*/, "").split("&")[0].trim()}`,
      title: ch.heading,
      summary: `${note?.connection ? `**${note.connection}**\n\n` : ""}${ch.body}`,
      deepDive:
        note?.deepDive ||
        `This chapter explores **${ch.heading.replace(/^\d+\.\s*/, "")}** in **${entry.person}'s** journey across **${entry.companies}**.`,
      deepDiveHeading: note?.deepDiveHeading || "Reading this chapter like a builder",
      keyPoints: note?.keyPoints || [
        `Founder / Team: **${entry.person}** (${entry.companies})`,
        `Domain focus: **${entry.domain}** (${entry.region}).`,
      ],
      mistakes: note?.mistakes || [
        "Copying founder myths without looking at real constraints and trade-offs.",
      ],
      practiceSteps: note?.practiceSteps || [
        `Verify one fact from "${ch.heading}" in the linked primary sources below.`,
      ],
      example:
        note?.example ||
        `Apply one insight from "${ch.heading.replace(/^\d+\.\s*/, "")}" to your next student project.`,
      faqs: note?.faqs || [
        { q: `How can I verify dates in ${ch.heading}?`, a: `Check the primary biography links at the bottom of this drawer (checked ${entry.lastCheckedDate}).` },
      ],
    });
  });

  items.push({
    key: "takeaways",
    pillLabel: "Student Takeaways",
    title: `Synthesis: All 6 Chapters of ${entry.person}`,
    summary: `Putting the full journey together across **${entry.companies}** — here are the core mindset habits 1st and 2nd year Indian students can test immediately:`,
    deepDive:
      `**How Chapters 1–6 connect:**\n` +
      entry.chapters
        .map((ch, idx) => `- **${ch.heading}:** ${richChapters[idx]?.connection || ch.body.slice(0, 90) + "…"}`)
        .join("\n"),
    deepDiveHeading: "Complete 6-chapter arc",
    keyPoints: entry.studentTakeaways,
    example: `Pick just ONE takeaway above and test it in a real 2-week student project rather than just highlighting quotes.`,
    faqs: [
      { q: `Do I need to start a billion-dollar company to use these lessons?`, a: `No! First-principles thinking, survival through bugs/failures, and pairing deep skills with real user problems help just as much in internships, research labs, and engineering jobs.` },
      { q: `Which Vision Journey should I read next?`, a: `Compare **Elon Musk** (multi-company physics bets), **Jensen Huang** (30-year single-platform software moat), **Demis Hassabis** (interdisciplinary AI science), and **Deepinder Goyal** (India hyperlocal execution).` },
    ],
  });

  return {
    crumbTitle: entry.person,
    sectionLabel: "Story Notes & Doubts",
    siblingHeading: `Chapters & milestones in ${entry.person}'s journey`,
    contextType: "vision",
    contextId: entry.id,
    contextTitle: entry.person,
    statusStepId: `vision-${entry.id}`,
    reviewStatus: entry.reviewStatus,
    lastCheckedDate: entry.lastCheckedDate,
    sources: entry.sources,
    exampleLabel: "Student reflection",
    starterDoubts: (item) => [
      `Summarize ${item.title} in 3 simple bullet points`,
      `What mistake or struggle mattered most in ${entry.person}'s journey?`,
      `How can a student in India apply this lesson?`,
    ],
    items,
    activeKey: items.some((x) => x.key === activeKey) ? activeKey : items[0]?.key,
  };
}

export function buildMovieDrawerGuide(item, activeKey) {
  const richLessons = [
    ...(MOVIE_LESSONS[item.id] || []),
    ...(MOVIE_EXTRA_LESSONS[item.id] || []),
  ];
  const items = [
    {
      key: "summary",
      pillLabel: "Short Summary",
      title: `${item.title} — Educational Summary`,
      summary: item.shortSummary,
      deepDive:
        `**How the ${richLessons.length}-lesson learning arc fits together:**\n` +
        richLessons
          .map((l) => `- **${l.title}** — ${l.summary}`)
          .join("\n"),
      deepDiveHeading: `Your ${richLessons.length}-part connected lesson arc`,
      keyPoints: [
        `Format: **${item.type}** (${item.year}) • Genre: **${item.genre}** • Region: **${item.region}**.`,
        item.whyStudentsShouldWatch,
        `Click **Lesson 1 → Lesson ${richLessons.length}** below to step through the full connected breakdown.`,
      ],
      example: `Note: Biopics and dramas compress timelines and heighten tension for storytelling. Always verify real historical details with primary records.`,
      faqs: [
        { q: `Does Project S host or stream ${item.title}?`, a: `No. Project S only provides original educational summaries, student lessons, and official reference links (Wikipedia / IMDb).` },
        { q: `Is every scene in ${item.title} literally true?`, a: `Unless labeled Documentary, films dramatize dialogue and condense years into two hours. Use them to spark curiosity, then check primary timelines.` },
      ],
    },
    ...(richLessons.length > 0
      ? richLessons.map((l, idx) => ({
          key: `lesson-${idx}`,
          pillLabel: l.pillLabel || `Lesson ${idx + 1}`,
          title: l.title,
          summary: `${l.connection ? `**${l.connection}**\n\n` : ""}${l.summary}`,
          deepDive: l.deepDive,
      deepDiveHeading:
        idx === 0
          ? "Why this starts the arc (and leads to Lesson 2)"
          : idx === richLessons.length - 1
          ? `How this ties all ${richLessons.length} lessons together`
          : `How this connects into Lesson ${idx + 2}`,
          keyPoints: l.keyPoints,
          mistakes: l.mistakes,
          practiceSteps: l.practiceSteps,
          example: l.example,
          faqs: l.faqs,
        }))
      : item.lessons.map((lesson, idx) => ({
          key: `lesson-${idx}`,
          pillLabel: `Lesson ${idx + 1}`,
          title: `Lesson ${idx + 1} from ${item.title}`,
          summary: lesson,
          keyPoints: [`Taken from **${item.title}** (${item.type}, ${item.year}).`],
          example: `Apply this lesson during your next project sprint.`,
          faqs: [{ q: `How does this lesson help today?`, a: lesson }],
        }))),
    {
      key: "why-watch",
      pillLabel: "Why Watch",
      title: `Why Students Should Explore ${item.title}`,
      summary: item.whyStudentsShouldWatch,
      deepDive:
        `**Full synthesis across all 3 lessons:**\n` +
        richLessons.map((l) => `- **${l.title}:** ${l.connection}`).join("\n"),
      deepDiveHeading: "What you walk away with",
      keyPoints: richLessons.length
        ? richLessons.map((l) => `${l.title} — ${l.summary}`)
        : item.lessons,
      example: `Discussion prompt: watch with friends or classmates and debate which decision you would have made differently.`,
      faqs: [
        { q: `Where can I check verified cast, release info, and history?`, a: `Use the official Wikipedia / IMDb reference links at the bottom of this panel (last checked ${item.lastCheckedDate}).` },
        { q: `What should I read next in Project S?`, a: `Pair this title with the **Connected Career Paths** links below or check the related founders inside **Vision Journeys**.` },
      ],
    },
  ];

  return {
    crumbTitle: item.title,
    sectionLabel: "Summary & Lessons",
    siblingHeading: `Inside ${item.title}`,
    contextType: "movie",
    contextId: item.id,
    contextTitle: item.title,
    statusStepId: `movie-${item.id}`,
    reviewStatus: item.reviewStatus,
    lastCheckedDate: item.lastCheckedDate,
    sources: item.sources,
    exampleLabel: "Study note",
    starterDoubts: (entry) => [
      `What is the single biggest lesson from ${item.title}?`,
      `What parts of ${item.title} are dramatized vs. real history?`,
      `How does ${entry.title} help a college student?`,
    ],
    items,
    activeKey: items.some((x) => x.key === activeKey) ? activeKey : items[0]?.key,
  };
}
