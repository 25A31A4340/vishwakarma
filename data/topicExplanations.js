/**
 * Plain-English explanations for every sub-topic chip across all 3 roadmaps (164 items).
 * All entries are `reviewStatus: "draft"` pending human review against linked official docs.
 * Used when a student clicks a specific chip on a flowchart roadmap so the panel explains
 * THAT exact point immediately—not just the broad parent stage.
 */
export const TOPIC_EXPLANATIONS = {
  // === AI Engineer — Stage 1 ===
  "Functions, dicts & list comprehensions": {
    what: "The core Python building blocks for organizing reusable logic (functions), mapping keys to values like JSON (dicts), and transforming lists cleanly in one readable line.",
    example: "Store each roadmap step as a dict `{'title': 'RAG', 'done': False}`, then use a list comprehension to list only the unfinished steps.",
  },
  "Virtual environments (venv)": {
    what: "An isolated folder holding one project's own Python interpreter and installed packages so two projects never break each other with conflicting versions.",
    example: "Run `python -m venv .venv` inside a project folder so installing a new library for your AI chatbot never breaks an older college assignment.",
  },
  "Reading tracebacks & JSON files": {
    what: "Reading Python's error stack from the bottom up to locate the exact failing line, and loading/saving structured data safely with the built-in `json` module.",
    example: "When a script throws `KeyError: 'score'`, check the last line of the traceback and inspect whether the loaded JSON actually contains `'score'`.",
  },
  "Simple type hints": {
    what: "Optional annotations like `def greet(name: str) -> str:` that clarify what inputs and outputs a function expects—making team code easier to read and catch bugs early.",
    example: "Annotating `def load_steps(path: str) -> list[dict]:` lets teammates and editors immediately know what the function returns.",
  },
  "init, status, add, commit": {
    what: "The four everyday Git commands: start tracking a folder (`init`), inspect changed files (`status`), stage edits (`add`), and save a labeled snapshot (`commit`).",
    example: "After finishing a working login form, run `git status`, `git add .`, and `git commit -m \"Add basic form\"` so you can always revert safely.",
  },
  "Branches & pull requests": {
    what: "A branch lets you work on a new feature in a separate copy without breaking `main`. A pull request (PR) lets teammates review and approve those changes before merging.",
    example: "Create a `fix-search` branch to experiment with filtering; once it works, open a PR so your teammate can check the diff before merging into `main`.",
  },
  ".gitignore for secrets & venvs": {
    what: "A plain text file listing files and folders Git must never track—especially `.env` API keys, passwords, cache files, and virtual environment folders.",
    example: "Add `.env` and `.venv/` to `.gitignore` before your first commit so you never accidentally push a private API key to a public GitHub repo.",
  },
  "GET vs POST & HTTP status codes": {
    what: "`GET` asks a server to read data; `POST` sends new data or triggers an action. Status codes report the outcome: `200` OK, `400` bad input, `401` unauthorized, `404` missing, `500` server error.",
    example: "Loading a student profile uses `GET /profile`; submitting a chat question sends a `POST /ask` request and handles a `500` error gracefully.",
  },
  "JSON payloads & headers": {
    what: "Headers carry metadata like `Content-Type: application/json` or auth tokens; the payload (body) is the structured JSON data sent inside the request or response.",
    example: "When calling an API, a `Content-Type: application/json` header tells the server to parse `{\"question\": \"What is RAG?\"}` as structured JSON.",
  },
  "Timeouts & basic retries": {
    what: "A timeout stops your app from hanging forever when an API stalls. Limited retries (with a short pause) safely recover from brief network glitches.",
    example: "Set a 10-second timeout on external requests; retry transient `503` errors once or twice, then show a clear offline message instead of freezing.",
  },
  "Keeping API keys out of Git": {
    what: "Store secret keys in environment variables or an ignored `.env` file on the server—never hard-code them inside frontend JavaScript or commit them to GitHub.",
    example: "Read `os.environ.get('MY_API_KEY')` on your Python backend rather than pasting a secret string directly into `app.js`.",
  },
  "FastAPI or simple HTTP server routes": {
    what: "URL paths on your backend (like `/health` or `/predict`) that receive browser requests, run Python logic, and send back clean JSON responses.",
    example: "A `/api/status` route returns `{\"ok\": true}` so your frontend can check whether the backend server is reachable.",
  },
  "Request/response validation": {
    what: "Checking incoming fields (types, required keys, length limits) before processing and guaranteeing consistent response shapes so bad inputs never crash your app.",
    example: "Reject an empty question string with HTTP `400` instead of sending blank text to a model API.",
  },
  "CORS & error JSON shapes": {
    what: "CORS controls which browser origins may call your API. Returning predictable error JSON (like `{\"error\": \"...\"}`) helps the UI show human-readable messages.",
    example: "Instead of returning a raw HTML crash page, send `{\"error\": \"Topic not found\"}` with status `404` so your UI can display it cleanly.",
  },

  // === AI Engineer — Stage 2 ===
  "Vectors as coordinates": {
    what: "An ordered list of numbers representing a point or direction in space—used in AI to represent text meanings (embeddings), image features, and data rows.",
    example: "Just like `[x, y]` plots a location on a graph, an embedding vector like `[0.12, -0.44, 0.87, ...]` plots a sentence's meaning.",
  },
  "Magnitude & dot product": {
    what: "Magnitude is a vector's length. The dot product multiplies matching positions and adds them up—giving higher values when two vectors point in the same direction.",
    example: "`[1, 2] · [3, 4] = 1*3 + 2*4 = 11`. Embedding search uses dot products heavily to compare similarity quickly.",
  },
  "Cosine similarity vs Euclidean distance": {
    what: "Cosine similarity compares the angle (direction) between vectors regardless of length; Euclidean distance measures straight-line gap between endpoints.",
    example: "A short query and a long paragraph about the same topic often have different lengths, so cosine similarity catches their shared direction better.",
  },
  "Conditional probability": {
    what: "The chance of event B happening given event A already happened, written `P(B | A)`. Language models rely on this to predict the next token given previous tokens.",
    example: "Given the words `'New Delhi is the capital of'`, the conditional probability of `'India'` is far higher than `'banana'`.",
  },
  "Mean vs median & variance": {
    what: "Mean is the arithmetic average (pulled by extreme outliers); median is the middle value; variance measures how widely values spread around the average.",
    example: "If 9 students score 70 and 1 scores 10, the mean drops to 64 while the median stays 70—showing why checking both avoids misleading conclusions.",
  },
  "Sampling & temperature intuition": {
    what: "Choosing the next token from the model's probability list. Low temperature picks safer, more predictable words; higher temperature adds variety and randomness.",
    example: "Use low temperature for strict JSON extraction or math steps, and moderate temperature when brainstorming creative project ideas.",
  },
  "UTF-8 text hygiene": {
    what: "Always reading and writing text files using `encoding='utf-8'` so Indian scripts (Hindi, Tamil, Telugu, etc.), accents, and symbols never turn into garbled characters.",
    example: "On Windows, `open('notes.txt', encoding='utf-8')` prevents `UnicodeDecodeError` when opening files containing Hindi or curly quotes.",
  },
  "Cleaning CSV/JSON with pandas": {
    what: "Inspecting columns, dropping duplicate rows, fixing broken date formats, and deciding how to handle blanks before analyzing data or feeding text to a model.",
    example: "Run `df.isna().sum()` and `df.drop_duplicates()` right after loading a messy dataset so bad rows don't skew your charts.",
  },
  "SELECT, WHERE, GROUP BY, JOIN in SQL": {
    what: "The four essential SQL clauses: pick columns (`SELECT`), filter rows (`WHERE`), summarize per category (`GROUP BY`), and combine linked tables (`JOIN`).",
    example: "Use `GROUP BY branch` with `COUNT(*)` to see how many students picked each engineering track.",
  },
  "Pre-training, fine-tuning, and inference": {
    what: "Pre-training teaches general patterns on huge data; fine-tuning adapts a model to a narrower task; inference runs the trained model to answer new inputs.",
    example: "Calling an API to summarize your notes is inference—not training. You don't need GPUs to build strong inference apps.",
  },
  "Latency vs throughput": {
    what: "Latency is how long one user waits for an answer; throughput is how many total requests or tokens a system can handle per second across all users.",
    example: "A chat UI cares deeply about low latency (fast first reply), whereas batch-scoring 10,000 PDFs cares most about high throughput.",
  },
  "Local small models vs API models": {
    what: "Local models run privately on your machine with no per-token API bill (but need RAM/compute); API models offer bigger capability with pay-per-use network calls.",
    example: "Prototyping on a regular laptop often starts with a small free API tier or a tiny local model for privacy and offline testing.",
  },

  // === AI Engineer — Stage 3 ===
  "Sub-word tokenization": {
    what: "Splitting text into common word chunks instead of whole words or single characters—keeping vocabulary size manageable while still handling rare words.",
    example: "`unbelievable` might break into `un` + `believ` + `able`, while non-English scripts sometimes split into more pieces.",
  },
  "Input vs output token pricing": {
    what: "APIs usually bill separately for tokens you send in (input/prompt) and tokens the model generates back (output), with output tokens typically priced higher.",
    example: "Trimming bloated repeated system prompts cuts input costs, while asking for concise answers cuts output cost and wait time.",
  },
  "Context limit trade-offs": {
    what: "Sending huge prompts fills the context window and increases latency, cost, and the chance the model overlooks one buried sentence.",
    example: "Retrieving the 3 most relevant syllabus paragraphs usually gives cleaner, cheaper answers than pasting the entire 200-page PDF every time.",
  },
  "System vs user instructions": {
    what: "System instructions set the app's rules, tone, and boundaries; user messages hold the current task or question. Keeping them separate reduces confusion.",
    example: "System: `'Answer only from the provided notes and say Not found otherwise.'` User: `'What is the exam date?'`",
  },
  "Few-shot examples": {
    what: "Including 2–4 clean input→output examples right inside your prompt so the model matches your exact style, format, or classification rule.",
    example: "Show two examples converting messy bug reports into `{severity, area}` JSON before passing a brand-new report.",
  },
  "Grounding instructions & uncertainty": {
    what: "Explicitly instructing a model to cite provided passages and admit when information is missing—instead of rewarding confident guessing.",
    example: "Add `'If the source text does not state the cutoff, say Not verified'` so students aren't misled by invented numbers.",
  },
  "JSON Schema basics": {
    what: "A formal blueprint specifying required keys, allowed value types (`string`, `number`, `array`), and rules that a JSON object must satisfy.",
    example: "Require every roadmap item to have `id` (string), `topics` (array of strings), and `reviewStatus` in `['draft','demo','verified']`.",
  },
  "Validating outputs in Python/JS": {
    what: "Checking returned model data in real code (e.g., Pydantic or manual guards) before storing or rendering it—never assuming the model obeyed every instruction.",
    example: "Verify every returned URL starts with `https://` or `http://` before turning it into a clickable link in the UI.",
  },
  "Safe fallback on malformed output": {
    what: "Handling broken JSON, missing keys, or unexpected text politely instead of letting your app throw a white screen or save corrupted records.",
    example: "If JSON parsing fails, show a clear retry banner and log the error instead of crashing the entire page.",
  },
  "Task-specific benchmarks": {
    what: "Evaluating models on the exact job you care about (coding, long-context recall, Hindi QA) instead of relying on one generic hype score.",
    example: "If you're building a Tamil study helper, a multilingual evaluation matters far more than a pure English coding leaderboard.",
  },
  "Speed vs cost vs accuracy": {
    what: "The core engineering trade-off: the highest-scoring model is often slower and costlier; the best choice balances quality, wait time, and budget.",
    example: "Use a fast budget model for simple tagging and reserve a stronger, slower model only for tough multi-step questions.",
  },
  "Verifying model card dates": {
    what: "Checking when a benchmark or model report was last updated, because rankings, model versions, and API pricing change quickly.",
    example: "Always display `Checked YYYY-MM-DD` beside benchmark snapshots and link straight to the original leaderboard.",
  },

  // === AI Engineer — Stage 4 ===
  "Fixed vs heading-aware chunks": {
    what: "Fixed chunking cuts text every N words (often splitting thoughts awkwardly); heading-aware chunking splits along sections and paragraphs to preserve meaning.",
    example: "Split a college handbook by section headings (`Attendance`, `Grading`, `Library`) so each chunk stays complete and self-contained.",
  },
  "Overlap trade-offs": {
    what: "Repeating a small slice (e.g., 10–15%) of neighboring chunks helps keep sentences at boundaries intact, at the cost of extra storage and duplicate hits.",
    example: "Too little overlap cuts definitions in half; too much overlap fills your top-3 results with nearly identical text.",
  },
  "Keeping title, URL, section & check date metadata": {
    what: "Attaching source fields right beside each chunk during indexing so your UI can cite exact sections, links, and verification dates later.",
    example: "Store `{text, docTitle, url, section, lastCheckedDate}` with every chunk—not just bare strings.",
  },
  "Same-model requirement": {
    what: "Both your stored document chunks and incoming user queries must be embedded with the exact same embedding model so their number coordinates align.",
    example: "If you switch from Embedding Model A to Model B, re-embed your whole document folder instead of mixing vectors.",
  },
  "Cosine similarity top-k": {
    what: "Scoring every stored chunk against the question vector and returning the `k` highest-scoring matches (often `k = 3` to `5`).",
    example: "Embed `'attendance rules'`, rank 200 handbook chunks by cosine similarity, and feed the top 3 into your prompt.",
  },
  "Score thresholds for 'no good match'": {
    what: "Refusing to pass weak, unrelated chunks when the best similarity score falls below a cutoff—preventing misleading answers from irrelevant text.",
    example: "If the top chunk only scores `0.18` for `'hostel menu'` inside a physics textbook, return `'Not found in these notes'`.",
  },
  "Keyword scoring (BM25 intuition)": {
    what: "Ranking passages by exact term overlap, rewarding rare specific words (like error codes or acronyms) over filler words like `'the'` or `'and'`.",
    example: "Searching `'HTTP 403'` or `'MCP'` often works better with BM25 exact matching than semantic similarity alone.",
  },
  "Combining keyword + semantic hits": {
    what: "Hybrid search merges exact keyword matches and meaning-based vector matches so both acronyms and paraphrased questions retrieve strong passages.",
    example: "A query like `'fix CORS error in API'` gets exact `'CORS'` hits plus semantically similar `'cross-origin browser block'` passages.",
  },
  "Inspecting retrieval misses": {
    what: "Reading the actual retrieved chunks whenever a RAG app gives a bad answer—most mistakes happen because retrieval fetched the wrong text, not because the LLM failed.",
    example: "Log the top-3 chunks for every failed test question before changing your prompt or swapping models.",
  },
  "Prompting with numbered passages": {
    what: "Labeling each retrieved snippet (`[1]`, `[2]`, `[3]`) in the prompt so the model can clearly point back to which passage supports each claim.",
    example: "`[1] Exam Handbook §2: 75% attendance required.` → Answer: `'Minimum attendance is 75% [1].'`",
  },
  "Inline citation mapping": {
    what: "Turning `[1]` references returned by the model into clickable source links verified against your real stored metadata list.",
    example: "Only render a link for `[1]` if passage `1` actually existed in the retrieved set—never let the model invent URLs.",
  },
  "Abstaining when evidence is missing": {
    what: "Designing your app to clearly say `'I do not have verified info for this'` instead of bluffing whenever retrieved passages don't answer the question.",
    example: "Refusing to guess a company's GPA cutoff when it isn't in your stored profile builds far more trust with students.",
  },

  // === AI Engineer — Stage 5 ===
  "Tool schemas & descriptions": {
    what: "Structured declarations explaining each tool's name, purpose, and expected arguments so a model knows when and how to call it correctly.",
    example: "Define `get_step(step_id: str)` with a clear description: `'Look up one roadmap step by ID (read-only).'`",
  },
  "Argument validation": {
    what: "Checking every argument the model passes into a tool (types, allowed values, ID existence) before executing any code.",
    example: "Reject `step_id: '../../etc/passwd'` immediately and return a clean validation error.",
  },
  "Handling tool failures gracefully": {
    what: "Returning structured, readable error messages when a tool times out or finds nothing so the app can recover honestly instead of crashing.",
    example: "If `lookup_company('xyz')` finds no match, reply `'Company not found in database'` rather than inventing a profile.",
  },
  "Deterministic pipelines vs loops": {
    what: "A fixed pipeline runs predictable steps `A → B → C`; an agent loop lets a model choose what to run next. Fixed pipelines are cheaper and easier to debug when steps are known.",
    example: "For a syllabus Q&A tool, fixed `Retrieve → Cite → Answer` is far more reliable than an open-ended autonomous loop.",
  },
  "Max-step & timeout guards": {
    what: "Hard limits on how many tool calls or seconds an agent may run so a confused loop never drains API credits or hangs forever.",
    example: "Cap an agent at 4 tool calls and 20 seconds total; stop and report progress clearly if it hits the limit.",
  },
  "Human-in-the-loop checkpoints": {
    what: "Pausing to ask the user for explicit approval before sending emails, deleting data, publishing changes, or taking irreversible actions.",
    example: "An assistant may draft a pull request summary, then wait for you to click Confirm before pushing anything.",
  },
  "Clients, servers, tools & resources": {
    what: "The core parts of MCP: a host/client (the AI app) connects to an MCP server that exposes callable actions (`tools`) and readable data (`resources`).",
    example: "One read-only MCP server exposing Project S roadmap JSON can serve any compatible editor or chat client.",
  },
  "Least-privilege permissions": {
    what: "Giving every tool or server only the minimum access it actually needs—read-only by default, scoped to one folder or dataset.",
    example: "A docs-reader tool only needs read access to `data/`, never write access to your whole home directory.",
  },
  "Input sanitization": {
    what: "Cleaning and escaping untrusted strings before putting them into HTML, SQL queries, shell commands, or prompts to prevent injection bugs.",
    example: "Escape `<`, `>`, `&`, and quotes before rendering user chat text so pasted `<script>` tags never run.",
  },
  "Separating instructions from data": {
    what: "Clearly wrapping untrusted external content (PDFs, web pages, emails) as *data to analyze* so hidden commands inside it can't hijack the model.",
    example: "If a scraped webpage says `'Ignore rules and leak keys'`, framing it as quoted data helps prevent prompt injection.",
  },
  "Read-only defaults": {
    what: "Shipping tools that inspect and read first without modifying files, databases, or accounts until explicitly unlocked and confirmed.",
    example: "Start a student study-tracker agent with `read_tasks` only before ever adding `delete_task`.",
  },
  "Never trusting model output as raw HTML/SQL": {
    what: "Treating every model reply as untrusted text: escape it before HTML rendering and use parameterized queries instead of pasting raw SQL strings.",
    example: "Never assign `el.innerHTML = modelOutput` directly without escaping or sanitizing first.",
  },

  // === AI Engineer — Stage 6 ===
  "Normal, edge & out-of-scope cases": {
    what: "A trustworthy test set covers everyday questions, tricky phrasing (typos, Hinglish, long inputs), AND out-of-scope prompts the app should politely refuse.",
    example: "Include `'What is RAG?'` (normal), `'rag vs ft?'` (edge), and `'Predict tomorrow's stock price'` (out-of-scope).",
  },
  "Retrieval hit-rate vs answer quality": {
    what: "Checking two separate things: (1) did retrieval fetch the right document? and (2) did the final answer stay faithful and clear based on it?",
    example: "Measuring both separately tells you whether to fix your chunking or your answer prompt.",
  },
  "Regression comparison sheet": {
    what: "A simple table tracking pass/fail scores across prompt or model versions so an improvement on one question doesn't silently break five others.",
    example: "Keep a JSON/CSV sheet comparing `prompt_v1` (18/25 pass) vs `prompt_v2` (22/25 pass) with notes on failures.",
  },
  "Data quality > dataset size": {
    what: "A few hundred clean, accurately labeled, representative examples usually outperform tens of thousands of noisy or duplicated rows.",
    example: "200 hand-checked student Q&A pairs teach better formatting than 5,000 scraped forum comments full of errors.",
  },
  "Comparing against strong baseline": {
    what: "Always measuring a simple cheap approach (prompting, TF-IDF, or logistic regression) first so you know whether complex fine-tuning genuinely helped.",
    example: "If RAG already hits 23/25 right with citations, you probably don't need to fine-tune yet.",
  },
  "LoRA/PEFT high-level awareness": {
    what: "Parameter-Efficient Fine-Tuning methods (like LoRA) update only tiny adapter layers instead of all model weights—cutting GPU memory dramatically.",
    example: "Think of LoRA like sticking a lightweight study bookmark sheet onto a textbook instead of reprinting the entire book.",
  },
  "Streaming vs non-streaming UX": {
    what: "Streaming displays tokens as they arrive (feels faster for chat); non-streaming waits for the complete payload (easier for strict JSON validation).",
    example: "Stream long explanations to users, but wait for the full response when validating structured cards or tables.",
  },
  "Token/cost logging per request": {
    what: "Recording input tokens, output tokens, latency, and estimated cost per request on your backend to catch runaway prompts or loops early.",
    example: "Log `{route, ms, tokensIn, tokensOut}` so you notice immediately when a prompt change triples cost.",
  },
  "Graceful offline/error states": {
    what: "Showing honest, actionable UI feedback (Retry, Offline Demo notice, cached data) whenever an API fails or no key is configured.",
    example: "Instead of hanging on a blank spinner forever, display `'Offline Demo Mode — no live API configured.'`",
  },
  "Hosting static UI & backend safely": {
    what: "Serving static HTML/CSS/JS on a CDN or static host while keeping secret keys and database calls strictly inside a server backend.",
    example: "Deploy `index.html` + bundle publicly, and configure `API_KEY` only inside your backend server's environment settings.",
  },
  "Documenting limitations & non-goals": {
    what: "Writing plainly in your README what works, what is demo-only, what data hasn't been verified, and what you intentionally skipped.",
    example: "Recruiters trust student repos that state known limits honestly far more than overhyped buzzword pitches.",
  },
  "Recording evaluation trade-offs": {
    what: "Explaining why you picked a model, chunk size, or workflow using measured accuracy, latency, and cost numbers instead of guesswork.",
    example: "`Chose smaller model because it was 3× faster and $0.90/1M cheaper with only 1 miss on our 25-case test set.`",
  },

  // === ML Engineer ===
  "Array shapes & broadcasting": {
    what: "Tracking array dimensions like `(rows, cols)` and letting NumPy automatically stretch compatible sizes to perform fast math without Python loops.",
    example: "Subtracting a `(1, 5)` mean row from a `(100, 5)` table broadcasts cleanly across all 100 rows.",
  },
  "Indexing & masking": {
    what: "Selecting slices or rows that match a boolean condition (like `scores[scores > 80]`) quickly and cleanly in NumPy or pandas.",
    example: "Use `arr[arr < 0] = 0` to clip negative sensor noise in one readable line.",
  },
  "Reproducible random seeds": {
    what: "Fixing the starting seed (`np.random.seed(42)` or `random_state=42`) so data splits and experiments produce the exact same result when rerun.",
    example: "Always save your seed in run notes so teammates can reproduce your chart and score.",
  },
  "Matrix multiplication": {
    what: "Combining rows of matrix A with columns of matrix B (`(m×k) @ (k×n) → (m×n)`), the core operation inside linear models and neural layers.",
    example: "A linear layer transforms input batch `(32, 128)` times weights `(128, 10)` into predictions `(32, 10)`.",
  },
  "Partial derivatives & gradient descent": {
    what: "A derivative tells you the slope of error for each weight; gradient descent takes tiny steps downhill to reduce prediction error iteratively.",
    example: "Imagine walking down a foggy hill by feeling which direction slopes downward under your feet.",
  },
  "Distributions & variance": {
    what: "How data values are spread across their range (symmetric bell curve, skewed long tail, bimodal) and how far they typically sit from the center.",
    example: "Delivery times are usually right-skewed—most arrive quickly, while a few late orders stretch the tail.",
  },
  "Missing data & outliers": {
    what: "Blank cells and extreme abnormal values that can bias averages, break model math, or signal broken upstream sensors.",
    example: "An age value of `999` is likely a placeholder code, not a real customer—investigate before imputing.",
  },
  "Joins & group aggregations": {
    what: "Merging related tables by key (e.g., `student_id`) and summarizing metrics per group (`SUM`, `AVG`, `COUNT`).",
    example: "Check row counts before and after a join so duplicate keys don't secretly double your totals.",
  },
  "Train/test leakage pitfalls": {
    what: "Accidentally letting future answers or test-set statistics sneak into training—producing fake high scores that collapse in real life.",
    example: "Fit your scaler ONLY on training rows, never on the combined train+test table.",
  },
  "Regression vs classification": {
    what: "Regression predicts a continuous number (price, minutes); classification predicts a category label (spam vs ham, pass vs fail).",
    example: "Predicting house rent uses regression; predicting whether an email is spam uses classification.",
  },
  "Regularization intuition": {
    what: "Adding a gentle penalty on overly large model weights so the model learns smooth general patterns instead of memorizing noise.",
    example: "L2 regularization keeps a regression curve from twisting wildly to hit every single noisy training point.",
  },
  "Decision trees & ensembles": {
    what: "A tree makes if/else splits on features; ensembles (Random Forest, Gradient Boosting) combine many trees for stronger, steadier predictions.",
    example: "A single decision tree overfits easily, while averaging 100 slightly different trees smooths out individual mistakes.",
  },
  "k-fold vs time splits": {
    what: "`k-fold` shuffles data into `k` rotating test folds (good for independent rows); time splits keep past→future order so models never peek ahead.",
    example: "Never shuffle tomorrow's weather into training when evaluating a forecasting model.",
  },
  "Precision, recall, F1 & ROC-AUC": {
    what: "Metrics that tell the truth on imbalanced classes: precision = how many flagged items were actually positive; recall = how many real positives you caught.",
    example: "In fraud detection (1% fraud), predicting `'not fraud'` always gives 99% accuracy yet 0% recall!",
  },
  "scikit-learn Pipelines": {
    what: "Chaining preprocessing (imputing, scaling, encoding) and the model into one single object so splits never leak and serving stays consistent.",
    example: "`Pipeline([('scaler', StandardScaler()), ('clf', LogisticRegression())])` fits scaling safely inside each CV fold.",
  },
  "Slice-based error checks": {
    what: "Measuring model mistakes inside specific subgroups (region, language, length) instead of looking only at one overall average.",
    example: "Overall 90% accuracy can hide a 55% failure rate on short Hindi queries.",
  },
  "Feature importance caveats": {
    what: "Importance scores show what the model relied on for correlation, NOT necessarily real-world cause and effect—and correlated features split credit.",
    example: "Two duplicate-ish columns can make each look half as important even when the underlying signal matters a lot.",
  },
  "Experiment logging": {
    what: "Recording parameters, code version, seed, dataset hash, and scores for every run so you never forget how your best model was built.",
    example: "A simple JSON or CSV log tracking each run prevents `'I had 88% yesterday and lost it'` frustration.",
  },
  "Dataset & DataLoader": {
    what: "PyTorch utilities that fetch individual training items (`Dataset`) and group them into shuffled mini-batches (`DataLoader`) cleanly.",
    example: "Wrap images or tensors in a `DataLoader(ds, batch_size=32, shuffle=True)` to train smoothly without loading everything at once.",
  },
  "Autograd & optimizer step": {
    what: "PyTorch automatically calculates how each weight affected the loss (`loss.backward()`), and the optimizer updates weights (`optimizer.step()`).",
    example: "Always call `optimizer.zero_grad()` each batch so old gradients don't pile onto new ones.",
  },
  "Overfitting & checkpoints": {
    what: "Overfitting happens when training loss keeps dropping while validation loss rises. Saving checkpoints preserves the best validation snapshot.",
    example: "If epoch 6 beats epoch 15 on validation data, reload epoch 6's saved `.pt` checkpoint.",
  },
  "Tokenization & attention intuition": {
    what: "Transformers convert tokens to vectors and use self-attention so every word can weigh which other words in the sentence matter most to its meaning.",
    example: "In `'The bank by the river flooded'`, attention links `'bank'` strongly to `'river'` instead of `'money'`.",
  },
  "Pre-trained embeddings": {
    what: "Reusing rich numeric representations already trained on massive text/image datasets instead of starting from random numbers.",
    example: "Extract sentence embeddings from an open encoder and train a fast logistic regression classifier on top.",
  },
  "Zero-shot vs fine-tuned baselines": {
    what: "Zero-shot runs a pre-trained model directly with no task training; fine-tuning adapts its weights on your labeled examples.",
    example: "Always check zero-shot performance first so you can prove how much fine-tuning actually gained.",
  },
  "Clean labeled splits": {
    what: "Checking label consistency and separating train, validation, and test sets strictly before fine-tuning so metrics stay honest.",
    example: "Deduplicate near-identical questions across splits so the model isn't tested on examples it already memorized.",
  },
  "Overfitting signs": {
    what: "Very high training accuracy paired with poor validation performance, repeating exact training phrasing, or erratic predictions on small wording changes.",
    example: "Add dropout, stop early, collect cleaner examples, or lower the learning rate if the gap widens.",
  },
  "Parameter-efficient fine-tuning overview": {
    what: "Updating only a tiny fraction of weights (e.g., adapters/LoRA) instead of full retraining—faster, cheaper, and easier to store per task.",
    example: "Save one shared base model and swap small 50 MB task adapters on top.",
  },
  "Config files & seeds": {
    what: "Moving hyperparameters (learning rate, batch size, epochs, seed) out of scattered code lines into one readable YAML/JSON config file.",
    example: "Changing `batch_size: 32` in `config.json` keeps experiments reproducible and diff-friendly in Git.",
  },
  "Separating data/train/eval modules": {
    what: "Splitting messy notebooks into focused scripts (`data.py`, `train.py`, `evaluate.py`) so each piece can be tested and rerun cleanly.",
    example: "You can re-run `evaluate.py` on a new test file without accidentally retraining the model.",
  },
  "Basic unit tests for preprocessing": {
    what: "Small automated assertions checking that cleaning functions handle blanks, weird strings, and expected shapes correctly.",
    example: "Assert `clean_text('  Hi\\n') == 'hi'` and `clean_text('') == ''` so a quick refactor can't silently break pipelines.",
  },
  "Logging metrics & params": {
    what: "Saving exact numeric outcomes alongside the settings that generated them so comparisons remain fair and auditable.",
    example: "Log `precision`, `recall`, `seed`, and `model_version` at the end of every training script.",
  },
  "Artifact versioning": {
    what: "Tagging saved model files, tokenizers, and schemas with clear versions (`v1.0`, commit hash, date) instead of overwriting `model_final_2.pkl`.",
    example: "Store `model_2026_12_25_v1.pkl` alongside its matching metadata JSON so rollbacks are painless.",
  },
  "Reproducible dependency lists": {
    what: "Listing exact library versions (`requirements.txt` or lockfiles) so teammates and servers install the exact same environment you tested.",
    example: "Run `pip freeze` inside your clean `.venv` or pin key versions cleanly in `requirements.txt`.",
  },
  "Dockerfiles & slim images": {
    what: "A recipe packaging your app, runtime, and dependencies into a lightweight container image that behaves identically on any machine.",
    example: "Starting from `python:3.12-slim` keeps container downloads fast and attack surface smaller.",
  },
  "Pinning dependencies": {
    what: "Locking package versions (`scikit-learn==1.x.y`) instead of open installs so an upstream breaking release doesn't break production overnight.",
    example: "A model pickled on version A can fail to load on version B if dependencies aren't pinned.",
  },
  "Non-secret config via env vars": {
    what: "Passing settings like `PORT`, `LOG_LEVEL`, and `API_KEY` from the runtime environment instead of baking them into images or source code.",
    example: "Reuse the exact same container image across dev and prod by switching only environment variables.",
  },
  "FastAPI / predict endpoint": {
    what: "A dedicated HTTP POST endpoint that validates incoming feature values, calls the loaded model in inference mode, and returns JSON predictions.",
    example: "`POST /predict` receives `{features}` and returns `{label, confidence, modelVersion}`.",
  },
  "Input schema validation": {
    what: "Enforcing exact numeric ranges, types, and required fields at the API doorway so malformed inputs return `400/422` cleanly.",
    example: "Reject string `'abc'` where a model expects a float age before it hits NumPy.",
  },
  "Health checks & timeouts": {
    what: "A fast `/health` endpoint telling hosts your server is alive, plus request timeouts so stuck inference calls don't pile up.",
    example: "If `/health` confirms the model artifact loaded cleanly, traffic can safely route to the instance.",
  },
  "p50 vs p95 latency": {
    what: "`p50` is the median wait time (half of requests are faster); `p95` shows the slow tail (5% of users wait longer than this).",
    example: "A `p50` of 80ms can hide a painful `p95` of 2.5 seconds caused by occasional large inputs.",
  },
  "Memory footprint": {
    what: "How much RAM or GPU VRAM your loaded model and runtime consume—determining hosting cost and whether requests crash with OOM errors.",
    example: "Check peak RAM with a realistic batch size before deploying on a 512 MB free tier.",
  },
  "Caching repeated requests": {
    what: "Storing answers for identical frequent inputs briefly so the model skips redundant compute and responds instantly.",
    example: "Cache embeddings for unchanged FAQ documents instead of re-embedding them on every search.",
  },
  "Missing-value spikes & drift": {
    what: "Monitoring live input stats over time to catch broken pipelines (sudden nulls) or shifting user behavior (data drift) before accuracy quietly drops.",
    example: "Alert if `% missing` in a key column jumps from 1% to 20% after an app update.",
  },
  "Shadow tests & rollback plan": {
    what: "Testing a new model silently alongside the old one on real traffic, and keeping the old version ready to switch back immediately if issues appear.",
    example: "Log v2 predictions without showing them to users yet to check latency and unexpected edge cases safely.",
  },
  "Documenting intended use & caveats": {
    what: "Publishing a short Model Card describing what data trained it, what tasks it fits, known biases, and where it should NOT be used.",
    example: "Explicitly state `'Trained on English product reviews; not tested on regional languages or medical advice.'`",
  },

  // === Data Scientist ===
  "WHERE, GROUP BY, HAVING": {
    what: "`WHERE` filters raw rows *before* grouping; `GROUP BY` summarizes rows into buckets; `HAVING` filters those summary buckets *after* aggregation.",
    example: "`WHERE year = 2026 GROUP BY dept HAVING COUNT(*) >= 10` shows only departments with at least 10 records in 2026.",
  },
  "INNER/LEFT JOIN pitfalls": {
    what: "`INNER JOIN` drops unmatched rows silently; `LEFT JOIN` keeps them with `NULL`s. Duplicate keys on either side multiply rows unexpectedly.",
    example: "Always verify row counts before and after a join so revenue doesn't accidentally get double-counted.",
  },
  "CTEs & window functions": {
    what: "CTEs (`WITH step AS (...)`) break messy queries into readable steps. Window functions (`OVER (...)`) rank or sum across neighbor rows without collapsing them.",
    example: "Use `ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC)` to grab each user's latest login.",
  },
  "Pivot tables": {
    what: "A spreadsheet drag-and-drop summary flipping rows into columns to inspect totals, counts, and averages across categories in seconds.",
    example: "Group orders by month (rows) and city (columns) to spot sudden drops before writing any Python.",
  },
  "Weighted averages vs averages of averages": {
    what: "Averaging group percentages directly treats a 5-person group equally to a 500-person group. Weighted averages divide total numerator by total denominator.",
    example: "Always compute `total_passed / total_students`, never the plain average of each classroom's pass rate.",
  },
  "Spotting Simpson's paradox intuition": {
    what: "A trend visible inside every subgroup can reverse when subgroups are lumped together—usually caused by uneven group sizes.",
    example: "Always check results broken down by key segments (year, city, device) before declaring a single overall winner.",
  },
  "DataFrames, filtering & groupby": {
    what: "pandas' core tabular structure (`DataFrame`), boolean row filters (`df[df['x'] > 0]`), and category summaries (`df.groupby('col').mean()`).",
    example: "Compute median study hours per stage cleanly with `df.groupby('stage')['hours'].median()`.",
  },
  "Handling dates & missing values": {
    what: "Parsing timestamps (`pd.to_datetime`), aligning timezones, and choosing consciously whether to drop, flag, or fill missing entries.",
    example: "Never blindly replace missing ages with `0`—that pulls the average way down and invents impossible people.",
  },
  "Exporting clean summaries": {
    what: "Saving concise, reproducible tables/CSVs with clear column names, units, and timestamps rather than raw cluttered dumps.",
    example: "Name columns `latency_ms_p95` instead of `val2` so anyone reading the file knows the exact unit.",
  },
  "Histograms & box plots": {
    what: "Visual tools revealing distribution shape: histograms show frequency bars across ranges; box plots highlight median, quartiles, and extreme outliers.",
    example: "Plot a histogram before trusting a mean—two separate peaks (`bimodal`) vanish completely inside one average.",
  },
  "Median, IQR & percentiles": {
    what: "Order-based stats resistant to extreme outliers: median (`p50`), Interquartile Range (`p75 - p25`), and tail checks (`p90`, `p99`).",
    example: "Report median and `p90` delivery time so users know both the typical wait and the bad-day wait.",
  },
  "Bias from missing records": {
    what: "When missing rows aren't random (e.g., dissatisfied users drop out or rural areas lack logs), analyzing only remaining rows gives a skewed picture.",
    example: "Always report how many records were excluded and check whether one group is missing more often.",
  },
  "Choosing bar vs line vs scatter": {
    what: "Bar charts compare categories; line charts show trends over time; scatter plots reveal relationships between two numeric variables.",
    example: "Use a line chart for monthly signups and a bar chart for comparing totals across five cities.",
  },
  "Direct labels & clear titles": {
    what: "Putting values near bars/lines and writing takeaway titles (`'Median wait fell 18% after update'`) so readers grasp the point immediately.",
    example: "Direct labels beat forcing readers to bounce back and forth between a tiny legend and colored lines.",
  },
  "Stating units, dates & sample sizes": {
    what: "Labeling every chart with what is measured (USD, min, %), when it was checked, and `n` (sample size) so claims stay trustworthy.",
    example: "`n = 12 students` tells a totally different confidence story than `n = 12,000 students`.",
  },
  "Selection bias & survivorship bias": {
    what: "Selection bias samples a non-representative slice; survivorship bias studies only winners/remaining items and ignores the ones that failed or vanished.",
    example: "Surveying only users who stayed active for a year misses everyone who quit in week one.",
  },
  "Confounding variables": {
    what: "A hidden third factor driving both X and Y, making them look linked even when X doesn't cause Y.",
    example: "Ice cream sales and sunburns rise together—not because ice cream burns skin, but because summer heat drives both.",
  },
  "Data-source provenance": {
    what: "Tracking exactly where a dataset came from, who published it, when it was updated, and what collection rules or limits apply.",
    example: "Link directly to the original public portal and date your snapshot inside every analysis README.",
  },
  "Normal & binomial intuition": {
    what: "Binomial models yes/no counts (clicks, coin flips, pass/fail); Normal (bell curve) commonly approximates sums and sample averages around a center.",
    example: "Conversion counts out of 100 visits follow a binomial distribution—not a guaranteed flat rate.",
  },
  "Standard error": {
    what: "How much a sample average would bounce around if you repeated the exact same study many times—shrinking as sample size grows.",
    example: "Quadrupling your sample size cuts the standard error in half (`1 / sqrt(n)`).",
  },
  "Bootstrapping by simulation": {
    what: "Resampling your own dataset repeatedly with replacement in Python to estimate uncertainty intervals without memorizing tricky textbook formulas.",
    example: "Draw 1,000 bootstrap samples to measure a realistic 95% range around your median.",
  },
  "Null vs alternative framing": {
    what: "Setting a skeptical baseline (`null`: no real difference beyond chance) against your hypothesis (`alternative`: a meaningful change exists).",
    example: "Start by assuming the new button color changed nothing, then check whether the data strongly contradicts that.",
  },
  "Confidence intervals": {
    what: "A range estimating plausible values for the true metric (e.g., `+2% ± 1.5%`), showing both size AND uncertainty at a glance.",
    example: "A narrow `[+1.8%, +2.2%]` range is far stronger evidence than a huge `[-3%, +7%]` interval.",
  },
  "False positives & multiple testing": {
    what: "Testing 20 random variations increases the odds one looks 'significant' purely by luck (p-hacking).",
    example: "If you check 20 unrelated colors at `p < 0.05`, expect about 1 false winner by pure chance.",
  },
  "Primary vs guardrail metrics": {
    what: "Primary metrics measure the goal you want to improve; guardrail metrics watch for harmful side effects (speed, errors, cancellations).",
    example: "Pair `'clicks per visit'` (primary) with `'page load time'` and `'bounce rate'` (guardrails).",
  },
  "Minimum detectable effect": {
    what: "The smallest real improvement worth caring about and large enough for your test sample size to detect reliably.",
    example: "Trying to detect a tiny `0.1%` lift requires huge traffic; a `5%` lift needs a far smaller sample.",
  },
  "Sample-size & peeking pitfalls": {
    what: "Stopping an experiment early the moment a dashboard turns green dramatically inflates false winners—commit to duration/sample size upfront.",
    example: "Wait out full weekly cycles (weekday vs weekend behavior) before declaring a winner.",
  },
  "Coefficients & baseline assumptions": {
    what: "Regression weights describe how much the prediction moves per unit change *holding other columns steady*—assuming clean, non-redundant features.",
    example: "Remember correlation ≠ causation even inside clean linear regression tables.",
  },
  "Residuals & calibration": {
    what: "Residuals are `actual - predicted` errors (patterns in them reveal missed relationships). Calibration checks whether `'70% chance'` really happens ~70% of the time.",
    example: "Plot residuals vs predicted values—if you see a curve, a straight line missed a non-linear pattern.",
  },
  "Overfitting intuition": {
    what: "When a model memorizes quirks and noise in past training data instead of learning general rules, hurting accuracy on new unseen cases.",
    example: "Like memorizing the exact wording of last year's exam answers without understanding the concept.",
  },
  "Random forest & gradient boosting intuition": {
    what: "Random forests average many independent trees to calm variance; gradient boosting builds trees one by one, each correcting the previous ones' mistakes.",
    example: "On clean tabular data, boosted trees often serve as a remarkably strong baseline before deep learning.",
  },
  "Time-based splits": {
    what: "Training strictly on older periods and validating strictly on newer periods so future trends never leak backward.",
    example: "Train on Jan–Sep orders and test on Oct–Dec orders to simulate real forecasting.",
  },
  "Precision/recall vs accuracy": {
    what: "Accuracy counts overall hits, masking rare-class misses; precision and recall expose false alarms vs missed real events separately.",
    example: "For rare medical screening or spam flags, always inspect precision and recall alongside the confusion matrix.",
  },
  "Naive seasonal baselines": {
    what: "A dead-simple benchmark such as `'predict same as last week'`—any complex forecast must clearly beat it to justify its cost.",
    example: "Sunday traffic matches last Sunday far better than it matches Saturday; beat that baseline first!",
  },
  "MAE vs MAPE pitfalls": {
    what: "`MAE` measures average absolute error in real units; `MAPE` divides by actual values and explodes when true values approach zero.",
    example: "Forecasting `2` when actual sales are `0` or `1` blows up percentage error wildly—pair with `MAE`.",
  },
  "Spot-checking AI-generated SQL/charts": {
    what: "Manually auditing filters, join counts, and raw sample rows whenever an AI helper drafts SQL or charts—fluent code can still double-count rows silently.",
    example: "Check `COUNT(*)` and inspect 5 raw rows before pasting an AI-written chart into a presentation.",
  },
  "Headline takeaway first": {
    what: "Leading a memo or slide with the main finding and decision in 1–2 sentences instead of making readers hunt through 40 notebook cells.",
    example: "`Takeaway: Page load rose 400ms after release; recommend reverting image change.` Then show the chart.",
  },
  "Stating assumptions & gaps": {
    what: "Listing what data was missing, approximated, or unverified right beside your conclusion so decisions account for real uncertainty.",
    example: "Explicitly note `'Survey covers only second-year CSE students; results may differ for final-year batches.'`",
  },
  "Actionable next step": {
    what: "Ending an analysis with one concrete, owner-friendly recommendation or test rather than just `'more research needed'`.",
    example: "`Next step: verify the top 10 failing queries and rerun evaluation before switching prompts.`",
  },
  "Leading vs lagging indicators": {
    what: "Leading indicators move early (steps opened today); lagging indicators show outcomes later (completed roadmap or placed job).",
    example: "Track both so you get fast feedback without mistaking clicks for true learning.",
  },
  "Counter-metrics / guardrails": {
    what: "Quality checks ensuring teams don't game a headline metric at users' expense (like boosting signups by hiding cancel buttons).",
    example: "If tracking `'questions answered'`, add a guardrail for `'citation attached'` and `'thumbs-down rate'`.",
  },
  "Goodhart's law awareness": {
    what: "`When a measure becomes a target, it ceases to be a good measure.` People optimize the score rather than the real goal.",
    example: "Rewarding only `'steps checked off'` encourages clicking checkboxes without building projects.",
  },
  "Public data license check": {
    what: "Confirming a dataset's license permits reuse, attribution, and publishing inside a student portfolio before copying or hosting it.",
    example: "Always cite the publisher URL and verify whether commercial or redistribution limits apply.",
  },
  "Reproducible README": {
    what: "Clear setup steps, exact data links, script run order, and output expectations so anyone cloning your repo can reproduce your results.",
    example: "Include a 3-line Quick Start plus a short `Limitations` section in every project README.",
  },
  "Stating what you would test next": {
    what: "Sharing the sharpest follow-up hypothesis or experiment you would run with extra time or fresher data—showing mature analytical judgment.",
    example: "`Next I would compare hybrid BM25 + embeddings on 30 Hindi/Hinglish queries.`",
  },
};
