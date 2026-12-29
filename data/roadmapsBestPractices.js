import { makeRoadmap } from "./roadmapFactory.js";

/**
 * Best Practices roadmaps (5 complete multi-stage tracks matching roadmap.sh/roadmaps Best Practices).
 * Merged into ROADMAPS inside data/roadmaps.js.
 * All entries ship honestly as `reviewStatus: "draft"` with `lastCheckedDate: null`.
 */
export const BEST_PRACTICE_ROADMAPS = [
  makeRoadmap("aws-best-practices", "AWS Best Practices", "AWS Practices", "best-practice", "aws-best-practices",
    "Core security, cost control, reliability, and operations habits when building on AWS.",
    "Students deploying cloud projects on free tiers who want to avoid leaked keys and surprise bills.",
    [
      ["Identity & Access", "Lock down root accounts and enforce least privilege first.", [
        ["IAM Hygiene", ["MFA on Root Account", "IAM Roles Over Long-Lived Keys", "Separate Dev/Prod Accounts", "Policy Boundaries"], "Audit IAM permissions on a sandbox account removing wildcard policies.", "3–4 hrs"],
      ]],
      ["Network & Encryption", "Keep data private in transit and at rest.", [
        ["Network Isolation", ["Public vs Private Subnets", "Security Groups", "VPC Endpoints", "TLS & KMS Encryption"], "Diagram a web app placing databases strictly inside private subnets.", "3–4 hrs"],
      ]],
      ["Cost & Reliability", "Stop runaway bills and recover gracefully from failures.", [
        ["Cost Optimization", ["Billing Alarms & Budgets", "Right-Sizing Instances", "S3 Lifecycle Rules", "Delete Unused Labs"], "Set a strict budget alert plan and tag every lab resource.", "2–3 hrs"],
        ["Backups & Resilience", ["Automated Backups", "Multi-AZ Failover", "CloudWatch Logs & Alarms", "Restore Drills"], "Write a 1-page disaster recovery checklist for a student API.", "3–4 hrs"],
      ]],
    ]),

  makeRoadmap("api-security-best-practices", "API Security Best Practices", "API Security", "best-practice", "api-security-best-practices",
    "Protect HTTP APIs with proper authentication, validation, rate limits, and secret hygiene.",
    "Backend and AI Engineer students shipping endpoints that face the open internet.",
    [
      ["Auth & Access Control", "Confirm who is calling and exactly what they may touch.", [
        ["Authentication", ["HTTPS Only", "Short-Lived Tokens", "Argon2 / bcrypt Hashing", "OAuth2 / OIDC Flows"], "Audit an auth flow ensuring no plaintext passwords or tokens sit in URLs.", "3–5 hrs"],
        ["Authorization", ["Server-Side Role Checks", "Object-Level Checks (IDOR)", "Least-Privilege Scopes", "Strict CORS Allowlists"], "Add an ownership check blocking User A from reading User B's ID.", "3–4 hrs"],
      ]],
      ["Input & Injection Safety", "Treat every incoming byte as untrusted input.", [
        ["Validation", ["JSON Schema Validation", "Parameterized SQL", "Body Size Limits", "Safe Output Encoding"], "Add schema + max-length checks on every POST endpoint.", "3–4 hrs"],
      ]],
      ["Rate Limits & Secrets", "Stop abuse and keep keys strictly server-side.", [
        ["Defensive Controls", ["Per-IP / User Throttling", "Upstream Timeouts", "Env Vars (Never Git)", "Safe Error Payloads"], "Verify `.env` returns 404 and stack traces never leak in HTTP 500.", "2–3 hrs"],
      ]],
      ["Logging & Audits", "Detect attacks quickly without logging secrets.", [
        ["Security Observability", ["Audit Auth Failures", "Never Log Tokens/Keys", "Dependency Audits", "Key Rotation Drills"], "Review logs confirming Authorization headers are never printed.", "2–3 hrs"],
      ]],
    ]),

  makeRoadmap("backend-performance-best-practices", "Backend Performance", "Backend Perf", "best-practice", "backend-performance-best-practices",
    "Diagnose slow APIs, optimize database queries, cache smartly, and scale cleanly.",
    "Students moving from working local prototypes to responsive multi-user backends.",
    [
      ["Measure First", "Profile real bottlenecks instead of guessing.", [
        ["Profiling & Metrics", ["p50 / p95 / p99 Latency", "Request Tracing", "CPU vs I/O Bounds", "Load Testing Basics"], "Measure p95 latency on a local endpoint under 20 concurrent calls.", "3–4 hrs"],
      ]],
      ["Database Optimization", "Fix slow queries before buying bigger servers.", [
        ["DB Speed", ["Composite Indexes", "Eliminate N+1 Queries", "Connection Pooling", "Cursor Pagination"], "Replace an N+1 loop with one joined SQL query and compare timings.", "4–5 hrs"],
      ]],
      ["Caching Layers", "Serve repeated reads in milliseconds.", [
        ["Smart Caching", ["HTTP Cache-Control / ETag", "Redis Cache-Aside", "TTL & Invalidation", "Never Cache Private User Data"], "Add a 60-second TTL cache to an expensive read-only endpoint.", "3–4 hrs"],
      ]],
      ["Async & Network Efficiency", "Keep threads unblocked and payloads tiny.", [
        ["Throughput", ["Background Queues", "Streaming Responses", "Gzip / Brotli", "Upstream Timeouts"], "Offload a slow export job to an async task returning a job ID.", "3–4 hrs"],
      ]],
    ]),

  makeRoadmap("frontend-performance-best-practices", "Frontend Performance", "Frontend Perf", "best-practice", "frontend-performance-best-practices",
    "Keep web pages fast to load, smooth to scroll, and crisp on mobile connections.",
    "Web developers optimizing Core Web Vitals for real phones on variable networks.",
    [
      ["Core Web Vitals", "Measure what real users actually feel.", [
        ["Loading & Stability", ["LCP (Largest Paint)", "INP (Responsiveness)", "CLS (Layout Shift)", "Lighthouse Audits"], "Audit a student web page and log the top 3 real bottlenecks.", "2–4 hrs"],
      ]],
      ["Assets & Bundles", "Ship fewer bytes over variable mobile data.", [
        ["Byte Budgets", ["WebP / AVIF Sizing", "Lazy Loading Below Fold", "Code Splitting", "Defer Non-Critical JS"], "Reserve image width/height attributes to eliminate CLS jumps.", "3–4 hrs"],
      ]],
      ["Smooth Rendering", "Keep interactions responsive at 60fps.", [
        ["DOM & JS Craft", ["Avoid Layout Thrashing", "Debounce Live Search", "Virtualize Huge Lists", "GPU Transforms"], "Debounce a search box and verify crisp typing across 100+ items.", "2–3 hrs"],
      ]],
      ["Fonts & Caching", "Prevent flash of invisible text and repeat downloads.", [
        ["Network Polish", ["Cache-Control Immutable", "font-display: swap", "Preconnect Critical Hosts", "Trim Third-Party Scripts"], "Compare page transfer KB before and after pruning unused scripts.", "2–3 hrs"],
      ]],
    ]),

  makeRoadmap("code-review-best-practices", "Code Review Best Practices", "Code Review", "best-practice", "code-review-best-practices",
    "Write small, reviewable Pull Requests and give kind, high-signal technical feedback.",
    "Student teams collaborating on GitHub projects, hackathons, and open source.",
    [
      ["Authoring Great PRs", "Make reviewers' jobs fast and obvious.", [
        ["PR Structure", ["Small Focused Diffs", "Clear Problem Summary", "UI Screenshots", "Exact Test Commands"], "Rewrite a vague PR description with context, risk, and verification.", "2–3 hrs"],
      ]],
      ["Pre-Review Hygiene", "Respect teammates' time before requesting review.", [
        ["Author Checklist", ["Self-Review Diff First", "Run Linter & Tests", "Zero Secrets / Debug Logs", "Atomic Commits"], "Add a tiny `.github/pull_request_template.md` checklist.", "2–3 hrs"],
      ]],
      ["High-Signal Reviewing", "Catch real bugs instead of arguing tabs vs spaces.", [
        ["What to Inspect", ["Logic & Edge Cases", "Auth & Input Safety", "Naming & Readability", "Missing Tests"], "Review a branch for logic errors and security before style nits.", "2–3 hrs"],
      ]],
      ["Kind Team Culture", "Grow together with constructive, specific feedback.", [
        ["Communication", ["Critique Code Not People", "Label Nits Clearly", "Ask Clarifying Questions", "Highlight Good Clarity"], "Turn 3 blunt comments into actionable, respectful suggestions.", "2 hrs"],
      ]],
    ]),
];
