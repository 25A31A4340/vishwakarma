import { makeRoadmap } from "./roadmapFactory.js";

/**
 * Role-based roadmaps (Part B — 14 complete multi-stage roadmaps).
 * Every roadmap ships honestly as `reviewStatus: "draft"` with `lastCheckedDate: null`.
 */
export const ROLE_ROADMAPS_B = [
  makeRoadmap("product-design", "Product Design", "Product Design", "role", "product-design",
    "Craft clear end-to-end digital experiences combining UX research, visual UI, and prototyping.",
    "Students who care about layout, typography, flows, and solving real user confusion.",
    [
      ["Design Thinking & Research", "Design from real user behavior instead of guesses.", [
        ["Problem Discovery", ["User Interviews", "Journey Maps", "Information Architecture", "Task Flows"], "Map every step a student takes to register for a college hackathon.", "6–8 hrs"],
      ]],
      ["Visual UI Craft", "Clarity, hierarchy, and restraint beat decoration.", [
        ["Foundations", ["Layout & Grid", "Typography Scale", "Color & Contrast", "Spacing Rhythm"], "Redesign one cluttered form using clean spacing and strong hierarchy.", "8–10 hrs"],
        ["UI States", ["Empty States", "Loading Skeletons", "Error Messages", "Mobile Touch Targets"], "Design empty, loading, error, and success states for one screen.", "4–6 hrs"],
      ]],
      ["Design Systems & Prototyping", "Build reusable systems engineers love implementing.", [
        ["Figma & Components", ["Auto Layout", "Variants & Props", "Color/Type Tokens", "Interactive Prototypes"], "Build a mini component kit (button, input, card, badge, modal).", "8–12 hrs"],
      ]],
      ["Testing & Handoff", "Validate usability early and partner closely with developers.", [
        ["Usability & Accessibility", ["5-User Testing", "WCAG Contrast", "Keyboard Focus", "Dev Handoff Specs"], "Test a prototype with 3 friends and document every hesitation point.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("qa", "QA Engineer", "QA Engineer", "role", "qa",
    "Catch bugs early through structured test planning, automation, API checks, and edge-case thinking.",
    "Detail-oriented students who enjoy breaking assumptions to make software rock-solid.",
    [
      ["Testing Fundamentals", "Understand quality across the whole software lifecycle.", [
        ["Core Concepts", ["QA Mindset", "SDLC & STLC", "Manual Test Cases", "Boundary & Edge Cases"], "Write 15 test cases including invalid/empty/boundary inputs for a form.", "4–6 hrs"],
        ["Bug Reporting", ["Repro Steps", "Expected vs Actual", "Severity vs Priority", "Screenshots & Logs"], "Write a crystal-clear bug report an engineer can fix in 2 minutes.", "3–4 hrs"],
      ]],
      ["Test Strategy & APIs", "Test the layer closest to the logic first.", [
        ["Test Pyramid", ["Unit Tests", "Integration Tests", "API Contract Checks", "Regression Suites"], "Test a REST endpoint's 200, 400, 401, 404, and 429 responses.", "6–8 hrs"],
      ]],
      ["Automation", "Automate repetitive critical journeys reliably.", [
        ["UI & E2E Tools", ["Playwright / Cypress", "Stable Selectors", "Fixtures & Mocks", "Avoiding Flaky Tests"], "Automate login + search + reset smoke checks on a local web app.", "10–12 hrs"],
      ]],
      ["Performance, Security & CI", "Bake checks straight into every Pull Request.", [
        ["Non-Functional & CI", ["Load Testing Basics", "Basic A11y Checks", "XSS/Input Probes", "GitHub Actions CI"], "Wire automated smoke tests to run on every GitHub Pull Request.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("game-developer", "Game Developer", "Game Dev", "role", "game-developer",
    "Build interactive 2D/3D worlds combining gameplay logic, physics, math, rendering, and audio.",
    "Students excited about graphics math, game engines, and interactive experiences.",
    [
      ["Game Design & Languages", "Start small—finish one tiny playable game loop.", [
        ["Core Foundations", ["Game Loop & Delta Time", "C# / C++ / GDScript", "Input & Controls", "State Machines"], "Design a 1-page game loop sketch before opening an engine.", "8–10 hrs"],
      ]],
      ["Engines & 2D Craft", "Master scenes, sprites, collisions, and feel.", [
        ["2D Systems", ["Godot / Unity Basics", "2D Physics & Hitboxes", "UI & HUD", "Save Systems"], "Build a playable 2D dodge/platformer with score and instant restart.", "12–16 hrs"],
      ]],
      ["Math, 3D & Rendering", "Understand vectors, matrices, cameras, and shaders.", [
        ["3D & Graphics", ["Vectors & Dot Products", "Transforms & Quaternions", "Lighting & Shaders", "Animation Trees"], "Create a simple 3D camera controller and basic toon/lit shader.", "12–16 hrs"],
      ]],
      ["Audio, Polish & Profiling", "Turn prototypes into crisp 60fps experiences.", [
        ["Shipping Craft", ["Sound Effects & Mix", "Frame-Time Profiling", "Memory Cleanup", "Playtesting & Export"], "Profile frame drops, tighten controls, and export a playable build.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("ux-design", "UX Design", "UX Design", "role", "ux-design",
    "Understand users deeply and design intuitive, accessible flows backed by real usability feedback.",
    "Students who enjoy empathy, clarity, wireframing, and human-centered problem solving.",
    [
      ["UX Foundations", "Learn how people read, scan, and decide on screens.", [
        ["Human Psychology", ["Mental Models", "Cognitive Load", "Visual Hierarchy", "Gestalt Principles"], "Critique 3 popular Indian apps noting 2 great and 2 confusing flows.", "4–6 hrs"],
      ]],
      ["Research & Synthesis", "Listen without leading the witness.", [
        ["User Research", ["Contextual Interviews", "Surveys Safely", "Affinity Mapping", "Personas & Scenarios"], "Conduct 4 short interviews and group findings into clear pain themes.", "6–8 hrs"],
      ]],
      ["Structure & Wireframing", "Solve navigation and flows before picking colors.", [
        ["IA & Low-Fi Flows", ["Card Sorting", "Sitemaps", "Sketch Wireframes", "Microcopy & Labels"], "Re-organize a cluttered menu into clear plain-language labels.", "6–8 hrs"],
      ]],
      ["Prototyping & Testing", "Verify assumptions cheaply before writing code.", [
        ["Validation & A11y", ["Clickable Prototypes", "Think-Aloud Testing", "WCAG & Keyboard Focus", "Inclusive Design"], "Run a 15-min usability session and document 3 actionable fixes.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("devsecops", "DevSecOps", "DevSecOps", "role", "devsecops",
    "Embed automated security checks directly into CI/CD pipelines, containers, and cloud infra.",
    "Students combining DevOps automation with defensive application security.",
    [
      ["DevOps & Security Core", "Understand both delivery velocity and attack surfaces.", [
        ["Foundations", ["Linux & Containers", "CI/CD Basics", "OWASP Top 10", "Threat Modeling"], "Map trust boundaries on a sample web app + API + DB diagram.", "6–8 hrs"],
      ]],
      ["Shift-Left Pipeline Checks", "Catch leaks and vulnerabilities automatically on PRs.", [
        ["Automated Scanning", ["Secret Scanning", "SAST Static Analysis", "SCA Dependency Audits", "SBOM Generation"], "Add secret scanning and dependency checks to a demo repo CI.", "6–8 hrs"],
      ]],
      ["Container & IaC Hardening", "Ship minimal, non-root, least-privilege infrastructure.", [
        ["Hardening", ["Minimal Base Images", "Non-Root Containers", "Container Image Scans", "Terraform Policy Checks"], "Harden a Dockerfile to run non-root with pinned dependencies.", "6–8 hrs"],
      ]],
      ["Runtime & Response", "Detect anomalies, rotate keys, and recover fast.", [
        ["Runtime Security", ["Runtime Alerts", "Zero-Trust IAM", "Key Rotation Automation", "Incident Playbooks"], "Document an automated rotation checklist for leaked cloud credentials.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("android", "Android Developer", "Android", "role", "android",
    "Create native Android apps using Kotlin, Jetpack Compose, local storage, and REST APIs.",
    "Students building mobile apps for India's huge Android ecosystem.",
    [
      ["Kotlin Language", "Learn concise, null-safe modern JVM coding.", [
        ["Kotlin Essentials", ["Variables & Null Safety", "Functions & Lambdas", "Data Classes & Sealed Types", "Collections & Coroutines"], "Build a small Kotlin quiz app handling null input cleanly.", "10–14 hrs"],
      ]],
      ["Android & Compose UI", "Build clean declarative screens handling phone rotations.", [
        ["Jetpack Compose", ["Composables & State", "Layouts & Lists", "Material 3 & Dark Theme", "Navigation"], "Create a 2-screen notes list + detail UI supporting dark mode.", "12–16 hrs"],
      ]],
      ["Architecture & Data", "Separate UI cleanly from networking and local DB.", [
        ["App Architecture", ["MVVM & StateFlow", "Retrofit / Ktor HTTP", "Room Local Database", "Offline Caching"], "Cache fetched JSON locally in Room so the app works offline.", "10–14 hrs"],
      ]],
      ["Testing, Perf & Release", "Ship crash-free APKs/AABs across budget Android phones.", [
        ["Quality & Play Store", ["Unit & Compose Tests", "Memory & Startup Perf", "Permissions Hygiene", "Signed Release Bundles"], "Profile scroll jank and write tests for your ViewModel logic.", "6–8 hrs"],
      ]],
    ], ["google", "flipkart", "swiggy", "razorpay"]),

  makeRoadmap("bi-analyst", "BI Analyst", "BI Analyst", "role", "bi-analyst",
    "Build reliable dashboards, semantic metrics, and executive reporting with SQL and BI tools.",
    "Students interested in business metrics, visualization, and clean reporting.",
    [
      ["Business & Metrics", "Align definitions before building charts.", [
        ["KPI Foundations", ["Revenue/Margin/Churn", "Grain & Granularity", "Data Quality Audits", "Stakeholder Questions"], "Write a 1-page metric dictionary eliminating ambiguous definitions.", "4–6 hrs"],
      ]],
      ["SQL & Data Modeling", "Shape clean warehouse tables for fast BI tools.", [
        ["Querying & Stars", ["Joins & Window Functions", "Star Schema", "Fact vs Dimension Tables", "Incremental Refreshes"], "Build a clean star schema from messy flat CSV order exports.", "10–12 hrs"],
      ]],
      ["BI Tools & DAX", "Master interactive reporting cleanly.", [
        ["Dashboard Craft", ["Power Query / ETL", "DAX / Calculated Fields", "Row-Level Security", "Drill-Through Views"], "Create an interactive 3-tab executive report with verified totals.", "10–12 hrs"],
      ]],
      ["Storytelling & Governance", "Keep charts truthful, fast, and trusted.", [
        ["Design & Trust", ["Chart Hygiene", "Avoiding Truncated Axes", "Refresh Scheduling", "Documentation"], "Audit a cluttered dashboard and simplify it into 5 key insights.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("postgresql-dba", "PostgreSQL DBA", "PostgreSQL", "role", "postgresql-dba",
    "Administer, tune, index, back up, and secure production PostgreSQL databases.",
    "Backend & Data students going deep into relational database internals.",
    [
      ["Core Architecture & SQL", "Understand processes, memory, and storage pages.", [
        ["Postgres Fundamentals", ["Processes & Buffers", "Tablespaces & Schemas", "Advanced SQL & CTEs", "Data Types (JSONB)"], "Explore `psql` meta-commands and inspect table sizes on sample data.", "8–10 hrs"],
      ]],
      ["Indexing & Query Tuning", "Read query plans instead of adding blind indexes.", [
        ["Performance Internals", ["B-Tree, GIN, GiST", "EXPLAIN ANALYZE", "MVCC & Bloat", "VACUUM & ANALYZE"], "Turn a slow sequential scan into a fast index scan and verify timings.", "8–12 hrs"],
      ]],
      ["Backups, HA & Scaling", "Guarantee you can actually restore data after failure.", [
        ["Reliability", ["pg_dump & pg_restore", "WAL & PITR", "Streaming Replication", "PgBouncer Pooling"], "Practice restoring a full backup onto a fresh database instance.", "8–10 hrs"],
      ]],
      ["Security & Upgrades", "Protect access and upgrade cleanly with minimal downtime.", [
        ["Hardening & Ops", ["Roles & Least Privilege", "Row-Level Security", "TLS & Audit Logs", "Major Version Upgrades"], "Configure role-based read-only vs app-writer permissions cleanly.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("blockchain", "Blockchain Developer", "Blockchain", "role", "blockchain",
    "Understand cryptographic ledgers, smart contracts, security audits, and decentralized tooling.",
    "Students exploring distributed consensus, cryptography, and smart-contract engineering.",
    [
      ["Cryptography & Ledgers", "Learn the math and trust model behind blocks.", [
        ["Core Concepts", ["Hashes & Merkle Trees", "Public-Key Signatures", "Consensus (PoW/PoS)", "P2P Networks"], "Verify a tiny Merkle proof script locally in Python/JS.", "6–8 hrs"],
      ]],
      ["Smart Contracts", "Think carefully—deployed contract code is immutable.", [
        ["Solidity / Rust Basics", ["State, Gas & Storage", "Events & Errors", "Token Standards", "Local Testnets"], "Write and unit-test a minimal contract strictly on a local test network.", "10–14 hrs"],
      ]],
      ["Testing & Security Audits", "Assumptions cost real money—test adversarially.", [
        ["Safety Habits", ["Reentrancy Attacks", "Integer & Rounding", "Access Controls", "Fuzz Testing"], "Write failing exploit tests and patch the vulnerability safely.", "8–10 hrs"],
      ]],
      ["Tooling & Frontends", "Connect apps safely without leaking keys.", [
        ["Integration", ["Wallet Signing Flows", "Indexing Events", "RPC Fallbacks", "Never Storing Seed Phrases"], "Build a read-only event viewer against a local dev node.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("ios", "iOS Developer", "iOS", "role", "ios",
    "Build clean native iOS apps with Swift, SwiftUI, networking, persistence, and accessibility.",
    "Students developing for Apple devices using Swift and Xcode.",
    [
      ["Swift Fundamentals", "Embrace strict type safety and optionals.", [
        ["Core Swift", ["Optionals & Safety", "Structs vs Classes", "Protocols & Generics", "async/await"], "Write unit-tested Swift JSON decoders handling missing fields.", "10–12 hrs"],
      ]],
      ["SwiftUI Interfaces", "Declarative state-driven screens across screen sizes.", [
        ["SwiftUI Craft", ["Views & Layout", "@State / @Observable", "NavigationStack", "Dark Mode & Dynamic Type"], "Build a crisp 2-screen list + detail app adapting to text size.", "10–14 hrs"],
      ]],
      ["Data & Networking", "Fetch reliably and persist cleanly offline.", [
        ["Integration", ["URLSession & Codable", "SwiftData / CoreData", "Keychain Basics", "Error States"], "Save bookmarked items offline and handle airplane mode gracefully.", "8–12 hrs"],
      ]],
      ["Testing & App Store", "Accessibility, profiling, and clean releases.", [
        ["Quality & Polish", ["XCTest / Swift Testing", "Instruments Profiling", "VoiceOver Support", "Privacy Manifests"], "Audit VoiceOver labels and test cold-start memory usage.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("engineering-manager", "Engineering Manager", "Eng Manager", "role", "engineering-manager",
    "Lead engineering teams through clear goals, healthy delivery, coaching, and technical judgment.",
    "Senior developers or student tech leads coordinating multi-person project teams.",
    [
      ["People & Communication", "Trust and psychological safety unlock great engineering.", [
        ["Core Leadership", ["1:1 Conversations", "Direct Kind Feedback", "Active Listening", "Conflict Resolution"], "Run a structured 15-min check-in capturing blockers and wins.", "4–6 hrs"],
      ]],
      ["Execution & Planning", "Ship predictably without burning out the team.", [
        ["Delivery Craft", ["Scoped Milestones", "Clear Ownership", "Managing Dependencies", "Saying No Kindly"], "Break a fuzzy semester capstone into 2-week shippable milestones.", "4–6 hrs"],
      ]],
      ["Technical Health", "Balance features against quality and reliability.", [
        ["Engineering Culture", ["Code Review Standards", "Tech Debt Budgets", "Blameless Postmortems", "On-Call Fairness"], "Run a blameless retro focused on systems fixes, not blame.", "4–6 hrs"],
      ]],
      ["Strategy & Growth", "Align engineering work with user outcomes.", [
        ["Org Alignment", ["Hiring Rubrics", "Onboarding Docs", "Cross-Team RFCs", "Mentoring Juniors"], "Write a crisp onboarding doc helping a new teammate ship Day 1.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("technical-writer", "Technical Writer", "Tech Writer", "role", "technical-writer",
    "Write clear docs, tutorials, API references, and guides that help developers succeed faster.",
    "Students who explain complex technical topics clearly in plain English.",
    [
      ["Writing Foundations", "Empathy and clarity beat fancy vocabulary.", [
        ["Plain Language", ["Audience Awareness", "Scannable Headings", "Active Voice", "Cutting Filler Words"], "Trim a 500-word dense paragraph into 120 crisp readable words.", "4–6 hrs"],
      ]],
      ["Documentation Types", "Separate learning tutorials from lookup references.", [
        ["Diátaxis Framework", ["Tutorials", "How-To Guides", "API References", "Conceptual Explanations"], "Write a 2-minute Quickstart getting beginners to first success fast.", "6–8 hrs"],
      ]],
      ["Docs-as-Code & APIs", "Test every command and version docs alongside code.", [
        ["Engineering Tools", ["Markdown & MDX", "Git & PR Reviews", "OpenAPI Specs", "Diagrams (Mermaid)"], "Verify every snippet in a project README on a fresh environment.", "6–8 hrs"],
      ]],
      ["Maintenance & Quality", "Keep docs honest, searchable, and up to date.", [
        ["Docs Operations", ["Style Guides", "Broken-Link Checks", "Versioned Docs", "Reader Feedback Loops"], "Add an automated link checker and review-date convention to a repo.", "4–6 hrs"],
      ]],
    ]),

  makeRoadmap("server-side-game-developer", "Server-Side Game Dev", "Game Server", "role", "server-side-game-developer",
    "Build low-latency multiplayer backends handling matchmaking, state sync, and anti-cheat.",
    "Backend students fascinated by real-time UDP/WebSocket systems.",
    [
      ["Backend & Networking Core", "Master concurrency, sockets, and packet budgets.", [
        ["Real-Time Protocols", ["TCP vs UDP", "WebSockets", "Serialization (Protobuf)", "Lag & Jitter"], "Benchmark JSON vs compact binary messages for 60Hz updates.", "8–10 hrs"],
      ]],
      ["Multiplayer Architecture", "Never trust the client to decide who won.", [
        ["Sync & Authority", ["Server Authority", "Tick Loops", "Client Prediction", "Lag Compensation"], "Build a 2-player WebSocket room syncing validated positions.", "10–14 hrs"],
      ]],
      ["Matchmaking & Persistence", "Connect players fairly and save progress atomically.", [
        ["Game Services", ["Matchmaking Queues", "Leaderboards (Redis)", "Inventories & DBs", "Region Routing"], "Implement a simple queue pairing 2 waiting players into a match ID.", "8–10 hrs"],
      ]],
      ["Security & Scaling", "Stop cheating, abuse, and regional spikes.", [
        ["Hardening & Ops", ["Input Sanity Checks", "Rate Limits & DDoS", "Dedicated Server Scaling", "Telemetry"], "Add server-side speed caps rejecting teleporting coordinates.", "6–8 hrs"],
      ]],
    ]),

  makeRoadmap("devrel", "Developer Relations", "DevRel", "role", "devrel",
    "Connect product teams with developers through demos, docs, talks, sample apps, and feedback.",
    "Students who enjoy coding, teaching, writing, and public speaking.",
    [
      ["Technical Credibility", "Stay hands-on building real apps with the tool.", [
        ["Builder Craft", ["Sample Starter Repos", "Reproducing Bugs", "Reading Issues", "API Fluency"], "Build a clean, working 5-minute starter repo with great README.", "6–8 hrs"],
      ]],
      ["Content & Teaching", "Help developers solve real pain quickly.", [
        ["Education", ["Crisp Blog Guides", "Short Video Demos", "Live Coding Safety", "Diagrams & Visuals"], "Record a clean 3-minute walkthrough solving one concrete bug.", "6–8 hrs"],
      ]],
      ["Community & Speaking", "Listen generously and build genuine trust.", [
        ["Public Presence", ["Meetups & Workshops", "Talk Storytelling", "Answering Questions Kindly", "Code of Conduct"], "Give a 10-minute lightning talk explaining a favorite concept clearly.", "4–6 hrs"],
      ]],
      ["Product Feedback Loop", "Bring developer friction straight back to engineering.", [
        ["Strategy & Impact", ["DX Audits", "Structured Bug Reports", "Honest Metrics", "Advocating Fixes"], "Walk through onboarding like a beginner and file 5 friction notes.", "4–6 hrs"],
      ]],
    ]),
];
