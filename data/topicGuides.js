/**
 * Rich, 100% free topic guides & student Q&A accordions for the Roadmap Topic Drawer.
 * Zero "Premium Resources" or "Free Resources" boxes — every clicked node shows a complete
 * plain-English overview, relatable example, key breakdowns, and common student questions.
 *
 * Looked up by lowercase topic/step title (with safe normalization & fallback to
 * CONCEPTS and TOPIC_EXPLANATIONS inside topicDrawer.js).
 */
export const TOPIC_GUIDES = {
  python: {
    summary:
      "Python is a high-level, beginner-friendly, general-purpose programming language known for clean, readable syntax using indentation. It is the #1 choice for AI Engineering, Machine Learning, Data Science, Data Engineering, scripting, and rapid backend APIs because of its massive ecosystem (NumPy, pandas, PyTorch, scikit-learn, FastAPI).",
    keyPoints: [
      "Dynamically typed (no need to write `int x = 5`), garbage-collected, and interpreted line-by-line via bytecode.",
      "Core built-in data structures: **list** (ordered, mutable), **tuple** (ordered, immutable), **set** (unordered, unique items), and **dict** (key → value hash map).",
      "Significant indentation (4 spaces) defines code blocks instead of curly braces `{}`.",
      "Use virtual environments (`venv` or `uv`) and `requirements.txt` so package versions never clash between projects.",
    ],
    example:
      "Counting word frequencies in 4 lines:\n`counts = {}`\n`for w in \"ai data ai\".split():`\n`    counts[w] = counts.get(w, 0) + 1`\nResult: `{'ai': 2, 'data': 1}`.",
    faqs: [
      {
        q: "What is the difference between a Python list, tuple, set, and dictionary?",
        a: "**list** `[1, 2, 2]` keeps order, allows duplicates, and can be edited (append/sort). **tuple** `(1, 2)` keeps order but is immutable (safe for fixed coordinates or dict keys). **set** `{1, 2}` removes duplicates automatically and checks membership (`x in s`) in O(1). **dict** `{'name': 'Asha', 'cgpa': 8.9}` maps unique keys to values with O(1) lookup.",
      },
      {
        q: "Why does Python use indentation instead of braces?",
        a: "Indentation forces every developer's code to look visually consistent and readable—one of Python's core design rules ('Readability counts'). Mix-ups between tabs and spaces cause `IndentationError`, so always use 4 spaces.",
      },
      {
        q: "Is Python slow compared to C++ or Rust? Why do AI engineers still use it?",
        a: "Pure Python loops are slower, yes—but NumPy, pandas, and PyTorch run the heavy matrix math in compiled C, C++, and CUDA underneath. You write simple Python glue while GPUs do the fast math.",
      },
      {
        q: "What are list comprehensions and when should I use them?",
        a: "A compact way to build lists, like `[x * x for x in range(5) if x % 2 == 0]`. Use them for short readable transforms; switch back to a normal `for` loop if the logic gets nested or tricky.",
      },
      {
        q: "How do mutable vs immutable types trip beginners up?",
        a: "Strings, ints, and tuples cannot change in place, whereas lists and dicts can. Passing a list into a function and editing it mutates the caller's list—and never use `def f(x=[]):` as a default argument!",
      },
    ],
  },
  "data structures": {
    summary:
      "Data structures organize values in memory so common operations (lookup, insert, delete, sort, iterate) stay fast and readable. In Python, picking the right built-in collection often cuts runtime from seconds to milliseconds.",
    keyPoints: [
      "**list** — Ordered sequence, dynamic array, fast index lookup `arr[i]` and `.append()`, slower `x in list` O(n).",
      "**tuple** — Ordered immutable record; uses less memory and signals 'don't change this'.",
      "**set** — Unordered unique elements; blazing fast O(1) deduplication and membership checks.",
      "**dict** — Key-value hash table; O(1) average lookup, preserves insertion order since Python 3.7.",
    ],
    example: "Checking if 100,000 student roll numbers contain duplicates is ~100× faster with a `set` than nested `list` loops.",
    faqs: [
      {
        q: "When should I use a dictionary instead of two parallel lists?",
        a: "Whenever you look up values by a name or ID (`scores['Ravi']`)—dicts stay O(1) and never fall out of sync when sorting or deleting items.",
      },
      {
        q: "Can a list be used as a dictionary key or inside a set?",
        a: "No, because lists are mutable and unhashable. Convert it to a `tuple` first if you need a sequence as a key.",
      },
    ],
  },
  lists: {
    summary: "A Python `list` is an ordered, mutable, zero-indexed sequence that can store any mix of items and grow dynamically using `.append()` or `.extend()`.",
    keyPoints: ["Indexing starts at `0`; negative indices like `-1` grab the last item.", "Slicing `items[start:stop:step]` returns a shallow copy.", "Use `list.append(x)` for one item and `list.extend(seq)` to add multiple items."],
    example: "`nums = [10, 20, 30]; nums.append(40); print(nums[-1])` prints `40`.",
    faqs: [
      { q: "What is the difference between `append()` and `extend()`?", a: "`append([4, 5])` nests the list as one element; `extend([4, 5])` unpacks `4` and `5` onto the end." },
      { q: "How do I copy a list safely?", a: "Use `nums.copy()` or `nums[:]` (shallow copy) or `copy.deepcopy(nested)` for nested lists—writing `b = a` only creates another alias pointing to the exact same list!" },
    ],
  },
  tuples: {
    summary: "A Python `tuple` is an ordered, **immutable** sequence written with parentheses `(a, b)`. Once created, items cannot be added, removed, or reassigned.",
    keyPoints: ["Great for fixed records (like `(lat, lng)` or RGB colors).", "Hashable if all elements inside are hashable—so tuples work as `dict` keys.", "Supports clean unpacking: `x, y = point`."],
    example: "`coords = (17.385, 78.486); lat, lng = coords` safely unpacks Hyderabad coordinates.",
    faqs: [
      { q: "Why create a 1-item tuple with a trailing comma `(5,)`?", a: "Without the comma, `(5)` is just the integer `5` inside parentheses." },
      { q: "Why use a tuple instead of a list?", a: "Safety against accidental mutation, hashability for dictionary keys, and clear intent for fixed-structure records." },
    ],
  },
  sets: {
    summary: "A Python `set` is an unordered collection of **unique** hashable items optimized for instant O(1) membership checks and mathematical set ops (union, intersection, difference).",
    keyPoints: ["Duplicates are dropped automatically: `set([1, 2, 2, 3])` → `{1, 2, 3}`.", "Use `{}` for an empty dict and **`set()`** for an empty set!", "Supports `a | b` (union), `a & b` (intersection), and `a - b` (difference)."],
    example: "`shared = set(skills_student) & set(skills_role)` instantly lists overlapping skills.",
    faqs: [
      { q: "Why doesn't a set support `s[0]` indexing?", a: "Sets are unordered hash tables, so there is no fixed first position." },
      { q: "Is `x in my_set` faster than `x in my_list`?", a: "Yes—O(1) average lookup for sets vs O(n) linear scan for lists." },
    ],
  },
  dictionaries: {
    summary: "A Python dictionary (`dict`) stores unique key → value pairs using a fast hash table, making lookups, inserts, and updates O(1) on average.",
    keyPoints: ["Keys must be immutable/hashable (strings, numbers, tuples).", "Use `.get('key', default)` to avoid crashing with `KeyError`.", "Loop cleanly with `for k, v in data.items():`."],
    example: "`user = {'name': 'Priya', 'track': 'AI'}; user.get('score', 0)` returns `0` safely without throwing an error.",
    faqs: [
      { q: "How are dictionaries different from JSON?", a: "A `dict` is a live Python object in memory; JSON is a strict UTF-8 text format (double quotes only, no trailing commas) used to save or send data over HTTP." },
      { q: "Do Python dictionaries remember insertion order?", a: "Yes—guaranteed by the Python language specification since Python 3.7." },
    ],
  },
  "data engineering lifecycle": {
    summary: "The Data Engineering Lifecycle describes the end-to-end journey of raw data from the moment it is created until analysts, dashboards, or ML models consume it reliably.",
    keyPoints: ["**Generation** — Databases, backend APIs, logs, mobile apps, IoT sensors.", "**Ingestion & Storage** — Extracting reliably into raw lakes, warehouses, or PostgreSQL.", "**Transformation** — Cleaning, deduplicating, joining, and modeling clean tables.", "**Serving** — Powering BI dashboards, SQL analysts, ML training sets, and AI RAG apps."],
    example: "When a student places an order in Swiggy, an event hits the orders DB (generation), streams into a warehouse (ingestion/storage), gets aggregated by city/hour (transformation), and feeds demand forecasts (serving).",
    faqs: [
      { q: "What cuts across every stage of the lifecycle?", a: "Security, Data Management/Governance, DataOps/Monitoring, Orchestration, and Architecture trade-offs." },
      { q: "Do small teams need huge distributed tools like Spark or Kafka on day 1?", a: "No! Start with SQL, Python, PostgreSQL, and clean scheduled scripts—upgrade to distributed tools when data volume actually hurts." },
    ],
  },
  "programming skills": {
    summary: "Data and backend engineers rely on strong programming fundamentals—reading files/APIs, writing idempotent transforms, handling bad rows, and keeping code modular and testable.",
    keyPoints: ["**Python** dominates data scripts, pipelines, Airflow/dbt tooling, and AI/ML.", "**SQL** sits right beside Python for set-based joins and warehouse aggregations.", "**Java / Scala** appear heavily in legacy JVM & Spark clusters; **Go** shines for fast cloud CLIs and services."],
    example: "Writing a retry-safe script that fetches API pages, validates JSON keys, and writes Parquet without duplicating yesterday's rows.",
    faqs: [
      { q: "Which programming language should a beginner Data Engineer pick first?", a: "Python + SQL. Together they unlock the vast majority of student projects, internships, and data interviews." },
      { q: "What does 'idempotent pipeline' mean?", a: "Running the same job twice produces the exact same clean table—no double-counted rows!" },
    ],
  },
  "data structures & algorithms": {
    summary: "DSA teaches how to store data cleanly and pick algorithms whose runtime and memory scale smoothly as input grows—tested heavily in software and data engineering interviews.",
    keyPoints: ["Big-O measures how steps grow with `n`: O(1) < O(log n) < O(n) < O(n log n) < O(n²).", "Master arrays, hash maps, sets, two pointers, sliding window, stacks, queues, trees, heaps, graphs, and basic DP.", "Always state brute force first, then optimize time vs space clearly."],
    example: "Replacing nested search loops O(n²) with a hash map O(n) handles 100k rows cleanly instead of timing out.",
    faqs: [
      { q: "Python, Java, or C++ for DSA interviews?", a: "Pick the language you know cleanest. Python reduces boilerplate during timed rounds; C++/Java are great if you already know them cold." },
      { q: "How should I practice without burning out?", a: "Focus on ~100–150 pattern problems across 8 core patterns rather than rushing 600 random puzzles." },
    ],
  },
  "learn sql": {
    summary: "SQL (Structured Query Language) is the universal language for creating, joining, filtering, aggregating, and analyzing structured relational tables.",
    keyPoints: ["Core clauses: `SELECT`, `FROM`, `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`.", "Intermediate power: CTEs (`WITH`) and window functions (`ROW_NUMBER`, `RANK`, `LAG`, `LEAD`).", "Safety rule: ALWAYS use parameterized queries to stop SQL injection."],
    example: "Finding the top 3 orders per student city using `RANK() OVER (PARTITION BY city ORDER BY amount DESC)`.",
    faqs: [
      { q: "Difference between `WHERE` and `HAVING`?", a: "`WHERE` filters individual rows *before* grouping; `HAVING` filters groups *after* `GROUP BY`." },
      { q: "`INNER JOIN` vs `LEFT JOIN`?", a: "`INNER JOIN` returns only matching rows on both sides; `LEFT JOIN` keeps every row from the left table and fills unmatched right columns with `NULL`." },
    ],
  },
  sql: {
    summary: "SQL queries relational databases made of tables, rows, and columns. Nearly every tech, data, and AI interview in India expects solid SQL fluency.",
    keyPoints: ["Learn `JOIN` types, `GROUP BY`, `NULL` traps (`IS NULL`, never `= NULL`), CTEs, and window functions.", "Understand indexes (B-tree) and why scanning a whole table slowly kills latency.", "Practice on SQLite or PostgreSQL locally."],
    example: "`SELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) >= 5;`",
    faqs: [
      { q: "Why does `WHERE col = NULL` return zero rows?", a: "In SQL, `NULL` means 'unknown', so comparing with `=` always evaluates to unknown. Always use `IS NULL` or `IS NOT NULL`." },
      { q: "What is the difference between `DELETE`, `TRUNCATE`, and `DROP`?", a: "`DELETE` removes selected rows (logged, filterable), `TRUNCATE` empties the whole table fast, and `DROP` deletes the entire table definition too." },
    ],
  },
  "git and github": {
    summary: "Git tracks every change to your code locally with commits and branches; GitHub hosts repositories remotely for collaboration, Pull Requests, issues, and CI checks.",
    keyPoints: ["Daily loop: `git status` → `git add` → `git commit -m '...'` → `git push`.", "Use branches (`feat/...`) and Pull Requests so `main` stays working.", "Always create a `.gitignore` covering `.env`, `venv/`, `node_modules/`, and `__pycache__/`."],
    example: "Making a branch for a new feature lets you test freely without breaking yesterday's working demo.",
    faqs: [
      { q: "Difference between `git merge` and `git rebase`?", a: "`merge` combines two histories with a merge commit (safe on shared branches); `rebase` replays your commits cleanly onto another base (great on private local branches)." },
      { q: "What if I committed an API key?", a: "Revoke/rotate the key immediately in your provider dashboard—deleting it in a follow-up commit still leaves it visible in Git history." },
    ],
  },
  "linux basics": {
    summary: "Almost every cloud server, Docker container, GPU machine, and CI runner runs Linux. Knowing core terminal commands unlocks debugging and deployment everywhere.",
    keyPoints: ["Navigation & files: `ls -la`, `cd`, `pwd`, `cat`, `less`, `cp`, `mv`, `rm`.", "Pipes & inspection: `|`, `grep`, `head`, `tail -f`, `wc -l`.", "Permissions & ops: `chmod`, `chown`, `ps aux`, `top`, `ssh`, `systemctl`."],
    example: "`grep -i 'error' app.log | tail -n 20` quickly surfaces the latest 20 error lines.",
    faqs: [
      { q: "What does `chmod +x script.sh` do?", a: "Marks `script.sh` as executable so you can run `./script.sh` directly." },
      { q: "Why prefer `rm` carefully in Linux?", a: "Terminal `rm` deletes files directly without moving them to a Recycle Bin—double-check paths before running `rm -rf`!" },
    ],
  },
  "data normalization": {
    summary: "Data normalization organizes relational tables to reduce duplicate values and prevent update anomalies by splitting related entities into linked tables using foreign keys.",
    keyPoints: ["**1NF** — Atomic single values per cell (no comma-separated lists).", "**2NF** — Non-key columns depend on the *whole* primary key.", "**3NF** — Non-key columns depend *only* on the primary key (no transitive chains)."],
    example: "Instead of repeating a college's full address on every single student row, store `colleges(id, name, address)` once and reference `college_id` on `students`.",
    faqs: [
      { q: "When is denormalization actually better?", a: "In analytics warehouses (star schemas) where reading millions of rows fast matters more than avoiding duplicated city/category text." },
      { q: "Does normalization slow down reads?", a: "It can require more `JOIN`s, which proper indexes easily handle for most transactional web apps." },
    ],
  },
  "relational databases": {
    summary: "Relational databases (PostgreSQL, MySQL, SQLite) store structured data across linked tables obeying ACID transactions, strong schemas, and indexes.",
    keyPoints: ["**ACID** — Atomicity, Consistency, Isolation, Durability keep money and user updates safe.", "Foreign keys guarantee referential integrity between tables.", "Start small with SQLite locally; move to PostgreSQL for concurrent web backends."],
    example: "Transferring ₹500 between two bank rows must succeed for *both* debit and credit or roll back both—never half-finish.",
    faqs: [
      { q: "When should I pick SQL vs NoSQL (like MongoDB)?", a: "Default to relational SQL (like PostgreSQL) for almost all connected app data; reach for document stores when shapes vary wildly and joins are rare." },
      { q: "Why do indexes speed up `SELECT` yet slightly slow down `INSERT`?", a: "Every index is an extra sorted tree structure that must be updated whenever new rows are written." },
    ],
  },
  "etl vs elt": {
    summary: "Both move data from sources to analytics warehouses: **ETL** transforms data *before* loading; **ELT** loads raw data first and transforms it *inside* the fast cloud warehouse using SQL/dbt.",
    keyPoints: ["**ETL** (Extract → Transform → Load): good when masking sensitive PII early or loading constrained servers.", "**ELT** (Extract → Load → Transform): popular today because cloud storage is cheap and analysts can re-run transforms without re-fetching raw APIs."],
    example: "Saving raw JSON responses first and building clean summary tables with SQL models lets you fix a bug later without hitting rate-limited source APIs again.",
    faqs: [
      { q: "Why keep raw immutable data?", a: "If your cleaning formula has a bug, you can recompute clean tables anytime straight from raw snapshots." },
      { q: "Where does dbt fit?", a: "dbt handles the **T** (SQL transformations, tests, lineage) cleanly inside warehouses." },
    ],
  },
  javascript: {
    summary: "JavaScript is the native programming language of web browsers—and runs on servers too via Node.js. It powers interactivity, DOM updates, async fetches, and modern frameworks like React.",
    keyPoints: ["Use `const` by default, `let` when reassigning, and avoid `var`.", "Master objects, arrays (`map`/`filter`/`reduce`), destructuring, closures, and `async/await`.", "Always check `===` (strict equality) instead of `==`."],
    example: "`const active = users.filter(u => u.done).map(u => u.name);` transforms lists declaratively.",
    faqs: [
      { q: "What is the Event Loop in simple words?", a: "JS runs code on a single main thread, handing slow tasks (timers, network `fetch`) to the browser/OS and running their callbacks cleanly once the stack is clear." },
      { q: "How do I prevent XSS when setting HTML?", a: "Use `.textContent` for plain text, or escape `& < > \" '` strictly before any `innerHTML` insert." },
    ],
  },
  "how the internet works": {
    summary: "Every time you open a URL, your browser translates the name to an IP address via DNS, opens a secure TLS/HTTPS connection, sends an HTTP request, and parses HTML, CSS, and JS into pixels.",
    keyPoints: ["**DNS** — Phonebook mapping `roadmap.sh` → IP address.", "**HTTP/HTTPS** — Request/response protocol (`GET`/`POST`, headers, status codes `200`/`404`/`500`).", "**TLS** — Encrypts traffic so public Wi-Fi cannot read passwords or tokens."],
    example: "Typing a website URL sends a `GET /` request and receives HTML, which tells the browser which CSS and JS files to download next.",
    faqs: [
      { q: "Difference between `GET` and `POST`?", a: "`GET` reads resources (safe, cacheable, params in URL); `POST` sends payloads in the body to create resources or run server actions like `/api/ask`." },
      { q: "What is DNS caching?", a: "Your OS and browser remember resolved IPs briefly so you don't ask DNS servers on every single click." },
    ],
  },
  html: {
    summary: "HTML (HyperText Markup Language) defines the structure and meaning of a web page—headings, landmarks, forms, links, buttons, images, and tables.",
    keyPoints: ["Use semantic tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`) for screen readers and SEO.", "Always pair `<label for='...'>` with form inputs and `alt` text on images.", "Use `<button>` for actions and `<a href='...'>` for navigation—never clickable `<div>`s."],
    example: "Proper `<button>` tags automatically support keyboard `Enter`/`Space` and screen-reader announcements for free.",
    faqs: [
      { q: "Why does heading order (`h1` → `h2` → `h3`) matter?", a: "Assistive tools and search engines read headings as a page outline—skipping levels breaks navigation." },
      { q: "Why avoid dead `href='#'` links?", a: "They jump users to the top of the page and confuse keyboard/screen-reader visitors." },
    ],
  },
  css: {
    summary: "CSS (Cascading Style Sheets) controls layout, typography, spacing, colors, dark/light themes, and responsive mobile-to-desktop behavior.",
    keyPoints: ["Use `box-sizing: border-box` everywhere so padding never breaks widths.", "**Flexbox** aligns items along one row/column; **CSS Grid** arranges 2D rows + columns cleanly.", "Store palette values inside CSS custom properties (`:root { --bg: ... }`) for effortless theme switching."],
    example: "`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));` adapts card columns cleanly without dozens of media queries.",
    faqs: [
      { q: "Difference between `margin` and `padding`?", a: "`padding` creates space *inside* an element's border; `margin` creates space *outside* separating neighboring elements." },
      { q: "When do styles accidentally override each other?", a: "CSS specificity! Inline styles > IDs (`#id`) > classes (`.cls`) > element tags (`button`). Keep selectors flat and predictable." },
    ],
  },
  react: {
    summary: "React builds UIs out of reusable components where your screen is a clean function of state (`UI = f(state)`), updating only changed DOM nodes efficiently.",
    keyPoints: ["Pass read-only data down via `props`; manage local changes with `useState`.", "Use stable unique `key` props on lists—avoid array index keys when items reorder or delete.", "Keep effects (`useEffect`) strictly for syncing external systems (timers, subscriptions, fetches)."],
    example: "A search box stores `query` in state and derives `filtered = items.filter(...)` directly during render without duplicate state.",
    faqs: [
      { q: "Why should state be updated immutably?", a: "Mutating an array in place keeps the same object reference, so React won't know to re-render—create a new array with `[...items, next]`." },
      { q: "Should I reach for Redux on a small student project?", a: "No! Local `useState` + lifted state or Context handles almost every small/medium app cleanly." },
    ],
  },
  docker: {
    summary: "Docker packages your code, exact runtime version, and system dependencies into a portable image that runs identically inside an isolated container anywhere.",
    keyPoints: ["**Image** = read-only blueprint; **Container** = live running instance.", "Add `.env`, `.git/`, `node_modules/`, and `venv/` to `.dockerignore`—never bake secrets into layers!", "Order `Dockerfile` lines from least-changing (install deps) to most-changing (copy app code) for fast rebuild caches."],
    example: "Running `docker run --env-file .env -p 8000:8000 my-api` injects secrets safely at runtime without storing them inside the image.",
    faqs: [
      { q: "Containers vs Virtual Machines?", a: "Containers share the host OS kernel (tiny, starts in <1s); VMs boot a full guest OS (heavier, stronger isolation)." },
      { q: "Why do data files vanish when a container stops?", a: "Container filesystems are ephemeral—mount a Volume or store data externally in a managed DB." },
    ],
  },
  "data normalization & modeling": {
    summary: "Data modeling designs tables, keys, and relationships so queries stay fast, accurate, and easy for every team member to interpret.",
    keyPoints: ["OLTP apps normalize (3NF) to stay consistent on writes.", "Analytics warehouses use star schemas (central fact table + dimension tables) for fast readable aggregations."],
    example: "Fact table: `fact_orders(order_id, user_id, product_id, date_id, amount)` linked to `dim_users`, `dim_products`, and `dim_dates`.",
    faqs: [
      { q: "Fact table vs Dimension table?", a: "Fact tables store numeric events/measurements (orders, clicks, amounts); Dimension tables store descriptive context (user city, product category, calendar date)." },
    ],
  },
  "networking fundamentals": {
    summary: "Networking fundamentals explain how packets travel reliably between laptops, servers, databases, and cloud VPCs using IP addresses, ports, TCP/UDP, DNS, and TLS.",
    keyPoints: ["**IP** locates machines; **Ports** (`80`, `443`, `5432`, `8000`) route to specific apps.", "**TCP** guarantees ordered reliable delivery; **UDP** trades guarantees for lower latency (video calls, games).", "HTTP runs over TCP + TLS (`HTTPS`) for web APIs."],
    example: "A database running on `127.0.0.1:5432` accepts connections only from the same machine—safer than exposing `0.0.0.0` to the whole internet.",
    faqs: [
      { q: "Difference between `localhost` (`127.0.0.1`) and `0.0.0.0`?", a: "`127.0.0.1` listens strictly to local loopback requests on your machine; `0.0.0.0` binds to all network interfaces." },
      { q: "What causes 'Connection refused'?", a: "Either no server is listening on that host/port yet, or a firewall is blocking it." },
    ],
  },
  "distributed systems basics": {
    summary: "Distributed systems coordinate multiple machines over unreliable networks—handling partial failures, retries, latency, replication, and eventual consistency.",
    keyPoints: ["Networks fail, packets drop, and clocks drift—always set timeouts and idempotent retries with backoff.", "Replicating reads scales traffic; partitioning (sharding) scales storage.", "Consistency vs availability trade-offs become visible during network partitions."],
    example: "If an API timeout happens after sending a payment, retrying with an **idempotency key** ensures the user is never charged twice.",
    faqs: [
      { q: "Why never retry blindly in a tight loop?", a: "Hammering an overloaded server makes outages worse—use exponential backoff with jitter and a small retry cap." },
      { q: "What is CAP theorem in one line?", a: "During a network split (P), a distributed data store must choose between strict Consistency (C) or staying Available (A) with potentially stale reads." },
    ],
  },
  "what is an ai engineer?": {
    summary: "An AI Engineer designs and ships real software applications powered by pre-trained foundation models (LLMs, embeddings, vision/speech models)—focusing on APIs, RAG, tool calling, structured outputs, evaluation, latency, cost, and safety rather than training giant models from scratch.",
    keyPoints: ["Focuses on **product integration, prompting, retrieval, evaluation, and reliability**.", "Works heavily with Python/TypeScript, REST APIs, SQL/vectors, Git, and systematic eval suites.", "Differs from ML Research/ML Engineers who spend more time designing model architectures and training runs."],
    example: "Building a college syllabus helper that retrieves exact handbook pages, verifies citations, refuses out-of-scope queries, and scores 90% on a 30-question test suite.",
    faqs: [
      { q: "Do I need a PhD or expensive GPUs to become an AI Engineer?", a: "No! Strong software fundamentals, clean APIs, RAG intuition, honest evaluation habits, and 2–3 shipped projects are far more valuable at entry level." },
      { q: "AI Engineer vs ML Engineer—which comes first?", a: "AI Engineer is often faster to ship real products with today; ML Engineer adds deeper statistics, model training, optimization, and MLOps infrastructure." },
    ],
  },
  "roles and responsibilities": {
    summary: "AI Engineers bridge software engineering and applied model behavior—turning fuzzy prompts into reliable, cost-controlled, testable user workflows.",
    keyPoints: ["Designing clean prompts, schemas, retrieval pipelines, and tool permissions.", "Building golden evaluation datasets to catch regressions before users do.", "Monitoring cost per task, latency (TTFT / tok/s), failures, and safety guardrails."],
    example: "Replacing a fragile prompt that breaks JSON 15% of the time with strict schema validation, clear fallback messages, and automated regression checks.",
    faqs: [
      { q: "How much of the job is actually writing prompts vs regular engineering?", a: "Mostly regular engineering—APIs, data cleaning, evals, caching, security, error handling, and UX!" },
    ],
  },
  "ai engineer vs ml engineer": {
    summary: "AI Engineers build applications *using* foundation models; ML Engineers train, fine-tune, compress, and serve models reliably at scale.",
    keyPoints: ["**AI Engineer:** APIs, RAG, prompting, agents, MCP, evals, latency/cost tuning.", "**ML Engineer:** PyTorch training loops, feature stores, classical ML, quantization, GPU serving, drift monitoring.", "Both share Python, SQL, Git, testing, and clear scientific thinking."],
    example: "When an app needs better answers from changing college docs, an AI Engineer fixes chunking/RAG; when a custom fraud model needs 99.9% uptime at 10ms, an ML Engineer leads training and serving.",
    faqs: [
      { q: "Can one student learn both over time?", a: "Yes—start with Python, Git, SQL, and shipping one small project first, then branch deeper toward applied AI apps or training pipelines." },
    ],
  },
  "impact on product development": {
    summary: "LLMs changed software from strictly deterministic rules to probabilistic outputs—meaning UX must handle uncertainty, streaming, citations, and graceful fallbacks transparently.",
    keyPoints: ["Users need clear status cues (Draft/Verified, Offline/Live, Sources).", "Design fast feedback loops: measure failures on real queries instead of relying on 3 cherry-picked demos.", "Keep deterministic code around the model for auth, billing, math, and permissions."],
    example: "Showing collapsible Sources + honest 'Offline Mode' badges builds more student trust than hiding uncertainty.",
    faqs: [
      { q: "Why should critical math or security checks stay outside the LLM?", a: "Deterministic code is 100% predictable, instant, free, and impossible to prompt-inject." },
    ],
  },
  "linear algebra & calculus": {
    summary: "Linear algebra describes how data and model weights sit as vectors and matrices, while calculus (derivatives & gradients) explains how models learn by nudging weights downhill to shrink error.",
    keyPoints: ["**Vectors & Matrices:** Represent tabular rows, images, embeddings, and neural layer weights.", "**Determinants & Eigenvalues:** Describe scaling/stretching and power PCA dimensionality reduction.", "**Partial Derivatives & Chain Rule:** Let backpropagation compute each weight's exact contribution to the loss.", "**Gradient Descent:** Updates weights iteratively opposite the gradient direction."],
    example: "In linear regression, shrinking prediction error means sliding down a smooth bowl curve using `w = w - lr * grad`.",
    faqs: [
      { q: "Do I need to derive every matrix calculus proof by hand before starting ML?", a: "No! Build geometric intuition first (3Blue1Brown + plotting in NumPy), then deepen proofs as your projects demand it." },
      { q: "Where do eigenvalues actually show up in real ML?", a: "PCA (finding directions of highest variance), graph algorithms, and understanding vanishing/exploding gradients." },
    ],
  },
  "probability & discrete math": {
    summary: "Probability measures uncertainty so models can output calibrated confidence scores instead of brittle guesses, while discrete math underpins logic, trees, sets, and graph structures.",
    keyPoints: ["**Conditional Probability & Bayes Theorem:** Update belief when new evidence arrives (`P(A|B)`).", "**Random Variables & PDFs:** Describe continuous measurements like delivery time or height.", "**Core Distributions:** Bernoulli, Binomial, Normal (Gaussian), Poisson, and Softmax outputs."],
    example: "A spam filter raises its spam probability sharply when an email contains suspicious phrases conditioned on known spam history.",
    faqs: [
      { q: "Why does Bayes theorem matter so much in interviews?", a: "It catches base-rate fallacy—e.g. a 99% accurate test for a rare 0.1% fraud event still produces many false positives!" },
    ],
  },
  "statistics & hypothesis intuition": {
    summary: "Statistics turns raw numbers into reliable summaries and stops teams from chasing random noise when comparing two models or A/B product changes.",
    keyPoints: ["**Descriptive Stats:** Mean vs median (use median on skewed salaries/times!), variance, std dev, IQR, percentiles.", "**Visual Checks:** Histograms, box plots, scatter plots expose outliers and bimodality immediately.", "**Inferential Stats:** Confidence intervals, p-values, effect sizes, and bootstrap resampling."],
    example: "If Model A beats Model B by 0.2% on 200 rows, a bootstrap interval overlapping zero warns you that gain may just be luck.",
    faqs: [
      { q: "Mean vs Median—when does mean mislead students?", a: "Whenever a few extreme values pull the average (like 1 huge outlier salary skewing an entire placement report)." },
    ],
  },
  "object-oriented programming": {
    summary: "OOP groups related data and behavior together into classes—making ML datasets, custom PyTorch layers, and scikit-learn-style transformers modular and reusable.",
    keyPoints: ["**Classes & `__init__`:** Define reusable templates (like a custom `StandardScaler` or `Dataset`).", "**Inheritance:** Extend base classes such as `torch.nn.Module` with your own `forward()` pass.", "**Composition:** Combine clean small components cleanly instead of giant tangled class hierarchies."],
    example: "Every scikit-learn model shares `.fit(X, y)` and `.predict(X)` so swapping LogisticRegression for RandomForest takes one line.",
    faqs: [
      { q: "When should I use a plain function instead of a class?", a: "Use plain functions for stateless transforms; reach for a class when you need to remember learned state (like mean/std computed during `.fit()`)." },
    ],
  },
  "unsupervised learning & pca": {
    summary: "Unsupervised learning discovers hidden structure, groups, or anomalies in unlabeled data—and compresses high-dimensional features down to 2D/3D for fast exploration.",
    keyPoints: ["**K-Means:** Fast spherical clustering; pick K via elbow/silhouette checks and scale features first!", "**DBSCAN:** Finds arbitrary shapes and marks noisy outliers automatically.", "**PCA:** Orthogonal projection keeping maximum variance—great for visualization or denoising."],
    example: "Scaling features first stops a `salary` column (50,000–2,000,000) from overpowering an `age` column (18–60) inside K-Means distance!",
    faqs: [
      { q: "Why must you standardize features before K-Means or PCA?", a: "Both rely on Euclidean distance or variance—huge-unit columns dominate unless scaled." },
    ],
  },
  "cnns, rnns & reinforcement learning": {
    summary: "Different data shapes inspired specialized architectures: CNNs for spatial grids/images, RNNs for ordered sequences, and Reinforcement Learning for sequential trial-and-error decisions.",
    keyPoints: ["**CNNs:** Learn local edge/shape filters across pixels with far fewer parameters than dense layers.", "**RNNs / LSTMs:** Carry hidden state step-by-step (mostly replaced by Transformers for long text, still useful intuition).", "**RL Basics:** Agent picks actions in an environment to maximize cumulative reward—used in robotics, games, and LLM post-training."],
    example: "Transfer learning lets a student fine-tune a pretrained image CNN on 200 campus leaf photos on a basic laptop or free Colab GPU.",
    faqs: [
      { q: "Should beginners still learn RNNs if Transformers dominate LLMs?", a: "Yes—1–2 hours of intuition explains *why* self-attention solved vanishing gradients and parallel training bottlenecks." },
    ],
  },
  "what is vibe coding?": {
    summary: "Vibe coding is building software rapidly by describing features, visual layouts, and bugs in natural language to AI coding tools—while using human judgment to review diffs, run checks, protect secrets, and keep code maintainable.",
    keyPoints: ["**Best for:** Fast prototypes, hackathon MVPs, learning explorations, and small internal utilities.", "**Risk:** Blindly accepting huge unreviewed rewrites creates fragile bugs, leaked API keys, and code nobody understands.", "**Sweet spot:** Prompt in small vertical slices, inspect `git diff`, test every real flow, and commit each working step."],
    example: "Instead of asking 'Build me an entire social network', ask 'Add a single search input that filters this existing list by title cleanly'.",
    faqs: [
      { q: "Do I still need to learn HTML, CSS, JS, or Python if I vibe code?", a: "Yes! Fundamentals let you spot subtle bugs, judge security (keys, XSS, auth), and steer the AI clearly when something breaks." },
      { q: "What is the #1 rule before shipping a vibe-coded app?", a: "Check that zero API keys or passwords sit inside client-side JS or public Git commits, and test the real app end-to-end yourself." },
    ],
  },
};

