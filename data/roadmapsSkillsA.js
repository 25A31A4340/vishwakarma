import { makeRoadmap } from "./roadmapFactory.js";

/**
 * Skill-based roadmaps (Part A — 31 complete multi-stage roadmaps: core languages, web, AI, CS, data).
 */
export const SKILL_ROADMAPS_A = [
  makeRoadmap("python", "Python", "Python", "skill", "python",
    "Master Python from variables and data structures to OOP, testing, APIs, and AI/data libraries.",
    "Every student starting AI, ML, Data Science, backend, or automation.",
    [
      ["Basics & Syntax", "Write clean, readable Python scripts from day one.", [
        ["Learn the Basics", ["Basic Syntax", "Variables & Data Types", "Conditionals & Loops", "Type Casting & Exceptions"], "Write a CLI calculator handling invalid inputs safely.", "6–8 hrs"],
        ["Data Structures", ["Lists", "Tuples", "Sets", "Dictionaries"], "Build a word-frequency counter comparing list vs set vs dict lookups.", "6–8 hrs"],
      ]],
      ["Functions & Modular Code", "Break scripts into small reusable tested pieces.", [
        ["Functions & Comprehensions", ["Parameters & Return", "List Comprehensions", "Lambda & Decorators", "Generators & Iterators"], "Refactor a nested loop transform into readable helper functions.", "6–8 hrs"],
        ["Modules, Files & JSON", ["Imports & Packages", "File I/O (with open)", "JSON & CSV", "Regex Basics"], "Write a JSON-backed study tracker with clean validation.", "5–7 hrs"],
      ]],
      ["OOP & Typing", "Model complex domains clearly.", [
        ["Object-Oriented Python", ["Classes & Objects", "Inheritance vs Composition", "Dataclasses", "Dunder Methods"], "Model Student/Course/Progress entities using dataclasses.", "6–8 hrs"],
        ["Static Typing & Quality", ["Type Hints", "mypy / pyright", "Ruff Formatting", "Docstrings"], "Add type hints and format checks across your project.", "4–6 hrs"],
      ]],
      ["Tooling & Testing", "Work like real Python engineering teams.", [
        ["Environments & Tests", ["Virtual Environments (venv)", "pip & uv", "requirements.txt / pyproject", "pytest Unit Tests"], "Set up a fresh venv and write 8 unit tests covering edge cases.", "6–8 hrs"],
      ]],
      ["Applied Tracks", "Branch straight into your goal.", [
        ["Web, Async & Data", ["FastAPI Web APIs", "Asyncio", "NumPy & pandas", "PyTorch / scikit-learn"], "Ship either a validated FastAPI service or a pandas EDA notebook.", "10–14 hrs"],
      ]],
    ], ["google", "microsoft", "sarvam-ai", "razorpay"]),

  makeRoadmap("sql", "SQL", "SQL", "skill", "sql",
    "Query, join, aggregate, model, and optimize structured relational tables confidently.",
    "Data Science, Data Analyst, Backend, and AI Engineer students preparing for interviews.",
    [
      ["Core Queries", "Read, filter, sort, and handle NULLs accurately.", [
        ["Basic SQL", ["SELECT, WHERE, ORDER BY", "DISTINCT & LIMIT", "NULL Handling (IS NULL)", "CASE Expressions"], "Filter and rank rows in a local SQLite sample database.", "4–6 hrs"],
      ]],
      ["Combining & Grouping Data", "Answer real multi-table business questions.", [
        ["Joins & Set Ops", ["INNER & LEFT JOIN", "RIGHT & FULL JOIN", "SELF JOIN", "UNION vs UNION ALL"], "Join users, orders, and products to compute customer histories.", "6–8 hrs"],
        ["Aggregations", ["GROUP BY & HAVING", "COUNT / SUM / AVG", "Conditional Aggregates", "Subqueries"], "Spot active cities and repeat-buyer ratios cleanly.", "5–7 hrs"],
      ]],
      ["Analytics SQL", "Write crisp readable pipelines for interviews and BI.", [
        ["CTEs & Window Functions", ["WITH (CTEs)", "ROW_NUMBER, RANK, DENSE_RANK", "LAG & LEAD", "Running Totals"], "Compute month-over-month growth and top-3 products per city.", "6–8 hrs"],
      ]],
      ["Design, Indexes & Safety", "Model tables properly and keep queries fast and safe.", [
        ["Schema & Modeling", ["Primary & Foreign Keys", "Data Normalization", "Constraints & Types", "Migrations"], "Design a 3NF college course-enrollment database.", "5–7 hrs"],
        ["Performance & Security", ["B-Tree Indexes", "EXPLAIN Plans", "ACID Transactions", "Parameterized Queries"], "Speed up a slow lookup with a composite index and measure timings.", "5–7 hrs"],
      ]],
    ], ["flipkart", "swiggy", "amazon", "zoho"]),

  makeRoadmap("javascript", "JavaScript", "JavaScript", "skill", "javascript",
    "Learn modern browser and server JavaScript from closures and DOM to async APIs.",
    "Students building web interfaces, interactive tools, or Node.js servers.",
    [
      ["Core Language", "Understand variables, equality, scope, and objects.", [
        ["Syntax & Types", ["let/const & Scope", "Primitives & Coercion", "Strict Equality (===)", "Functions & Arrow Syntax"], "Write tiny pure functions avoiding mutation bugs.", "6–8 hrs"],
        ["Objects & Arrays", ["map / filter / reduce", "Destructuring & Spread", "Optional Chaining", "Map & Set"], "Transform a messy JSON array into grouped summaries.", "6–8 hrs"],
      ]],
      ["Execution & Async", "Master how JS runs under the hood.", [
        ["Closures & Event Loop", ["Closures & Hoisting", "this & Classes", "Call Stack & Microtasks", "Promises"], "Explain why Promise.then runs before setTimeout(0).", "6–8 hrs"],
        ["Async/Await & Fetch", ["async / await", "try / catch Error Handling", "Fetch API & JSON", "AbortController Timeouts"], "Fetch a public API with clean timeout and offline fallback.", "6–8 hrs"],
      ]],
      ["Browser & Modules", "Build real interactive apps cleanly.", [
        ["DOM & Storage", ["querySelector & Events", "Event Delegation", "Forms & Escaping (XSS)", "localStorage"], "Build a searchable checklist persisting safely in localStorage.", "8–10 hrs"],
        ["ES Modules & Tooling", ["import / export", "npm & Bundlers", "Debugging in DevTools", "Strict Linting"], "Split a single giant script into clean focused ES modules.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("typescript", "TypeScript", "TypeScript", "skill", "typescript",
    "Add static type safety on top of JavaScript to catch bugs in your editor before runtime.",
    "Frontend and Full-Stack students scaling React or Node.js projects.",
    [
      ["Type Basics", "Stop shipping `undefined is not a function` bugs.", [
        ["Core Primitives", ["Inference vs Annotations", "Arrays & Tuples", "Objects & Optional Fields", "tsconfig Strict Mode"], "Enable `strict: true` on a small JS utility file.", "4–6 hrs"],
      ]],
      ["Combining & Narrowing", "Model real states accurately.", [
        ["Unions & Narrowing", ["Union & Literal Types", "Discriminated Unions", "Type Guards", "unknown vs any"], "Model API states `{status: 'idle' | 'loading' | 'error' | 'ok'}`.", "6–8 hrs"],
      ]],
      ["Generics & Utility Types", "Write reusable safe libraries.", [
        ["Advanced Types", ["Generics", "Partial / Pick / Omit / Record", "keyof & typeof", "Runtime Validation (Zod)"], "Type a generic fetch wrapper validating JSON responses at runtime.", "6–8 hrs"],
      ]],
      ["Ecosystem", "Apply TS smoothly in React and Node.", [
        ["TS in Real Apps", ["Typed React Props & Hooks", "Typed API Routes", "Declaration Files", "Incremental Migration"], "Convert an existing mini JS app file-by-file cleanly.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("react", "React", "React", "skill", "react",
    "Build reusable component-driven user interfaces with hooks, state, routing, and forms.",
    "Students targeting modern Frontend and Full-Stack roles.",
    [
      ["Components & Props", "Think declaratively: UI is a function of state.", [
        ["React Basics", ["JSX & Composition", "Props & Children", "Lists & Stable Keys", "Conditional Rendering"], "Build reusable card, badge, and filter-bar components.", "6–8 hrs"],
      ]],
      ["State & Hooks", "Keep state minimal, immutable, and predictable.", [
        ["Core Hooks", ["useState (Immutable)", "Lifting State Up", "useEffect Safely", "useRef & Custom Hooks"], "Build a searchable, filterable todo app without redundant state.", "8–10 hrs"],
      ]],
      ["Forms, Routing & Data", "Connect multi-view apps cleanly to APIs.", [
        ["Real App Flows", ["Controlled Forms", "React Router", "Loading / Error / Empty UI", "TanStack Query Basics"], "Wire a 2-page directory + detail view fetching live JSON.", "8–10 hrs"],
      ]],
      ["Performance & Testing", "Avoid wasted renders and ship accessible UIs.", [
        ["Quality & Patterns", ["Context API", "Error Boundaries", "memo / useMemo", "Testing Library"], "Write component tests covering search, clear filters, and errors.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("nodejs", "Node.js", "Node.js", "skill", "nodejs",
    "Run JavaScript on the server to build REST APIs, CLI tools, and real-time services.",
    "Web developers extending JS skills into backend engineering.",
    [
      ["Runtime Core", "Understand non-blocking server execution.", [
        ["Node Fundamentals", ["Event Loop & Async I/O", "ESM vs CommonJS", "fs, path & Streams", "process.env"], "Build a small CLI reading and summarizing large log files via streams.", "6–8 hrs"],
      ]],
      ["HTTP & APIs", "Build clean validated endpoints.", [
        ["Web Servers", ["Built-in http / Express / Fastify", "Routing & Middleware", "Input Validation", "Structured Errors"], "Build CRUD endpoints returning clean JSON and proper status codes.", "8–10 hrs"],
      ]],
      ["Databases & Auth", "Store data safely and verify callers.", [
        ["Persistence & Security", ["PostgreSQL Drivers", "Redis Caching", "JWT / Session Auth", "Rate Limiting & CORS"], "Add auth middleware, parameterized SQL, and timeouts.", "8–10 hrs"],
      ]],
      ["Testing & Deployment", "Ship reliable services cleanly.", [
        ["Ops & Quality", ["node:test / Vitest", "Structured Logging", "Graceful Shutdown", "Dockerizing Node"], "Containerize a tested Node API with zero secrets baked in.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("html", "HTML", "HTML", "skill", "html",
    "Structure accessible, semantic, SEO-friendly web pages from the ground up.",
    "Absolute beginners taking their very first step into web development.",
    [
      ["Document Basics", "Write clean valid markup.", [
        ["Core Structure", ["DOCTYPE, Head & Meta", "Text & Headings (h1–h6)", "Links & Images (alt)", "Lists & Tables"], "Build a clean semantic resume page in plain HTML.", "3–4 hrs"],
      ]],
      ["Semantic Layout", "Choose tags for meaning, not appearance.", [
        ["Landmarks", ["header, nav, main, footer", "article & section", "figure & figcaption", "Skip Links"], "Replace nested div-soup with clean landmark elements.", "3–4 hrs"],
      ]],
      ["Forms & Validation", "Collect input cleanly and accessibly.", [
        ["Interactive Elements", ["form, label & input Types", "button vs a", "Required & Pattern Attrs", "fieldset & legend"], "Create a keyboard-accessible contact form with proper labels.", "4–5 hrs"],
      ]],
      ["Accessibility & SEO", "Make pages work for everyone and search engines.", [
        ["A11y & Meta", ["ARIA Roles Only When Needed", "Focus Order & tabindex", "Open Graph Tags", "Validation Checks"], "Navigate your entire page using only Tab, Shift+Tab, and Enter.", "3–4 hrs"],
      ]],
    ]),

  makeRoadmap("css", "CSS", "CSS", "skill", "css",
    "Style responsive layouts, design tokens, themes, and smooth subtle transitions.",
    "Beginners and frontend builders sharpening visual craft.",
    [
      ["Core Styling", "Understand selectors, cascade, and box spacing.", [
        ["Foundations", ["Selectors & Specificity", "Box Model (border-box)", "Units (rem, %, vw)", "Typography & Line Height"], "Style a readable article page keeping line length ~65ch.", "5–6 hrs"],
      ]],
      ["Modern Layouts", "Master 1D and 2D alignment cleanly.", [
        ["Flexbox & Grid", ["Flex Direction & Alignment", "CSS Grid Tracks", "auto-fit & minmax", "Positioning & z-index"], "Build a clean sidebar + header + responsive card grid.", "6–8 hrs"],
      ]],
      ["Responsive & Themes", "Support phones, desktops, dark & light seamlessly.", [
        ["Adaptive Design", ["Media Queries", "clamp() Fluid Type", "CSS Custom Properties", "Dark / Light Tokens"], "Add a clean dark/light theme toggle driven purely by CSS variables.", "5–7 hrs"],
      ]],
      ["Polish & Motion", "Subtle crisp transitions without clutter.", [
        ["Micro-Polish", ["Focus-Visible Rings", "Hover/Active States", "Transitions & Keyframes", "prefers-reduced-motion"], "Ensure smooth focus outlines and honor reduced-motion settings.", "4–5 hrs"],
      ]],
    ]),

  makeRoadmap("java", "Java", "Java", "skill", "java",
    "Learn typed OOP, collections, concurrency, JVM basics, and enterprise backends with Java.",
    "Students preparing for campus DSA placements or Spring Boot backend teams.",
    [
      ["Java Basics", "Write clean strongly typed programs.", [
        ["Core Syntax", ["Primitives & Strings", "Control Flow", "Arrays & Methods", "Exception Handling"], "Build a CLI expense tracker reading/writing CSV lines safely.", "8–10 hrs"],
      ]],
      ["OOP & Design", "Think cleanly in classes, interfaces, and records.", [
        ["Object-Oriented Java", ["Classes & Encapsulation", "Interfaces & Abstract", "Polymorphism", "Records & Enums"], "Model a library borrowing system using interfaces and records.", "8–10 hrs"],
      ]],
      ["Collections & Modern Java", "Pick the right data structure every time.", [
        ["Collections & Streams", ["List, Set, Map & Queues", "Generics", "Lambdas & Streams", "Optional"], "Solve 10 grouping/counting tasks using HashMap and Streams.", "8–10 hrs"],
      ]],
      ["Concurrency, JVM & Testing", "Understand memory, threads, and build tooling.", [
        ["Ecosystem", ["JVM, Heap & GC Basics", "Threads & Executors", "Maven / Gradle", "JUnit Testing"], "Write JUnit tests covering concurrency-safe counter updates.", "8–10 hrs"],
      ]],
    ]),

  makeRoadmap("cpp", "C++", "C++", "skill", "cpp",
    "Master pointers, memory, STL containers, OOP, and performance-critical systems coding.",
    "Students preparing for competitive programming, systems, robotics, or inference engines.",
    [
      ["Language Core", "Understand compilation, types, and references.", [
        ["Foundations", ["Variables & Functions", "Arrays & Strings", "References vs Pointers", "Stack vs Heap"], "Build a tiny CLI parsing command-line args cleanly.", "8–10 hrs"],
      ]],
      ["Modern Memory & OOP", "Avoid leaks and raw-pointer bugs.", [
        ["RAII & Classes", ["Constructors & Destructors", "Smart Pointers (unique/shared)", "Move Semantics", "Templates"], "Wrap a dynamic buffer safely using RAII and unique_ptr.", "10–12 hrs"],
      ]],
      ["STL Mastery", "Huge speed boost for DSA and real C++ code.", [
        ["Containers & Algos", ["vector, string, array", "unordered_map / set", "priority_queue", "sort & lower_bound"], "Solve 15 core DSA exercises cleanly with modern STL.", "10–14 hrs"],
      ]],
      ["Build, Debug & Perf", "Compile with warnings and catch UB early.", [
        ["Tooling", ["CMake", "GDB / Sanitizers (ASan)", "Const Correctness", "Profiling Basics"], "Build and run tests with AddressSanitizer catching zero leaks.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("c", "C Programming", "C", "skill", "c",
    "Build deep computer intuition through stack/heap memory, pointers, structs, and syscalls.",
    "CS students learning operating systems, compilers, and embedded fundamentals.",
    [
      ["Syntax & Control", "Minimal language close to the hardware.", [
        ["Core C", ["Types & Format Specs", "Loops & Functions", "Arrays & Null Strings", "Header Files"], "Write a clean CLI string utility checking buffer sizes.", "8–10 hrs"],
      ]],
      ["Pointers & Memory", "Master addresses and manual allocation safely.", [
        ["Memory Model", ["Pointer Arithmetic", "malloc / calloc / free", "Dangling & Leak Bugs", "Valgrind / ASan"], "Implement a safe resizable dynamic array passing ASan cleanly.", "10–12 hrs"],
      ]],
      ["Structs, Files & Build", "Build structured programs with Make.", [
        ["Systems Basics", ["Structs & Bitfields", "Function Pointers", "File I/O", "Makefile & gcc Warnings"], "Create a binary record viewer compiled cleanly with `-Wall -Wextra`.", "8–10 hrs"],
      ]],
    ]),

  makeRoadmap("golang", "Go", "Go", "skill", "golang",
    "Write fast, simple, concurrent backend services and CLIs with Go.",
    "Students exploring cloud-native backends, Kubernetes tools, and microservices.",
    [
      ["Go Core", "Small, readable, opinionated syntax.", [
        ["Foundations", ["Types, Slices & Maps", "Functions & Errors", "Structs & Methods", "Implicit Interfaces"], "Build a JSON CLI organizer returning explicit wrapped errors.", "8–10 hrs"],
      ]],
      ["Concurrency", "Go's signature superpower.", [
        ["Goroutines & Channels", ["Goroutines", "Channels & Select", "sync.WaitGroup / Mutex", "Context Cancellation"], "Build a concurrent URL checker with worker pool and timeouts.", "8–10 hrs"],
      ]],
      ["Web Services & Testing", "Ship static single binaries reliably.", [
        ["Production Go", ["net/http Servers", "JSON Encoding", "Table-Driven Tests", "go build & Modules"], "Ship a small tested REST service in a tiny Docker scratch image.", "8–10 hrs"],
      ]],
    ]),

  makeRoadmap("rust", "Rust", "Rust", "skill", "rust",
    "Achieve C-like speed with compile-time memory safety through ownership and borrowing.",
    "Systems-curious students exploring safe tooling, WebAssembly, and AI infra.",
    [
      ["Core & Ownership", "Let the compiler catch memory bugs before runtime.", [
        ["Foundations", ["Variables & Mutability", "Ownership & Moves", "Borrowing & References", "Slices"], "Trace ownership transfers across functions without cloning everything.", "10–12 hrs"],
      ]],
      ["Types & Errors", "Model states cleanly with zero nulls.", [
        ["Algebraic Types", ["Structs & Enums", "Pattern Matching", "Option & Result", "The ? Operator"], "Build a CLI parser returning structured Result errors cleanly.", "8–10 hrs"],
      ]],
      ["Traits, Cargo & Async", "Build maintainable crates and fast apps.", [
        ["Ecosystem", ["Traits & Generics", "Lifetimes Basics", "Cargo & Unit Tests", "Tokio Async Basics"], "Create a fast mini grep CLI tool with thorough unit tests.", "10–14 hrs"],
      ]],
    ]),

  makeRoadmap("datastructures-and-algorithms", "Data Structures & Algorithms", "DSA", "skill", "datastructures-and-algorithms",
    "Build core problem-solving fluency in Big-O, arrays, trees, graphs, and dynamic programming.",
    "Students preparing for technical coding screens and sharper algorithmic thinking.",
    [
      ["Complexity & Linear Structures", "Analyze scaling and master everyday arrays.", [
        ["Big-O & Arrays", ["Time & Space Big-O", "Arrays & Strings", "Prefix Sums", "Sorting Algos"], "Analyze and optimize 5 nested loops down to O(n) or O(n log n).", "8–10 hrs"],
        ["Hashing & Pointers", ["Hash Maps & Sets", "Two Pointers", "Sliding Window", "Intervals"], "Solve 12 classic sliding-window and hash-map exercises.", "10–12 hrs"],
      ]],
      ["Linked Lists, Stacks & Search", "Build classic pointer and search muscle.", [
        ["Core Containers", ["Linked Lists", "Stacks & Queues", "Monotonic Stack", "Binary Search on Answer"], "Implement an LRU cache and clean lower/upper-bound binary search.", "8–12 hrs"],
      ]],
      ["Trees, Heaps & Graphs", "Model hierarchies, schedules, and networks.", [
        ["Trees & Priority Queues", ["Binary Trees & BST", "DFS Traversals", "BFS Level Order", "Min/Max Heaps"], "Solve top-k frequent elements and tree-diameter problems.", "10–12 hrs"],
        ["Graphs", ["Adjacency Lists", "Topological Sort", "Union-Find", "Dijkstra Shortest Path"], "Implement BFS/DFS cycle detection and shortest path cleanly.", "10–12 hrs"],
      ]],
      ["Recursion, Backtracking & DP", "Turn exponential searches into crisp optimal code.", [
        ["Dynamic Programming", ["Backtracking", "1D Memoization", "2D Tabulation", "Greedy Intuition"], "Convert a recursive knapsack/coin-change solver to iterative DP.", "10–14 hrs"],
      ]],
    ], ["google", "microsoft", "amazon", "flipkart"]),

  makeRoadmap("computer-science", "Computer Science", "CS Core", "skill", "computer-science",
    "Cover core CS degree pillars: OS, DBMS, networking, compilers, DSA, and architecture.",
    "B.Tech/BCA/B.Sc students connecting semester subjects to real software engineering.",
    [
      ["Programming & Data", "Build strong code & math reasoning first.", [
        ["Foundations", ["DSA & Complexity", "Discrete Math Basics", "Binary & Data Rep", "Git & Shell"], "Write cheat notes linking hash tables, bits, and memory layout.", "10–14 hrs"],
      ]],
      ["Operating Systems", "Know how CPUs run programs concurrently.", [
        ["OS Core", ["Processes vs Threads", "Scheduling & Deadlocks", "Virtual Memory & Paging", "File Systems"], "Explain race conditions and mutexes with a tiny Python/C example.", "10–12 hrs"],
      ]],
      ["DBMS & Networks", "Core interview pillars across India.", [
        ["Data & Web", ["Relational Algebra & SQL", "Normalization & ACID", "TCP/IP, DNS, HTTP", "TLS & Security"], "Trace a full SQL web request from browser socket to disk page.", "10–14 hrs"],
      ]],
      ["Architecture & Compilers", "How code turns into fast machine instructions.", [
        ["Under the Hood", ["CPU Caches & Pipelines", "Lexing & Parsing Basics", "Interpreters vs Compilers", "Distributed Systems"], "Sketch why sequential array scans beat linked-list jumps in CPU cache.", "8–10 hrs"],
      ]],
    ]),

  makeRoadmap("system-design", "System Design", "System Design", "skill", "system-design",
    "Design scalable, fault-tolerant web and AI architectures cleanly under real constraints.",
    "Students prepping for product-company interviews and scaling real projects.",
    [
      ["Scale Foundations", "Estimate traffic before picking tools.", [
        ["Core Metrics", ["Latency vs Throughput", "Back-of-Envelope Math", "Horizontal vs Vertical", "SLOs & Availability"], "Estimate QPS and storage/year for a campus notes app.", "5–7 hrs"],
      ]],
      ["Traffic & Caching", "Keep hot reads fast and protect origins.", [
        ["Edge & Cache", ["DNS & CDNs", "Load Balancers", "Cache-Aside & TTL", "Rate Limiting"], "Diagram caching layers protecting a database from traffic spikes.", "6–8 hrs"],
      ]],
      ["Data Scaling & Async", "Handle writes reliably without blocking users.", [
        ["Storage & Queues", ["Replication & Read Replicas", "Sharding Basics", "Message Queues", "Idempotency"], "Design a reliable notification pipeline retrying failed deliveries.", "6–8 hrs"],
      ]],
      ["Real-World Designs", "Practice talking cleanly through trade-offs.", [
        ["Case Studies", ["URL Shortener", "Chat / Messaging", "Search Autocomplete", "AI RAG Service"], "Sketch a complete RAG API handling timeouts, caching, and cost caps.", "8–10 hrs"],
      ]],
    ], ["amazon", "google", "swiggy", "flipkart"]),

  makeRoadmap("docker", "Docker", "Docker", "skill", "docker",
    "Package apps and dependencies into reproducible, lightweight containers that run anywhere.",
    "Backend, ML, AI, and DevOps students deploying reliable projects.",
    [
      ["Container Basics", "Understand why containers beat 'works on my laptop'.", [
        ["Core Concepts", ["Images vs Containers", "Layers & Caching", "Docker Hub / Registries", "CLI Basics"], "Run an official Python/Nginx container and inspect logs & ports.", "4–6 hrs"],
      ]],
      ["Dockerfiles", "Write tiny, fast, secure images.", [
        ["Building Images", ["FROM, COPY, RUN, CMD", ".dockerignore", "Multi-Stage Builds", "Non-Root Users"], "Containerize a FastAPI app ignoring `.env` and cutting image size.", "6–8 hrs"],
      ]],
      ["Networking & Multi-Service", "Connect APIs, DBs, and persistent storage.", [
        ["Compose & Volumes", ["Named Volumes", "Bridge Networks", "docker-compose", "Env Var Injection"], "Spin up app + Postgres + Redis cleanly via one compose file.", "6–8 hrs"],
      ]],
      ["Production Habits", "Keep deployments clean and safe.", [
        ["Hardening", ["Healthchecks", "Image Scanning", "Resource Limits", "Graceful Shutdown"], "Add a container healthcheck and memory cap to your service.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("kubernetes", "Kubernetes", "Kubernetes", "skill", "kubernetes",
    "Orchestrate, scale, heal, and roll out containerized apps across clusters.",
    "DevOps & MLOps students after mastering Docker fundamentals.",
    [
      ["Architecture", "Understand control plane vs worker nodes.", [
        ["Cluster Core", ["API Server, etcd, Scheduler", "kubelet & Container Runtime", "kubectl Basics", "Namespaces"], "Inspect pods and events in a local kind/minikube cluster.", "6–8 hrs"],
      ]],
      ["Workloads & Config", "Run stateless and stateful containers declaratively.", [
        ["Core Objects", ["Pods & ReplicaSets", "Deployments & Rollouts", "ConfigMaps & Secrets", "Resource Requests/Limits"], "Deploy a sample app and perform a clean rolling update + rollback.", "8–10 hrs"],
      ]],
      ["Networking & Scaling", "Route external HTTPS safely inside clusters.", [
        ["Traffic & Scale", ["Services (ClusterIP/LB)", "Ingress Controllers", "Probes (Readiness/Liveness)", "HPA Autoscaling"], "Expose an API via Ingress with working readiness probes.", "8–10 hrs"],
      ]],
      ["Operations", "Package and observe clusters calmly.", [
        ["Packaging & Observability", ["Helm Charts", "RBAC Least Privilege", "Network Policies", "Logs & Prometheus"], "Template a sample service manifest cleanly with Helm values.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("aws", "AWS", "AWS", "skill", "aws",
    "Navigate core Amazon Web Services compute, storage, database, IAM, and billing basics.",
    "Students building or deploying cloud-backed software and data apps.",
    [
      ["Identity & Billing First", "Protect your account before launching a single VM.", [
        ["IAM & Costs", ["Root MFA Lock", "IAM Users & Roles", "Least Privilege", "Budgets & Billing Alarms"], "Set a strict cost-alert plan before testing cloud services.", "4–6 hrs"],
      ]],
      ["Compute & Storage", "Pick the simplest service that fits.", [
        ["Core Building Blocks", ["EC2 vs Lambda vs ECS", "S3 Buckets & Lifecycles", "EBS vs EFS", "CloudFront CDN"], "Host a static frontend diagram using S3 + CloudFront securely.", "6–8 hrs"],
      ]],
      ["Networking & Databases", "Keep data private and reliable.", [
        ["VPC & Data", ["Public/Private Subnets", "Security Groups", "RDS PostgreSQL", "DynamoDB"], "Design a 3-tier app placing RDS strictly inside a private subnet.", "6–8 hrs"],
      ]],
      ["Monitoring & Automation", "Observe logs and clean up resources.", [
        ["Ops Essentials", ["CloudWatch Logs & Alarms", "SQS / SNS Queues", "Secrets Manager", "Cleanup & Tagging"], "Tag every resource by project so unused labs never leak budget.", "4–6 hrs"],
      ]],
    ], ["amazon"]),

  makeRoadmap("linux", "Linux", "Linux", "skill", "linux",
    "Feel at home in the terminal with files, permissions, processes, SSH, and troubleshooting.",
    "Every CS, AI, backend, DevOps, and security student.",
    [
      ["Navigation & Files", "Move effortlessly without a GUI.", [
        ["Everyday CLI", ["ls, cd, pwd, tree", "cat, less, head, tail", "cp, mv, rm Safely", "find & Symlinks"], "Navigate logs and config folders fluently from terminal.", "4–6 hrs"],
      ]],
      ["Text, Pipes & Scripting", "Chain tiny tools into superpowers.", [
        ["Shell Power", ["Pipes (|) & Redirects", "grep, sed, awk", "cut, sort, uniq, wc", "Simple Bash Scripts"], "Summarize top 5 error counts from a raw server log in one line.", "6–8 hrs"],
      ]],
      ["Permissions & Processes", "Debug why apps fail to start or stay alive.", [
        ["System Control", ["Users, Groups, chmod/chown", "ps, top/htop, kill", "systemd Services", "Disk & Memory (df, free)"], "Check what process owns port 8000 and inspect its status.", "6–8 hrs"],
      ]],
      ["Networking & SSH", "Work comfortably on remote servers.", [
        ["Remote Ops", ["SSH Keys & Config", "scp / rsync", "curl, dig, ss", "Firewall Basics (ufw)"], "Generate an ed25519 SSH key safely (never sharing the private key).", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("git-github", "Git and GitHub", "Git & GitHub", "skill", "git-github",
    "Track history safely, collaborate on branches, open clean PRs, and protect secrets.",
    "Every single student writing code alone or in teams.",
    [
      ["Local Snapshots", "Save clean working checkpoints.", [
        ["Git Basics", ["init, status, add, commit", "diff & log", ".gitignore Hygiene", "Undoing Mistakes Safely"], "Set up a repo ignoring `.env`, `venv/`, and cache files.", "4–5 hrs"],
      ]],
      ["Branching & Collaboration", "Work smoothly without overwriting teammates.", [
        ["Branches & Remotes", ["branch & switch", "merge vs rebase", "Resolving Conflicts", "push / pull / fetch"], "Practice creating a merge conflict on purpose and fixing it cleanly.", "4–6 hrs"],
      ]],
      ["GitHub Workflows", "Build habits recruiters inspect directly.", [
        ["PRs & Quality", ["Pull Requests", "Code Reviews", "Issues & Projects", "README & License"], "Open a clean PR with screenshots, summary, and test notes.", "4–5 hrs"],
      ]],
      ["Safety & Automation", "Protect keys and run checks automatically.", [
        ["Actions & Recovery", ["GitHub Actions CI", "git reflog Recovery", "Rotating Leaked Secrets", "Releases & Tags"], "Configure a tiny CI workflow checking syntax on every push.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("cloud-computing", "Cloud Computing", "Cloud", "skill", "cloud-computing",
    "Grasp regions, compute models, storage tiers, networking, IAM, and cloud cost trade-offs.",
    "Students getting started across AWS, GCP, or Azure.",
    [
      ["Cloud Fundamentals", "Know what 'the cloud' actually rents you.", [
        ["Service Models", ["IaaS vs PaaS vs SaaS", "Regions & Availability Zones", "Elasticity vs Scalability", "Shared Responsibility"], "Compare hosting a student API on a VM vs PaaS vs serverless.", "4–6 hrs"],
      ]],
      ["Compute & Storage", "Match workload shapes to pricing.", [
        ["Core Primitives", ["VMs vs Containers vs Serverless", "Object vs Block vs File", "Cold Starts", "Backups & Durability"], "Pick the cheapest sensible stack for a weekend hackathon app.", "4–6 hrs"],
      ]],
      ["Security, Networking & Cost", "Stay secure and avoid surprise invoices.", [
        ["FinOps & Access", ["IAM Least Privilege", "VPC Basics", "Billing Alerts", "Monitoring & Logs"], "Draft a cloud safety checklist covering MFA, secrets, and budgets.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("prompt-engineering", "Prompt & Context Engineering", "Prompting", "skill", "prompt-engineering",
    "Design clear prompts, context windows, structured schemas, and test sets for reliable LLM apps.",
    "AI Engineer students improving accuracy before reaching for fine-tuning.",
    [
      ["Clear Instructions", "Specificity beats magic catchphrases.", [
        ["Prompt Basics", ["Role & Task Framing", "Constraints & Refusal Rules", "Zero-Shot vs Few-Shot", "Separating Data from Rules"], "Rewrite a vague prompt into a crisp rubric with 2 clean examples.", "4–6 hrs"],
      ]],
      ["Structured Outputs", "Integrate LLMs cleanly into real UIs.", [
        ["Schemas & Parameters", ["JSON Schema Validation", "Temperature & Top-p", "Error Retries", "Token Budgeting"], "Extract validated JSON cards and reject malformed outputs safely.", "4–6 hrs"],
      ]],
      ["Context & RAG", "Put the *right* facts inside the window.", [
        ["Context Engineering", ["Chunking & Grounding", "Citation Instructions", "History Trimming", "Prompt Caching"], "Trim redundant chat logs while preserving accurate follow-ups.", "6–8 hrs"],
      ]],
      ["Evaluation & Safety", "Measure changes scientifically instead of vibes.", [
        ["Testing & Guardrails", ["Golden Test Sets", "Regression Tracking", "Prompt Injection Tests", "Cost vs Quality"], "Compare 3 prompt versions across 20 tricky inputs including off-topic ones.", "6–8 hrs"],
      ]],
    ], ["sarvam-ai", "google", "microsoft"]),

  makeRoadmap("ai-agents", "AI Agents", "AI Agents", "skill", "ai-agents",
    "Build safe tool-calling loops with clear permissions, memory limits, and eval checks.",
    "AI Engineers graduating from single-turn prompts to multi-step workflows.",
    [
      ["Workflows vs Agents", "Start simple—use fixed code when steps are known.", [
        ["Design Choice", ["Prompt Chains", "Routing", "ReAct Tool Loops", "When NOT to Use Agents"], "Decide which 3 student app features should stay deterministic code.", "4–6 hrs"],
      ]],
      ["Tool Calling & MCP", "Connect models safely to real data and APIs.", [
        ["Tools & Protocols", ["JSON Tool Schemas", "Argument Validation", "MCP Servers & Clients", "Read-Only Defaults"], "Build a safe read-only calculator + syllabus lookup tool loop.", "6–8 hrs"],
      ]],
      ["Memory & State", "Keep context tight without forgetting goals.", [
        ["State Management", ["Short-Term Window", "Structured Long-Term State", "Checkpointing", "Max Step Caps"], "Add a strict 5-step cap and visible progress trace to an agent.", "6–8 hrs"],
      ]],
      ["Evals & Security", "Protect users from loops, leaks, and hijacks.", [
        ["Safety & Testing", ["Prompt Injection Defense", "Human-in-the-Loop Approvals", "Cost Budgets", "Trace Debugging"], "Test how your tool caller reacts to malicious instructions inside docs.", "6–8 hrs"],
      ]],
    ], ["sarvam-ai", "microsoft", "google"]),

  makeRoadmap("python-data-analysis", "Python for Data Analysis", "Py Data", "skill", "python-data-analysis",
    "Clean, explore, aggregate, and plot real CSV/JSON datasets using NumPy, pandas, and Matplotlib.",
    "Data Science, Data Analyst, and ML beginners.",
    [
      ["NumPy Arrays", "Fast vectorized math instead of slow Python loops.", [
        ["Array Basics", ["Shapes & Dtypes", "Indexing & Slicing", "Broadcasting", "Aggregations"], "Rewrite a pure Python list-math loop in NumPy and time it.", "4–6 hrs"],
      ]],
      ["pandas Wrangling", "Load, inspect, clean, and join messy tables.", [
        ["DataFrames", ["read_csv & dtypes", "Missing Data & Dupes", "groupby & pivot_table", "merge / concat"], "Clean a real open dataset normalizing dates, strings, and nulls.", "8–10 hrs"],
      ]],
      ["Visual EDA", "Spot outliers, skew, and real patterns quickly.", [
        ["Charts & Stories", ["Histograms & Boxplots", "Scatter & Trends", "Labeling Units Clearly", "Notebook Hygiene"], "Produce 4 clear honest charts answering a focused question.", "6–8 hrs"],
      ]],
      ["Reporting & Next Steps", "Share reproducible insights cleanly.", [
        ["Reproducibility", ["Exporting Clean CSV/Parquet", "Written Findings & Caveats", "SQL Integration", "Intro to scikit-learn"], "Publish one neat notebook + README summarizing top 5 takeaways.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("power-bi", "Power BI", "Power BI", "skill", "power-bi",
    "Transform tables, model relationships, write DAX measures, and build readable dashboards.",
    "Data Analyst & BI students preparing for analytics roles.",
    [
      ["Data Import & Cleaning", "Fix messy exports before charting.", [
        ["Power Query", ["Import CSV/SQL/Web", "Data Types & Nulls", "Unpivot & Merge", "Reusable Steps"], "Clean a multi-sheet monthly workbook in Power Query.", "6–8 hrs"],
      ]],
      ["Data Modeling", "Clean star schemas make DAX tiny and fast.", [
        ["Relationships", ["Fact vs Dimension", "Star Schema", "1-to-Many Cardinality", "Date Table"], "Connect orders, products, customers, and a proper Calendar table.", "6–8 hrs"],
      ]],
      ["DAX Measures", "Write dynamic calculations accurately.", [
        ["Core DAX", ["SUM / COUNTROWS / DIVIDE", "CALCULATE & Filters", "Time Intelligence (YTD/MoM)", "Variables (VAR)"], "Build safe MoM growth and retention measures handling divide-by-zero.", "8–10 hrs"],
      ]],
      ["Visuals & Sharing", "Design calm, truthful executive views.", [
        ["Dashboard Craft", ["Clean Layout Grid", "Slicers & Drill-Through", "Color & A11y Contrast", "Refresh & RLS Basics"], "Ship a clean 1-page interactive sales dashboard with zero clutter.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("leetcode", "LeetCode Strategy", "LeetCode", "skill", "leetcode",
    "Practice coding patterns deliberately instead of memorizing random solutions.",
    "Students preparing efficiently for campus and product-company coding rounds.",
    [
      ["Foundations & Pacing", "Stop grinding randomly without tracking patterns.", [
        ["Study System", ["Time-Boxing Attempts", "Complexity First", "Clean Dry Runs", "Mistake Log"], "Set up a tiny sheet tracking pattern, trap, and 7-day revisit date.", "4–6 hrs"],
      ]],
      ["Core Patterns (Part 1)", "Unlock the most frequent interview screens.", [
        ["High-ROI Patterns", ["Hash Maps & Sets", "Two Pointers", "Sliding Window", "Prefix Sums"], "Solve 3–4 problems per pattern explaining invariants aloud.", "10–12 hrs"],
      ]],
      ["Core Patterns (Part 2)", "Level up trees, search, and graphs.", [
        ["Structural Patterns", ["Binary Search on Answer", "Monotonic Stack", "DFS/BFS Trees & Graphs", "Heaps / Top-K"], "Re-solve 6 tough problems from scratch without peeking.", "10–14 hrs"],
      ]],
      ["DP & Mock Interviews", "Communicate calmly under real timers.", [
        ["Final Readiness", ["1D/2D DP Patterns", "Backtracking", "Edge-Case Checklist", "45-Min Timed Mocks"], "Run 3 timed mocks explaining trade-offs clearly before coding.", "8–12 hrs"],
      ]],
    ]),

  makeRoadmap("claude-code", "Claude Code", "Claude Code", "skill", "claude-code",
    "Learn agentic coding workflows, diff reviews, test checks, and scoped repository prompts.",
    "Students exploring AI-assisted software engineering carefully.",
    [
      ["Setup & Repo Context", "Give agents clean instructions without leaking secrets.", [
        ["Project Hygiene", ["Clear Instructions File", "Scoped Prompts", "Git Checkpoints", "Protecting `.env`"], "Add a short repo guide listing run, test, and style commands.", "2–3 hrs"],
      ]],
      ["Iterative Agentic Builds", "Keep edits small, readable, and verifiable.", [
        ["Workflow Habits", ["Plan Before Editing", "Targeted File Changes", "Reading Every Diff", "Fixing Root Causes"], "Ship one small feature in reviewable commits with clean diffs.", "3–4 hrs"],
      ]],
      ["Verification & Safety", "Never blindly trust generated code.", [
        ["Checks & Guardrails", ["Running Tests & Linters", "Permission Boundaries", "No Unreviewed Deploys", "Security Checks"], "Always verify behavior directly before marking any task done.", "3–4 hrs"],
      ]],
    ]),

  makeRoadmap("codex", "Codex", "Codex", "skill", "codex",
    "Use cloud/CLI coding agents safely with clear task specs, tests, and code review.",
    "Developers delegating small bounded coding tasks cleanly.",
    [
      ["Clear Task Specs", "Ambiguous prompts produce bloated diffs.", [
        ["Spec Writing", ["Exact Goal & Scope", "Non-Goals", "Acceptance Criteria", "Expected Test Command"], "Rewrite a vague bug note into a crisp 5-line verifiable task.", "2–3 hrs"],
      ]],
      ["Sandboxed Execution", "Isolate edits and check generated patches carefully.", [
        ["Safe Runs", ["Branch Isolation", "Reading Full Diffs", "Dependency Scrutiny", "CI Validation"], "Review every changed line and verify tests pass locally.", "3–4 hrs"],
      ]],
      ["Review & Handoff", "Keep engineering ownership strictly human.", [
        ["Quality Control", ["Edge-Case Tests", "Secret Scans", "Clean PR Summaries", "Rollback Plans"], "Write a short PR note explaining *why* the fix works.", "2–3 hrs"],
      ]],
    ]),

  makeRoadmap("grok-build", "Grok Build", "Grok Build", "skill", "grok-build",
    "Structure prompts, iterative builds, and human verification inside AI coding tools.",
    "Students exploring modern AI coding workflows.",
    [
      ["Framing & Architecture", "Map files and constraints before generating code.", [
        ["Planning", ["Problem Breakdown", "Data Model First", "Existing Code Reuse", "Simplicity Bias"], "Sketch module boundaries before letting any AI write code.", "2–3 hrs"],
      ]],
      ["Incremental Execution", "Verify one working slice at a time.", [
        ["Build Loop", ["Small Vertical Slices", "Reading Errors Raw", "Git Savepoints", "Avoiding Refactor Sprawl"], "Commit after every verified working step.", "3–4 hrs"],
      ]],
      ["Audit & Ship", "Check security, performance, and accessibility yourself.", [
        ["Final Checks", ["XSS & Input Safety", "Env Secret Checks", "Mobile & Dark Mode", "Real Smoke Tests"], "Probe every button and edge case manually before sharing.", "2–3 hrs"],
      ]],
    ]),

  makeRoadmap("vibe-coding", "Vibe Coding", "Vibe Coding", "skill", "vibe-coding",
    "Rapidly turn ideas into working apps with AI coding tools while keeping clean diffs, security, and real engineering discipline.",
    "Beginners and builders turning ideas into fast prototypes without losing understanding or shipping unsafe code.",
    [
      ["Introduction to Vibe Coding", "Understand what vibe coding is, when it shines, and why human engineering review still matters.", [
        ["What Is Vibe Coding?", ["Prompt-Driven Building", "Prototype vs Production", "When It Works Best", "Risks of Blind Trust"], "Write a 4-line note comparing when vibe coding helps vs when manual design wins.", "2–3 hrs"],
        ["Choosing Your Workflow", ["Chat vs Agentic IDE", "Model Speed vs Quality", "Cost & Free Tiers", "Local vs Cloud Previews"], "Pick one free/local tool setup and test a tiny 1-page HTML prompt.", "2–3 hrs"],
        ["Prompting & Scope Specs", ["Single Core Flow", "Visual Reference First", "Explicit Constraints", "Acceptance Criteria"], "Rewrite a vague app idea into a sharp 6-line spec with clear non-goals.", "2–3 hrs"],
      ]],
      ["Idea to Working Demo", "Ship small vertical slices fast so you get real feedback instead of giant broken rewrites.", [
        ["Fast Prototyping", ["Clear Visual Sketch", "Smallest Useful Slice", "Prompting in Small Steps", "Instant Browser Preview"], "Build a working 1-screen study helper prototype in one evening.", "3–4 hrs"],
        ["Iterative UI & Layout", ["Responsive Mobile Check", "Dark & Light Contrast", "Empty & Loading States", "Fixing Layout Drift"], "Polish one screen so it stays clean at both 390px phone and 1280px desktop.", "3–4 hrs"],
        ["Connecting Data & APIs", ["Local Storage First", "Clean JSON Schemas", "Mock vs Live State", "Timeout & Error Handling"], "Wire a form + list saving cleanly across refreshes with honest error banners.", "3–4 hrs"],
      ]],
      ["Debugging & Understanding", "Never ship code you cannot trace, explain, or roll back cleanly.", [
        ["Reading Your Own Code", ["Git Diff Line Review", "Tracing State Flow", "Renaming Confusing Vars", "Splitting Giant Files"], "Explain how state flows through your prototype in 5 plain-English bullets.", "3–4 hrs"],
        ["Debugging Root Causes", ["Reading Raw Console Logs", "Network Tab Inspection", "Minimal Repro Steps", "Targeted Fixes Only"], "Fix 2 real bugs by pasting exact errors instead of asking for a full rewrite.", "3–4 hrs"],
        ["Avoiding Refactor Sprawl", ["Git Savepoint Commits", "One Task per Prompt", "Deleting Dead Code", "Reusing Working Modules"], "Commit every verified working step so rollback always takes 2 seconds.", "2–3 hrs"],
      ]],
      ["Hardening for Real Users", "Bridge quick demos into safe, tested, maintainable software anyone can trust.", [
        ["Secret & Security Hygiene", ["Keys Strictly Server-Side", ".env + .gitignore", "HTML Escaping (XSS)", "Strict Input Validation"], "Audit your demo to ensure zero secrets sit inside frontend JS or Git history.", "3–4 hrs"],
        ["Testing & Verification", ["Manual End-to-End Flows", "Automated Unit Checks", "Edge Case Checks", "Clean Console (0 Errors)"], "Write a 5-step smoke test checklist covering happy path and bad input.", "3–4 hrs"],
        ["Deploy & Honest Hand-Off", ["Clean Deploy Setup", "Honest Demo Labels", "Clear README & Run Steps", "Next Refactor Plan"], "Deploy your prototype publicly with exact setup steps and known limitations.", "3–4 hrs"],
      ]],
    ]),
];
