/**
 * Math & Stats, Coding & Engineering, Research & Academic, and Careers & Learning doubts library (25 entries).
 * Merged into CONCEPTS inside data/concepts.js.
 * Every entry starts as `reviewStatus: "draft"` with `lastCheckedDate: null`
 * until reviewed by a maintainer against its linked primary source.
 */
export const FOUNDATIONS_CONCEPTS = [
  // --- Math & Stats ---
  {
    id: "linear-algebra-basics",
    title: "Vectors, Matrices & Dot Products",
    category: "Math & Stats",
    difficulty: "Foundations",
    summary:
      "Vectors are ordered lists of numbers (like embeddings or feature rows); matrices are 2D grids of numbers (datasets or neural layer weights); dot products measure alignment.",
    whyItMatters:
      "Every embedding search, neural network layer, and PCA projection is matrix multiplication and cosine similarity underneath.",
    example:
      "A student profile `[CGPA, projects, SQL_score]` is a 3-number vector; comparing two vectors via dot product / cosine similarity scores how closely they align.",
    faqs: [
      {
        q: "How much linear algebra do I actually need before coding AI apps?",
        a: "Comfort with vectors, matrix shapes (`(m×n) · (n×p)`), dot products, and cosine similarity covers most beginner needs—go deeper for ML research.",
      },
      {
        q: "Why do shape mismatch errors happen constantly in PyTorch/NumPy?",
        a: "Matrix multiplication requires inner dimensions to match (`(3, 4) @ (4, 2)` works; `(3, 4) @ (3, 2)` crashes). Always print `.shape` when debugging.",
      },
    ],
    relatedConceptIds: ["embeddings", "vector-search", "neural-networks", "clustering-pca"],
    relatedRoadmapIds: ["ml-engineer", "data-scientist", "ai-engineer"],
    sources: [{ label: "NumPy Documentation", url: "https://numpy.org/doc/stable/", note: "Official docs for arrays, broadcasting, and linalg." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter conceptual overview.",
  },
  {
    id: "probability-bayes",
    title: "Probability, Distributions & Bayes' Rule",
    category: "Math & Stats",
    difficulty: "Foundations",
    summary:
      "Probability quantifies uncertainty from 0 to 1. Distributions (Normal, Binomial, etc.) describe how data spreads, and Bayes' rule updates beliefs after seeing new evidence.",
    whyItMatters:
      "Language models output token *probabilities*, classifiers estimate class *probabilities*, and A/B tests rely on probability distributions.",
    example:
      "A 95%-accurate medical test for a rare disease can still produce mostly false alarms when the disease is very uncommon—Bayes' rule shows why base rates matter.",
    faqs: [
      {
        q: "Is correlation the same as causation?",
        a: "No! Ice cream sales and sunburns rise together because of hot weather (a confounder)—not because ice cream causes sunburns.",
      },
      {
        q: "What is conditional probability `P(A | B)`?",
        a: "The probability of A *given* that B already happened—the exact core idea behind next-token prediction `P(next_token | previous_tokens)`.",
      },
    ],
    relatedConceptIds: ["statistics-hypothesis-testing", "roc-auc-ab-testing", "llm", "temperature-top-p"],
    relatedRoadmapIds: ["data-scientist", "ml-engineer"],
    sources: [{ label: "NumPy Documentation", url: "https://numpy.org/doc/stable/", note: "Random sampling and probability distribution utilities." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter conceptual overview.",
  },
  {
    id: "statistics-hypothesis-testing",
    title: "Mean/Median, Variance, p-Values & Confidence Intervals",
    category: "Math & Stats",
    difficulty: "Foundations",
    summary:
      "Summary stats describe center (mean vs. median) and spread (variance/std dev). Hypothesis testing checks whether an observed difference could plausibly be random chance.",
    whyItMatters:
      "Helps Data Scientists avoid being fooled by outliers, tiny sample sizes, or meaningless 0.2% fluctuations.",
    example:
      "If 9 students earn ₹6 LPA and 1 earns ₹60 LPA, the **mean** jumps to ₹11.4 LPA, while the **median** honestly shows ₹6 LPA as typical.",
    faqs: [
      {
        q: "Does `p < 0.05` mean the effect is huge or guaranteed true?",
        a: "No! It only signals the data would be fairly surprising under the null hypothesis—tiny useless effects can hit `p < 0.05` with huge sample sizes.",
      },
      {
        q: "Why report confidence intervals instead of only a single average?",
        a: "A CI (e.g., `72% ± 4%`) communicates uncertainty transparently so stakeholders know how tight your estimate actually is.",
      },
    ],
    relatedConceptIds: ["probability-bayes", "roc-auc-ab-testing", "data-cleaning"],
    relatedRoadmapIds: ["data-scientist", "ml-engineer"],
    sources: [{ label: "pandas Documentation", url: "https://pandas.pydata.org/docs/", note: "Descriptive stats and summary utilities." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter conceptual overview.",
  },
  {
    id: "calculus-for-ml",
    title: "Derivatives, Gradients & Chain Rule",
    category: "Math & Stats",
    difficulty: "Intermediate",
    summary:
      "A derivative measures rate of change (slope); a gradient packs partial derivatives across all weights; the chain rule multiplies slopes layer-by-layer during backpropagation.",
    whyItMatters:
      "Explains *how* models learn from errors and why exploding/vanishing gradients happen in deep networks.",
    example:
      "If turning a volume knob slightly right increases loudness fast, its derivative is large and positive—so to make music quieter, you nudge the knob left.",
    faqs: [
      {
        q: "Do I have to compute gradients by hand in real ML code?",
        a: "No—frameworks like PyTorch use automatic differentiation (`autograd`), though knowing the chain rule lets you debug broken training loops.",
      },
      {
        q: "What is a partial derivative?",
        a: "The slope with respect to *one* weight while temporarily holding every other weight constant.",
      },
    ],
    relatedConceptIds: ["gradient-descent-backprop", "loss-functions", "linear-algebra-basics"],
    relatedRoadmapIds: ["ml-engineer"],
    sources: [{ label: "PyTorch Official Tutorials", url: "https://pytorch.org/tutorials/", note: "Hands-on autograd introduction." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter conceptual overview.",
  },

  // --- Coding & Engineering ---
  {
    id: "python-for-ai",
    title: "Python Essentials, NumPy & pandas",
    category: "Coding & Engineering",
    difficulty: "Foundations",
    summary:
      "Python is the primary language for AI, ML, and Data Science because of its clean syntax and rich ecosystem (NumPy for arrays, pandas for tables, PyTorch/scikit-learn for models).",
    whyItMatters:
      "Solid fundamentals (functions, dicts, list comprehensions, exceptions, file I/O, virtual environments) prevent hours of stuck debugging later.",
    example:
      "Reading a messy CSV with `pandas`, grouping totals per city in 3 lines, and plotting or saving clean JSON for a web dashboard.",
    faqs: [
      {
        q: "How much Python should I know before starting ML or LLMs?",
        a: "Loops, functions, dicts/lists, JSON reading, `pip`/venvs, basic OOP, and HTTP calls—don't get trapped watching 60-hour syntax playlists before building!",
      },
      {
        q: "Do I need C++ for AI jobs?",
        a: "Mostly for inference-engine, CUDA, or low-level robotics roles. Most AI/ML/Data Science roles primarily use Python + SQL.",
      },
    ],
    relatedConceptIds: ["venv-dependencies", "sql-databases", "data-cleaning", "apis-rest-http"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [{ label: "Python Official Tutorial", url: "https://docs.python.org/3/", note: "Official language documentation." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Practice with tiny CLI scripts early.",
  },
  {
    id: "apis-rest-http",
    title: "APIs, REST, HTTP & JSON",
    category: "Coding & Engineering",
    difficulty: "Foundations",
    summary:
      "An API lets two programs talk over the web using HTTP methods (`GET`, `POST`), status codes (`200`, `400`, `401`, `429`, `500`), headers, and JSON payloads.",
    whyItMatters:
      "Almost every AI app sends prompts to a backend endpoint via `POST`, receives JSON, handles rate limits (`429`), and renders the result safely.",
    example:
      "A frontend asking `POST /api/ask` with `{ \"question\": \"What is RAG?\" }` works like ordering at a counter and receiving a packed JSON response.",
    faqs: [
      {
        q: "What do status codes 401, 404, 429, and 500 mean?",
        a: "`401` = bad/missing auth key, `404` = endpoint not found, `429` = rate limit hit, `500` = server bug/crash.",
      },
      {
        q: "What is CORS?",
        a: "A browser security rule controlling whether one origin (like `file://` or site A) can read responses from another origin (site B).",
      },
    ],
    relatedConceptIds: ["api-keys-env", "prompting-structured-output", "system-design-basics", "python-for-ai"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer"],
    sources: [
      { label: "MDN Web Docs — HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", note: "Canonical HTTP methods, headers, and status codes." },
      { label: "FastAPI Documentation", url: "https://fastapi.tiangolo.com/", note: "Popular Python REST API framework." },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Test APIs with curl or FastAPI docs.",
  },
  {
    id: "git-github",
    title: "Git, GitHub, Branches & Pull Requests",
    category: "Coding & Engineering",
    difficulty: "Foundations",
    summary:
      "Git tracks version history of your code locally via commits and branches; GitHub hosts repositories remotely so teams collaborate safely through Pull Requests (PRs).",
    whyItMatters:
      "Recruiters check readable commit history, READMEs, and clean `.gitignore` files—and you'll never accidentally lose working code before a demo again.",
    example:
      "Instead of saving `project_final_v2_REAL.zip`, create a branch `feat/search`, commit clean changes, push, and merge via a reviewed PR.",
    faqs: [
      {
        q: "What is the difference between Git and GitHub?",
        a: "Git is the version-control tool running on your laptop; GitHub is a cloud website hosting Git repositories plus PRs and issues.",
      },
      {
        q: "What should ALWAYS go in `.gitignore`?",
        a: "`.env` files containing API keys, virtual environments (`venv/`), `node_modules/`, `__pycache__/`, and giant raw datasets.",
      },
    ],
    relatedConceptIds: ["api-keys-env", "open-source-contributions", "building-projects-portfolio"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [
      { label: "Git Official Documentation", url: "https://git-scm.com/doc", note: "Reference for commits, branches, and rebasing." },
      { label: "GitHub Docs", url: "https://docs.github.com/en", note: "Guides for PRs, issues, and repository workflows." },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Practice branches on a small personal repo.",
  },
  {
    id: "venv-dependencies",
    title: "Virtual Environments & Dependencies",
    category: "Coding & Engineering",
    difficulty: "Foundations",
    summary:
      "A virtual environment (`venv`, `uv`, or `conda`) isolates one project's Python packages and versions so updating library X never breaks another project.",
    whyItMatters:
      "Prevents the classic 'works on my laptop, crashes on my teammate's laptop' nightmare in college team projects.",
    example:
      "Project A needs `scikit-learn 1.3`, Project B needs `1.6`—separate virtual folders keep both happy with zero conflicts.",
    faqs: [
      {
        q: "Should I commit the `venv/` folder to GitHub?",
        a: "No! Add `venv/` to `.gitignore` and commit only `requirements.txt` (or `pyproject.toml` + lockfile) so teammates reinstall cleanly.",
      },
      {
        q: "What is `ModuleNotFoundError` after running `pip install`?",
        a: "Usually your editor or terminal ran a *different* Python interpreter than the one where you installed the package.",
      },
    ],
    relatedConceptIds: ["python-for-ai", "docker-containers", "git-github"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [{ label: "Python Official Docs — venv", url: "https://docs.python.org/3/", note: "Standard library environment isolation." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter practical guide.",
  },
  {
    id: "api-keys-env",
    title: "API Keys, .env Files & Secret Safety",
    category: "Coding & Engineering",
    difficulty: "Foundations",
    summary:
      "API keys authenticate your app and bill your quota. They belong strictly in server-side environment variables or a gitignored `.env` file—never inside frontend JS, screenshots, or GitHub.",
    whyItMatters:
      "Bots continuously scan public GitHub repos and steal leaked keys within seconds, draining free credits or running up surprise bills.",
    example:
      "Commit a blank `.env.example` template (`GEMINI_API_KEY=`), store your real key only in `.env`, add `.env` to `.gitignore`, and call the API from your backend server.",
    faqs: [
      {
        q: "What should I do if I accidentally pushed an API key to GitHub?",
        a: "Rotate (revoke and regenerate) the key IMMEDIATELY in the provider dashboard—simply deleting the line in a new commit still leaves it in Git history!",
      },
      {
        q: "Why can't I put my key inside React/HTML/JavaScript directly?",
        a: "Anything sent to the browser is readable by every visitor via View Source or DevTools Network tab.",
      },
    ],
    relatedConceptIds: ["apis-rest-http", "git-github", "prompt-injection-guardrails"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer"],
    sources: [{ label: "OWASP Top 10 for LLM Apps", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/", note: "Secret handling and exposure guidance." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Treat leaked keys as compromised immediately.",
  },
  {
    id: "docker-containers",
    title: "Docker, Images & Containers",
    category: "Coding & Engineering",
    difficulty: "Intermediate",
    summary:
      "Docker packages your app code, Python version, system libraries, and startup command into a portable image that runs identically inside an isolated container anywhere.",
    whyItMatters:
      "Essential when deploying ML APIs, backend workers, or multi-service projects to cloud servers without manual OS setup headaches.",
    example:
      "An image is like a frozen recipe box with exact ingredients; a container is a live running dish cooked cleanly on your laptop or a cloud VM.",
    faqs: [
      {
        q: "Is a Docker container the same as a Virtual Machine?",
        a: "No—containers share the host OS kernel, making them much lighter and faster to start than full VMs.",
      },
      {
        q: "What should I avoid copying into a Docker image?",
        a: "`.env` secrets, `.git/`, caches, and huge local folders—list them in `.dockerignore` and pass secrets at runtime.",
      },
    ],
    relatedConceptIds: ["venv-dependencies", "cloud-gpus", "system-design-basics"],
    relatedRoadmapIds: ["ml-engineer", "ai-engineer"],
    sources: [{ label: "Docker Get Started", url: "https://docs.docker.com/get-started/", note: "Official container and Dockerfile guide." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter conceptual overview.",
  },
  {
    id: "cloud-gpus",
    title: "Cloud Compute, GPUs & VRAM",
    category: "Coding & Engineering",
    difficulty: "Beginner",
    summary:
      "CPUs handle general sequential tasks well; GPUs run thousands of simple math ops in parallel—making them ideal for neural nets and LLM inference. VRAM is fast on-GPU memory.",
    whyItMatters:
      "Running out of VRAM (`CUDA out of memory`) is the #1 blocker when students first fine-tune models or host open weights.",
    example:
      "You don't need a ₹2 lakh laptop to learn AI—most students start with APIs, small CPU models, or short free-tier cloud notebook sessions.",
    faqs: [
      {
        q: "Why does VRAM matter more than GPU clock speed for LLMs?",
        a: "Model weights plus KV cache must fit inside VRAM to run quickly; if they spill to regular RAM, speed collapses dramatically.",
      },
      {
        q: "Quick way to estimate VRAM needed?",
        a: "Very roughly: FP16 ≈ 2 bytes/parameter (+ context overhead), INT4 ≈ 0.5–0.7 bytes/parameter (+ overhead).",
      },
    ],
    relatedConceptIds: ["quantization", "local-llms", "lora-peft", "kv-cache"],
    relatedRoadmapIds: ["ml-engineer", "ai-engineer"],
    sources: [{ label: "PyTorch Official Tutorials", url: "https://pytorch.org/tutorials/", note: "GPU tensors and memory usage docs." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter hardware guide.",
  },
  {
    id: "dsa-for-ai",
    title: "DSA & Big-O Complexity for Interviews",
    category: "Coding & Engineering",
    difficulty: "Intermediate",
    summary:
      "Data Structures & Algorithms (arrays, hash maps, stacks, queues, trees, graphs, sorting, DP) plus Big-O time/space complexity analyze how code scales as input grows.",
    whyItMatters:
      "Even AI/ML hiring rounds at major tech companies in India commonly include a coding screen testing clean Python/C++/Java problem-solving.",
    example:
      "Switching duplicate checking from nested loops (`O(n²)`) to a `set` (`O(n)`) turns a 10-second freeze on 100,000 rows into a 10-millisecond lookup.",
    faqs: [
      {
        q: "Do I need 800 LeetCode hard problems for AI roles?",
        a: "Usually not—solid fluency in arrays, hash maps, strings, recursion/trees, BFS/DFS, sliding window, and explaining time/space trade-offs covers most entry screens.",
      },
      {
        q: "What should I balance alongside DSA?",
        a: "Ship 2–3 real, clean deployed projects with clear READMEs and evaluations—strong AI portfolios stand out beside coding basics.",
      },
    ],
    relatedConceptIds: ["python-for-ai", "resumes-interviews", "system-design-basics"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [{ label: "Python Official Docs", url: "https://docs.python.org/3/", note: "Built-in lists, dicts, sets, heapq, and collections." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter career prep overview.",
  },
  {
    id: "system-design-basics",
    title: "System Design & Caching Basics",
    category: "Coding & Engineering",
    difficulty: "Intermediate",
    summary:
      "System design connects clients, APIs, databases, caches, queues, and monitoring so an app stays reliable, fast, and affordable under real traffic.",
    whyItMatters:
      "Helps you turn a notebook demo into a real product with timeouts, retries, caching, rate limits, and clean failure messages.",
    example:
      "Caching repeated identical queries for 5 minutes avoids paying LLM API tokens over and over when 500 students ask the same syllabus question.",
    faqs: [
      {
        q: "What are the 4 basics every student AI app should handle?",
        a: "Request timeouts, graceful errors on rate limits (`429`), input validation/size caps, and hiding API keys behind a server.",
      },
      {
        q: "Do students need Kubernetes for a hackathon project?",
        a: "No! Start with one clean backend server and simple storage; scale infrastructure only when real traffic justifies it.",
      },
    ],
    relatedConceptIds: ["apis-rest-http", "latency-throughput", "docker-containers", "testing-debugging"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer"],
    sources: [{ label: "FastAPI Documentation", url: "https://fastapi.tiangolo.com/", note: "Production-ready Python API patterns." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter architecture guide.",
  },
  {
    id: "testing-debugging",
    title: "Unit Testing, Logging & Debugging",
    category: "Coding & Engineering",
    difficulty: "Beginner",
    summary:
      "Unit tests verify small functions behave correctly automatically; structured logs record inputs/errors safely (never secrets!) so bugs are easy to trace.",
    whyItMatters:
      "When you change a prompt, parser, or data cleaner, automated checks catch regressions instantly instead of discovering broken demos in front of judges.",
    example:
      "Running a quick test script asserting that `parse_json()` handles malformed LLM text and that `.env` returns HTTP 404 keeps deployments safe.",
    faqs: [
      {
        q: "What should I NEVER print in application logs?",
        a: "API keys, passwords, auth headers, or private student personal data.",
      },
      {
        q: "Best first habit when stuck on a bug?",
        a: "Read the *exact* last error message, isolate the smallest failing line, inspect actual variable types/shapes, and change one thing at a time.",
      },
    ],
    relatedConceptIds: ["model-evaluation", "apis-rest-http", "api-keys-env", "system-design-basics"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [{ label: "Python Official Docs", url: "https://docs.python.org/3/", note: "Covers unittest, logging, and tracebacks." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter engineering habits guide.",
  },

  // --- Research & Academic ---
  {
    id: "research-paper",
    title: "What Is a Research Paper?",
    category: "Research & Academic",
    difficulty: "Foundations",
    summary:
      "A research paper is a structured technical report explaining a new idea, method, dataset, or measurement—showing the problem, approach, experiments, baselines, limitations, and references so others can verify or reproduce it.",
    whyItMatters:
      "Almost every major AI breakthrough (Transformers, LoRA, RAG, FlashAttention) appeared in a research paper years before textbooks. Reading even summaries keeps you ahead of hype.",
    example:
      "A typical AI paper has: **Abstract** (summary), **Introduction** (why it matters), **Method** (how it works), **Experiments** (scores vs. baselines), **Limitations** (where it fails), and **References** (prior work).",
    faqs: [
      {
        q: "Do beginners have to understand every equation in a research paper?",
        a: "No! Read Title → Abstract → Figures → Conclusion first to grasp the core idea and trade-offs; skip heavy proofs unless you're re-implementing the method.",
      },
      {
        q: "Are blog summaries the same as a research paper?",
        a: "No—marketing posts often cherry-pick the best chart and skip failure cases. Papers are expected to report experimental setups, baselines, and limitations.",
      },
    ],
    relatedConceptIds: ["arxiv-preprints", "reading-papers", "citations-baselines", "benchmarks-leaderboards"],
    relatedRoadmapIds: ["ml-engineer", "ai-engineer", "data-scientist"],
    sources: [
      { label: "arXiv Help Documentation", url: "https://arxiv.org/help", note: "Public archive where most AI/ML research papers are posted." },
      { label: "Google Scholar", url: "https://scholar.google.com/", note: "Search published papers and citation links." },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Note: Project S Version 1 does not host a paper library—read originals on arXiv or official publishers.",
  },
  {
    id: "arxiv-preprints",
    title: "arXiv, Preprints & Peer Review",
    category: "Research & Academic",
    difficulty: "Foundations",
    summary:
      "A preprint (commonly posted on arXiv) is an author's public draft shared *before* formal journal or conference peer review. Peer-reviewed papers have been checked by independent reviewers.",
    whyItMatters:
      "AI moves so fast that researchers share discoveries immediately on arXiv—but preprints can contain mistakes, hype, or unreproducible claims.",
    example:
      "Treat a brand-new arXiv preprint like a promising prototype repo: interesting to read, smart to check code/baselines and wait for independent replication before trusting it blindly.",
    faqs: [
      {
        q: "Is every paper on arXiv peer-reviewed and proven true?",
        a: "No! arXiv runs light moderation (not full scientific peer review). Always check whether a paper was later accepted at a reputable venue or replicated independently.",
      },
      {
        q: "Is arXiv free for students in India?",
        a: "Yes—reading and downloading arXiv PDFs is completely free and open to everyone.",
      },
    ],
    relatedConceptIds: ["research-paper", "reading-papers", "citations-baselines"],
    relatedRoadmapIds: ["ml-engineer", "ai-engineer", "data-scientist"],
    sources: [{ label: "arXiv Help Documentation", url: "https://arxiv.org/help", note: "Explains arXiv submission, versioning, and moderation." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Always check paper version date and peer-review venue.",
  },
  {
    id: "reading-papers",
    title: "How to Read a Technical Paper",
    category: "Research & Academic",
    difficulty: "Beginner",
    summary:
      "Use a 3-pass habit instead of reading page 1 to page 20 linearly: skim big picture first, examine figures and results second, and dive into math/code only if you truly need it.",
    whyItMatters:
      "Trying to decode every formula on Pass 1 burns students out in 15 minutes. Three passes let you absorb 80% of the insight in half an hour.",
    example:
      "Pass 1 (10 min): Title, Abstract, Intro, Diagram 1, Conclusion. Pass 2 (30 min): Result tables, baselines, Limitations. Pass 3: Re-read Method + open the official GitHub repo.",
    faqs: [
      {
        q: "What questions should I jot down while reading?",
        a: "1) What exact problem does it solve? 2) What baseline did it beat? 3) What did it cost (compute/data)? 4) Where does it fail?",
      },
      {
        q: "What if I get stuck on unfamiliar jargon?",
        a: "Pause, look up the single term in Doubts or official docs, summarize it in one plain sentence, then return to the diagram.",
      },
    ],
    relatedConceptIds: ["research-paper", "arxiv-preprints", "reading-official-docs", "citations-baselines"],
    relatedRoadmapIds: ["ml-engineer", "ai-engineer"],
    sources: [{ label: "Google Scholar", url: "https://scholar.google.com/", note: "Use 'Cited by' to see follow-up work and critiques." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter study technique.",
  },
  {
    id: "citations-baselines",
    title: "Citations, Baselines & Ablation Studies",
    category: "Research & Academic",
    difficulty: "Intermediate",
    summary:
      "Citations credit prior work. Baselines are simple existing methods you must compare against. Ablation studies turn off one piece of a system at a time to prove what actually helped.",
    whyItMatters:
      "A big flashy score means nothing without a fair baseline, and ablations prevent adding complex components that secretly contribute zero gain.",
    example:
      "If your RAG app improves from 60% → 82%, an ablation shows: chunking fix (+12%), hybrid search (+8%), fancy reranker (+2%)—telling you what matters most.",
    faqs: [
      {
        q: "Does a high citation count guarantee a paper is bug-free?",
        a: "No—popular topics accumulate citations quickly (even critiques cite a paper). Check *why* later papers cite it.",
      },
      {
        q: "How do I apply ablations to a student project?",
        a: "Keep a tiny spreadsheet comparing V1 (simple baseline) vs. V2 (one change) vs. V3 (next change) on the same test questions.",
      },
    ],
    relatedConceptIds: ["research-paper", "benchmarks-leaderboards", "model-evaluation"],
    relatedRoadmapIds: ["ml-engineer", "data-scientist", "ai-engineer"],
    sources: [{ label: "Google Scholar", url: "https://scholar.google.com/", note: "Explore citation graphs and follow-up benchmarks." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter scientific literacy guide.",
  },
  {
    id: "datasets-licenses",
    title: "Datasets, Licenses & Reproducibility",
    category: "Research & Academic",
    difficulty: "Beginner",
    summary:
      "A dataset's license (MIT, Apache-2.0, CC BY, CC BY-NC, custom) defines whether you may modify, redistribute, or use it commercially. Reproducibility means others can recreate your result.",
    whyItMatters:
      "Students sometimes use non-commercial (`NC`) datasets or scraped sites inside commercial startup demos without noticing license rules.",
    example:
      "Always log the exact dataset link, download date, random seed, split rules, and license name inside your project README.",
    faqs: [
      {
        q: "If data is publicly viewable on a website, can I scrape and republish it freely?",
        a: "No! Publicly visible does not mean freely licensed—respect site Terms of Service, copyright, and privacy laws, and link out to original sources.",
      },
      {
        q: "What makes a student ML repo reproducible?",
        a: "Pinned dependencies, clear setup steps, fixed random seed, sample test file, and an honest summary of results.",
      },
    ],
    relatedConceptIds: ["open-weights-vs-api", "ai-bias-ethics", "research-paper", "git-github"],
    relatedRoadmapIds: ["ml-engineer", "data-scientist", "ai-engineer"],
    sources: [{ label: "Hugging Face Hub", url: "https://huggingface.co/learn", note: "Model and dataset card documentation standards." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Not legal advice—read exact dataset licenses directly.",
  },

  // --- Careers & Learning ---
  {
    id: "building-projects-portfolio",
    title: "Building Student Projects & Portfolios",
    category: "Careers & Learning",
    difficulty: "Foundations",
    summary:
      "Strong student projects solve one clear, real problem end-to-end—with clean code, a live demo or crisp screenshots, honest limitations, and a small evaluation check.",
    whyItMatters:
      "A focused original project (like a college syllabus RAG helper with 30 test cases) beats copying the exact same Titanic or Netflix clone everyone else submits.",
    example:
      "README checklist: Problem solved → Architecture sketch → How to run → Honest eval results/limitations → Sources & what you'd improve next.",
    faqs: [
      {
        q: "How many projects should go on a fresher portfolio?",
        a: "2–3 deeply understood, working projects beat 10 unfinished tutorial repos every time.",
      },
      {
        q: "What if my project uses a free demo or static snapshot?",
        a: "Label it honestly! Reviewers love engineering maturity and transparency over fake buzzwords.",
      },
    ],
    relatedConceptIds: ["git-github", "resumes-interviews", "hackathon-basics", "model-evaluation"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [{ label: "GitHub Docs", url: "https://docs.github.com/en", note: "Best practices for repository READMEs and showcases." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter student career advice.",
  },
  {
    id: "choosing-ai-vs-ml-vs-ds",
    title: "AI Engineer vs. ML Engineer vs. Data Scientist",
    category: "Careers & Learning",
    difficulty: "Foundations",
    summary:
      "AI Engineers build apps on top of LLMs (APIs, RAG, agents, evals). ML Engineers train, optimize, and deploy models reliably. Data Scientists analyze data, run experiments, and guide decisions.",
    whyItMatters:
      "Picking one primary path for the next 3 months stops you from jumping randomly between tutorials and finishing none.",
    example:
      "On one team: Data Scientist analyzes *why* users churn; ML Engineer trains and serves the churn model; AI Engineer builds the copilot explaining alerts using RAG.",
    faqs: [
      {
        q: "Which path is fastest for a student starting from Python basics?",
        a: "Often AI Engineer (app-building + APIs + RAG + evals) or Data Scientist (SQL + pandas + stats + dashboards)—both reach portfolio projects quickly without giant GPUs.",
      },
      {
        q: "Can I switch between these paths later?",
        a: "Yes! Foundations like Python, Git, SQL, evaluation mindset, and clear writing transfer directly across all three.",
      },
    ],
    relatedConceptIds: ["ai-vs-ml-vs-dl", "building-projects-portfolio", "resumes-interviews"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [{ label: "scikit-learn Documentation", url: "https://scikit-learn.org/stable/", note: "Core reference shared across data & ML roles." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Titles vary significantly across companies—always read the actual role description.",
  },
  {
    id: "resumes-interviews",
    title: "Tech Resumes & Interview Prep Basics",
    category: "Careers & Learning",
    difficulty: "Foundations",
    summary:
      "A clear 1-page fresher resume highlights impact, real projects, core skills you can actually defend, and clickable GitHub/demo links—never buzzword stuffing.",
    whyItMatters:
      "In interviews, anything written on your resume is fair game. Writing 'built RAG pipeline with 25-question eval' beats 'expert in GenAI & Agentic LLMs'.",
    example:
      "Strong bullet format: **Action + What you built + Stack + Real outcome/check** (e.g., 'Built FastAPI study helper with 30-prompt test suite catching 4 retrieval errors').",
    faqs: [
      {
        q: "How do I prepare for a project deep-dive question?",
        a: "Be ready to explain *why* you chose each tool, one bug that broke your code, how you evaluated it, and what you'd change for 100× more users.",
      },
      {
        q: "Should I list exact company requirements or GPAs from random blogs?",
        a: "No—verify every eligibility rule and application deadline on the company's official career portal directly.",
      },
    ],
    relatedConceptIds: ["building-projects-portfolio", "dsa-for-ai", "choosing-ai-vs-ml-vs-ds"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [{ label: "GitHub Docs", url: "https://docs.github.com/en", note: "Keep public profile repos clean and documented." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. General student guidance; hiring formats vary by company.",
  },
  {
    id: "open-source-contributions",
    title: "Contributing to Open Source",
    category: "Careers & Learning",
    difficulty: "Beginner",
    summary:
      "Open-source contributions mean improving public repositories—starting small with documentation fixes, reproducible bug reports, tests, or `good first issue` tickets.",
    whyItMatters:
      "Teaches you how real engineering teams read codebases, write clean Pull Requests, respond to code reviews, and communicate clearly.",
    example:
      "Fixing a broken install command in a library's docs or adding a missing edge-case test is a genuinely valuable first PR.",
    faqs: [
      {
        q: "Should I spam tiny typo PRs across 50 repos?",
        a: "No! Maintainers dislike low-effort spam. Pick 1–2 tools you actually use, read `CONTRIBUTING.md`, and submit thoughtful fixes.",
      },
      {
        q: "Can I use AI to blindly paste a whole PR I don't understand?",
        a: "No—reviewers will ask why you made a change, and unreviewed AI patches waste maintainer time.",
      },
    ],
    relatedConceptIds: ["git-github", "building-projects-portfolio", "reading-official-docs"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer"],
    sources: [{ label: "GitHub Docs", url: "https://docs.github.com/en", note: "Official guides to forking, branching, and Pull Requests." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter collaboration guide.",
  },
  {
    id: "reading-official-docs",
    title: "Reading Official Docs Instead of Memorizing",
    category: "Careers & Learning",
    difficulty: "Foundations",
    summary:
      "Official documentation is the primary source of truth maintained by a tool's creators—covering quickstarts, exact parameter names, error codes, and breaking changes.",
    whyItMatters:
      "Outdated videos and guesses waste hours on deprecated methods. Real engineers look up official docs constantly instead of memorizing syntax.",
    example:
      "Before copying a 2-year-old tutorial calling a deprecated API model, check the provider's official Quickstart & Changelog first.",
    faqs: [
      {
        q: "How do I read big docs without getting overwhelmed?",
        a: "Jump straight to **Quickstart → Core Concepts → One working example**, build a tiny test, and come back to the API Reference only when stuck.",
      },
      {
        q: "Why does Project S always link official docs instead of copying them?",
        a: "Docs update constantly—linking directly protects you from stale snapshots and respects original authors.",
      },
    ],
    relatedConceptIds: ["research-paper", "reading-papers", "testing-debugging"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [{ label: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", note: "Gold-standard example of clear primary web documentation." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter learning habit.",
  },
  {
    id: "hackathon-basics",
    title: "Hackathons & Team Shipping",
    category: "Careers & Learning",
    difficulty: "Foundations",
    summary:
      "Hackathons reward shipping one working, well-scoped demo under a deadline—not building half of ten ambitious features that crash on stage.",
    whyItMatters:
      "Builds teamwork, scoping discipline, Git collaboration, and clear storytelling under realistic time pressure.",
    example:
      "For a 24-hour hackathon: spend 1 hr picking one narrow user flow, 16 hrs making that single path rock-solid, 4 hrs polishing UI/fallbacks, and 3 hrs practicing the live pitch.",
    faqs: [
      {
        q: "What breaks most hackathon demos?",
        a: "Venue Wi-Fi dying during a live API call, leaked keys on GitHub, and starting integration 20 minutes before submission.",
      },
      {
        q: "Is an offline fallback allowed or smart?",
        a: "Yes—clearly labeled fallback demo data prevents stage crashes while staying transparent with judges.",
      },
    ],
    relatedConceptIds: ["building-projects-portfolio", "git-github", "api-keys-env", "system-design-basics"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [{ label: "GitHub Docs", url: "https://docs.github.com/en", note: "Team collaboration workflows for short sprints." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Starter student event guide.",
  },
];