export function lookupTopicGuide(title) {
  const key = String(title || "").trim().toLowerCase().replace(/\s+/g, " ");
  if (!key) return null;
  if (TOPIC_GUIDES[key]) return TOPIC_GUIDES[key];

  // Soft aliases for common node/chip phrasing
  const aliasMap = {
    "python essentials & virtual environments": "python",
    "python basics": "python",
    "python syntax & logic": "python",
    "python is recommended": "python",
    "python, numpy & vectorized operations": "python",
    "data cleaning with pandas, sql & plots": "sql",
    "git & github workflow": "git and github",
    "git & github": "git and github",
    "basic sql": "sql",
    "sql & data modeling": "data normalization",
    "data modeling & sql": "data normalization",
    "databases & formats": "relational databases",
    "relational & nosql dbs": "relational databases",
    "batch & stream ingestion": "etl vs elt",
    "data structures": "data structures",
    "list": "lists",
    "lists": "lists",
    "tuple": "tuples",
    "tuples": "tuples",
    "set": "sets",
    "sets": "sets",
    "dict": "dictionaries",
    "dictionaries": "dictionaries",
    "dictionary": "dictionaries",
    "list comprehensions": "python",
    "functions, dicts & list comprehensions": "python",
    "docker & orchestration": "docker",
    "docker containers": "docker",
    "dockerfiles": "docker",
    "http & rest": "how the internet works",
    "http & https": "how the internet works",
    "javascript": "javascript",
    "react core": "react",
    "semantic tags": "html",
    "box model": "css",
    "flexbox & grid": "css",
    "linux & scripting": "linux basics",
    "dsa & complexity": "data structures & algorithms",
    "arrays, strings & maps": "data structures & algorithms",
    "linear algebra": "linear algebra & calculus",
    "probability": "probability & discrete math",
    "discrete math": "probability & discrete math",
    "statistics": "statistics & hypothesis intuition",
    "oop": "object-oriented programming",
  };
  if (aliasMap[key] && TOPIC_GUIDES[aliasMap[key]]) {
    return TOPIC_GUIDES[aliasMap[key]];
  }
  return null;
}
