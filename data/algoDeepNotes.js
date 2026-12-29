/**
 * Version 3 — Deep Inline Handwritten-Notes Extensions for ALL 8 Algorithms (`data/algoDeepNotes.js`).
 *
 * Shown directly inside `#/algorithms/<id>` ("Open notes") — so students get a complete
 * visual diagram, worked numeric/input trace, comparison table, real interview questions,
 * and cross-module connections immediately on the page without needing to hunt inside drawers.
 */
export const ALGO_DEEP_NOTES = {
  "google-search": {
    asciiFlow:
`[Known URLs / Sitemaps]
        │
        ▼
  1. Googlebot Crawl  ──respect──▶  robots.txt & rate limits
        │
        ▼
  2. Parse & Deduplicate  ──────▶  Pick Canonical URL
        │
        ▼
  3. Build Inverted Index  ─────▶  "python" → [doc12, doc88, ...]
        │
        ▼
  4. Query Intent (BERT) + Rank (PageRank + Relevance + Freshness)
        │
        ▼
  5. Spam Filter & Top-10 Results Served (~ms)`,
    workedExample: {
      title: "Tracing Query: “python tutorial for beginners in india”",
      steps: [
        "**Tokenize & understand intent (BERT):** Notices `'for beginners'` wants simple explanations, NOT CPython compiler specs, and `'india'` favors accessible free content.",
        "**Inverted index lookup:** Intersects posting lists for `python` ∩ `tutorial` ∩ `beginner`, instantly narrowing billions of URLs down to a matching candidate pool.",
        "**Score signals:** Ranks official docs, trusted universities, and helpful guides higher than keyword-stuffed spam pages using PageRank links, freshness, mobile speed, and content quality.",
        "**Deduplicate & serve:** Picks one canonical URL per duplicate article and renders titles, snippets, and sitelinks in a fraction of a second.",
      ],
    },
    comparison: {
      title: "Crawling vs. Indexing vs. Ranking",
      headers: ["Stage", "Input", "Output", "Main Challenge"],
      rows: [
        ["Crawling", "Seed URLs & outbound links", "Raw HTML + rendered DOM", "Infinite URL traps & polite rate limits"],
        ["Indexing", "Fetched pages", "Inverted index (`word → doc IDs`)", "Duplicate URLs & massive storage"],
        ["Ranking", "User query + candidate docs", "Ordered top results", "Spam defense, intent & freshness"],
      ],
    },
    interviewQuestions: [
      "Design a mini search engine over 100,000 college notes in Python — what data structure powers instant lookup?",
      "Explain why `word → [doc IDs]` (inverted index) beats scanning every document, and how TF-IDF or BM25 scores matches.",
      "Why can't PageRank alone stop modern AI-generated spam? What extra signals matter?",
    ],
    connectedCompanies: ["google"],
    connectedVisions: ["larry-page-sergey-brin"],
    connectedMovies: [],
  },
  "spotify-recommendations": {
    asciiFlow:
`  ┌─ User Plays / Saves / Skips ─▶ Collaborative Filtering ─┐
  │                                                          ▼
[New / Returning Listener] ─▶ Audio Spectrograms (Content) ─▶ Hybrid Triangulation ─▶ Rank & Shuffle
  │                                                          ▲
  └─ Music Blogs / Playlists ───▶ NLP Text Embeddings ───────┘
        │
        ▼
  Personalized Shelves (Discover Weekly: ~30 fresh picks every Monday)`,
    workedExample: {
      title: "How Monday’s Discover Weekly Picks Track #14 for a Hostel Student",
      steps: [
        "**Collaborative signal:** You replay A.R. Rahman + Anuv Jain late at night. Students with similar playlists also save a lesser-known indie Hindi song `Track X`.",
        "**Content/audio signal:** Audio model checks `Track X` waveform — soft acoustic guitar, low tempo (~82 BPM), gentle vocals matching your night-study vibe.",
        "**NLP check:** Public playlist descriptions around `Track X` contain words like `'late night'`, `'chill'`, `'hostel study'` — confirming cultural mood fit.",
        "**Filter & blend:** Removes tracks you already heard, avoids putting 5 tracks by the same artist back-to-back, and slots `Track X` cleanly at #14.",
      ],
    },
    comparison: {
      title: "Collaborative vs. Content-Based vs. NLP Triangulation",
      headers: ["Signal", "Reads", "Solves", "Blind Spot"],
      rows: [
        ["Collaborative Filtering", "Plays, saves, playlists, skips", "Surprising cross-genre gems", "Cold start (0 plays)"],
        ["Content-Based Audio", "Raw waveforms & spectrograms", "Brand-new tracks day 0", "Can repeat identical sound"],
        ["NLP Web/Playlist Text", "Reviews, tags, playlist titles", "Mood & cultural context", "Obscure songs with zero text"],
      ],
    },
    interviewQuestions: [
      "How would you solve the cold-start problem for a brand-new regional artist uploaded 10 minutes ago?",
      "Why is a skip at 0:06 a noisy negative signal compared to tapping 'Hide this song'?",
      "Explain why hybrid recommendation beats pure collaborative filtering.",
    ],
    connectedCompanies: [],
    connectedVisions: [],
    connectedMovies: [],
  },
  "instagram-feed-reels": {
    asciiFlow:
`[Billions of Posts / Reels]
        │
        ▼
  1. Inventory Pool (accounts you follow + discovery candidates)
        │
        ▼
  2. Lightweight Integrity & Safety Filters (remove spam / duplicates)
        │
        ▼
  3. Multi-Task ML Scorer: P(watch_end), P(save), P(share), P(skip)
        │
        ▼
  4. Re-rank for Diversity (no 5 posts from 1 creator) ─▶ Feed / Reels / Stories`,
    workedExample: {
      title: "Scoring Two Competing Reels (Coding Tip vs. Clickbait Meme)",
      steps: [
        "**Candidate A (40s Python tip):** Model predicts `P(watch_end)=0.55`, `P(save)=0.14`, `P(share)=0.09`, `P(quick_skip)=0.20` — high utility!",
        "**Candidate B (loud prank clip):** Model predicts `P(like)=0.12`, `P(save)=0.005`, `P(share)=0.01`, `P(quick_skip)=0.55`.",
        "**Weighted score:** Saves & DM shares signal genuine value, so **Candidate A** outranks Candidate B even with fewer casual double-taps.",
        "**Diversity pass:** Caps consecutive coding reels so the feed stays balanced instead of monotonous.",
      ],
    },
    comparison: {
      title: "Feed vs. Stories vs. Reels Ranking Intent",
      headers: ["Surface", "Primary Pool", "Strongest Positive Signal", "Goal"],
      rows: [
        ["Stories", "Followed friends & close circles", "Replies & consistent taps", "Catch up with people you know"],
        ["Home Feed", "Followed accounts + suggested", "Time spent, comments, saves", "Balanced personal updates"],
        ["Reels", "Broad discovery creators", "Watch completion & DM shares", "Entertain & discover new creators"],
      ],
    },
    interviewQuestions: [
      "Why do social feeds use multi-task prediction (`P(like)`, `P(share)`, `P(skip)`) instead of a single click model?",
      "If one creator uploads 20 posts in an hour, how should ranking prevent feed flooding?",
      "What negative signals stop an accidental click from hijacking your whole feed?",
    ],
    connectedCompanies: ["meta"],
    connectedVisions: [],
    connectedMovies: ["the-social-network"],
  },
  "snapchat-spotlight-lens": {
    asciiFlow:
`[Live Phone Camera Frame (~60 FPS = 16.7ms budget)]
        │
        ▼
  1. On-Device Face Detector  ──(first frame / lock)──▶  Face Box
        │
        ▼
  2. Lightweight Landmark Tracker (eyes, nose, jaw, lips)
        │
        ▼
  3. Temporal Smoothing (Kalman / moving avg — stop jitter!)
        │
        ▼
  4. 3D Mesh + Lighting + GPU Shader Render  ──▶  Screen (~8–14ms total)`,
    workedExample: {
      title: "Staying Inside a 16.7ms Frame Budget on a Mid-Range Android Phone",
      steps: [
        "**Frame 1:** Runs fast quantized face detector (~6ms) to find the face box, keeping full-resolution rendering smooth.",
        "**Frames 2–30:** Skips heavy detection and runs tiny landmark tracking (~2–3ms) strictly inside the cropped region around last frame's face.",
        "**Smooth jitter:** Blends `70% current + 30% previous` coordinates so AR sunglasses stay rock-steady instead of vibrating.",
        "**Render effect:** Maps 3D geometry onto eye/nose landmarks and blends shadows using a GPU shader (~4ms) — hitting 60 FPS offline with zero cloud round-trip!",
      ],
    },
    comparison: {
      title: "On-Device Inference vs. Cloud Inference for AR",
      headers: ["Dimension", "On-Device (Snap/Edge)", "Cloud Server"],
      rows: [
        ["Latency", "Single-digit ms (instant)", "100–500ms+ network round-trip"],
        ["Privacy & Data", "Frames stay on phone", "Requires uploading live video"],
        ["Compute Limit", "Tight RAM/battery/thermals", "Huge GPUs available"],
        ["Model Size", "Compact quantized (INT8/FP16)", "Multi-billion parameter models"],
      ],
    },
    interviewQuestions: [
      "Why is uploading camera frames to a cloud API impossible for real-time 60 FPS AR lenses?",
      "What causes AR filters to jitter frame-to-frame, and how does temporal smoothing fix it (plus its lag trade-off)?",
      "How does quantization help fit vision models onto mid-range mobile NPUs?",
    ],
    connectedCompanies: ["qualcomm", "apple"],
    connectedVisions: [],
    connectedMovies: [],
  },
  "uber-matching-dispatch": {
    asciiFlow:
`[Rider GPS + Driver GPS Stream]
        │
        ▼
  1. Map Coordinates to H3 Hexagon Cell IDs (O(1) neighbor lookup)
        │
        ▼
  2. Road-Graph ETA Estimates (Dijkstra / A* on live traffic speeds)
        │
        ▼
  3. Collect Short Batch Window (e.g. a few seconds of open requests)
        │
        ▼
  4. Bipartite Global Matching (minimize TOTAL city wait + deadhead km)
        │
        ▼
  5. Confirm Dispatch + Continuous Surge/Supply Balance Check`,
    workedExample: {
      title: "Why Batch Matching Beats Naive Greedy Nearest-Driver",
      steps: [
        "**Naive greedy:** Rider A requests first and grabs Driver 1 (2 min away). 2 seconds later, Rider B requests nearby — only Driver 2 (12 min away!) is left → **Total wait = 14 min**.",
        "**Global batch swap:** Holding 3 seconds lets the solver check both pairs jointly: Rider A → Driver 2 (4 min), Rider B → Driver 1 (3 min) → **Total wait = 7 min!**",
        "**H3 shortcut:** Checking only Driver IDs inside the rider's H3 hex + 6 equal-distance neighbor hexes skips scanning thousands of distant drivers.",
      ],
    },
    comparison: {
      title: "Greedy Dispatch vs. Batched Bipartite Matching",
      headers: ["Approach", "Decision Scope", "Total Wait / Deadhead", "Trade-off"],
      rows: [
        ["Greedy Nearest", "One rider immediately", "Often worse globally", "Slightly faster initial tap feedback"],
        ["Batched Matching", "Multiple riders & drivers together", "Noticeably lower total wait", "Short ~2–5s matching pause"],
      ],
    },
    interviewQuestions: [
      "Why does Uber use hexagons (H3) instead of a simple latitude/longitude square grid?",
      "Walk through a 2×2 matrix where greedy nearest-driver performs worse than global bipartite matching.",
      "Why aren't straight-line Haversine distances enough for accurate city ETAs?",
    ],
    connectedCompanies: [],
    connectedVisions: [],
    connectedMovies: [],
  },
  "zomato-swiggy-delivery": {
    asciiFlow:
`[Customer Cart] ──▶ 1. Predict Kitchen Prep Time (KPT) from dish, load & history
                             │
[Live Rider GPS] ────────────┤
                             ▼
            2. Split ETA: First-Mile + KPT Wait + Last-Mile (monsoon/traffic)
                             │
                             ▼
            3. Order Batching Check (same corridor? max extra delay safe?)
                             │
                             ▼
            4. Dispatch Just-In-Time (minimize cold food AND rider wait!)
                             │
                             ▼
            5. Probabilistic ETA Band (stable P50/P90 updates on map)`,
    workedExample: {
      title: "Why Your Rider Isn’t Assigned Immediately at Checkout",
      steps: [
        "**Order placed at 8:00 PM:** Restaurant gets biryani + naan ticket. ML predicts `KPT = 22 min` (8:22 PM) because Sunday 8 PM adds +7 min load.",
        "**Bad early dispatch (8:00 PM):** Rider reaches at 8:05 PM and stands idle 17 minutes outside the kitchen — wasting city fleet supply!",
        "**Smart just-in-time dispatch (8:15 PM):** Assigns a rider who is 7 min away — arriving right at 8:22 PM as the bag is sealed hot!",
        "**Batching check:** If another hostel order pops up 150m away on the exact route adding only +3 min, batching saves cost for both orders.",
      ],
    },
    comparison: {
      title: "First-Mile vs. Kitchen Prep vs. Last-Mile",
      headers: ["Leg", "What Happens", "Main Delay Driver"],
      rows: [
        ["First-Mile", "Rider drives to restaurant", "Traffic & signal queues"],
        ["Kitchen Prep (KPT)", "Food cooked & packed indoors", "Walk-in crowd & item complexity (no live GPS inside!)"],
        ["Last-Mile", "Restaurant → customer door", "Gate security, hostel towers, rain & parking"],
      ],
    },
    interviewQuestions: [
      "Why is Kitchen Prep Time often harder to model accurately than road driving time?",
      "If a restaurant owner taps 'Food Ready' early to hit metrics, how can ML detect and correct that label bias?",
      "When should an order-batching algorithm refuse to combine two nearby orders?",
    ],
    connectedCompanies: ["swiggy"],
    connectedVisions: ["deepinder-goyal"],
    connectedMovies: [],
  },
  "youtube-recommendations": {
    asciiFlow:
`[Millions / Billions of Videos]
        │
        ▼
  Stage 1: Candidate Generation (Two-Tower Neural Nets + ANN Vector Lookup)
           Narrows billions ─▶ ~hundreds of relevant candidates (high RECALL)
        │
        ▼
  Stage 2: Fine Ranking (Rich cross-features: history, length, device, language)
           Scores expected watch time + satisfaction (high PRECISION)
        │
        ▼
  Stage 3: Business & Trust Layer (freshness, diversity, clickbait/safety filters)
        │
        ▼
  Home Feed / Up-Next Queue`,
    workedExample: {
      title: "Why a 12-Minute Tutorial Beats a Clickbait Short in Ranking",
      steps: [
        "**Video A (Clickbait):** `'Secret Python Hack!'` — `P(click)=0.18`, average watch = `6 sec`, high bounce-back rate.",
        "**Video B (Clean tutorial):** `'SQL JOINs Visual Guide'` — `P(click)=0.08`, average watch = `8 min 30 sec`, high completion + positive survey signal.",
        "**Expected Watch Time score:** `0.08 × 510s = 40.8s` **vs.** `0.18 × 6s = 1.08s` — Video B crushes clickbait cleanly!",
      ],
    },
    comparison: {
      title: "Stage 1 (Candidate Gen) vs. Stage 2 (Ranking)",
      headers: ["Stage", "Scale", "Goal", "Typical Model"],
      rows: [
        ["Stage 1: Retrieve", "Millions → Hundreds", "High Recall (don't miss gems)", "Two-Tower embeddings + ANN (FAISS/HNSW)"],
        ["Stage 2: Rank", "Hundreds → Dozens", "High Precision (best on top)", "Deep network with rich cross-features"],
      ],
    },
    interviewQuestions: [
      "Why can't YouTube use one giant deep network to score every video directly on every home refresh?",
      "What goes wrong if a recommender optimizes raw click-through rate (CTR) alone?",
      "Where does this exact 2-stage Retrieve → Rank pattern appear in RAG / AI Engineering?",
    ],
    connectedCompanies: ["google"],
    connectedVisions: ["larry-page-sergey-brin"],
    connectedMovies: [],
  },
  "chatgpt-llms": {
    asciiFlow:
`[User Prompt] ──▶ 1. Tokenize (BPE sub-word IDs)
                        │
                        ▼
               2. Embed + Positional Encoding (RoPE)
                        │
                        ▼
               3. Transformer Blocks × N:
                  [Masked Self-Attention + KV-Cache] → [FFN / MoE]
                        │
                        ▼
               4. Output Logits → Softmax → Sample Next Token (temp / top-p)
                        │
                        └───(append token & repeat until STOP!)───┐
                                                                  ▼
               5. Decode Token IDs ─▶ Stream Readable Reply`,
    workedExample: {
      title: "Why ‘Next-Token Prediction’ Turns Into a Helpful Assistant",
      steps: [
        "**Pre-training:** Reads trillions of tokens across web text & code learning language grammar, concepts, and coding patterns inside weights.",
        "**Post-training (SFT + RLHF/DPO/GRPO):** Learns to *follow questions*, admit uncertainty, stay safe, and think step-by-step instead of rambling randomly.",
        "**Inference loop:** Reads your prompt once in parallel (**Prefill**, populating **KV-Cache**), then generates 1 token per step (**Decode**) until emitting `<EOS>`.",
      ],
    },
    comparison: {
      title: "Pre-Training vs. SFT vs. RLHF / DPO / GRPO",
      headers: ["Stage", "Data Used", "What It Teaches", "Compute Scale"],
      rows: [
        ["Pre-training", "Trillions of web/code tokens", "Language, world & coding patterns", "Massive GPU clusters"],
        ["SFT", "Curated Q&A / instruction pairs", "Helpful assistant format", "Small to medium"],
        ["RLHF / DPO / GRPO", "Ranked pairs / verifiable tests", "Safety, judgment & reasoning", "Medium (targeted)"],
      ],
    },
    interviewQuestions: [
      "Trace one user prompt from raw string through tokenizer, prefill, KV-cache, sampling, and stop token.",
      "Why does prefill scale differently from single-token decoding on GPU memory bandwidth?",
      "If an LLM gives a confident fake citation, why did it happen — and how does RAG fix it?",
    ],
    connectedCompanies: ["sarvam-ai", "microsoft", "nvidia"],
    connectedVisions: ["sam-altman", "jensen-huang"],
    connectedMovies: ["alphago-documentary"],
  },
};
