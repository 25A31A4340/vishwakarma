/**
 * Deep student guides for the 25 FOUNDATIONS_CONCEPTS (`data/conceptsFoundations.js`).
 */
export const CONCEPT_GUIDES_FOUNDATIONS = {
  "linear-algebra-basics": {
    howItWorks: [
      "**Vectors represent items**: A list of numbers `[x1, x2, ..., xn]` encodes features (like student marks, pixel brightness, or an embedding meaning vector).",
      "**Dot product measures alignment**: Multiply matching entries and add them up—high positive values mean two vectors point in a similar direction.",
      "**Matrices transform spaces**: A grid of numbers bundles many vectors or learned neural-network weights; multiplying a matrix by a vector runs thousands of weighted sums in one fast GPU op.",
      "**Shapes keep code bug-free**: Tracking `(rows, cols)` ensures `(a, b) @ (b, c) → (a, c)` lines up cleanly inside NumPy and PyTorch.",
    ],
    realWorldExample: {
      title: "Fast Recommendation & RAG Search Inside NumPy",
      scenario: "You compare one user-query embedding `(384,)` against 10,000 note embeddings `(10000, 384)` using a single matrix-vector dot product.",
      howItHelps: "Instead of slow nested Python `for` loops, one line (`notes @ query`) scores all 10,000 passages in under a millisecond using vectorized math!",
    },
    keyTerms: [
      "**Vector Norm (Length)**: Magnitude of a vector; normalizing divides by norm so dot product equals cosine similarity.",
      "**Matrix Multiplication (`@`)**: Combining linear transformations across batches simultaneously.",
      "**Shape Mismatch**: The #1 PyTorch/NumPy beginner error when inner dimensions do not match.",
    ],
    mistakes: [
      "Memorizing textbook determinants/cofactors before mastering dot products, cosine similarity, and matrix shapes.",
      "Confusing element-wise multiply (`*`) with matrix multiply (`@`).",
    ],
    tryIt: [
      "Run `a = np.array([1, 2]); b = np.array([2, 4]); a @ b` and verify cosine similarity equals `1.0`.",
      "Print `.shape` before every matrix operation when debugging ML notebooks.",
    ],
    extraFaqs: [
      {
        q: "How much linear algebra do I need to start AI Engineering?",
        a: "Vectors, norms, dot product, cosine similarity, and matrix multiplication shapes cover 90% of day-to-day AI Engineering—eigenvalues/SVD matter more when going deeper into ML theory.",
      },
      {
        q: "Why do GPUs speed up matrix math so dramatically?",
        a: "GPUs contain thousands of tiny cores that compute independent multiply-add outputs across a matrix simultaneously instead of one cell at a time.",
      },
    ],
  },
  "probability-bayes": {
    howItWorks: [
      "**Model uncertainty with numbers**: Events sit between `0` (impossible) and `1` (certain); distributions (like Normal or Bernoulli) show how likely different values are.",
      "**Conditional probability**: `P(A | B)` asks how likely `A` is *once you already know `B` happened*.",
      "**Bayes' Rule updates beliefs**: Combine your prior belief `P(A)` with new evidence `P(B | A)` to get an updated posterior probability `P(A | B)`.",
      "**Softmax turns scores into probabilities**: Inside classifiers and LLMs, raw scores become probabilities summing to `1.0`.",
    ],
    realWorldExample: {
      title: "Email Spam Filters & Medical Screening Tests",
      scenario: "Even a 99%-accurate test for a rare 1-in-1,000 disease produces mostly *false alarms* because healthy people vastly outnumber sick ones.",
      howItHelps: "Bayes' Rule protects students and ML engineers from naive accuracy mistakes—explaining base rates, false positives, and why fraud/medical thresholds need careful calibration.",
    },
    keyTerms: [
      "**Prior vs. Posterior**: Starting probability before seeing data vs. updated probability after seeing evidence.",
      "**Base Rate Fallacy**: Ignoring how rare an event is when judging a noisy alert or test.",
      "**Independent Events**: Events where knowing one gives zero information about the other.",
    ],
    mistakes: [
      "Assuming `P(A | B)` equals `P(B | A)` (classic confusion: probability of a wet road given rain ≠ probability of rain given a wet road!).",
      "Ignoring rare-class base rates when evaluating spam, fraud, or medical models.",
    ],
    tryIt: [
      "Plug `disease = 0.001`, `test_accuracy = 0.99` into Bayes' formula in Python—watch why the true-positive chance is only ~9%!",
    ],
    extraFaqs: [
      {
        q: "Where does probability appear inside ChatGPT / LLMs?",
        a: "At every single step! The model outputs a probability distribution over the entire vocabulary for the *next token*, then samples from it.",
      },
      {
        q: "What is the quickest intuition for Naive Bayes?",
        a: "It multiplies the likelihood of each word appearing in spam vs. normal email—simple, shockingly fast baseline for text classification.",
      },
    ],
  },
  "statistics-hypothesis-testing": {
    howItWorks: [
      "**Summarize shape first**: Compare mean vs. median (outliers skew mean heavily) and check spread (standard deviation / IQR).",
      "**Frame null vs. alternative hypotheses**: Assume 'no real difference' (`H₀`) and check whether observed data looks surprising enough to reject it.",
      "**Compute p-value & confidence interval**: `p < 0.05` means data that extreme is rare *if `H₀` were true*—while a confidence interval shows the *size* and uncertainty of the effect.",
      "**Check practical significance**: A tiny 0.1% gain can look 'statistically significant' with 10 million rows yet be completely useless to ship.",
    ],
    realWorldExample: {
      title: "Testing Whether a New Checkout Button Actually Improves Orders",
      scenario: "An e-commerce app runs an A/B test where Variant B beats A by +0.8% on 200 students. A hypothesis test shows a wide confidence interval crossing zero.",
      howItHelps: "Stops teams from celebrating pure random luck and rolling out risky changes before collecting enough real sample size!",
    },
    keyTerms: [
      "**Mean vs. Median**: Average (pulled by billionaires/outliers) vs. middle value (robust for salaries, latency).",
      "**p-value**: Probability of seeing data at least this extreme assuming *no real effect* exists.",
      "**Confidence Interval (CI)**: Plausible range around an estimate reflecting sample uncertainty.",
      "**Type I / Type II Error**: False alarm (rejecting true `H₀`) vs. missed real effect.",
    ],
    mistakes: [
      "Reporting mean latency or average salary when 1% extreme outliers completely distort it—report median / p95 too!",
      "Saying 'p = 0.03 means a 97% chance the hypothesis is true'—common textbook misreading.",
      "Stopping an A/B test early the moment it glances green (peeking bias).",
    ],
    tryIt: [
      "Take 10 numbers `[10, 12, 11, 13, 12, 11, 10, 12, 11, 500]` and compare `np.mean` vs. `np.median`—feel instantly why outliers matter.",
    ],
    extraFaqs: [
      {
        q: "Why do backend engineers track p95/p99 latency instead of average latency?",
        a: "Because if 95% of users load in 100ms and 5% hang for 10 seconds, the average looks fine while your unluckiest users hate the app!",
      },
      {
        q: "Does a huge sample size guarantee an unbiased conclusion?",
        a: "No! Huge biased data just gives a very confident *wrong* answer. Fix sampling bias first.",
      },
    ],
  },
  "calculus-for-ml": {
    howItWorks: [
      "**Derivative = slope / sensitivity**: Tells you whether nudging a weight slightly upward makes the error go *up* or *down*, and how steeply.",
      "**Gradient = bundle of partial slopes**: For a model with millions of weights, the gradient vector points straight uphill on the error landscape.",
      "**Step downhill**: Training subtracts `learning_rate × gradient` to slide weights toward lower loss.",
      "**Chain rule powers deep layers**: Multiplies local derivatives backward from final loss all the way to layer 1—that literally *is* backpropagation.",
    ],
    realWorldExample: {
      title: "Debugging Why Your Neural Net Loss Turned Into `NaN`",
      scenario: "While training a tiny PyTorch model, loss jumps from `2.1` → `48` → `NaN` within 3 batches.",
      howItHelps: "Intuition for slopes and chain rule immediately reveals exploding gradients or too big a learning rate—so you lower `lr` or add gradient clipping cleanly!",
    },
    keyTerms: [
      "**Partial Derivative**: Slope when tweaking *one* weight while holding all others temporarily fixed.",
      "**Gradient**: Vector holding all partial derivatives; points in the steepest uphill direction.",
      "**Chain Rule**: Multiplying local slopes across stacked functions `dL/dw = (dL/dy) × (dy/dw)`.",
      "**Vanishing / Exploding Gradient**: Repeated small/large chain-rule products shrinking to 0 or blowing up to `inf`.",
    ],
    mistakes: [
      "Thinking you must solve tricky integrals by hand to train models—autograd handles derivatives automatically.",
      "Setting learning rate huge and bouncing straight out of the valley.",
    ],
    tryIt: [
      "Plot `y = (x - 3)^2` and test `x = x - 0.1 * 2*(x - 3)` for 20 steps in Python—watch `x` smoothly converge straight to `3`!",
    ],
    extraFaqs: [
      {
        q: "What does PyTorch `loss.backward()` actually do?",
        a: "It walks your computation graph backward using the chain rule and stores each weight's partial derivative inside `.grad`.",
      },
      {
        q: "Why do neural nets zero gradients every step (`optimizer.zero_grad()`)?",
        a: "Because PyTorch *adds* new gradients onto `.grad` by default—forgetting to reset mixes old batch directions into the new step.",
      },
    ],
  },
  "python-for-ai": {
    howItWorks: [
      "**Core Python fluency**: Lists, dicts, sets, comprehensions, functions, file I/O, JSON, and clean exception handling glue every AI app together.",
      "**NumPy for fast arrays**: Replaces slow Python loops with contiguous C-backed vectors and matrices.",
      "**pandas for messy tables**: Load CSV/Excel/JSON, clean missing values, filter, group, merge, and spot data leaks before modeling.",
      "**Clean scripting**: Modular functions + `if __name__ == '__main__':` + type hints make repos readable and testable.",
    ],
    realWorldExample: {
      title: "Turning a 50,000-Row Placement CSV Into Insights in 10 Lines",
      scenario: "You clean missing branch codes, strip whitespace, group by semester, compute median scores, and export a clean chart-ready summary using pandas.",
      howItHelps: "Saves hours of error-prone Excel clicking and gives reproducible scripts you can re-run whenever new semester data arrives.",
    },
    keyTerms: [
      "**Vectorization**: Running math across entire arrays in C speed instead of Python `for` loops.",
      "**DataFrame**: Tabular labeled structure in pandas (rows = records, columns = features).",
      "**List/Dict Comprehension**: Concise readable Python syntax for transforming collections.",
      "**`with open(...)`**: Context manager guaranteeing files close cleanly even on errors.",
    ],
    mistakes: [
      "Looping row-by-row over large pandas tables with `iterrows()` instead of vectorized column ops.",
      "Installing packages randomly globally instead of using a virtual environment (`venv`).",
    ],
    tryIt: [
      "Load any Kaggle CSV in pandas and run `.info()`, `.isna().sum()`, `.describe()`, and `.head()`—always inspect before plotting or modeling!",
    ],
    extraFaqs: [
      {
        q: "Python or C++ first for AI/Data students?",
        a: "Python first for AI apps, ML, data analysis, and fast prototyping. Pick up C/C++ later if you aim for compilers, CUDA kernels, robotics, or embedded/edge systems.",
      },
      {
        q: "Should I memorize every pandas method?",
        a: "Never! Remember the 10–12 core patterns (`read_csv`, `loc`, `groupby`, `merge`, `isna`, `apply`, `sort_values`) and check official docs for the rest.",
      },
    ],
  },
  "apis-rest-http": {
    howItWorks: [
      "**Request → Response cycle**: A client sends an HTTP request (method + URL + headers + optional JSON body) to a server and gets back a status code + JSON payload.",
      "**Standard HTTP verbs**: `GET` reads, `POST` creates/runs inference, `PUT`/`PATCH` updates, `DELETE` removes.",
      "**Status codes tell truth**: `200/201` OK, `400` bad input, `401/403` auth failed, `404` missing, `429` rate-limited, `500/503` server error.",
      "**Safe client handling**: Always set timeouts, validate response JSON, handle retries cleanly, and keep secret keys server-side.",
    ],
    realWorldExample: {
      title: "Wiring a Web Frontend to Your Python FastAPI Model Backend",
      scenario: "Your browser UI sends `POST /api/ask` with `{ question }`, checks `res.ok`, handles `429` rate limits politely, and renders the returned JSON answer.",
      howItHelps: "Separates UI from backend secrets/logic cleanly—the exact same contract used by OpenAI, Gemini, Razorpay, GitHub, and every production web service.",
    },
    keyTerms: [
      "**Endpoint**: Specific URL path accepting requests (e.g., `/api/papers`).",
      "**Headers**: Key-value metadata like `Content-Type: application/json` or `Authorization: Bearer ...`.",
      "**CORS**: Browser security check blocking cross-origin requests unless the server explicitly permits them.",
      "**Timeout**: Max seconds a client waits before aborting a hung request cleanly.",
    ],
    mistakes: [
      "Hard-coding API keys inside browser JavaScript (anyone can view-source and steal them!).",
      "Forgetting `try/catch`, timeouts, or checking HTTP status codes before calling `res.json()`.",
    ],
    tryIt: [
      "Call a public read-only JSON endpoint (like `https://api.github.com`) from Python `requests` or browser `fetch` and print status code + 2 JSON fields.",
    ],
    extraFaqs: [
      {
        q: "What is the difference between `401 Unauthorized` and `403 Forbidden`?",
        a: "`401` means *who are you?* (missing/invalid login or API key). `403` means *I know who you are, but you don't have permission for this resource*.",
      },
      {
        q: "Why do LLM APIs often use streaming (SSE)?",
        a: "So tokens appear smoothly word-by-word in ~0.5–1s instead of making users stare at a blank spinner for 10 seconds.",
      },
    ],
  },
  "git-github": {
    howItWorks: [
      "**Three local zones**: Working directory (edits) → Staging area (`git add`) → Local commit history (`git commit`).",
      "**Branch safely**: Create a feature branch (`git switch -c feat-x`) so `main` always stays working while you experiment.",
      "**Sync with remotes**: `git push` uploads commits to GitHub; `git pull` brings teammate updates down.",
      "**Collaborate via PRs**: Pull Requests let teammates inspect exact diffs line by line, run checks, and discuss before merging.",
    ],
    realWorldExample: {
      title: "Saving Your Hackathon Demo After a Late-Night Bug",
      scenario: "Someone breaks the search feature 2 hours before judging. Because you made small clean commits on a branch, `git diff` spots the bad edit in 15 seconds and reverts cleanly.",
      howItHelps: "Eliminates `final_project_v3_REAL_final.zip` folders forever—and builds a clean public commit history recruiters actually inspect!",
    },
    keyTerms: [
      "**Commit**: Permanent snapshot of staged changes with a short explanatory message.",
      "**Branch**: Lightweight parallel timeline letting multiple people build without stepping on each other.",
      "**`.gitignore`**: File telling Git to never track secrets (`.env`), `node_modules/`, or huge checkpoints.",
      "**Merge Conflict**: Git asking *you* to pick which edit to keep when two branches touched the same lines.",
    ],
    mistakes: [
      "Committing `.env` files, API keys, or 2GB datasets to GitHub (keys get scraped within minutes!).",
      "Making one giant 1,000-line commit named `'fix'` instead of small logical commits.",
    ],
    tryIt: [
      "Practice `git status`, `git diff`, `git log --oneline -n 5`, and making 1 clean branch + merge inside a throwaway folder today.",
    ],
    extraFaqs: [
      {
        q: "If I delete a leaked API key in a *new* commit, is it safe?",
        a: "NO! It still sits forever in older Git commit history. Rotate/revoke the key immediately inside your provider dashboard!",
      },
      {
        q: "Do recruiters really read GitHub READMEs?",
        a: "Yes—a clean README with problem, screenshot/demo, setup steps, and honest trade-offs sets you way ahead of empty repos.",
      },
    ],
  },
  "venv-dependencies": {
    howItWorks: [
      "**Isolate per project**: `python -m venv .venv` creates a clean private folder holding that project's own Python binary and packages.",
      "**Activate before installing**: Once activated, `pip install` installs *only* inside `.venv` instead of polluting your system Python.",
      "**Lock versions**: Save dependencies (`requirements.txt` or `pyproject.toml` / `uv.lock`) so others reproduce the exact working setup.",
      "**Ignore `.venv/` in Git**: Commit only the lightweight dependency list—never thousands of installed library files.",
    ],
    realWorldExample: {
      title: "Running Two Projects With Conflicting PyTorch / NumPy Versions",
      scenario: "An older college ML lab needs NumPy 1.x while a brand-new RAG demo requires NumPy 2.x.",
      howItHelps: "Separate virtual environments keep both projects running happily side-by-side without mysterious `'ImportError'` crashes every time you switch folders!",
    },
    keyTerms: [
      "**Virtual Environment (`.venv`)**: Per-project sandboxed Python interpreter + library directory.",
      "**Dependency Pinning**: Recording versions (`package==1.2.3`) so future installs stay reproducible.",
      "**`uv` / `pip`**: Fast modern (`uv`) and standard (`pip`) Python package managers.",
    ],
    mistakes: [
      "Running `pip install` globally across 10 projects until versions clash catastrophically.",
      "Forgetting to commit `requirements.txt` so nobody else (including future you!) can run your repo.",
    ],
    tryIt: [
      "Run `python -m venv .venv`, activate it, install `requests`, and export `pip freeze > requirements.txt` to experience a clean setup.",
    ],
    extraFaqs: [
      {
        q: "Should I upload `.venv/` or `node_modules/` to GitHub?",
        a: "Never! Always put them inside `.gitignore`—teammates recreate them cleanly from `requirements.txt` or `package.json`.",
      },
      {
        q: "What if `pip install` fails with compiler errors on Windows?",
        a: "Check your Python version (some older ML wheels lag behind brand-new Python releases) and verify prebuilt wheels or use `uv`/WSL/Colab.",
      },
    ],
  },
  "api-keys-env": {
    howItWorks: [
      "**Keep secrets outside source code**: Load keys at runtime using `os.environ.get('API_KEY')` (or `process.env`) on your *backend server*, never inside frontend HTML/JS.",
      "**Use `.env` locally (gitignored)**: Store personal dev keys in `.env`, add `.env` to `.gitignore`, and commit a safe `.env.example` with blank placeholders.",
      "**Set spending caps & rotation**: Configure free-tier/hard budget caps, least-privilege scopes, and rotate keys immediately if exposed.",
      "**Never paste secrets in chats or screenshots**: Treat API keys exactly like bank PINs.",
    ],
    realWorldExample: {
      title: "Preventing a Surprise Overnight Cloud Bill on GitHub",
      scenario: "A student pushes a tiny demo repo accidentally containing a hard-coded cloud key; automated bots scan public GitHub pushes in seconds and spin up costly compute.",
      howItHelps: "Using `.env` + `.gitignore` + backend proxy endpoints completely blocks public theft while letting your portfolio run safely online!",
    },
    keyTerms: [
      "**Environment Variable**: Config value injected by the OS/hosting dashboard outside code files.",
      "**`.env.example`**: Safe committed template listing variable *names* (zero secret values).",
      "**Secret Rotation**: Revoking an old exposed key and generating a fresh replacement.",
    ],
    mistakes: [
      "Calling a paid LLM API directly from frontend browser code where DevTools shows your key in plain sight.",
      "Forgetting to add `.env` to `.gitignore` *before* your very first `git add .`.",
    ],
    tryIt: [
      "Check your own GitHub repos today for `.gitignore` entries covering `.env` and confirm zero keys ever appeared in screenshots.",
    ],
    extraFaqs: [
      {
        q: "If I encode a key in Base64 inside frontend JS, is it hidden?",
        a: "No! Base64 is trivial encoding, not security. Real secrets must live strictly on a backend server or hosting environment.",
      },
      {
        q: "How do free open-source apps let users try AI safely?",
        a: "Either proxy requests through a rate-limited backend using server env vars, or let users enter their own key locally without storing/logging it.",
      },
    ],
  },
  "docker-containers": {
    howItWorks: [
      "**Write a `Dockerfile` recipe**: List exact base image (`python:3.12-slim`), install dependencies, copy app code, and set the startup command.",
      "**Build an immutable Image**: `docker build` freezes OS libs + runtime + code into one repeatable snapshot.",
      "**Run isolated Containers**: `docker run` launches a lightweight isolated process using that image—same exact behavior on Windows, Linux, or cloud servers!",
      "**Orchestrate locally with Compose**: `docker compose` starts API + Postgres + Redis together with one command.",
    ],
    realWorldExample: {
      title: "Fixing 'It Works on My Laptop!' Before Deployment",
      scenario: "Your FastAPI + PDF-parsing app works on your laptop yet crashes on a teammate's PC due to a missing system C library.",
      howItHelps: "Shipping a clean Dockerfile guarantees every teammate and cloud server runs the exact same Python version, system libraries, and ports automatically.",
    },
    keyTerms: [
      "**Image vs. Container**: Read-only blueprint (image) vs. a live running instance built from it (container).",
      "**`Dockerfile`**: Plain-text step-by-step build instructions.",
      "**Volume**: Persistent folder mapping so database data survives container restarts.",
      "**Port Mapping (`-p 8000:8000`)**: Exposing a container's internal port to your host machine.",
    ],
    mistakes: [
      "Copying `.env` secrets or huge `.venv/` folders into an image instead of configuring `.dockerignore`.",
      "Using giant full OS images when slim/alpine images cut size and download time dramatically.",
    ],
    tryIt: [
      "Write a tiny 6-line Dockerfile for a Hello World Python API and run `docker build` + `docker run` locally.",
    ],
    extraFaqs: [
      {
        q: "Is a Docker container the same as a Virtual Machine (VM)?",
        a: "No! VMs bundle a whole separate guest OS kernel (heavier, slower to boot). Containers share the host kernel and start in milliseconds.",
      },
      {
        q: "Do I need Kubernetes right after learning Docker?",
        a: "No! Master single containers + Docker Compose first; learn Kubernetes only when managing multi-server clusters.",
      },
    ],
  },
  "cloud-gpus": {
    howItWorks: [
      "**CPU vs. GPU**: CPUs excel at sequential branching tasks; GPUs pack thousands of cores tailored for parallel matrix math inside neural networks.",
      "**VRAM governs what fits**: Model weights + KV cache + activations must fit inside GPU memory (e.g., 16GB T4 vs. 24GB L4 vs. 80GB A100/H100).",
      "**Rule-of-thumb sizing**: Rough weights-only VRAM: FP16 ≈ `2 GB per billion params`; 4-bit quantized ≈ `0.5–0.7 GB per billion params` (plus context overhead!).",
      "**Shut down idle machines**: Cloud GPUs bill by the second/hour—always stop notebooks/instances when finished.",
    ],
    realWorldExample: {
      title: "Fine-Tuning a 7B Model for Free on a Student Budget",
      scenario: "Full FP16 training of a 7B LLM needs ~80–100+ GB VRAM (way past laptops), yet 4-bit **QLoRA** squeezes it comfortably inside a free 15GB Colab T4 GPU!",
      howItHelps: "Knowing VRAM math stops Out-Of-Memory crashes and lets students experiment smartly on free tiers without spending a rupee prematurely.",
    },
    keyTerms: [
      "**VRAM (Video RAM)**: Ultra-fast memory directly on the GPU chip—separate from laptop RAM.",
      "**Memory Bandwidth**: How fast bytes stream from VRAM into compute cores (often the real LLM speed bottleneck!).",
      "**OOM (Out of Memory)**: Error when batch size × context × model weights exceed available VRAM.",
    ],
    mistakes: [
      "Leaving a paid cloud GPU notebook idling overnight and burning through student credits.",
      "Assuming a model with 14GB file size fits inside a 16GB GPU with long context—always leave headroom for KV cache!",
    ],
    tryIt: [
      "Open a free Google Colab T4 notebook, run `!nvidia-smi`, and inspect total VRAM + driver output.",
    ],
    extraFaqs: [
      {
        q: "Can I build strong AI Engineer portfolio projects with zero paid GPU?",
        a: "Yes! APIs, local quantized small models, embeddings on CPU, RAG, evaluations, and free Colab/Kaggle GPU quotas cover almost every fresher portfolio project.",
      },
      {
        q: "Why is Kaggle/Colab useful for beginners?",
        a: "Zero local driver headaches and free weekly GPU hours tailored specifically for learning experiments.",
      },
    ],
  },
  "dsa-for-ai": {
    howItWorks: [
      "**Big-O measures scaling**: Describes how runtime/memory grows as input size `n` increases (`O(1)` hash lookup, `O(log n)` binary search, `O(n log n)` sort, `O(n²)` nested loops).",
      "**Pick the right container**: Dict/Set for fast deduplication, Heap for Top-K ranking, Queue for BFS/task pipelines, Stack for parsing/DFS.",
      "**Recognize core patterns**: Sliding Window, Two Pointers, Prefix Sums, Hashing, Binary Search, Trees/Graphs, basic Dynamic Programming.",
      "**Connect to real AI**: Top-K cosine hits use heaps; BPE tokenizers use hashing/tries; beam search uses priority queues; inverted search uses hash maps.",
    ],
    realWorldExample: {
      title: "Speeding Up Duplicate Detection From 40 Seconds to 0.05 Seconds",
      scenario: "Checking 50,000 dataset rows for duplicate URLs with nested loops takes `~2.5B` checks (`O(n²)`). Switching to a Python `set` (`O(n)`) drops runtime to milliseconds!",
      howItHelps: "Big-O isn't just interview trivia—it directly stops slow preprocessing scripts, API timeouts, and huge cloud bills in real AI/data systems!",
    },
    keyTerms: [
      "**Time vs. Space Complexity**: Speed growth vs. extra RAM growth as `n` scales.",
      "**Hash Table (`dict` / `set`)**: `O(1)` average lookup/insert—the workhorse of real coding.",
      "**Priority Queue / Heap**: Fast `O(n log k)` extraction of Top-K best scores without sorting everything.",
    ],
    mistakes: [
      "Ignoring DSA completely for AI roles—many tech screens still test clean arrays, strings, hashing, and Big-O!",
      "Grinding 500 memorized hard DP tricks before mastering clean easy/medium fundamentals.",
    ],
    tryIt: [
      "Time checking membership across 20,000 items in a Python `list` vs. `set` and watch the massive real-world speedup.",
    ],
    extraFaqs: [
      {
        q: "Where do graphs and heaps show up in RAG/search?",
        a: "HNSW vector indexes are literally navigable layered graphs; picking Top-K matches uses a min-heap cleanly!",
      },
      {
        q: "How many DSA problems a week is sustainable alongside AI projects?",
        a: "Consistency wins: 3–5 well-understood problems per week plus 1 real project beats frantic last-month cramming.",
      },
    ],
  },
  "system-design-basics": {
    howItWorks: [
      "**Start with requirements & scale**: Who uses it, read vs. write ratio, latency goals, and rough daily requests.",
      "**Keep core simple**: Client → Load Balancer → Stateless API → Database (with indexes!).",
      "**Add targeted building blocks**: Caching (Redis) for hot reads, Queues for slow background jobs (PDF ingestion, emails), CDN/Object Storage for static files & images.",
      "**Design for failures**: Timeouts, retries with backoff, rate limits, health checks, and structured logs.",
    ],
    realWorldExample: {
      title: "Why Ingestion Runs in a Queue While Chat Answers Live",
      scenario: "A user uploads a 100-page PDF to a RAG app. Chunking + embedding takes 25 seconds—blocking the main HTTP thread would time out other users!",
      howItHelps: "Offloading ingestion to a background worker queue keeps the API snappy, lets UI show progress cleanly, and retries transient failures safely.",
    },
    keyTerms: [
      "**Stateless Server**: Stores zero user session state in local RAM so you can spin up extra copies easily.",
      "**Cache-Aside + TTL**: Store frequent answers briefly with expiration so databases stay cool.",
      "**Async Queue**: Buffers slow tasks cleanly so users get instant job IDs instead of timeouts.",
    ],
    mistakes: [
      "Over-engineering microservices + Kubernetes for a 50-user student app.",
      "Forgetting caching expiration (stale data bugs) or rate limits (cost blowups on LLM endpoints).",
    ],
    tryIt: [
      "Sketch your own current project on paper as 5 boxes (`Browser → API → DB → Cache/AI → Logs`) and note one bottleneck if 1,000 students open it at once.",
    ],
    extraFaqs: [
      {
        q: "What is horizontal vs. vertical scaling?",
        a: "Vertical = buy a bigger machine (more CPU/RAM). Horizontal = run more copies of your stateless server behind a load balancer.",
      },
      {
        q: "Why do LLM apps need stricter rate limiting than plain CRUD apps?",
        a: "Because every LLM request costs far more latency, GPU compute, and API budget than a cached SQL read.",
      },
    ],
  },
  "testing-debugging": {
    howItWorks: [
      "**Reproduce consistently first**: Capture the exact failing input, error message, and stack trace before editing code randomly.",
      "**Isolate the smallest failing layer**: Check UI → Network request → API payload → DB/Retrieval → LLM output one step at a time.",
      "**Write automated unit tests**: Assert valid inputs, empty inputs, bad types, and error paths (e.g., `pytest` / `unittest`).",
      "**Log structured context**: Print/log durations, IDs, and error reasons cleanly—without logging secrets or user passwords.",
    ],
    realWorldExample: {
      title: "Fixing a Broken RAG Demo in 2 Minutes Instead of 2 Hours",
      scenario: "Users report wrong answers after a prompt tweak. Instead of rewriting prompts blindly, unit tests inspect retrieval output separately and catch a silent regex bug stripping numbers!",
      howItHelps: "Separating deterministic tests from debugging guesses makes coding calm, fast, and dramatically lowers stress during hackathon crunches and job onboarding.",
    },
    keyTerms: [
      "**Stack Trace**: Exact chain of file names and line numbers leading to a crash (read from bottom/top clearly!).",
      "**Unit vs. Integration Test**: Testing one small pure function vs. testing multiple pieces (API + DB) working together.",
      "**Regression Test**: Test added specifically so a fixed bug can *never* silently sneak back in.",
    ],
    mistakes: [
      "Changing 5 files at once hoping something magically fixes the error.",
      "Swallowing errors with bare `except: pass`, leaving silent bugs invisible.",
    ],
    tryIt: [
      "Add 3 tiny `pytest` functions to one existing project (1 happy path, 1 empty input, 1 invalid input) and run them locally.",
    ],
    extraFaqs: [
      {
        q: "How do I test non-deterministic LLM outputs cleanly?",
        a: "Test *all* deterministic code around it (chunking, JSON validation, URL safety, retrieval Recall@K) with exact assertions—then test the LLM reply with an eval rubric!",
      },
      {
        q: "Is `print()` debugging bad?",
        a: "Fine for quick 1-minute checks—just upgrade to structured `logging` + real assertions before keeping code long-term.",
      },
    ],
  },
  "research-paper": {
    howItWorks: [
      "**Clear problem & claim**: States what gap exists in earlier methods and proposes a testable solution.",
      "**Standard sections**: Abstract → Introduction → Related Work → Method → Experiments/Ablations → Limitations → References.",
      "**Evidence over marketing**: Reports benchmarks, baselines, datasets, error bars, and *where the method fails* so others can verify.",
      "**Reproducibility artifacts**: Strong papers link code, weights, seeds, or exact dataset instructions.",
    ],
    realWorldExample: {
      title: "Checking Real Claims Behind a Viral AI Tweet",
      scenario: "A post shouts *\"New model destroys every giant LLM!\"* Opening the actual paper reveals it only tested 1 tiny dataset and lost badly on latency and coding.",
      howItHelps: "Reading primary papers protects students from hype and builds genuine technical judgment employers respect!",
    },
    keyTerms: [
      "**Abstract**: Dense 1-paragraph summary of problem, approach, and headline result.",
      "**Baseline**: Fair existing method you compare against to prove real progress.",
      "**Limitations Section**: Honest admission of where the idea breaks—often the richest learning gold!",
    ],
    mistakes: [
      "Reading only the hyped headline screenshot without checking dataset, baselines, or limitations.",
      "Trying to understand every single matrix equation on the very first read.",
    ],
    tryIt: [
      "Open any 2024–2025 paper in Project S **Research Papers** and identify its 1 core problem + 1 key diagram + 1 limitation in 10 minutes.",
    ],
    extraFaqs: [
      {
        q: "Do I need a PhD to read modern AI papers?",
        a: "No! Most applied papers (RAG, LoRA, ReAct, SWE-agent, Lost in the Middle) use clear diagrams and everyday reasoning any 2nd-year student can follow.",
      },
      {
        q: "Why are Limitations sections so valuable for student projects?",
        a: "They practically hand you ready-made capstone or mini-experiment ideas to explore next!",
      },
    ],
  },
  "arxiv-preprints": {
    howItWorks: [
      "**Fast public sharing**: Researchers upload PDFs directly to arXiv (`cs.CL`, `cs.LG`, `cs.CV`, `cs.AI`) so ideas reach the world immediately.",
      "**Timestamped versions**: `v1`, `v2`, `v3` track updates, typo fixes, and extra experiments transparently.",
      "**Moderation ≠ Peer Review**: arXiv checks basic scholarly format and category fit—NOT full scientific verification or reproduction!",
      "**Conference/Journal check**: Strong papers later pass formal blind peer review at venues like NeurIPS, ICML, ICLR, ACL, CVPR, or Nature.",
    ],
    realWorldExample: {
      title: "Spotting a Flawed Preprint Before Building a Project Around It",
      scenario: "Two preprints post astonishing scores on the same week; one clearly shares code, data, and passes peer review later, while the other hides key setup details and gets debunked.",
      howItHelps: "Knowing that arXiv = *unreviewed preprint* keeps you scientifically skeptical and helps you prioritize trustworthy, reproducible work.",
    },
    keyTerms: [
      "**Preprint**: Public draft released *before* formal peer review.",
      "**Peer Review**: Independent experts critiquing methodology, math, baselines, and claims prior to conference/journal acceptance.",
      "**arXiv ID (`YYMM.NNNNN`)**: First 4 digits reveal year & month instantly (e.g., `2501.12948` = Jan 2025!).",
    ],
    mistakes: [
      "Assuming 'on arXiv' automatically means proven, error-free science.",
      "Ignoring the publication date (`YYMM`) and accidentally studying superseded benchmarks.",
    ],
    tryIt: [
      "Decode the upload year and month from any 3 arXiv links inside Project S **Research Papers** just by reading the first 4 digits!",
    ],
    extraFaqs: [
      {
        q: "Are major frontier papers like DeepSeek-R1 or LoRA valid on arXiv?",
        a: "Yes—in fast-moving AI, huge genuine breakthroughs appear on arXiv first and get heavily reproduced by the global community (check official GitHub repos + peer-review status!).",
      },
      {
        q: "Why do authors upload `v2` or `v3`?",
        a: "To fix math typos, respond to community feedback, or add camera-ready conference experiments.",
      },
    ],
  },
  "reading-papers": {
    howItWorks: [
      "**Pass 1 — Skim (5–10 min)**: Read Title, Abstract, Intro conclusion, Figures/Tables, and Limitations. Decide *whether* it deserves deeper reading.",
      "**Pass 2 — Intuition (30 min)**: Follow the main method diagram and trace one concrete input→output example end-to-end (skip heavy proofs temporarily).",
      "**Pass 3 — Deep Study (optional)**: Re-derive key equations, inspect GitHub code, or re-implement a tiny toy version on small data.",
      "**Write a 5-line note**: Problem, core trick, key result, limitation, and *one way you'd use it*.",
    ],
    realWorldExample: {
      title: "Mastering `Lost in the Middle` in One Evening",
      scenario: "Instead of drowning in appendix tables, you glance at Figure 1's U-shaped accuracy curve, read the setup, and immediately learn to place top RAG chunks at the start/end of prompts.",
      howItHelps: "Turns scary 20-page PDFs into fast, practical engineering superpowers you finish in 30 minutes instead of quitting on page 2!",
    },
    keyTerms: [
      "**Three-Pass Method**: Keshav's classic skim → understand → recreate reading strategy.",
      "**Core Figure**: Usually Figure 1 or 2 summarizing the entire architecture visually.",
      "**Active Summary**: Explaining the idea in 3 plain sentences of your own words.",
    ],
    mistakes: [
      "Reading top-to-bottom like a novel and giving up halfway through Related Work.",
      "Reading 10 papers passively without taking a single note or running one tiny demo.",
    ],
    tryIt: [
      "Use Pass 1 on **Self-RAG** or **SWE-agent** in Research Papers today and write a 4-line summary right in your notes.",
    ],
    extraFaqs: [
      {
        q: "What if I hit unfamiliar math notation?",
        a: "Highlight it, ask Project S or look up the single symbol quickly, keep moving for the main intuition, and return only if you truly need to implement that equation.",
      },
      {
        q: "How many papers should a 1st/2nd-year student read?",
        a: "1 well-digested paper every 2 weeks (paired with a tiny demo or summary) beats blindly bookmarking 100 unread PDFs.",
      },
    ],
  },
  "citations-baselines": {
    howItWorks: [
      "**Citations track lineage**: Show which earlier ideas a paper builds on—*and* help you find newer follow-up improvements quickly.",
      "**Fair baselines prove gain**: Comparing a fancy method against a weak strawman proves nothing; compare against strong simple baselines under identical compute/data.",
      "**Ablation studies isolate causes**: Remove *one* piece at a time (e.g., drop reranker, drop LoRA rank, drop reflection token) and measure exact score drop.",
    ],
    realWorldExample: {
      title: "Proving Your Student RAG App Actually Improved",
      scenario: "You claim adding hybrid search + reranking boosted QA quality. Showing an honest ablation table (`Vector only: 62% → +BM25: 71% → +Rerank: 79%`) proves *each* piece earned its complexity!",
      howItHelps: "Separates scientific engineering from blind guesswork—huge interview differentiator on resumes and capstone vivas!",
    },
    keyTerms: [
      "**Ablation Study**: Systematically turning off one component to see how much it genuinely contributed.",
      "**Strawman Baseline**: Unfairly weak comparison making a new idea look better than it really is.",
      "**SOTA (State of the Art)**: Best verified score on a specific benchmark *at that moment*.",
    ],
    mistakes: [
      "Judging paper quality purely by raw citation count (older papers naturally have more citations than brand-new gems!).",
      "Adding 4 tricks at once without testing which single trick actually helped.",
    ],
    tryIt: [
      "Check the ablation table inside any recent paper (like DeepSeek-R1 or GraphRAG) to see how authors prove *which* ingredient matters most.",
    ],
    extraFaqs: [
      {
        q: "Is a simple baseline embarrassing to include in a college project?",
        a: "The exact opposite! Including a simple baseline (e.g., keyword search or logistic regression) proves rigor and makes your real upgrade believable.",
      },
      {
        q: "What if a benchmark score is tied within noise?",
        a: "Pick the simpler, faster, cheaper model—and honestly report the tie instead of exaggerating a 0.2% fluke.",
      },
    ],
  },
  "datasets-licenses": {
    howItWorks: [
      "**Check source & license first**: Read whether a dataset/model allows commercial use, academic-only use, redistribution, or attribution (MIT, Apache 2.0, CC-BY, NC, GPL).",
      "**Inspect privacy & consent**: Never scrape private user data or ignore robots/terms or copyright restrictions.",
      "**Document splits & versions**: Save exact download source, version hash, cleaning steps, and random seed (`seed=42`) so results stay reproducible.",
    ],
    realWorldExample: {
      title: "Avoiding a Licensing Surprise in a Startup or Hackathon Build",
      scenario: "A student team trains a commercial prototype on a research dataset marked `CC-BY-NC` (Non-Commercial) without checking.",
      howItHelps: "Reading the 5-line license box *before* downloading avoids legal headaches, unethical scraping, and broken capstone submissions.",
    },
    keyTerms: [
      "**MIT / Apache 2.0**: Permissive open licenses allowing broad reuse with attribution (check exact terms).",
      "**`NC` (Non-Commercial)**: Research/educational use only—not allowed inside paid/commercial products.",
      "**Reproducibility**: Someone else running your repo gets substantially the same numbers using your exact data/seed/code.",
    ],
    mistakes: [
      "Assuming 'publicly downloadable online' means free for any use or scraping.",
      "Editing CSV files manually in Excel without recording cleaning steps in code.",
    ],
    tryIt: [
      "Open any Hugging Face dataset card and find its **License**, **Splits**, and **Limitations** sections in 60 seconds.",
    ],
    extraFaqs: [
      {
        q: "Are 'open-weight' models always fully open-source?",
        a: "Not always! Open weights let you run/download weights, yet some licenses restrict commercial scale or hide training datasets (unlike fully open recipes such as OLMo).",
      },
      {
        q: "Should I write a short Dataset Card for my own project?",
        a: "Yes—5 bullets stating source, license, size, known biases, and cleaning script shows senior-level care.",
      },
    ],
  },
  "building-projects-portfolio": {
    howItWorks: [
      "**Solve one tiny real problem**: Pick a genuine campus, student, or developer pain point—not another clone of the exact same Netflix/Titanic tutorial.",
      "**Scope narrow & ship end-to-end**: One working deployed/runnable tool with clean UI, error handling, and real test data beats 5 half-finished giant ideas.",
      "**Show your engineering proof**: Clean GitHub README with problem statement, architecture diagram, honest eval table/benchmarks, known limits, and screenshots/video.",
      "**Iterate publicly**: Add tests, fix edge cases, and share a short honest write-up of what broke and what you learned.",
    ],
    realWorldExample: {
      title: "Replacing a Generic Clone With a Standout Campus App",
      scenario: "Instead of a copied movie recommender, a student builds an **Exam PYQ Semantic Search + Citation Helper** over 40 public university PDFs, complete with a 25-question eval chart comparing BM25 vs. hybrid search.",
      howItHelps: "Interviewers immediately ask curious technical questions and remember your repo—turning resume screens into genuine engineering conversations!",
    },
    keyTerms: [
      "**MVP (Minimum Viable Product)**: Smallest complete working version solving the core problem cleanly.",
      "**Proof of Work**: Public repos, evals, live demos, and blog notes verifying real skill beyond bullet points.",
      "**Known Limitations**: Honest note showing judgment—never hides bugs defensively.",
    ],
    mistakes: [
      "Copying a 3-hour tutorial repo word-for-word without changing data, tests, or understanding code.",
      "Starting 6 ambitious startups simultaneously and shipping zero finished links.",
    ],
    tryIt: [
      "Audit your #1 pinned GitHub repo today: add 1 architecture sketch, exact run instructions, and 3 real edge cases you tested.",
    ],
    extraFaqs: [
      {
        q: "How many projects should go on a 1-page student resume?",
        a: "2–3 strong, deeply understood projects beat 6 shallow tutorial repos every single time.",
      },
      {
        q: "Does a portfolio project need thousands of users to impress?",
        a: "No! Real engineering craft, clean tests, clear trade-offs, and honest evaluation matter far more for fresher roles.",
      },
    ],
  },
  "choosing-ai-vs-ml-vs-ds": {
    howItWorks: [
      "**Data Scientist**: Turns messy business data into insights, SQL analyses, A/B experiments, statistical forecasts, and stakeholder stories.",
      "**ML Engineer**: Trains, optimizes, deploys, monitors, and scales models (classical ML, deep learning, PyTorch, MLOps, drift, latency).",
      "**AI Engineer**: Builds reliable *applications* around foundation models—RAG, prompting, structured outputs, agents/tools, evals, APIs, and UX.",
      "**Start shared, specialize later**: All three share Python, SQL, Git, basic stats, and honest evaluation—try one mini-project from each to discover what feels fun!",
    ],
    realWorldExample: {
      title: "Same Company, Three Totally Different Daily Jobs (e.g. Flipkart)",
      scenario: "On search: the **DS** runs A/B tests checking if sales rose; the **MLE** trains & serves ranking models under 30ms; the **AI Engineer** builds a conversational shopping/policy assistant with grounded RAG & evals.",
      howItHelps: "Prevents blindly chasing buzzwords so you pick the exact roadmap, courses, and portfolio projects aligned with *your* favorite daily work.",
    },
    keyTerms: [
      "**Applied Modeling vs. Product Engineering**: Training/research focus (MLE) vs. full-stack reliable LLM apps (AI Eng) vs. insight & decisions (DS).",
      "**T-Shaped Skills**: Solid broad CS/data base + deep spike in your chosen track.",
    ],
    mistakes: [
      "Trying to master every roadmap at once and burning out halfway through.",
      "Picking a track solely from rumor salary posts instead of trying 1 hands-on mini-project.",
    ],
    tryIt: [
      "Spend 3 days building 1 tiny task per track: a pandas/SQL EDA notebook (DS), a scikit-learn classifier + eval (MLE), and a cited Q&A script (AI Eng)—notice which energized you most!",
    ],
    extraFaqs: [
      {
        q: "Which track is fastest for a 2nd-year student with a regular laptop?",
        a: "AI Engineer and Data Analyst/DS are super accessible immediately on any laptop; ML Engineer grows smoothly right behind via Colab GPUs.",
      },
      {
        q: "Can I switch between AI Eng, MLE, and DS later?",
        a: "Yes! Their overlap (Python, SQL, metrics, software discipline) makes switching very realistic early in your career.",
      },
    ],
  },
  "resumes-interviews": {
    howItWorks: [
      "**Clean 1-page scannable layout**: Name/links → Education → 2–3 strong Projects → Experience/Hackathons → Focused Skills. Zero clutter or progress bars!",
      "**Impact bullet formula**: *Action verb + what you built/tech + concrete result or scale* (`Built hybrid RAG API in FastAPI reducing lookup misses from 35% to 12% across 30 test queries`).",
      "**100% defensible**: Keep *only* skills and projects you can explain calmly under two levels of `'Why?'` follow-ups.",
      "**Tailor slightly to each JD**: Highlight matching fundamentals truthfully without keyword stuffing.",
    ],
    realWorldExample: {
      title: "Upgrading a Weak Resume Bullet to an Interview Magnet",
      scenario: "Changing *\"Made a chatbot using Python and OpenAI\"* → *\"Built a syllabus RAG Q&A app (FastAPI, FAISS, cited PDF pages) evaluated on 30 real student questions with honest refusal checks\"*.",
      howItHelps: "Gives recruiters instant signal during a 10-second scan AND hands interviewers exciting technical hooks to ask you about!",
    },
    keyTerms: [
      "**ATS-Friendly Format**: Single-column clean text PDF (no multi-column graphics blocking parsers).",
      "**Defensible Bullet**: Every number, tool, and claim backed by your real code or measurements.",
      "**Mock Run**: Practicing out loud under timer pressure before real calls.",
    ],
    mistakes: [
      "Adding fake 'Python: 90%' skill bars or copying giant JD paragraphs in white hidden text.",
      "Listing 18 technologies you only watched a 10-minute video on.",
    ],
    tryIt: [
      "Open the **Interview** category inside Doubts & Basics for 16 complete HR, STAR, DSA, SQL, Python, ML, and System Design prep guides!",
    ],
    extraFaqs: [
      {
        q: "Should freshers include GitHub & LinkedIn links?",
        a: "Yes—make sure links actually work, aren't private, and point to clean pinned repos!",
      },
      {
        q: "Is PDF or Word (.docx) safer?",
        a: "Usually clean text-selectable PDF (check you can highlight/copy text cleanly!) unless the application portal explicitly asks for `.docx`.",
      },
    ],
  },
  "open-source-contributions": {
    howItWorks: [
      "**Pick a project you already use**: Start small with familiar libraries/docs so context feels natural instead of intimidating.",
      "**Read `CONTRIBUTING.md` & issues**: Look for `good first issue`, doc fixes, missing unit tests, or small reproducible bugs.",
      "**Fork → Branch → Minimal PR**: Keep changes tiny, run existing tests locally, and explain *clearly* what your PR fixes.",
      "**Respond warmly to review**: Maintainers give direct feedback to protect quality—treat every review comment as free senior mentorship!",
    ],
    realWorldExample: {
      title: "First Meaningful PR Without Touching Complex Core C++",
      scenario: "While learning a Python library, a student spots a broken code snippet in docs, reproduces the fix, adds a note/unit test, and submits a crisp 10-line Pull Request.",
      howItHelps: "Teaches real-world Git workflows, reading unfamiliar production repos, and communicating cleanly with senior engineers globally!",
    },
    keyTerms: [
      "**Fork & Upstream**: Your personal GitHub copy synced against the original repo.",
      "**`good first issue`**: Maintainer tag flagging beginner-friendly scoped tasks.",
      "**Code Review**: Back-and-forth checks ensuring style, tests, and correctness before merge.",
    ],
    mistakes: [
      "Opening spammy typo-only PRs purely for badge streaks or GSoC gaming.",
      "Pasting blind AI-generated patches without understanding or running the code.",
    ],
    tryIt: [
      "Browse issues in one Python/JS tool you used this month and read 3 recently merged small PRs to learn what good contributions look like.",
    ],
    extraFaqs: [
      {
        q: "Does contributing to documentation count?",
        a: "Genuine docs/example fixes and test cases are genuinely loved by maintainers and count as real open-source collaboration!",
      },
      {
        q: "How do I prepare early for Google Summer of Code (GSoC)?",
        a: "Pick 1–2 orgs months before applications, set up the project locally, read past proposals, and make helpful small contributions respectfully.",
      },
    ],
  },
  "reading-official-docs": {
    howItWorks: [
      "**Start at Quickstart / Concepts**: Official docs give exact current syntax without stale blog workarounds.",
      "**Verify function signatures & version**: Always check the version banner (`v2.x` vs `v3.x`)—old tutorials cause half of beginner crashes!",
      "**Test tiny snippets interactively**: Run a 10-line sandbox example directly while reading instead of passively skimming.",
      "**Use search + API reference**: Look up parameters, return types, defaults, and error messages straight from the source.",
    ],
    realWorldExample: {
      title: "Solving an API Breakage in 90 Seconds",
      scenario: "An AI assistant suggests a deprecated SDK method from 2 years ago that crashes immediately. Checking the provider's official Quickstart shows the exact current parameter name in 1 minute.",
      howItHelps: "Turns you into an independent developer who never gets permanently stuck waiting for someone else to post a tutorial!",
    },
    keyTerms: [
      "**API Reference**: Exact contract of every function, parameter, type, default, and return value.",
      "**Deprecation Notice**: Warning that an older method will be replaced or removed.",
      "**Changelog / Migration Guide**: Exact list of breaking changes between major versions.",
    ],
    mistakes: [
      "Copying random 4-year-old Stack Overflow snippets blindly without matching your library version.",
      "Trying to memorize documentation end-to-end like a textbook.",
    ],
    tryIt: [
      "Next time you hit an error, open the library's official docs page *before* asking an AI or searching YouTube—see how fast you spot the exact answer.",
    ],
    extraFaqs: [
      {
        q: "Are tutorials bad then?",
        a: "Not at all! Use tutorials once for big-picture intuition, then rely on official docs for exact current syntax, edge cases, and production defaults.",
      },
      {
        q: "What makes a doc page trustworthy?",
        a: "Official project domain (e.g. `docs.python.org`, `pytorch.org/docs`, `developer.mozilla.org`), clear version selector, and recent update date.",
      },
    ],
  },
  "hackathon-basics": {
    howItWorks: [
      "**Frame a crisp demoable slice (first 2 hrs)**: Solve ONE painful problem sharply—judges reward working demos over massive broken slides.",
      "**Assign clear roles**: Split frontend/UI, backend/AI logic, data/testing, and pitch/README cleanly from hour 1.",
      "**Ship a skeleton early**: Connect UI → API → dummy output by hour 6 so you never integrate everything at 3 AM!",
      "**Freeze & rehearse (last 2 hrs)**: Stop adding risky features, fix crashes, prep a backup screen recording, and practice a crisp 2–3 minute pitch.",
    ],
    realWorldExample: {
      title: "Winning With a Small Live App Over a Giant Broken Platform",
      scenario: "One team spends 24 hours trying to build 12 features and crashes live on stage; another ships 1 razor-sharp citation-backed accessibility tool that judges click smoothly on their phones.",
      howItHelps: "Builds real teamwork, scoping judgment, Git speed, and calm demo confidence—great stories for behavioral interviews too!",
    },
    keyTerms: [
      "**Vertical Slice**: One complete thin flow working end-to-end early.",
      "**Feature Freeze**: Hard cutoff before judging where only bug-fixes are allowed.",
      "**Backup Video**: 60-second recording saving your pitch if venue Wi-Fi dies.",
    ],
    mistakes: [
      "Pulling an all-nighter skipping food/water and coding chaotic merge-conflict bugs at 5 AM.",
      "Spending 20 hours on login/auth pages while the core AI/product idea isn't even built yet.",
    ],
    tryIt: [
      "Join 1 weekend hackathon (even online!) purely to ship a working vertical slice and publish a clean GitHub README afterward.",
    ],
    extraFaqs: [
      {
        q: "Should a 1st-year student join hackathons before feeling 'ready'?",
        a: "Yes! Hackathons are one of the fastest learning accelerators in college—pick a supportive team, own one clear small piece, and enjoy shipping.",
      },
      {
        q: "Do judges check code quality or just slides?",
        a: "Strong technical hackathons inspect GitHub repos, live working features, and honest answers to edge-case questions—always demo something real!",
      },
    ],
  },
};
