import { makeRoadmap } from "./roadmapFactory.js";

/**
 * Skill-based roadmaps (Part B — 31 complete multi-stage roadmaps: frameworks, DBs, cloud, mobile, AI safety/product).
 */
export const SKILL_ROADMAPS_B = [
  makeRoadmap("ai-red-teaming", "AI Red Teaming", "AI Red Team", "skill", "ai-red-teaming",
    "Test LLM apps adversarially for prompt injection, jailbreaks, leakage, and bias.",
    "AI safety & AppSec students testing real apps defensively.",
    [
      ["Threat Landscape", "Understand how LLM systems fail differently from classic web apps.", [
        ["LLM Attack Surfaces", ["OWASP LLM Top 10", "Direct Prompt Injection", "Indirect Injection (Docs/Web)", "Data Leakage"], "Threat-model a student RAG chatbot listing 5 realistic abuse paths.", "4–6 hrs"],
      ]],
      ["Adversarial Testing", "Run structured defensive probes systematically.", [
        ["Red-Team Evals", ["Jailbreak Variants", "System Prompt Extraction", "Tool-Call Hijacking", "Scope Bypass Tests"], "Build a 20-prompt adversarial suite testing your own local app.", "6–8 hrs"],
      ]],
      ["Defenses & Reporting", "Layer deterministic guardrails around models.", [
        ["Mitigation", ["Allowlisted Tools", "Output Encoding", "Human Confirmation Gates", "Clear Severity Reports"], "Verify deterministic server checks block off-topic abuse even if prompted cleverly.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("ai-product-builder", "AI Product Builders", "AI Builders", "skill", "ai-product-builder",
    "Ship practical AI products pairing UX, prompts, evals, cost caps, and honest fallbacks.",
    "Indie student makers and hackathon teams.",
    [
      ["Problem & Scope", "Start from real user friction, not 'add AI somewhere'.", [
        ["Discovery", ["Sharp User Pain", "AI vs Plain Code", "MVP Boundaries", "Success Metric"], "Write 1 sentence explaining why AI beats a simple form for your idea.", "3–4 hrs"],
      ]],
      ["UX for Uncertainty", "Help users trust, inspect, and recover from mistakes.", [
        ["Trustworthy Design", ["Streaming & Thinking States", "Source Citations", "Draft vs Verified Labels", "Offline Fallbacks"], "Add honest error, fallback, and citation UI to a prototype.", "6–8 hrs"],
      ]],
      ["Economics & Iteration", "Keep token bills sustainable while improving quality.", [
        ["Operations", ["Caching & Cheap Routing", "Rate Limits & Abuse Caps", "Real-User Eval Sets", "Feedback Loops"], "Estimate API cost per 1,000 student questions before launching.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("openclaw", "OpenClaw", "OpenClaw", "skill", "openclaw",
    "Explore open autonomous agent setup, permission sandboxing, and safe local automation.",
    "Students curious about open-source local agent tools.",
    [
      ["Architecture & Setup", "Understand host, sandbox, memory, and tool seams.", [
        ["Foundations", ["Local vs Remote Runners", "Workspace Isolation", "Model Connections", "Config Hygiene"], "Map out exactly which folders and tools an agent may read.", "3–4 hrs"],
      ]],
      ["Permissions & Safety", "Least privilege prevents accidental damage.", [
        ["Guardrails", ["Allowlisted Commands", "Read-Only Defaults", "Approval Prompts", "Audit Logs"], "Draft a strict safe-permissions checklist before enabling write tools.", "3–5 hrs"],
      ]],
      ["Evaluation & Workflows", "Keep autonomous loops bounded and reliable.", [
        ["Reliable Automation", ["Clear Goal Specs", "Step & Cost Caps", "Dry-Run Verification", "Human Review"], "Test one bounded repeatable workflow and verify output carefully.", "4–5 hrs"],
      ]],
    ]),

  makeRoadmap("aspnet-core", "ASP.NET Core", "ASP.NET Core", "skill", "aspnet-core",
    "Build typed, high-performance web APIs and services in C# with .NET.",
    "Students targeting enterprise Microsoft/C# stacks.",
    [
      ["C# Foundations", "Modern typed syntax and async/await.", [
        ["Core C#", ["Types & Records", "LINQ", "Async/Await", "Exceptions"], "Write a clean CLI JSON processor using LINQ and records.", "8–10 hrs"],
      ]],
      ["Web APIs & DI", "Leverage built-in dependency injection and middleware.", [
        ["ASP.NET Core", ["Minimal APIs & Controllers", "Middleware Pipeline", "Dependency Injection", "OpenAPI & Validation"], "Build validated CRUD endpoints with clean ProblemDetails errors.", "8–10 hrs"],
      ]],
      ["Data, Auth & Tests", "Persist securely and test end-to-end.", [
        ["Production Ready", ["EF Core & Migrations", "Authentication / Policies", "xUnit Integration Tests", "Docker"], "Containerize a tested API wired to PostgreSQL or SQLite.", "8–10 hrs"],
      ]],
    ]),

  makeRoadmap("spring-boot", "Spring Boot", "Spring Boot", "skill", "spring-boot",
    "Build production Java REST services with Spring MVC, Data JPA, Security, and tests.",
    "Java students targeting enterprise backend roles.",
    [
      ["Core Spring", "Understand IoC, DI, and auto-configuration.", [
        ["Spring Basics", ["Beans & DI", "Profiles & Config", "REST Controllers", "DTO Validation"], "Create a clean layered API using Controller → Service → Repo.", "8–10 hrs"],
      ]],
      ["Data & JPA", "Avoid hidden query traps.", [
        ["Persistence", ["Spring Data JPA", "Entity Mapping", "Flyway Migrations", "N+1 Query Awareness"], "Model orders/items with clean DTOs and migration scripts.", "8–10 hrs"],
      ]],
      ["Security, Testing & Ops", "Ship tested observable services.", [
        ["Hardening", ["Spring Security Basics", "JUnit & MockMvc", "Actuator Health", "Docker Builds"], "Protect routes with auth and expose clean health metrics.", "8–10 hrs"],
      ]],
    ]),

  makeRoadmap("software-design-architecture", "Design Architecture", "Design Arch", "skill", "software-design-architecture",
    "Apply SOLID, clean boundaries, design patterns, and maintainable module structures.",
    "Students writing cleaner multi-file codebases.",
    [
      ["Clean Code Foundations", "Write code humans understand months later.", [
        ["Principles", ["Naming & Small Functions", "DRY Without Over-Abstraction", "KISS & YAGNI", "Separation of Concerns"], "Refactor one 300-line messy file into crisp readable helpers.", "4–6 hrs"],
      ]],
      ["Design Principles & Patterns", "Solve recurring structural problems cleanly.", [
        ["SOLID & Patterns", ["Single Resp & DI", "Composition over Inheritance", "Strategy / Factory / Adapter", "Repository Pattern"], "Spot 2 real places where simple composition beats deep inheritance.", "6–8 hrs"],
      ]],
      ["Boundaries & Evolution", "Keep modules testable and safe to change.", [
        ["Modular Design", ["Pure Core vs I/O Shell", "Clean Error Seams", "Unit Testing", "Safe Refactoring"], "Decouple parsing logic from HTTP calls so tests run offline instantly.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("shell-bash", "Shell / Bash", "Bash", "skill", "shell-bash",
    "Automate file tasks, builds, backups, and log parsing right from the command line.",
    "Students boosting everyday terminal speed.",
    [
      ["Shell Basics", "Navigate, quote safely, and understand exit codes.", [
        ["Core Syntax", ["Variables & Quoting", "Conditionals & Loops", "Functions", "Exit Codes ($?)"], "Write a clean script validating required args before running.", "4–6 hrs"],
      ]],
      ["Streams & Text Tools", "Chain standard Unix utilities fluently.", [
        ["Text Pipelines", ["stdin/stdout/stderr", "Pipes & Redirects", "grep, sed, awk", "xargs & find"], "Extract and count unique error statuses from server logs.", "4–6 hrs"],
      ]],
      ["Safe Automation", "Write scripts that fail loudly instead of silently.", [
        ["Hardening", ["set -euo pipefail", "Cron Scheduling", "Temp Files & Traps", "ShellCheck Linting"], "Lint your backup script cleanly with zero unquoted variable bugs.", "4–5 hrs"],
      ]],
    ]),

  makeRoadmap("design-system", "Design System", "Design System", "skill", "design-system",
    "Build consistent UI tokens, reusable accessible components, and clear documentation.",
    "Frontend & design students unifying large apps.",
    [
      ["Tokens & Foundations", "Encode visual decisions once.", [
        ["Design Tokens", ["Color & Semantic Roles", "Type Scale & Spacing", "Radius & Elevation", "Dark / Light Modes"], "Create a single `tokens.css` driving both dark and light themes.", "5–7 hrs"],
      ]],
      ["Component Library", "Build predictable states once and reuse everywhere.", [
        ["Core Primitives", ["Buttons & Inputs", "Cards, Badges & Tables", "Modals & Drawers", "Empty/Loading/Error"], "Document hover, active, focus, and disabled states for 6 primitives.", "6–8 hrs"],
      ]],
      ["Accessibility & Docs", "Make systems easy for a whole team to follow.", [
        ["Governance", ["Contrast Ratios", "Keyboard Focus", "Usage Guidelines", "Versioning Changes"], "Audit one app replacing hard-coded hex values with semantic tokens.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("r-programming", "R Programming", "R", "skill", "r-programming",
    "Analyze statistics, plots, and reproducible notebooks using R and tidyverse.",
    "Statistics, bio-data, and academic research students.",
    [
      ["R Foundations", "Vectors, data frames, and RStudio/Positron workflows.", [
        ["Core R", ["Vectors & Factors", "Lists & Data Frames", "Functions & Indexing", "Reading CSVs"], "Explore summary stats on a built-in dataset like `mtcars`.", "6–8 hrs"],
      ]],
      ["Tidyverse Wrangling", "Readable pipe-driven data manipulation.", [
        ["dplyr & tidyr", ["filter, select, mutate", "group_by & summarise", "Joins", "pivot_longer / wider"], "Clean a wide survey spreadsheet into tidy long format.", "6–8 hrs"],
      ]],
      ["Visualization & Stats", "Publication-ready charts and honest tests.", [
        ["ggplot2 & Modeling", ["Grammar of Graphics", "Hypothesis Tests", "Linear Models (lm)", "Quarto / RMarkdown"], "Render a clean reproducible HTML analysis report from raw CSV.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("api-design", "API Design", "API Design", "skill", "api-design",
    "Craft predictable, versioned, documented REST and GraphQL API contracts.",
    "Backend and Full-Stack students.",
    [
      ["REST & Naming", "Keep endpoints obvious without guessing.", [
        ["Resource Craft", ["Nouns vs Verbs", "HTTP Methods & Safety", "Status Codes (2xx/4xx/5xx)", "Consistent JSON Shapes"], "Design 8 clean endpoints for a campus events booking backend.", "4–6 hrs"],
      ]],
      ["Pagination, Errors & Versioning", "Handle growth without breaking older clients.", [
        ["Reliability", ["Cursor vs Offset Paging", "Filtering & Sorting", "Idempotency Keys", "Additive Versioning"], "Write uniform JSON error payloads including safe hints.", "4–6 hrs"],
      ]],
      ["Specs & Security", "Document and defend every input.", [
        ["Contracts", ["OpenAPI / Swagger", "Rate Limits & Headers", "Auth Scopes", "Input Caps"], "Publish an OpenAPI YAML matching every route and error schema.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("django", "Django", "Django", "skill", "django",
    "Ship full-featured Python web apps rapidly with ORM, admin, auth, and templates/APIs.",
    "Python students building database-driven web products.",
    [
      ["Core MTV & Models", "Structure apps around models, views, and templates.", [
        ["Django Basics", ["Projects vs Apps", "ORM Models & Migrations", "Django Admin", "URL Routing"], "Create a student club catalog with migrations and admin panel.", "8–10 hrs"],
      ]],
      ["Auth, Forms & Security", "Use Django's built-in protections properly.", [
        ["Safety & Views", ["Class/Function Views", "Forms & Validation", "Auth & Permissions", "CSRF & XSS Safety"], "Build user-scoped create/edit pages blocking unauthorized edits.", "6–8 hrs"],
      ]],
      ["APIs & Deployment", "Expose JSON APIs and ship cleanly.", [
        ["DRF & Ops", ["Django REST Framework", "select_related (No N+1)", "Automated Tests", "Gunicorn + Docker"], "Add tested API routes and fix any N+1 queries cleanly.", "8–10 hrs"],
      ]],
    ]),

  makeRoadmap("angular", "Angular", "Angular", "skill", "angular",
    "Build structured TypeScript enterprise web apps with Angular components, RxJS, and DI.",
    "Frontend students exploring opinionated frameworks.",
    [
      ["Components & Templates", "Modern standalone Angular fundamentals.", [
        ["Core UI", ["Standalone Components", "Signals & State", "Control Flow (@if/@for)", "Reactive Forms"], "Build a typed searchable student directory with form validation.", "8–10 hrs"],
      ]],
      ["Services, DI & Routing", "Scale cleanly with dependency injection.", [
        ["App Structure", ["Injectable Services", "Router & Guards", "HttpClient & RxJS", "Interceptors"], "Connect a lazy-loaded feature route fetching JSON with error handling.", "8–10 hrs"],
      ]],
      ["Testing & Perf", "Keep large apps fast and maintainable.", [
        ["Quality", ["OnPush / Signals Perf", "Unit Testing", "Accessibility", "Production Builds"], "Run a clean build and check bundle budget warnings.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("laravel", "Laravel", "Laravel", "skill", "laravel",
    "Create expressive PHP web apps using Eloquent ORM, routing, queues, and Blade/APIs.",
    "PHP developers building full-stack products quickly.",
    [
      ["Core MVC", "Clean routes, controllers, and Blade views.", [
        ["Foundations", ["Routing & Controllers", "Blade Components", "Validation Requests", "Config & `.env`"], "Build a validated feedback board using reusable Blade components.", "8–10 hrs"],
      ]],
      ["Eloquent & Auth", "Relational models with effortless migrations.", [
        ["Data & Security", ["Migrations & Seeders", "Relationships & Eager Load", "Policies & Gates", "Auth Starter"], "Add ownership authorization and eliminate N+1 relationship queries.", "8–10 hrs"],
      ]],
      ["Queues, APIs & Testing", "Grow cleanly into modern APIs.", [
        ["Ecosystem", ["API Resources", "Background Queues", "Pest/PHPUnit Tests", "Caching"], "Write feature tests covering auth, validation, and happy paths.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("nextjs", "Next.js", "Next.js", "skill", "nextjs",
    "Build full-stack React applications with server rendering, routing, and API endpoints.",
    "React developers moving to production SSR/static apps.",
    [
      ["App Router & Rendering", "Separate Server Components from Client interactivity.", [
        ["Core Concepts", ["File-Based Routing", "Layouts & Loading UI", "Server vs Client Components", "Dynamic Routes"], "Create a blog/notes app with shared layout and nested routes.", "6–8 hrs"],
      ]],
      ["Data & Caching", "Understand static, dynamic, and revalidated fetches.", [
        ["Fetching & APIs", ["SSR, SSG & ISR", "Route Handlers", "Server Actions Safely", "Input Validation"], "Build a validated form action storing data safely on the server.", "8–10 hrs"],
      ]],
      ["SEO & Performance", "Ship snappy, discoverable pages.", [
        ["Production", ["Metadata & Sitemaps", "next/image & Fonts", "Error Boundaries", "Env Variable Safety"], "Verify zero server secrets leak through `NEXT_PUBLIC_` prefixes.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("react-native", "React Native", "React Native", "skill", "react-native",
    "Build cross-platform Android and iOS mobile apps using React and JavaScript/TypeScript.",
    "Web developers stepping into mobile.",
    [
      ["Mobile UI Primitives", "Think in Flexbox, touch targets, and safe areas.", [
        ["Core Components", ["View, Text, Pressable", "FlatList Virtualization", "Safe Areas & Keyboard", "Expo Setup"], "Build a smooth scrollable checklist respecting notch/keyboard.", "8–10 hrs"],
      ]],
      ["Navigation & Data", "Multi-screen flows with offline persistence.", [
        ["App Architecture", ["Expo Router / Stack", "AsyncStorage / SQLite", "Fetch & Offline States", "Permissions"], "Cache API items locally and display a clean offline banner.", "8–10 hrs"],
      ]],
      ["Polish & Release", "Test on real budget Android phones too.", [
        ["Shipping", ["Animations & Haptics", "Dark Mode", "EAS Builds", "Performance Profiling"], "Profile list scroll speed and test cold-start behavior on device.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("flutter", "Flutter", "Flutter", "skill", "flutter",
    "Craft fast cross-platform mobile, web, and desktop apps using Dart and Flutter widgets.",
    "Students shipping Android + iOS prototypes quickly.",
    [
      ["Dart Basics", "Null-safe typed modern language.", [
        ["Core Dart", ["Types & Null Safety", "Collections & Records", "Classes & Mixins", "Futures & Streams"], "Write unit-tested Dart JSON model classes (`fromJson`/`toJson`).", "6–8 hrs"],
      ]],
      ["Widgets & Layouts", "Compose responsive interfaces cleanly.", [
        ["Flutter UI", ["Stateless vs Stateful", "Row/Column/LayoutBuilder", "Material 3 & Themes", "Navigation (go_router)"], "Build a responsive notes app adapting smoothly from phone to tablet.", "10–12 hrs"],
      ]],
      ["State, Data & Testing", "Separate logic cleanly from UI widgets.", [
        ["Architecture", ["ChangeNotifier / Riverpod", "HTTP & Local Storage", "Widget Tests", "Accessibility Labels"], "Write widget tests validating add, filter, and empty-state rendering.", "8–10 hrs"],
      ]],
    ]),

  makeRoadmap("kotlin", "Kotlin", "Kotlin", "skill", "kotlin",
    "Write concise, null-safe JVM and Android software with coroutines and functional idioms.",
    "Android & JVM backend students.",
    [
      ["Core Language", "Eliminate NullPointerExceptions by design.", [
        ["Foundations", ["val vs var & Null Safety", "Data & Sealed Classes", "Extension Functions", "Collections API"], "Refactor a verbose Java-style helper into idiomatic Kotlin.", "6–8 hrs"],
      ]],
      ["Coroutines & Structured Concurrency", "Simple readable async code.", [
        ["Async Kotlin", ["suspend Functions", "Coroutine Scopes", "Flow & StateFlow", "Error Cancellation"], "Fetch two endpoints concurrently and combine results safely.", "8–10 hrs"],
      ]],
      ["Ecosystem", "Apply Kotlin on Android or backend.", [
        ["Tooling", ["Gradle (KTS)", "Ktor / Spring / Compose", "Unit Testing", "Java Interop"], "Build a small tested Ktor JSON endpoint or Compose screen.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("terraform", "Terraform", "Terraform", "skill", "terraform",
    "Define cloud infrastructure declaratively as reviewable, version-controlled code.",
    "DevOps and Cloud students automating deployments.",
    [
      ["HCL & Core Flow", "Always inspect `plan` before running `apply`.", [
        ["Basics", ["Providers & Resources", "Variables & Outputs", "init / plan / apply", "destroy Hygiene"], "Author a local-file Terraform config and read the full plan output.", "4–6 hrs"],
      ]],
      ["State & Modules", "Keep teams from stomping on live infrastructure.", [
        ["Team Safety", ["Remote State & Locking", "Reusable Modules", "for_each & Locals", "No Secrets in VCS"], "Split storage + IAM definitions into clean reusable modules.", "6–8 hrs"],
      ]],
      ["CI, Drift & Checks", "Automate validation inside Pull Requests.", [
        ["Production", ["terraform fmt/validate", "Drift Detection", "Policy Checks", "Environment Separation"], "Run `fmt -check` and `validate` automatically on every PR.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("php", "PHP", "PHP", "skill", "php",
    "Build dynamic server-side web apps and APIs powering a huge share of the web.",
    "Web students exploring PHP backends or WordPress.",
    [
      ["Modern PHP 8+", "Forget messy 2008 snippets—use strict types.", [
        ["Foundations", ["strict_types & Type Hints", "Arrays & Functions", "Classes & Namespaces", "Composer Autoload"], "Build a clean OOP CLI script loaded via Composer.", "6–8 hrs"],
      ]],
      ["Web, SQL & Security", "Defend forms and queries properly.", [
        ["Server Basics", ["HTTP & Sessions", "PDO Prepared Statements", "Password Hashing", "htmlspecialchars Output"], "Build a login/notes demo immune to SQLi and XSS.", "8–10 hrs"],
      ]],
      ["Testing & Frameworks", "Graduate smoothly into Laravel or Symfony.", [
        ["Quality", ["PHPUnit / Pest", "Error Logging", "Config via Env Vars", "Routing Patterns"], "Add unit tests around validation and JSON response helpers.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("wordpress", "WordPress", "WordPress", "skill", "wordpress",
    "Build and maintain customizable CMS sites, themes, security hygiene, and performance.",
    "Students launching content or small-business sites.",
    [
      ["Core CMS & Blocks", "Build clean maintainable content structures.", [
        ["Site Setup", ["Pages vs Posts", "Taxonomies & Menus", "Block Editor (Gutenberg)", "Media Sizing"], "Launch a clean accessible college club blog locally.", "4–6 hrs"],
      ]],
      ["Themes & Customization", "Customize cleanly without hacking core files.", [
        ["Development", ["Child Themes", "Custom Post Types", "Hooks (Actions/Filters)", "Minimal Plugins"], "Create a lightweight child theme adjusting typography tokens.", "6–8 hrs"],
      ]],
      ["Security, Backups & Speed", "Keep WordPress sites fast and unhacked.", [
        ["Maintenance", ["Automated Backups", "Updates & Least Privilege", "Page Caching & Images", "SEO Metadata"], "Document a monthly backup-test, update, and speed audit checklist.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("redis", "Redis", "Redis", "skill", "redis",
    "Speed up backends using in-memory key-value caching, TTLs, pub/sub, and rate limits.",
    "Backend and System Design learners.",
    [
      ["Data Structures", "More than just plain string keys.", [
        ["Core Types", ["Strings & Counters", "Hashes & Lists", "Sets & Sorted Sets", "Key Naming & TTL"], "Build a tiny leaderboard using Redis Sorted Sets (`ZADD`).", "4–6 hrs"],
      ]],
      ["Real Backend Patterns", "Cache safely without stale nightmares.", [
        ["Patterns", ["Cache-Aside", "Rate Limiting", "Distributed Locks Basics", "Pub/Sub & Streams"], "Add TTL-backed API caching and a per-IP sliding-window limiter.", "6–8 hrs"],
      ]],
      ["Operations & Trade-offs", "Plan for eviction and restarts honestly.", [
        ["Production", ["Eviction Policies (LRU)", "RDB vs AOF Persistence", "Memory Sizing", "Graceful Cache Miss"], "Verify your app still works cleanly when Redis is temporarily empty.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("mongodb", "MongoDB", "MongoDB", "skill", "mongodb",
    "Model flexible JSON-like documents, indexes, and aggregation pipelines safely.",
    "Full-Stack students comparing SQL vs document databases.",
    [
      ["Document Foundations", "CRUD and query operators cleanly.", [
        ["Core Mongo", ["Documents & Collections", "BSON Types", "Queries & Projections", "Schema Validation"], "Insert and query sample catalog docs with strict schema validators.", "5–7 hrs"],
      ]],
      ["Data Modeling", "Design collections around how your app reads.", [
        ["Modeling Rules", ["Embed vs Reference", "One-to-Many Patterns", "Avoiding Unbounded Arrays", "SQL Comparison"], "Compare normalized SQL tables vs embedded Mongo docs for a blog.", "6–8 hrs"],
      ]],
      ["Indexes & Aggregation", "Keep queries fast under real scale.", [
        ["Performance", ["Compound Indexes", "explain('executionStats')", "Aggregation Pipeline", "Transactions Basics"], "Optimize a slow filtered query using the ESR index rule.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("cloudflare", "Cloudflare", "Cloudflare", "skill", "cloudflare",
    "Use DNS, CDN caching, WAF rules, and edge serverless Workers cleanly.",
    "Web builders speeding up and securing public deployments.",
    [
      ["DNS, TLS & CDN", "Put static assets close to Indian and global users.", [
        ["Edge Basics", ["DNS Records & Proxy", "SSL/TLS Strict Mode", "Cache Rules & TTL", "Bypassing Cache on Private APIs"], "Sketch cache rules keeping static JS cached and `/api/*` fresh.", "4–6 hrs"],
      ]],
      ["Security & WAF", "Block abuse before it wakes your backend server.", [
        ["Protection", ["DDoS Basics", "WAF Custom Rules", "Rate Limiting", "Bot & Header Security"], "Add security header checks and rate-limit rules in a diagram.", "4–6 hrs"],
      ]],
      ["Workers & Storage", "Run tiny low-latency code at the edge.", [
        ["Edge Compute", ["Workers Fetch Handler", "KV / R2 / D1 Basics", "Secrets Binding", "Cost & CPU Limits"], "Sketch an edge redirect/cache proxy protecting an origin API.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("swift-ui", "Swift & SwiftUI", "SwiftUI", "skill", "swift-ui",
    "Build declarative, accessible Apple-platform UIs cleanly in Swift.",
    "Students learning modern iOS/macOS development.",
    [
      ["Layout & Views", "Compose crisp screens with Stacks and modifiers.", [
        ["UI Basics", ["VStack / HStack / ZStack", "Modifiers & Order", "SF Symbols & Colors", "Lists & Grids"], "Build a responsive bookmark card list supporting Dark Mode.", "6–8 hrs"],
      ]],
      ["State & Navigation", "Single source of truth drives every update.", [
        ["Data Flow", ["@State & @Binding", "@Observable Models", "NavigationStack", "Sheets & Forms"], "Wire a searchable list → detail → edit flow cleanly.", "6–8 hrs"],
      ]],
      ["Networking & Accessibility", "Handle offline states and VoiceOver nicely.", [
        ["Polish", ["async/await URLSession", "Codable JSON", "Dynamic Type", "VoiceOver Labels"], "Audit font scaling and clear empty/error views.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("graphql", "GraphQL", "GraphQL", "skill", "graphql",
    "Design strongly typed API schemas where clients ask for exactly the fields they need.",
    "Frontend & Backend students comparing REST vs GraphQL.",
    [
      ["Schemas & Types", "Contract-first strongly typed graph design.", [
        ["Core SDL", ["Object & Input Types", "Queries & Mutations", "Non-Null & Lists", "REST vs GraphQL"], "Model a student courses + assignments schema cleanly.", "4–6 hrs"],
      ]],
      ["Resolvers & Data Loading", "Avoid the infamous nested N+1 database trap.", [
        ["Server Craft", ["Resolvers & Context", "DataLoader Batching", "Pagination (Connections)", "Error Formatting"], "Batch nested lookups with DataLoader cutting 50 SQL calls to 2.", "6–8 hrs"],
      ]],
      ["Security & Performance", "Stop giant malicious nested queries.", [
        ["Hardening", ["Depth & Complexity Limits", "Auth in Resolvers", "Persisted Queries", "Caching Trade-offs"], "Enforce max query depth and per-field permission checks.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("vue", "Vue.js", "Vue", "skill", "vue",
    "Build approachable, reactive web interfaces with Vue 3 Composition API and Vite.",
    "Frontend learners exploring lightweight reactive frameworks.",
    [
      ["Single-File Components", "HTML + JS + scoped CSS together cleanly.", [
        ["Vue Core", ["Templates & Directives", "ref, reactive & computed", "Props & Emits", "Forms & v-model"], "Build a reactive searchable bookmark app in Vue 3.", "6–8 hrs"],
      ]],
      ["Routing & State", "Structure multi-view apps cleanly.", [
        ["App Architecture", ["Vue Router", "Pinia Store", "Composables", "Watchers & Lifecycle"], "Extract reusable fetch/loading/error logic into a composable.", "6–8 hrs"],
      ]],
      ["Testing & Polish", "Accessible fast production bundles.", [
        ["Quality", ["Vitest + Test Utils", "Accessibility", "Transitions", "TypeScript Support"], "Write clean tests covering filtering and empty states.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("elasticsearch", "Elasticsearch", "Elasticsearch", "skill", "elasticsearch",
    "Power full-text keyword search, filters, aggregations, and log analytics at scale.",
    "Backend & Data students learning search internals.",
    [
      ["Inverted Indexes & Mappings", "Understand why full-text search beats SQL LIKE.", [
        ["Core Concepts", ["Documents & Indices", "Text Analysis & Tokenizers", "Explicit Mappings", "keyword vs text"], "Design a clean mapping distinguishing exact IDs from searchable prose.", "6–8 hrs"],
      ]],
      ["Queries & Relevance", "Score matches thoughtfully with BM25 and boosts.", [
        ["Search DSL", ["match vs term", "bool (must/filter/should)", "Fuzzy Typos & Highlights", "Aggregations"], "Build a typo-tolerant docs search filtering by category.", "6–8 hrs"],
      ]],
      ["Hybrid & Operations", "Pair keyword BM25 cleanly with vectors and shards.", [
        ["Production", ["Shards & Replicas", "Aliases Zero-Downtime", "Hybrid Search (BM25 + kNN)", "Bulk Indexing"], "Use index aliases so re-indexing never drops live search traffic.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("code-review", "Code Review", "Code Review", "skill", "code-review",
    "Review pull requests for correctness, clarity, edge cases, and team learning.",
    "Every student working on GitHub team repos.",
    [
      ["Authoring Small PRs", "Fast reviews start with thoughtful authors.", [
        ["PR Craft", ["Focused Small Diffs", "Clear Problem/Why", "Manual Test Evidence", "Self-Review First"], "Split a giant multi-feature change into clean sequential PRs.", "3–4 hrs"],
      ]],
      ["Finding High-Signal Bugs", "Spend energy on logic, security, and maintainability.", [
        ["Review Checklist", ["Correctness & Edge Cases", "Security & Secrets", "Data Races & Errors", "Test Coverage"], "Review a branch for missing null checks and exposed keys first.", "3–4 hrs"],
      ]],
      ["Kind Collaborative Tone", "Build a stronger team instead of nitpicking ego.", [
        ["Communication", ["Critique Code Not People", "Label Nits Explicitly", "Suggest Alternatives", "Praise Clarity"], "Practice phrasing 4 review comments kindly and constructively.", "2–3 hrs"],
      ]],
    ]),

  makeRoadmap("ruby", "Ruby", "Ruby", "skill", "ruby",
    "Learn expressive, readable object-oriented scripting with Ruby.",
    "Students exploring Ruby ecosystems or Rails.",
    [
      ["Ruby Core", "Everything is an object with friendly syntax.", [
        ["Foundations", ["Symbols, Hashes & Arrays", "Methods & Defaults", "Blocks, Procs & Lambdas", "Enumerable (map/select)"], "Build a clean CSV summary script using Enumerable chains.", "6–8 hrs"],
      ]],
      ["OOP & Modules", "Mixins keep design clean and reusable.", [
        ["Structure", ["Classes & attr_accessor", "Modules & Mixins", "Exceptions", "Bundler & Gems"], "Organize a small multi-file CLI app with Bundler.", "6–8 hrs"],
      ]],
      ["Testing & Quality", "Write crisp specs reading like plain English.", [
        ["Craft", ["RSpec / Minitest", "RuboCop Linting", "Debugging (debug)", "Idiomatic Style"], "Cover edge cases cleanly with readable RSpec tests.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("ruby-on-rails", "Ruby on Rails", "Rails", "skill", "ruby-on-rails",
    "Ship database-backed web apps rapidly using Rails conventions, ActiveRecord, and tests.",
    "Makers prioritizing shipping speed and convention over configuration.",
    [
      ["MVC & ActiveRecord", "Move fast by following shared conventions.", [
        ["Rails Core", ["RESTful Routes", "Controllers & Views", "Migrations & Validations", "Associations"], "Create a clean Q&A board with validated models and associations.", "8–10 hrs"],
      ]],
      ["Auth, Jobs & Hotwire", "Interactive UIs without giant JS bundles.", [
        ["Full-Stack Craft", ["Auth & Authorization", "ActiveJob Background Work", "Turbo & Stimulus", "N+1 (`includes`)"], "Add live partial updates cleanly with Turbo Frames.", "8–10 hrs"],
      ]],
      ["Testing & Deploy", "Keep shipping safely.", [
        ["Production", ["Model/System Tests", "Credentials Security", "Caching", "Container Deploys"], "Verify auth checks and DB migrations with automated tests.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("scala", "Scala", "Scala", "skill", "scala",
    "Combine functional and object-oriented programming on the JVM—widely used in Apache Spark.",
    "Data Engineering and functional programming learners.",
    [
      ["Scala Essentials", "Immutable data, expressions, and strong typing.", [
        ["Core Syntax", ["val vs var", "Case Classes & Traits", "Pattern Matching", "Option, Either & Try"], "Model a typed parser using sealed traits and pattern matching.", "8–10 hrs"],
      ]],
      ["Functional Collections", "Transform datasets cleanly without mutation.", [
        ["FP Thinking", ["Immutable Collections", "map / flatMap / fold", "For-Comprehensions", "Higher-Order Functions"], "Build an immutable word-frequency pipeline over text files.", "8–10 hrs"],
      ]],
      ["Spark, JVM & Testing", "Apply Scala cleanly to distributed data.", [
        ["Ecosystem", ["sbt Build Tool", "ScalaTest", "Spark DataFrames Intro", "JVM Interop"], "Run a small local Spark aggregation job with unit tests.", "8–10 hrs"],
      ]],
    ]),
];
