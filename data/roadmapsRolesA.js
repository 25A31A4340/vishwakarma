import { makeRoadmap } from "./roadmapFactory.js";

/**
 * Role-based roadmaps (Part A — 14 complete multi-stage roadmaps).
 * Every roadmap ships honestly as `reviewStatus: "draft"` with `lastCheckedDate: null`.
 */
export const ROLE_ROADMAPS_A = [
  makeRoadmap("data-engineer", "Data Engineer", "Data Engineer", "role", "data-engineer",
    "Design reliable pipelines that collect, store, transform, and serve clean data at scale.",
    "Students who enjoy SQL, distributed systems, Python, and building rock-solid data infrastructure.",
    [
      ["Introduction & Lifecycle", "See how data moves end-to-end across modern teams.", [
        ["Data Engineering Lifecycle", ["Data Generation", "Data Storage", "Data Ingestion", "Data Serving"], "Sketch the lifecycle of an e-commerce app's orders from click to dashboard.", "3–4 hrs"],
        ["Undercurrents", ["Security & Governance", "DataOps & Monitoring", "Orchestration", "Architecture Trade-offs"], "Write a 1-page checklist covering data privacy, backups, and alerts.", "3–4 hrs"],
      ]],
      ["Core Engineering Skills", "Strong software habits make pipelines reliable.", [
        ["Programming Skills", ["Python", "Java", "Scala", "Go"], "Write a Python script converting paginated JSON into clean CSV/Parquet.", "10–14 hrs"],
        ["DSA & Problem Solving", ["Arrays & Hash Maps", "Sorting & Searching", "Trees & Graphs", "Big-O Complexity"], "Benchmark O(n²) vs O(n) deduplication on 50k log records.", "8–12 hrs"],
        ["Git, Linux & Networking", ["Git and GitHub", "Linux Basics", "Networking Fundamentals", "Distributed Systems Basics"], "Automate a bash log-parsing job on Linux and version it cleanly in Git.", "6–8 hrs"],
      ]],
      ["Data Generation & Modeling", "Understand where raw data comes from and how to structure it.", [
        ["Sources of Data", ["Database", "APIs", "Logs", "Mobile Apps & IoT"], "Pull paginated JSON from a public API and store immutable raw snapshots.", "4–6 hrs"],
        ["Data Modeling & SQL", ["Learn SQL", "Indexing", "Transactions", "Data Normalization"], "Design a normalized OLTP schema plus a Star Schema for reporting.", "8–10 hrs"],
        ["Analytics Modeling", ["Fact & Dimension Tables", "Slowly Changing Dimensions", "Star vs Snowflake", "Data Vault overview"], "Model SCD Type 2 user address history inside SQLite or PostgreSQL.", "6–8 hrs"],
      ]],
      ["Storage & File Formats", "Choose storage engines and columnar formats wisely.", [
        ["Databases & Stores", ["Relational Databases", "NoSQL Document Stores", "Column-Family & Key-Value", "Time-Series DBs"], "Compare PostgreSQL vs MongoDB on a sample orders + events dataset.", "6–8 hrs"],
        ["Lakes, Warehouses & Formats", ["Parquet & Avro", "Data Lakes vs Warehouses", "Lakehouse Formats", "Object Storage (S3)"], "Compare CSV vs Parquet file size and query speed on 100k synthetic rows.", "6–8 hrs"],
      ]],
      ["Ingestion, Transform & Orchestration", "Move and schedule batch & streaming pipelines safely.", [
        ["Batch & Streaming Ingestion", ["ETL vs ELT", "Apache Kafka Basics", "Change Data Capture", "Schema Validation"], "Build an idempotent ingestion script that safely skips duplicate rows.", "8–10 hrs"],
        ["Transformation & Orchestration", ["dbt SQL Models", "Apache Spark", "Apache Airflow DAGs", "Data Quality Checks"], "Chain extract → validate → aggregate tasks with retries and logging.", "10–12 hrs"],
      ]],
      ["Serving & Governance", "Keep downstream analysts and ML teams confident in the data.", [
        ["Serving, Lineage & Privacy", ["BI & ML Serving", "Data Lineage", "PII Masking & Access Control", "Pipeline Freshness Alerts"], "Add freshness & null-rate checks that fail loudly on corrupted input.", "6–8 hrs"],
      ]],
    ], ["amazon", "google", "flipkart", "swiggy"]),

  makeRoadmap("frontend", "Frontend Developer", "Frontend", "role", "frontend",
    "Build fast, accessible, responsive web interfaces that feel smooth on phones and desktops.",
    "Students who enjoy visual craft, UI polish, interactivity, and immediate browser feedback.",
    [
      ["Internet & Core Web", "Understand how browsers fetch, parse, and paint pages.", [
        ["How the Internet Works", ["HTTP & HTTPS", "Domain Names & DNS", "How Browsers Work", "Hosting Basics"], "Trace a full page load step-by-step in DevTools Network panel.", "3–4 hrs"],
        ["HTML", ["Semantic Tags", "Forms & Validation", "Accessibility (ARIA)", "SEO Basics"], "Build a keyboard-accessible semantic student portfolio page.", "6–8 hrs"],
        ["CSS", ["Box Model", "Flexbox & Grid", "Responsive Design", "Custom Properties & Themes"], "Build a clean responsive 3-column layout supporting light & dark mode.", "8–12 hrs"],
      ]],
      ["JavaScript Essentials", "Bring pages to life with clean logic and browser APIs.", [
        ["Core JavaScript", ["Variables & Scope", "Objects & Arrays", "Closures & Prototypes", "ES Modules"], "Write a pure-JS filter/sort/group data utility with zero libraries.", "10–12 hrs"],
        ["Async & DOM", ["DOM Manipulation", "Events & Delegation", "Fetch API & async/await", "Local Storage"], "Build a live searchable task board persisting cleanly in localStorage.", "8–12 hrs"],
      ]],
      ["Tooling & Version Control", "Collaborate cleanly and ship optimized bundles.", [
        ["Git & Package Managers", ["Git and GitHub", "npm / pnpm", "Vite & Bundlers", "Linters & Formatters"], "Push your task board via a feature branch PR with clean commits.", "4–6 hrs"],
        ["CSS Tooling & Design Systems", ["Tailwind CSS", "Design Tokens", "BEM / CSS Modules", "Typography & Spacing"], "Extract shared spacing, radius, and color tokens across 3 views.", "5–7 hrs"],
      ]],
      ["Frameworks & Type Safety", "Scale UIs cleanly with reusable typed components.", [
        ["React & Frameworks", ["React Hooks & State", "Component Composition", "Client Routing", "Server Rendering (SSR)"], "Convert your task board into modular typed React components.", "14–20 hrs"],
        ["TypeScript & Forms", ["Static Types & Unions", "Generics", "Schema Validation", "Global State Basics"], "Add strict TypeScript types across API responses and forms.", "8–10 hrs"],
      ]],
      ["Testing, Security & Performance", "Ship reliable experiences that load fast on real phones.", [
        ["Testing & Quality", ["Unit Tests (Vitest/Jest)", "E2E Tests (Playwright)", "Error Boundaries", "Loading & Empty States"], "Write smoke tests covering search, add, delete, and empty states.", "6–8 hrs"],
        ["Web Performance & A11y", ["Core Web Vitals", "Image Optimization", "WCAG Contrast & Focus", "XSS & CSP Safety"], "Audit your site with Lighthouse and fix top 3 measured issues.", "6–8 hrs"],
      ]],
    ], ["google", "microsoft", "swiggy", "razorpay", "zoho"]),

  makeRoadmap("backend", "Backend Developer", "Backend", "role", "backend",
    "Power apps behind the scenes with reliable APIs, databases, auth, caching, and scale.",
    "Students who enjoy logic, data modeling, APIs, security, and systems reliability.",
    [
      ["Internet & OS Foundations", "Know HTTP, terminals, and processes cold.", [
        ["Internet & Networking", ["HTTP & REST", "DNS & TLS", "Status Codes & Headers", "Cookies vs Tokens"], "Probe public endpoints with curl and inspect status codes + headers.", "4–6 hrs"],
        ["OS & Linux Basics", ["Terminal & Bash", "Processes & Threads", "Memory & I/O", "SSH & Logs"], "Write a small service script logging requests and exit codes safely.", "6–8 hrs"],
      ]],
      ["Languages & Version Control", "Master one server-side language deeply.", [
        ["Backend Language", ["Python", "Node.js", "Java", "Go"], "Build a modular CLI + HTTP server with clean folder separation.", "12–16 hrs"],
        ["Git & Team Workflows", ["Git and GitHub", "Branching & PRs", "Code Review", ".gitignore Hygiene"], "Set up a repo with README, .env.example, and clean commit history.", "4–6 hrs"],
      ]],
      ["Databases & Storage", "Persist data accurately with transactions and indexes.", [
        ["Relational Databases", ["PostgreSQL", "SQL Joins & CTEs", "Indexes & Query Plans", "ACID Transactions"], "Design a normalized orders database and verify queries with EXPLAIN.", "10–14 hrs"],
        ["NoSQL & Caching", ["Redis", "MongoDB", "Migrations", "Connection Pooling"], "Add a Redis cache-aside layer with TTL on a heavy read route.", "6–8 hrs"],
      ]],
      ["APIs, Auth & Security", "Expose predictable contracts and guard every route.", [
        ["API Architecture", ["REST Conventions", "GraphQL Basics", "OpenAPI Docs", "Pagination & Idempotency"], "Create validated CRUD routes with consistent JSON error shapes.", "8–12 hrs"],
        ["Auth & App Security", ["JWT vs Sessions", "OAuth2 / OIDC", "Password Hashing", "OWASP API Risks"], "Protect routes with auth checks, parameterized SQL, and rate limits.", "8–10 hrs"],
      ]],
      ["Testing, Containers & Scale", "Run reliably across environments under traffic.", [
        ["Testing & CI/CD", ["Unit & Integration Tests", "Dockerfiles", "GitHub Actions CI", "Environment Secrets"], "Containerize your API and auto-run tests on every Pull Request.", "8–10 hrs"],
        ["Architecture & Observability", ["Message Queues", "Load Balancing", "Structured Logging", "Metrics & Tracing"], "Add request timeouts, health checks, and clean structured error logs.", "8–10 hrs"],
      ]],
    ], ["amazon", "razorpay", "flipkart", "swiggy", "zoho"]),

  makeRoadmap("full-stack", "Full Stack Developer", "Full Stack", "role", "full-stack",
    "Connect polished frontends, secure APIs, databases, and cloud deployments end-to-end.",
    "Students who want to build complete web products independently or lead hackathon teams.",
    [
      ["Web Foundations", "Build clean semantic responsive pages.", [
        ["HTML & CSS", ["Semantic HTML", "Flexbox & Grid", "Responsive Design", "Accessibility Basics"], "Build a responsive portfolio page clean at 375px and 1280px.", "8–12 hrs"],
        ["JavaScript", ["Modern ES6+", "Async/Await & Fetch", "DOM & Events", "Modules & Error Handling"], "Build an interactive app saving preferences in localStorage.", "10–14 hrs"],
      ]],
      ["Frontend Framework", "Compose reusable stateful UIs cleanly.", [
        ["React & TypeScript", ["Components & Hooks", "State & Forms", "Routing", "Type Safety"], "Build a multi-view frontend handling loading, empty, and error states.", "14–18 hrs"],
        ["UI Polish & Testing", ["Tailwind / CSS Tokens", "Responsive Nav", "Unit/UI Tests", "Web Vitals"], "Audit contrast, keyboard nav, and mobile overflow across screens.", "6–8 hrs"],
      ]],
      ["Backend & APIs", "Hide keys, validate input, and serve reliable JSON.", [
        ["Server Runtime & REST", ["Node.js or FastAPI", "REST Endpoints", "Input Validation", "Error JSON Shapes"], "Build CRUD routes with strict payload validation and timeouts.", "10–14 hrs"],
        ["Auth & Security", ["Sessions / JWT", "Password Hashing", "CORS & CSRF", "Secret Hygiene (.env)"], "Add sign-in protection and verify no secrets reach client JS.", "8–10 hrs"],
      ]],
      ["Databases & State", "Model persistent data reliably.", [
        ["SQL & Caching", ["PostgreSQL / SQLite", "Schema Migrations", "Indexes & Joins", "Redis Caching"], "Connect your API to PostgreSQL using parameterized queries.", "8–12 hrs"],
      ]],
      ["Deploy & Ship", "Take projects from localhost to live HTTPS.", [
        ["Git, Docker & CI/CD", ["Git PR Workflow", "Dockerfiles", "GitHub Actions", "Cloud Deployment"], "Containerize frontend + API and run automated tests on push.", "6–10 hrs"],
        ["Monitoring & Growth", ["Structured Logs", "Health Endpoints", "Backups", "Performance Profiling"], "Add `/health`, uptime checks, and clean fallback states.", "4–6 hrs"],
      ]],
    ], ["razorpay", "swiggy", "zoho", "freshworks", "flipkart"]),

  makeRoadmap("devops", "DevOps Engineer", "DevOps", "role", "devops",
    "Automate builds, infrastructure, containers, security, and observability so teams ship safely.",
    "Students interested in Linux, cloud automation, reliability, and tooling behind software.",
    [
      ["OS, Scripting & Git", "Master Linux terminals and automation scripts first.", [
        ["Linux Administration", ["Filesystem & Permissions", "Processes & systemd", "SSH & Logs", "Package Management"], "Write a bash health-check script monitoring disk, RAM, and HTTP status.", "8–10 hrs"],
        ["Scripting & Git", ["Shell / Bash", "Python Automation", "Git Branching & PRs", "YAML & JSON"], "Automate timestamped local backups with clean exit-code handling.", "6–8 hrs"],
      ]],
      ["Networking & Web Servers", "Understand traffic flow from DNS to containers.", [
        ["Networking Protocols", ["TCP/IP & Subnets", "DNS & TLS", "HTTP/HTTPS", "Firewalls & VPNs"], "Draw packet flow from browser → DNS → TLS → reverse proxy → app.", "6–8 hrs"],
        ["Reverse Proxies & Gateways", ["Nginx", "Load Balancing", "TLS Termination", "Rate Limiting"], "Configure Nginx locally routing two sample backend services.", "6–8 hrs"],
      ]],
      ["Containers & Orchestration", "Run identical artifacts anywhere reliably.", [
        ["Docker", ["Images & Layers", "Multi-Stage Dockerfiles", "Volumes & Networks", "docker-compose"], "Shrink a Python container image safely with multi-stage builds.", "8–10 hrs"],
        ["Kubernetes", ["Pods & Deployments", "Services & Ingress", "ConfigMaps & Secrets", "Helm Charts"], "Deploy a sample web app locally with readiness/liveness probes.", "10–14 hrs"],
      ]],
      ["CI/CD & Cloud", "Automate delivery pipelines and infrastructure.", [
        ["CI/CD Pipelines", ["GitHub Actions", "Automated Lint & Tests", "Artifact Registries", "Blue/Green & Canary"], "Create a PR pipeline running tests, build, and Docker lint.", "6–8 hrs"],
        ["Cloud & IaC", ["AWS / GCP Core", "IAM Least Privilege", "Terraform State & Modules", "Ansible Basics"], "Write validated Terraform code describing storage + budget alerts.", "8–12 hrs"],
      ]],
      ["Observability & SRE", "Measure reliability and recover calmly.", [
        ["Monitoring & Logs", ["Prometheus Metrics", "Grafana Dashboards", "Centralized Logging", "OpenTelemetry Tracing"], "Build a dashboard tracking latency p95, error rate, and CPU.", "6–8 hrs"],
        ["Reliability Practices", ["SLIs, SLOs & SLAs", "Error Budgets", "Incident Runbooks", "Blameless Postmortems"], "Write a crisp incident runbook for a database timeout outage.", "4–6 hrs"],
      ]],
    ], ["amazon", "microsoft", "nvidia", "razorpay"]),

  makeRoadmap("cyber-security", "Cyber Security", "Cyber Security", "role", "cyber-security",
    "Learn defensive security fundamentals across networks, Linux, web apps, and incident response.",
    "Students interested in protecting systems, ethical security engineering, and AppSec.",
    [
      ["IT & OS Foundations", "You cannot defend what you do not understand.", [
        ["Hardware & OS Basics", ["Windows & AD Basics", "Linux Permissions", "Processes & Memory", "Virtual Machines"], "Set up an isolated local lab VM and practice Linux file permissions.", "8–10 hrs"],
        ["Networking Core", ["OSI & TCP/IP", "IPv4/IPv6 & Subnetting", "DNS, DHCP & HTTP", "Ports & Firewalls"], "Map out common ports and explain TCP 3-way handshake cleanly.", "8–12 hrs"],
      ]],
      ["Security Fundamentals", "Think in threat models, confidentiality, integrity, and availability.", [
        ["Core Principles", ["CIA Triad", "Least Privilege", "Zero Trust Basics", "Threat Modeling"], "Threat-model a student login portal listing top 5 realistic risks.", "6–8 hrs"],
        ["Cryptography", ["Symmetric vs Asymmetric", "Hashing & Salting", "TLS & Certificates", "PKI & Key Rotation"], "Explain why passwords use Argon2/bcrypt rather than plain SHA-256.", "6–8 hrs"],
      ]],
      ["Scripting & Web Security", "Automate checks and spot common web flaws defensively.", [
        ["Python & Bash", ["Log Parsing Scripts", "Automating Audits", "Regex", "API Security Testing"], "Write a Python script scanning a local repo for accidental API keys.", "6–8 hrs"],
        ["OWASP & AppSec", ["SQL Injection Defense", "XSS & CSRF", "Broken Access Control", "SSRF & Rate Limits"], "Fix intentional escaping and parameterized-SQL bugs in a demo app.", "10–12 hrs"],
      ]],
      ["Cloud, IAM & Monitoring", "Secure modern cloud infrastructure and detect anomalies.", [
        ["Cloud & Container Security", ["IAM Policies", "Public Bucket Checks", "Non-Root Docker", "Secret Managers"], "Audit a Dockerfile and IAM policy for overly broad wildcard permissions.", "6–8 hrs"],
        ["Defensive Operations", ["SIEM & Alerting", "Intrusion Detection", "Audit Logs", "Patch Management"], "Design detection rules for repeated failed logins and secret spikes.", "6–8 hrs"],
      ]],
      ["Incident Response & Governance", "Respond methodically and communicate clearly.", [
        ["IR Lifecycle", ["Preparation & Triage", "Containment", "Recovery & Rotation", "Post-Incident Review"], "Write a playbook for responding to a leaked GitHub API token.", "4–6 hrs"],
        ["Compliance & Privacy", ["GDPR / DPDP Basics", "Data Minimization", "Security Documentation", "Ethical Boundaries"], "Document privacy safeguards for a student web app collecting emails.", "4–6 hrs"],
      ]],
    ], ["microsoft", "google", "amazon", "razorpay"]),

  makeRoadmap("data-analyst", "Data Analyst", "Data Analyst", "role", "data-analyst",
    "Turn messy tables into clear answers, dashboards, and decisions using SQL, spreadsheets, and Python.",
    "Beginners seeking a practical, fast-starting entry into data careers in India.",
    [
      ["Business & Spreadsheets", "Start by asking sharp questions and checking raw numbers.", [
        ["Spreadsheets Mastery", ["Pivot Tables", "XLOOKUP & Formulas", "Data Validation", "Sanity Checks"], "Clean and summarize a messy sales workbook checking totals and blanks.", "6–8 hrs"],
        ["Metrics & KPIs", ["North-Star Metrics", "Cohorts & Retention", "Funnel Analysis", "Guardrail Metrics"], "Define 5 unambiguous KPIs for a student learning platform.", "4–6 hrs"],
      ]],
      ["SQL Analytics", "Extract, join, and aggregate real relational data.", [
        ["Core SQL", ["SELECT, WHERE, ORDER BY", "JOIN Types", "GROUP BY & HAVING", "NULL Handling"], "Answer 10 realistic product questions on a sample e-commerce DB.", "8–10 hrs"],
        ["Advanced SQL", ["CTEs (WITH)", "Window Functions", "Date Math", "Query Hygiene"], "Compute month-over-month retention and top-3 items per city.", "6–8 hrs"],
      ]],
      ["Statistics & Python", "Avoid being fooled by noise and automate repeatable cleaning.", [
        ["Practical Statistics", ["Mean vs Median", "Variance & Percentiles", "Distributions", "Correlation vs Causation"], "Compare average vs median salary distributions with outliers.", "6–8 hrs"],
        ["Python for Analysis", ["pandas DataFrames", "Missing Data & Merges", "NumPy Basics", "Jupyter Notebooks"], "Turn a recurring CSV cleaning routine into a clean Python notebook.", "10–12 hrs"],
      ]],
      ["Visualization & BI", "Tell clear, honest visual stories without misleading charts.", [
        ["BI & Dashboards", ["Power BI / Tableau", "Chart Selection", "Axis Integrity", "Interactive Filters"], "Build a crisp 1-page KPI dashboard with zero cluttered pie charts.", "8–10 hrs"],
      ]],
      ["Storytelling & Portfolio", "Present insights executives can act on.", [
        ["Analysis Memos", ["Executive Summaries", "Explicit Caveats", "Actionable Recommendations", "Case Study READMEs"], "Publish 2 end-to-end public dataset case studies with SQL + charts.", "8–10 hrs"],
      ]],
    ], ["flipkart", "swiggy", "amazon", "zoho"]),

  makeRoadmap("mlops", "MLOps Engineer", "MLOps", "role", "mlops",
    "Automate training, versioning, serving, monitoring, and rollback of ML models in production.",
    "Students bridging Machine Learning notebooks with reliable DevOps and cloud engineering.",
    [
      ["Engineering Foundations", "Turn messy notebooks into reproducible software.", [
        ["Python & Software Craft", ["Modular Packages", "Unit Testing", "Git & PRs", "Config Management"], "Refactor a Jupyter notebook into clean CLI train/eval modules.", "8–10 hrs"],
        ["Linux & Docker", ["Shell Scripting", "Dockerfiles", "GPU Containers", "Environment Pinning"], "Containerize a scikit-learn/PyTorch pipeline reproducibly.", "8–10 hrs"],
      ]],
      ["Data & Experiment Tracking", "Track code, data, params, and metrics together.", [
        ["Data Versioning", ["Dataset Lineage", "Schema Validation", "Feature Stores", "Reproducible Splits"], "Version train/val splits with checksums preventing leakage.", "6–8 hrs"],
        ["Experiment Tracking", ["MLflow / W&B Concepts", "Hyperparameter Logs", "Model Registry", "Promotion Gates"], "Log 5 runs comparing baseline vs tuned model metrics cleanly.", "6–8 hrs"],
      ]],
      ["Automated Pipelines & CI/CD", "Automate retraining, tests, and safe rollouts.", [
        ["Training Pipelines", ["Workflow Orchestration", "Scheduled Retraining", "GPU Job Queues", "Caching"], "Automate data check → train → eval → artifact save.", "8–10 hrs"],
        ["CI/CD/CT for ML", ["Data & Model Tests", "Shadow Deployments", "Canary Releases", "Instant Rollbacks"], "Add an eval gate blocking deployment if F1 drops below baseline.", "6–8 hrs"],
      ]],
      ["Model Serving & Optimization", "Serve predictions fast, reliably, and cost-effectively.", [
        ["Serving Patterns", ["Batch vs Online", "FastAPI / gRPC", "Model Servers", "Quantization & ONNX"], "Serve a trained model behind a validated API measuring p95 latency.", "8–10 hrs"],
      ]],
      ["Monitoring & Governance", "Detect silent drift before business metrics fall.", [
        ["Drift & Reliability", ["Input Data Drift", "Concept Drift", "Latency & Cost Alerts", "Model Cards & Audits"], "Write a monitoring spec catching missing features and score decay.", "6–8 hrs"],
      ]],
    ], ["nvidia", "google", "amazon", "microsoft"]),

  makeRoadmap("forward-deployed-engineer", "Forward Deployed Engineer", "FDE", "role", "forward-deployed-engineer",
    "Partner directly with customers to ship, integrate, and debug real production software and AI.",
    "Strong builders who love both hands-on coding and talking directly to users.",
    [
      ["Core Engineering", "Ship quickly across the stack without losing quality.", [
        ["Languages & Debugging", ["Python & TypeScript", "Reading Legacy Code", "SQL & Data Transforms", "Git Workflows"], "Pick an unfamiliar open-source repo, run it, and trace one bug.", "8–10 hrs"],
        ["APIs & Integrations", ["REST & GraphQL", "Webhooks & Retries", "Auth (OAuth/API Keys)", "Rate Limit Handling"], "Integrate two public JSON APIs into one resilient dashboard.", "8–10 hrs"],
      ]],
      ["Applied AI & Data", "Connect real customer docs and workflows reliably.", [
        ["RAG & Structured AI", ["Prompting & JSON Schemas", "RAG Pipelines", "Eval Test Suites", "Guardrails"], "Build a grounded Q&A tool over messy PDFs with citation checks.", "8–10 hrs"],
        ["Data Pipelines", ["CSV/Parquet Wrangling", "ETL Basics", "Schema Validation", "Migration Scripts"], "Write an idempotent import script handling malformed rows safely.", "6–8 hrs"],
      ]],
      ["Deployment & Security", "Pass enterprise IT and security checklists calmly.", [
        ["Cloud & Security Basics", ["Docker", "VPC & IAM Basics", "Secret Management", "Audit Logging"], "Containerize a prototype with `.env` injection and non-root user.", "6–8 hrs"],
      ]],
      ["Customer Discovery & Impact", "Solve the *right* problem fast and hand off cleanly.", [
        ["Scoping & Communication", ["Discovery Calls", "Writing Tight Specs", "Live Demos & Fallbacks", "Documentation & Handoff"], "Write a 1-page scoping memo separating V1 must-haves from later ideas.", "4–6 hrs"],
      ]],
    ], ["sarvam-ai", "microsoft", "google"]),

  makeRoadmap("inference-engineering", "Inference Engineer", "Inference Eng", "role", "inference-engineering",
    "Optimize LLM and ML serving for ultra-low latency, high throughput, and lower GPU cost.",
    "Systems-minded students curious about CUDA, quantization, batching, and serving engines.",
    [
      ["Hardware & Architecture", "Understand why LLM inference hits memory bandwidth limits.", [
        ["GPU Fundamentals", ["VRAM vs Bandwidth", "SMs & Tensor Cores", "CPU vs GPU Transfer", "Roofline Intuition"], "Estimate memory needed for an 8B model in FP16, INT8, and INT4.", "6–8 hrs"],
        ["Transformer Compute", ["Prefill vs Decode", "Attention Complexity", "TTFT vs ITL vs tok/s", "Batching Trade-offs"], "Measure time-to-first-token vs tokens/sec across prompt sizes.", "6–8 hrs"],
      ]],
      ["Memory & Caching Tricks", "Squeeze far more tokens out of every GPU.", [
        ["KV Cache Systems", ["KV Cache Sizing", "PagedAttention", "Prefix / Prompt Caching", "Grouped Query Attention"], "Calculate KV cache GB across 10 concurrent 16k-token chats.", "6–8 hrs"],
        ["Quantization", ["FP16 / BF16 / FP8", "INT8 & INT4 (AWQ/GPTQ)", "Activation Quantization", "Quality vs Speed Evals"], "Benchmark accuracy drop vs VRAM savings on a quantized open model.", "8–10 hrs"],
      ]],
      ["Serving & Parallelism", "Serve large models smoothly under real traffic.", [
        ["Scheduling & Engines", ["Continuous Batching", "Chunked Prefill", "Speculative Decoding", "vLLM / llama.cpp"], "Profile throughput with static vs continuous batching concepts.", "8–10 hrs"],
        ["Multi-GPU Scaling", ["Tensor Parallelism", "Pipeline Parallelism", "Disaggregated Serving", "NVLink Basics"], "Diagram how a 70B model splits cleanly across 4 GPUs.", "6–8 hrs"],
      ]],
      ["Profiling & Production", "Measure bottlenecks continuously instead of guessing.", [
        ["Benchmarking & Cost", ["Load Testing", "Kernel Profiling", "Autoscaling & Cold Starts", "Cost per Million Tokens"], "Build a spreadsheet comparing API vs self-hosted GPU break-even.", "6–8 hrs"],
      ]],
    ], ["nvidia", "google", "microsoft"]),

  makeRoadmap("software-architect", "Software Architect", "Architect", "role", "software-architect",
    "Make high-leverage system design choices balancing reliability, cost, team size, and change.",
    "Developers growing beyond single files toward end-to-end technical design.",
    [
      ["Core Principles", "Trade-offs matter far more than trendy diagrams.", [
        ["Design Fundamentals", ["Modularity & Cohesion", "Coupling & Boundaries", "SOLID & Composition", "Simplicity First"], "Refactor one bloated script into cohesive, independently testable modules.", "6–8 hrs"],
        ["Architecture Styles", ["Modular Monolith", "Microservices", "Event-Driven", "Serverless"], "Write an ADR comparing monolith vs microservices for a 3-person team.", "4–6 hrs"],
      ]],
      ["Data & API Contracts", "Design clean seams that survive years of iteration.", [
        ["API & Schema Design", ["REST vs gRPC vs GraphQL", "Versioning", "Idempotency", "Backward Compatibility"], "Draft an OpenAPI contract supporting additive evolution safely.", "6–8 hrs"],
        ["Data Architecture", ["SQL vs NoSQL", "Read/Write Separation", "Event Sourcing Basics", "Consistency Models"], "Sketch data ownership boundaries across users, orders, and analytics.", "6–8 hrs"],
      ]],
      ["Quality Attributes", "Engineer deliberately for failure, load, and security.", [
        ["Scale & Resilience", ["Caching & CDN", "Queues & Backpressure", "Timeouts & Circuit Breakers", "Disaster Recovery"], "Diagram failure modes and fallbacks for a high-traffic booking API.", "6–8 hrs"],
        ["Security & Ops", ["Threat Modeling", "Zero Trust", "Observability", "Cost Modeling"], "Estimate monthly hosting costs at 1k, 100k, and 1M active users.", "4–6 hrs"],
      ]],
      ["Technical Leadership", "Align teams through clarity and crisp writing.", [
        ["Communication & ADRs", ["Architecture Decision Records", "RFC Reviews", "Technical Debt Tracking", "Mentoring"], "Write a clear 1-page RFC presenting two options and honest trade-offs.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("network-engineer", "Network Engineer", "Network Eng", "role", "network-engineer",
    "Design, configure, secure, and troubleshoot routers, switches, DNS, VPNs, and cloud networks.",
    "Students interested in infrastructure, packets, cloud VPCs, and connectivity.",
    [
      ["Networking Fundamentals", "Understand layers, addressing, and packet flow.", [
        ["Models & Physical Layer", ["OSI 7 Layers", "TCP/IP Suite", "Ethernet & MAC", "Switches vs Routers"], "Trace a frame/packet hop-by-hop from laptop to gateway.", "6–8 hrs"],
        ["IP Addressing", ["IPv4 & IPv6", "CIDR & Subnetting", "Private vs Public IPs", "DHCP & ARP"], "Design clean CIDR subnets for a 4-floor campus network.", "8–10 hrs"],
      ]],
      ["Switching, Routing & Protocols", "Move traffic reliably across paths.", [
        ["LAN & Routing", ["VLANs & Trunking", "Static Routing", "OSPF Basics", "BGP Overview"], "Diagram redundant uplinks avoiding single-point switching loops.", "8–10 hrs"],
        ["Core Internet Protocols", ["TCP vs UDP", "DNS Hierarchy", "HTTP/HTTPS & TLS", "NAT & Port Forwarding"], "Inspect DNS lookup + TLS handshake in Wireshark or curl `-v`.", "6–8 hrs"],
      ]],
      ["Security & Cloud Networking", "Isolate segments and connect hybrid clouds safely.", [
        ["Network Security", ["Stateful Firewalls", "ACLs", "IPsec & WireGuard VPNs", "DDoS Mitigation"], "Draft firewall rules allowing only HTTPS publicly and SSH via VPN.", "6–8 hrs"],
        ["Cloud VPCs", ["Subnets & Route Tables", "NAT Gateways", "VPC Peering", "Load Balancers"], "Sketch a 3-tier VPC keeping databases strictly private.", "6–8 hrs"],
      ]],
      ["Troubleshooting & Automation", "Diagnose outages methodically and script configs.", [
        ["Diagnostics & Automation", ["ping, traceroute, dig", "ss / netstat & tcpdump", "Packet Loss & MTU", "Python/Ansible Automation"], "Write a troubleshooting checklist isolating DNS vs routing vs firewall issues.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("product-manager", "Product Manager", "Product Mgr", "role", "product-manager",
    "Align user problems, data, design, and engineering to ship products people genuinely use.",
    "Students blending user empathy, metrics, communication, and tech literacy.",
    [
      ["User Discovery", "Find painful real problems before writing solutions.", [
        ["Customer Research", ["Open-Ended Interviews", "Problem Framing", "Jobs to Be Done", "Competitive Scan"], "Interview 5 classmates about a study bottleneck and synthesize 3 themes.", "4–6 hrs"],
        ["Strategy & Positioning", ["Target Personas", "Value Proposition", "MVP Scope", "Non-Goals Discipline"], "Define Version 1 scope and 5 features explicitly kept *out* of V1.", "4–6 hrs"],
      ]],
      ["Planning & Specs", "Turn ambiguity into crystal-clear buildable plans.", [
        ["PRDs & Flows", ["Writing Tight PRDs", "User Stories", "Edge & Error States", "Design Collaboration"], "Write a 1-page PRD with acceptance criteria and empty/error states.", "6–8 hrs"],
        ["Prioritization & Roadmaps", ["RICE / Impact-Effort", "Sequencing Milestones", "Risk Discovery", "Stakeholder Buy-In"], "Prioritize 10 feature ideas clearly with trade-offs explained.", "4–6 hrs"],
      ]],
      ["Data & Experimentation", "Measure real outcomes instead of vanity clicks.", [
        ["Metrics & Analytics", ["North-Star Metric", "Guardrail Metrics", "Funnels & Retention", "Basic SQL Literacy"], "Define activation, retention, and 2 guardrail metrics for a student app.", "6–8 hrs"],
        ["Experimentation", ["A/B Test Design", "Hypothesis Framing", "Qualitative Feedback", "Ethical Metrics"], "Design a simple A/B test checking if better onboarding improves completion.", "4–6 hrs"],
      ]],
      ["Execution & Launch", "Ship smoothly, learn fast, and iterate calmly.", [
        ["Delivery & Go-To-Market", ["Sprint Coordination", "QA & Launch Checklists", "Release Notes", "Post-Launch Retros"], "Draft a crisp release note and 30-day post-launch review template.", "4–6 hrs"],
      ]],
    ], ["google", "flipkart", "swiggy", "razorpay"]),

  makeRoadmap("seo", "SEO Specialist", "SEO", "role", "seo",
    "Help useful websites get discovered organically through technical clarity, search intent, content, and authority.",
    "Students building blogs, SaaS landing pages, or content-focused web products.",
    [
      ["SEO Fundamentals", "Understand how search engines discover, understand, and rank pages.", [
        ["How Search Works", ["Crawling", "Indexing", "Ranking Signals", "SERP Features"], "Inspect how a search engine reads a live page using URL inspection.", "3–4 hrs"],
        ["SEO Vocabulary & Mindset", ["Organic vs Paid", "White-Hat Ethics", "E-E-A-T Basics", "Search Guidelines"], "Compare helpful original guides vs thin spammy keyword-stuffed pages.", "2–3 hrs"],
      ]],
      ["Technical SEO", "Make every page fast, crawlable, mobile-ready, and error-free.", [
        ["Crawlability & Structure", ["Sitemaps (XML)", "robots.txt", "Canonical URLs", "URL Architecture & Redirects"], "Create a valid `robots.txt` + sitemap and audit redirect chains.", "4–6 hrs"],
        ["Rendering & Speed", ["Core Web Vitals (LCP/INP/CLS)", "Mobile-First Indexing", "HTTPS & Security", "Structured Data (Schema.org)"], "Run Lighthouse on a portfolio page and fix top 3 speed/SEO issues.", "4–6 hrs"],
        ["Fixing Common Issues", ["Broken Links & 404s", "Duplicate Content", "JavaScript SEO", "Log File Analysis"], "Audit a site for missing titles, orphan pages, and accidental `noindex`.", "4–5 hrs"],
      ]],
      ["Keyword Research & Intent", "Understand exactly what real people are trying to solve.", [
        ["Search Intent", ["Informational vs Commercial", "Transactional vs Navigational", "Short vs Long-Tail", "Topic Clusters"], "Cluster 20 real student questions into 4 clear pillar-and-spoke guides.", "4–6 hrs"],
        ["Keyword Planning", ["Search Volume vs Difficulty", "Competitor Content Gaps", "People Also Ask", "Seasonal Trends"], "Map 15 student keywords to concrete honest page outlines.", "4–5 hrs"],
      ]],
      ["On-Page & Content SEO", "Write clear, trustworthy pages that answer the query completely.", [
        ["HTML & Metadata", ["Title Tags & Meta Desc", "H1–H3 Hierarchy", "Image Alt Text", "Internal Linking Anchors"], "Optimize headings, meta tags, and descriptive internal links on 3 pages.", "4–6 hrs"],
        ["Content Quality", ["Answering Fast & Clearly", "Original Data & Examples", "Content Freshness", "Avoiding Keyword Stuffing"], "Rewrite a vague article with crisp structure, examples, and sources.", "5–6 hrs"],
      ]],
      ["Off-Page SEO & Authority", "Earn genuine mentions and links instead of buying spam.", [
        ["Link Building Ethics", ["Natural Backlinks", "Digital PR & Original Research", "Anchor Text Basics", "Avoiding Link Schemes"], "Brainstorm 3 genuinely link-worthy free tools or student checklists.", "4–5 hrs"],
      ]],
      ["Analytics, Local & AI Search", "Measure real impact honestly and adapt to modern search.", [
        ["Measurement & Reporting", ["Google Search Console", "GA4 & Conversions", "CTR & Impressions", "Rank Tracking Caveats"], "Build a monthly SEO report focusing on clicks, conversions, and fixes.", "4–6 hrs"],
        ["Local, International & AI Search", ["Local SEO & Profiles", "hreflang Multi-Language", "Multilingual India SEO", "Clear Citations for AI Answers"], "Write clean FAQ + schema markup helping both search and AI summaries.", "4–5 hrs"],
      ]],
    ], ["google", "microsoft", "freshworks", "zoho"]),
];
