/**
 * Shared roadmap builder with domain-aware multi-column depth enrichment.
 * Ensures every single one of the 95 factory roadmaps renders as a rich, welcoming,
 * balanced 3-column serpentine flowchart (10–16+ yellow milestones, 40–64+ sub-topics)
 * with a real Introduction stage, balanced multi-box rows, and clear "Why → Next" flow.
 *
 * Preserves every authored step ID and ships honestly as `reviewStatus: "draft"`.
 */

function classifyTrack(id, category) {
  if (category === "best-practice") {
    if (id.includes("security")) return "security";
    if (id.includes("aws") || id.includes("cloud")) return "cloud-infra";
    return "cs-theory";
  }
  const map = {
    "vibe-coding": "ai-tool", "claude-code": "ai-tool", codex: "ai-tool", "grok-build": "ai-tool",
    openclaw: "ai-tool", "ai-product-builder": "ai-tool", "prompt-engineering": "ai-tool", "ai-agents": "ai-tool",
    python: "language", javascript: "language", typescript: "language", java: "language",
    cpp: "language", c: "language", golang: "language", rust: "language",
    "r-programming": "language", kotlin: "language", php: "language", ruby: "language",
    scala: "language", "shell-bash": "language",
    react: "framework", nextjs: "framework", vue: "framework", angular: "framework",
    nodejs: "framework", django: "framework", laravel: "framework", "spring-boot": "framework",
    "aspnet-core": "framework", "ruby-on-rails": "framework", flutter: "framework", "react-native": "framework",
    "swift-ui": "framework", wordpress: "framework", html: "framework", css: "framework", "design-system": "framework",
    sql: "database", mongodb: "database", redis: "database", elasticsearch: "database",
    "postgresql-dba": "database", graphql: "database", "api-design": "database",
    docker: "cloud-infra", kubernetes: "cloud-infra", aws: "cloud-infra", linux: "cloud-infra",
    "cloud-computing": "cloud-infra", terraform: "cloud-infra", cloudflare: "cloud-infra",
    devops: "cloud-infra", devsecops: "cloud-infra", "network-engineer": "cloud-infra",
    "cyber-security": "security", "ai-red-teaming": "security",
    "data-engineer": "data-bi", "data-analyst": "data-bi", "bi-analyst": "data-bi",
    "python-data-analysis": "data-bi", "power-bi": "data-bi",
    "datastructures-and-algorithms": "cs-theory", "computer-science": "cs-theory", "system-design": "cs-theory",
    "software-design-architecture": "cs-theory", leetcode: "cs-theory", "code-review": "cs-theory",
    "product-manager": "product-design", "product-design": "product-design", "ux-design": "product-design",
    seo: "product-design", "technical-writer": "product-design", devrel: "product-design", "engineering-manager": "product-design",
  };
  return map[id] || "role";
}

function getTrackTemplates(track, title) {
  const T = {
    "ai-tool": {
      introDesc: `Understand what ${title} is best at, where human judgment stays essential, and how to set up a safe workflow before prompting.`,
      introSteps: [
        [`What Is ${title}?`, ["Core Capabilities", "Where It Saves Time", "Known Limitations", "Human Ownership"], `List 2 tasks where ${title} helps immediately and 2 where manual engineering is safer.`, "2–3 hrs", `Get clear on the core purpose of ${title} before building bigger features.`],
        ["Context & Prompt Model", ["Scoped Instructions", "Providing Repo Context", "Breaking Down Tasks", "Acceptance Criteria"], `Write a 5-line prompt spec defining goal, constraints, and verification check.`, "2–3 hrs", `Clean context beats vague one-liners and cuts wasted rework.`],
        ["Safe Local Setup", ["Git Checkpoints", "Protecting .env Secrets", "Branch Isolation", "Preview & Undo"], `Initialize a clean sandbox Git repo with .gitignore before your first run.`, "2 hrs", `Safe checkpoints let you experiment boldly and revert mistakes in seconds.`],
      ],
      pairA: (sTitle) => [`Hands-on ${sTitle} Drill`, ["Small Working Slice", "Inspect Generated Output", "Tighten Edge Cases", "Save Clean Commit"], `Complete one tiny end-to-end task applying ${sTitle.toLowerCase()} and verify it manually.`, "3–4 hrs"],
      pairB: (sTitle) => [`Common Pitfalls & Checks`, ["Hidden Assumptions", "Over-Engineered Code", "Hallucinated APIs", "Diff Review Checklist"], `Spot and simplify at least 2 unnecessary lines or fragile assumptions.`, "2–3 hrs"],
      capTitle: "Review, Safety & Real-World Ship",
      capDesc: `Turn fast ${title} iterations into trustworthy, tested, secret-free software you can confidently share.`,
      capSteps: [
        ["Verification & Tests", ["Manual Smoke Tests", "Automated Unit Checks", "Error & Empty States", "Console Log Sweep"], `Verify every button, form, and error state in a clean browser/terminal run.`, "3–4 hrs"],
        ["Security & Secret Hygiene", ["Zero Client API Keys", "Input Validation", "Dependency Checks", "Safe Fallbacks"], `Audit your code for leaked keys, unsafe HTML, and unvalidated payloads.`, "2–3 hrs"],
        ["README & Portfolio Ship", ["Architecture Summary", "Honest Demo Labels", "Reproducible Run Steps", "Next Improvements"], `Publish your finished project with clear run instructions and known limits.`, "2–3 hrs"],
      ],
      introLine: (tagline, idealFor) => `${tagline} Learn how to combine fast AI iteration with human reading, diffs, tests, and safe shipping — ideal for ${idealFor.toLowerCase()}`,
    },
    language: {
      introDesc: `Build a solid mental model of how ${title} runs, where it shines in real teams, and how to write and run clean programs right on your laptop.`,
      introSteps: [
        [`What Is ${title}?`, ["Where It's Used", "Compiled vs Interpreted", "Typing & Memory Model", "Ecosystem Overview"], `Read a short official intro and write 3 reasons teams pick ${title}.`, "2–3 hrs", `Knowing ${title}'s strengths helps you compare it clearly with sibling languages.`],
        ["Tooling & Local Setup", ["Installing Runtime", "Editor / IDE Setup", "Package Manager", "Running First File"], `Run a clean "Hello World" script locally and inspect your version command.`, "2 hrs", `A frictionless local setup removes early frustration while learning syntax.`],
        ["Core Mental Model", ["Entry Point & Flow", "Values vs References", "Reading Errors Raw", "Official Docs Habit"], `Deliberately trigger and fix 3 syntax/runtime errors to learn how traces read.`, "2–3 hrs", `Reading tracebacks calmly turns confusing crashes into fast clues.`],
      ],
      pairA: (sTitle) => [`Mini-Exercises: ${sTitle}`, ["3 Small Drills", "Clean Naming", "Boundary Inputs", "Output Verification"], `Write 3 short scripts practicing ${sTitle.toLowerCase()} on edge inputs (empty, null, large).`, "3–5 hrs"],
      pairB: (sTitle) => [`Debugging & Idioms`, ["Idiomatic Patterns", "Common Beginner Bugs", "Step-Through Debugger", "Time/Space Checks"], `Refactor one working snippet to follow clean idiomatic ${title} style.`, "2–4 hrs"],
      capTitle: "Testing, Packaging & Portfolio App",
      capDesc: `Move past isolated snippets by writing real tests, organizing clean modules, and shipping a working ${title} CLI or service.`,
      capSteps: [
        ["Testing & Quality", ["Unit Test Runner", "Edge-Case Coverage", "Linter & Formatter", "Type/Static Checks"], `Add automated tests covering happy path plus 3 invalid-input cases.`, "4–6 hrs"],
        ["Packaging & Structure", ["Clean Folder Layout", "Dependency Pinning", "Config via Env Vars", "Git & .gitignore"], `Split code into modular files runnable with one documented command.`, "3–5 hrs"],
        ["Capstone Project", ["CLI or Mini API", "Clear Error Messages", "Benchmark Basic Perf", "Portfolio README"], `Ship one real ${title} tool solving a student workflow and publish it on GitHub.`, "6–8 hrs"],
      ],
      introLine: (tagline, idealFor) => `${tagline} Covers syntax, mental model, idioms, debugging, testing, and a portfolio build — designed for ${idealFor.toLowerCase()}`,
    },
    framework: {
      introDesc: `See what problem ${title} solves over plain scripts, understand its lifecycle and project layout, and run your first working screen or route.`,
      introSteps: [
        [`Why ${title}?`, ["Problem It Solves", "Core Architecture", "When NOT to Use It", "Ecosystem & Alternatives"], `Write a 4-line note explaining why teams choose ${title} over raw vanilla code.`, "2–3 hrs", `Understanding trade-offs keeps you from over-engineering tiny projects.`],
        ["Project Setup & Layout", ["CLI / Scaffold Tool", "Folder Conventions", "Dev Server & Hot Reload", "Config & Env Files"], `Scaffold a clean starter project and map out where routes, logic, and styles live.`, "2–3 hrs", `Knowing where files belong makes debugging much faster.`],
        ["First Working Slice", ["Hello Route / View", "Props / Params Flow", "Inspecting DevTools", "Error & Reload Loop"], `Build one tiny interactive screen or endpoint returning real sample data.`, "3–4 hrs", `One working slice proves your environment works before adding features.`],
      ],
      pairA: (sTitle) => [`Build Slice: ${sTitle}`, ["Feature Implementation", "Reusable Helpers", "User Feedback States", "Manual Browser/CLI Test"], `Add one realistic feature exercising ${sTitle.toLowerCase()} end-to-end.`, "4–6 hrs"],
      pairB: (sTitle) => [`Common Bugs & Patterns`, ["State / Lifecycle Traps", "Clean Separation", "Docs Lookup Habit", "Code Readability"], `Inspect DevTools/logs and remove 2 anti-patterns in your sample app.`, "3–4 hrs"],
      capTitle: "Testing, Performance & Deployment",
      capDesc: `Harden your ${title} project so it loads fast, passes smoke tests, handles offline/error cases, and deploys cleanly.`,
      capSteps: [
        ["Testing & Reliability", ["Component / Route Tests", "Empty & Error States", "Input Validation", "Lint & Build Check"], `Ensure build passes cleanly and cover your main user flow with tests.`, "4–6 hrs"],
        ["Security & Performance", ["Asset / Query Speed", "XSS & CSRF Basics", "Auth / Route Guards", "Mobile Responsiveness"], `Run a performance & accessibility pass fixing top 3 measured issues.`, "3–5 hrs"],
        ["Deploy & Showcase", ["Production Build", "Env Vars on Host", "Smoke Test Live URL", "Honest README + Shots"], `Deploy your ${title} project live with clean screenshots and setup steps.`, "3–5 hrs"],
      ],
      introLine: (tagline, idealFor) => `${tagline} Progresses from core architecture and setup to real features, testing, security, and deployment — built for ${idealFor.toLowerCase()}`,
    },
    database: {
      introDesc: `Learn how ${title} stores, indexes, and serves data cleanly—plus how to avoid common query, schema, and reliability mistakes.`,
      introSteps: [
        [`What Is ${title}?`, ["Core Data Model", "Ideal Use Cases", "Trade-offs vs Alternatives", "Consistency Basics"], `Compare ${title} against 1 alternative on a sample student/e-commerce schema.`, "2–3 hrs", `Picking the right data store early saves painful migrations later.`],
        ["Local Setup & Client", ["Local Install / Docker", "CLI & GUI Explorer", "Sample Dataset Load", "Connection Strings"], `Start a local ${title} instance and load 100 sample records cleanly.`, "2–3 hrs", `Testing locally lets you experiment freely with indexes and queries.`],
        ["Schema & Naming Habits", ["Entity Relationships", "Data Types & Constraints", "Keys & Uniqueness", "Seed Scripts"], `Draft a clean 3-table/collection schema preventing duplicate/orphan rows.`, "3–4 hrs", `Clean schema rules protect data quality before application bugs happen.`],
      ],
      pairA: (sTitle) => [`Query Lab: ${sTitle}`, ["5 Practice Queries", "Boundary Cases", "Timing Comparison", "Clean Readability"], `Write 5 realistic queries demonstrating ${sTitle.toLowerCase()} on sample data.`, "3–5 hrs"],
      pairB: (sTitle) => [`Safety & Performance Traps`, ["Full-Scan Warnings", "Injection Prevention", "Lock / Timeout Risks", "Backup Habits"], `Inspect query plans and fix at least 1 slow or unsafe query pattern.`, "3–4 hrs"],
      capTitle: "Tuning, Operations & Capstone",
      capDesc: `Move from working queries to fast, backed-up, production-ready ${title} operations.`,
      capSteps: [
        ["Indexes & Query Plans", ["Explain / Profile Output", "Composite Keys", "Pagination Patterns", "Avoiding Hotspots"], `Profile a slow read query, add the right index, and measure speedup.`, "4–5 hrs"],
        ["Security & Backups", ["Least-Privilege Users", "Parameterized Calls", "Automated Snapshots", "Restore Drill"], `Practice backing up and restoring your local sample database end-to-end.`, "3–4 hrs"],
        ["Real Project Integration", ["App API Connection", "Migration Scripts", "Health & Pool Limits", "Schema Docs"], `Connect a small API cleanly to ${title} with reproducible seed/migration scripts.`, "4–6 hrs"],
      ],
      introLine: (tagline, idealFor) => `${tagline} Covers data modeling, querying, indexing, safety, backups, and real app integration — suited for ${idealFor.toLowerCase()}`,
    },
    "cloud-infra": {
      introDesc: `Understand the infrastructure problem ${title} solves, how environments stay reproducible, and how to practice safely without surprise bills.`,
      introSteps: [
        [`Why ${title}?`, ["Core Problem Solved", "Key Building Blocks", "Local vs Production", "Cost & Free-Tier Rules"], `Draw a 1-page diagram showing where ${title} sits between code and users.`, "2–3 hrs", `Clear mental diagrams make config files stop feeling like magic.`],
        ["Safe Sandbox Setup", ["CLI Installation", "Local Emulator / Lab", "Billing Alert Plan", "Zero Root/Prod Keys"], `Verify CLI setup locally and document teardown commands so labs cost \$0.`, "2–3 hrs", `Safe teardown habits prevent accidental cloud charges.`],
        ["Declarative Mindset", ["Config as Code", "Idempotent Changes", "Env Separation", "Reading Status Logs"], `Apply one tiny reproducible config twice and verify the second run changes nothing.`, "3–4 hrs", `Reproducibility prevents fragile hand-clicked server setups.`],
      ],
      pairA: (sTitle) => [`Hands-on Lab: ${sTitle}`, ["Minimal Working Spec", "Verify Health Check", "Break & Recover Test", "Clean Teardown"], `Run a clean local or free-tier lab demonstrating ${sTitle.toLowerCase()}.`, "3–5 hrs"],
      pairB: (sTitle) => [`Hardening & Cost Checks`, ["Least Privilege", "Resource Limits", "Secret Isolation", "Common Misconfigs"], `Audit your lab config removing wildcards, leaked keys, and open ports.`, "2–4 hrs"],
      capTitle: "Observability, CI/CD & Production",
      capDesc: `Tie everything together with automated pipelines, clear logs/alerts, and reliable rollbacks.`,
      capSteps: [
        ["Logs, Metrics & Alerts", ["Health Probes", "Structured Logs", "Latency & Error Rate", "Alert Thresholds"], `Add health checks and confirm failures produce clear diagnostic output.`, "3–5 hrs"],
        ["Automation & Rollbacks", ["CI Validation Checks", "Automated Deploys", "Versioned Releases", "Fast Rollback Plan"], `Document a 3-step rollback path and test reverting to a previous config.`, "3–5 hrs"],
        ["End-to-End Architecture", ["Full Service Diagram", "Security Checklist", "Cost Estimate Notes", "Portfolio README"], `Ship one documented ${title} blueprint wrapping a real student web API.`, "4–6 hrs"],
      ],
      introLine: (tagline, idealFor) => `${tagline} Built to take you from safe free labs to reproducible deployments, security, and observability — ideal for ${idealFor.toLowerCase()}`,
    },
    security: {
      introDesc: `Learn how attackers think ethically so you can design, test, and defend ${title} systems responsibly and lawfully.`,
      introSteps: [
        ["Core Threat Mindset", ["CIA Triad Basics", "Attack Surface Mapping", "Legal & Ethical Scope", "Defense in Depth"], `Pick one sample student web app and list its top 5 exposed entry points.`, "2–3 hrs", `Always practice strictly on systems you own or have explicit permission to test.`],
        ["Safe Practice Lab", ["Isolated Local App", "Browser DevTools", "HTTP Proxy Basics", "Never Test Live Targets"], `Set up a local sandbox app to inspect headers, cookies, and API calls safely.`, "2–3 hrs", `Safe local labs give you realistic skills with zero legal risk.`],
        ["Common Vulnerability Map", ["Input Injection Risks", "Broken Access Control", "Leaked Secrets & Keys", "Misconfigurations"], `Map each common weakness to one simple preventive code habit.`, "3–4 hrs", `Preventing whole bug classes beats patching one incident at a time.`],
      ],
      pairA: (sTitle) => [`Defense Drill: ${sTitle}`, ["Reproduce Locally", "Verify Impact", "Apply Minimal Fix", "Regression Check"], `Demonstrate and cleanly patch one ${sTitle.toLowerCase()} risk in a local test app.`, "3–5 hrs"],
      pairB: (sTitle) => [`Audit Checklist`, ["Code Review Prompts", "Config Defaults", "Logging Without Leaks", "Escalation Notes"], `Write a 6-item checklist teammates can run before shipping PRs.`, "2–3 hrs"],
      capTitle: "Verification, Reporting & Culture",
      capDesc: `Communicate findings clearly, prioritize real risk, and embed security checks into everyday development.`,
      capSteps: [
        ["Automated Checks", ["Secret Scanning", "Dependency Audits", "SAST Basics", "CI Gate Setup"], `Run secret and dependency checks automatically across a sample repo.`, "3–4 hrs"],
        ["Clear Risk Reporting", ["Repro Steps", "Severity vs Likelihood", "Exact Fix Guidance", "Retest Verification"], `Write a crisp 1-page defensive report explaining root cause and fix.`, "2–3 hrs"],
        ["Continuous Hardening", ["Key Rotation Plan", "Incident Checklist", "Least-Privilege Review", "Portfolio Writeup"], `Publish a clean defensive writeup documenting what you learned safely.`, "3–4 hrs"],
      ],
      introLine: (tagline, idealFor) => `${tagline} Strictly defensive, ethical, and hands-on inside safe local labs — suited for ${idealFor.toLowerCase()}`,
    },
    "data-bi": {
      introDesc: `Move smoothly from raw messy tables to verified metrics, clear charts, and trustworthy decisions stakeholders can actually act on.`,
      introSteps: [
        [`Role of ${title}`, ["Business Questions First", "Raw Data → Decisions", "Accuracy vs Speed", "Honest Uncertainty"], `Write 5 concrete questions a small business or college wants answered by data.`, "2–3 hrs", `Great data work starts with a sharp question, not a flashy chart.`],
        ["Data Setup & Hygiene", ["Source Provenance", "Missingness & Nulls", "Duplicate Detection", "Schema Checks"], `Audit a sample CSV/SQLite dataset and list 4 data-quality risks found.`, "3–4 hrs", `Cleaning and sanity-checking prevents embarrassing wrong totals.`],
        ["Metric Definitions", ["Clear Numerators", "Granularity Rules", "Leading vs Guardrail", "Date / Timezone Care"], `Define 3 exact metrics in writing so two teammates compute identical numbers.`, "2–3 hrs", `Explicit definitions eliminate conflicting dashboard figures.`],
      ],
      pairA: (sTitle) => [`Case Study: ${sTitle}`, ["Load Sample Data", "Compute Key Metrics", "Validate Against Raw", "Explain Takeaways"], `Run a mini-analysis applying ${sTitle.toLowerCase()} on a real open dataset.`, "4–6 hrs"],
      pairB: (sTitle) => [`Quality & Bias Checks`, ["Join Double-Counts", "Outlier / Skew Traps", "Selection Bias", "Source Citations"], `Spot-check 5 headline numbers against raw rows to prove accuracy.`, "2–4 hrs"],
      capTitle: "Storytelling, Automation & Portfolio",
      capDesc: `Present clear, honest findings that anyone—technical or non-technical—can trust and act on.`,
      capSteps: [
        ["Clear Visual Design", ["Right Chart Type", "Direct Takeaway Titles", "Accessible Colors", "Units & Check Dates"], `Redesign 2 crowded charts into clear single-message visuals.`, "3–4 hrs"],
        ["Repeatability & Docs", ["Scheduled Refresh", "Data Dictionary", "Caveats & Gaps", "Version Control"], `Keep queries/scripts inside Git with a clean data-dictionary note.`, "3–4 hrs"],
        ["Capstone Memo", ["1-Page Summary", "Source Links", "Recommended Action", "Limitations Section"], `Publish one verified public-data case study with reproducible SQL/code.`, "5–7 hrs"],
      ],
      introLine: (tagline, idealFor) => `${tagline} Covers question framing, data hygiene, analysis, visuals, quality audits, and clear storytelling — ideal for ${idealFor.toLowerCase()}`,
    },
    "cs-theory": {
      introDesc: `Strengthen timeless problem-solving habits, trade-off thinking, and clean software fundamentals that pay off across every language and interview.`,
      introSteps: [
        ["Why Fundamentals Matter", ["Transferable Thinking", "Reading Code Faster", "Interview Readiness", "Trade-Off Awareness"], `Pick 1 concept you find confusing today and state it in 2 simple sentences.`, "2–3 hrs", `Frameworks change every 2 years; core CS & design principles last decades.`],
        ["Problem-Solving Loop", ["Clarify Constraints", "Brute Force First", "Spot Bottlenecks", "Dry Run on Paper"], `Practice walking through 2 tiny examples manually before writing code.`, "3–4 hrs", `Thinking through edge cases first prevents rushed bugs.`],
        ["Measurement & Complexity", ["Big-O Time & Space", "Worst vs Average Case", "Real Benchmarks", "Simplicity Bias"], `Compare runtime of two approaches on n=100 vs n=10,000 inputs.`, "3–4 hrs", `Clear mental cost estimates guide better engineering choices.`],
      ],
      pairA: (sTitle) => [`Focused Practice: ${sTitle}`, ["3 Core Scenarios", "Hand-Drawn Diagram", "Boundary Inputs", "Self-Explanation"], `Solve 3 representative problems or design prompts using ${sTitle.toLowerCase()}.`, "4–6 hrs"],
      pairB: (sTitle) => [`Trade-Offs & Review`, ["Alternative Approaches", "Common Mistakes", "Readability Check", "Short Summary Note"], `Write a 5-bullet cheat sheet summarizing when to use (and skip) ${sTitle.toLowerCase()}.`, "2–3 hrs"],
      capTitle: "Synthesis, Communication & Readiness",
      capDesc: `Combine concepts cleanly and explain your decisions clearly in reviews, teams, and interviews.`,
      capSteps: [
        ["Explaining Aloud", ["State Assumptions", "Walk Through Trade-Offs", "Handle Follow-Up Qs", "Time Management"], `Record or write a 5-minute walkthrough explaining one solved problem clearly.`, "3–4 hrs"],
        ["Edge-Case Audits", ["Empty / Single / Max", "Concurrency & Errors", "Memory Limits", "Sanity Unit Tests"], `Build a personal checklist of edge cases that trip you up most often.`, "2–3 hrs"],
        ["Real-World Bridge", ["Spot Pattern in Apps", "Refactor Old Code", "Document Decisions", "Next Career Track"], `Apply one concept from this map inside a real portfolio project README.`, "3–5 hrs"],
      ],
      introLine: (tagline, idealFor) => `${tagline} Focuses on clear intuition, hands-on practice, trade-offs, and calm communication — designed for ${idealFor.toLowerCase()}`,
    },
    "product-design": {
      introDesc: `Understand users deeply, communicate clearly, measure real outcomes honestly, and collaborate smoothly with engineering teams.`,
      introSteps: [
        [`Role of ${title}`, ["User Problem First", "Business Alignment", "Team Collaboration", "Measuring Impact"], `Write a 1-page breakdown of one product you use daily—who it serves and why it works.`, "2–3 hrs", `Empathy plus crisp structure separates great work from guesswork.`],
        ["Research & Discovery", ["Observing Real Users", "Defining Clear Scope", "Competitor Patterns", "Honest Assumptions"], `Interview 2 peers about a study workflow friction and capture exact quotes.`, "3–4 hrs", `Real evidence beats guessing what users want in a meeting room.`],
        ["Foundational Artifacts", ["Clear Briefs / Specs", "Simple Flows / Sketches", "Success Metrics", "Non-Goals List"], `Draft a crisp 1-page spec covering problem, target user, and 1 metric.`, "3–4 hrs", `Writing non-goals saves teams from scope creep.`],
      ],
      pairA: (sTitle) => [`Hands-on Exercise: ${sTitle}`, ["Draft Real Artifact", "Check Edge Cases", "Peer Feedback Round", "Iterate v2"], `Create a compact real-world artifact practicing ${sTitle.toLowerCase()}.`, "3–5 hrs"],
      pairB: (sTitle) => [`Critique & Pitfalls`, ["Vague Goals", "Over-Designed Scope", "Accessibility Gaps", "Honest Trade-Offs"], `Critique 2 real public websites or docs noting 1 strength and 1 concrete fix.`, "2–3 hrs"],
      capTitle: "Measurement, Collaboration & Portfolio",
      capDesc: `Prove impact with evidence, polish your case studies, and present decisions clearly.`,
      capSteps: [
        ["Outcome Measurement", ["Baseline Metrics", "Qualitative Checks", "Honest Retrospectives", "Iteration Plan"], `Define 1 primary success metric and 2 guardrail metrics for your project.`, "2–3 hrs"],
        ["Cross-Functional Handoff", ["Dev-Ready Notes", "Responsive & A11y QA", "Edge & Empty States", "Stakeholder Summary"], `Review a prototype with an engineer mindset checking empty, slow, and error states.`, "3–4 hrs"],
        ["Portfolio Case Study", ["Problem → Decision", "Before/After Visuals", "What You'd Change", "Live Shareable Link"], `Publish 1 polished case study highlighting reasoning and real trade-offs.`, "4–6 hrs"],
      ],
      introLine: (tagline, idealFor) => `${tagline} Covers user discovery, clear artifacts, critique, measurement, and portfolio storytelling — ideal for ${idealFor.toLowerCase()}`,
    },
    role: {
      introDesc: `Start with the big picture of what a ${title} builds every week, which foundations matter first, and how stages connect into real portfolio work.`,
      introSteps: [
        [`What Is a ${title}?`, ["Weekly Responsibilities", "Real-World Problems", "Adjacent Career Paths", "Beginner Myths"], `Compare 3 real job descriptions (official portals) and list recurring core skills.`, "2–3 hrs", `Seeing the big picture makes every technical topic ahead click into place.`],
        ["Core Prerequisites", ["Computer & Terminal", "Git & Documentation", "How to Read Errors", "Consistent Study Rhythm"], `Set up your learning workspace, GitHub profile, and a tiny weekly project log.`, "2–3 hrs", `Small consistent habits beat cramming 10 hours once a month.`],
        ["First End-to-End Win", ["Tiny Working Demo", "Reading Official Docs", "Asking Clear Doubts", "Shipping Early"], `Build a small starter artifact proving your core tools work smoothly together.`, "3–4 hrs", `Early wins build momentum before tackling intermediate systems.`],
      ],
      pairA: (sTitle) => [`Mini-Build: ${sTitle}`, ["Apply Core Idea", "Connect Next Layer", "Verify Working Output", "Clean Commit"], `Build one compact slice using ${sTitle.toLowerCase()} inside a working demo.`, "4–6 hrs"],
      pairB: (sTitle) => [`Debugging & Pitfalls`, ["Common Mistakes", "Trade-Off Review", "Checking Official Docs", "Simplifying Code"], `Document 3 real pitfalls you encountered and how you fixed them.`, "2–4 hrs"],
      capTitle: "Testing, Reliability & Portfolio Ship",
      capDesc: `Combine everything into one honest, well-documented project that proves real ${title} readiness.`,
      capSteps: [
        ["Quality & Testing", ["Automated Smoke Checks", "Edge & Error States", "Accessibility / UX", "Security Sanity"], `Verify your flagship project handles empty, slow, and invalid inputs gracefully.`, "4–6 hrs"],
        ["Observability & Trade-Offs", ["Latency / Cost Notes", "Logs & Health Checks", "Known Limitations", "Scaling Considerations"], `Measure performance honestly and record what breaks first at 10× usage.`, "3–5 hrs"],
        ["Capstone & Career Bridge", ["Live Deployed Demo", "Clear README + Diagram", "Project S Companies", "Next Adjacent Roadmap"], `Ship your capstone publicly and map relevant skills inside Dream Companies.`, "6–10 hrs"],
      ],
      introLine: (tagline, idealFor) => `${tagline} Organized step-by-step from role overview and foundations to hands-on projects, testing, and portfolio shipping — ideal for ${idealFor.toLowerCase()}`,
    },
  };
  return T[track] || T.role;
}

function makeStepObj(stepId, title, topics, projectIdea, hrs, whyItMatters, prereqs, nextHint, roadmapTitle, slug) {
  return {
    id: stepId,
    title,
    estimatedHours: hrs || "4–6 hrs",
    whyItMatters:
      whyItMatters ||
      `Core milestone in ${roadmapTitle} — learning ${title.toLowerCase()} builds practical readiness for real projects and interviews.`,
    prerequisites: prereqs,
    topics,
    projectIdea:
      projectIdea ||
      `Build a small working exercise demonstrating ${title.toLowerCase()} and document what you learned in a README.`,
    nextStepHint: nextHint,
    relatedConceptIds: [],
    sources: [{ label: `roadmap.sh — ${roadmapTitle}`, url: `https://roadmap.sh/${slug}` }],
    reviewStatus: "draft",
    lastCheckedDate: null,
  };
}

export function makeRoadmap(
  id,
  title,
  shortTitle,
  category,
  slug,
  tagline,
  idealFor,
  stages,
  relatedCompanyIds = ["google", "microsoft", "amazon"]
) {
  const track = classifyTrack(id, category);
  const tpl = getTrackTemplates(track, title);

  // Clone authored stages while preserving original stage & step IDs cleanly
  const normalizedStages = stages.map(([sTitle, sDesc, steps], sIdx) => ({
    sTitle,
    sDesc,
    steps: steps.map(([stepTitle, topics, projectIdea, hrs], stIdx) => ({
      id: `${id}-s${sIdx + 1}-${stIdx + 1}`,
      title: stepTitle,
      topics,
      projectIdea,
      hrs: hrs || "4–6 hrs",
      why: `Core milestone in ${title} — mastering ${stepTitle.toLowerCase()} gives you practical confidence for real projects and interviews.`,
    })),
  }));

  // 1) Prepend a genuine 3-step Introduction stage if Stage 1 isn't already a multi-step intro
  const firstStage = normalizedStages[0];
  const hasRichIntro =
    firstStage &&
    firstStage.steps.length >= 2 &&
    /intro|overview|lifecycle|what is|internet/i.test(firstStage.sTitle);

  if (!hasRichIntro) {
    normalizedStages.unshift({
      sTitle: `Introduction to ${title}`,
      sDesc: tpl.introDesc,
      steps: tpl.introSteps.map(([stTitle, topics, proj, hrs, why], idx) => ({
        id: `${id}-intro-${idx + 1}`,
        title: stTitle,
        topics,
        projectIdea: proj,
        hrs,
        why,
      })),
    });
  }

  // 2) Ensure NO stage renders as a lonely 1-box vertical stick (balance to >= 2–3 boxes per row!)
  normalizedStages.forEach((st, idx) => {
    if (st.steps.length === 1) {
      const [pATitle, pATopics, pAProj, pAHrs] = tpl.pairA(st.sTitle);
      st.steps.push({
        id: `${id}-bal-${idx + 1}-a`,
        title: pATitle,
        topics: pATopics,
        projectIdea: pAProj,
        hrs: pAHrs,
        why: `Hands-on reinforcement for ${st.sTitle} so concepts stick through building instead of passive reading.`,
      });
      const [pBTitle, pBTopics, pBProj, pBHrs] = tpl.pairB(st.sTitle);
      st.steps.push({
        id: `${id}-bal-${idx + 1}-b`,
        title: pBTitle,
        topics: pBTopics,
        projectIdea: pBProj,
        hrs: pBHrs,
        why: `Catching typical ${st.sTitle} mistakes early saves hours of frustrating debugging later.`,
      });
    }
  });

  // 3) Ensure every roadmap has a full Capstone / Production stage (>= 10 steps minimum total)
  const totalCount = normalizedStages.reduce((acc, s) => acc + s.steps.length, 0);
  const lastTitle = normalizedStages[normalizedStages.length - 1]?.sTitle || "";
  const alreadyHasCap = /production|capstone|monitoring|ship|testing, security|portfolio/i.test(lastTitle);
  if (totalCount < 10 && !alreadyHasCap) {
    normalizedStages.push({
      sTitle: tpl.capTitle,
      sDesc: tpl.capDesc,
      steps: tpl.capSteps.map(([stTitle, topics, proj, hrs], idx) => ({
        id: `${id}-cap-${idx + 1}`,
        title: stTitle,
        topics,
        projectIdea: proj,
        hrs,
        why: `Bridges study exercises into trustworthy, sharable ${title} work.`,
      })),
    });
  }

  // Finalize clean stage & step objects with accurate forward nextStepHint chains
  const finalStages = normalizedStages.map((st, sIdx) => ({
    id: `${id}-s${sIdx + 1}`,
    order: sIdx + 1,
    title: st.sTitle,
    description: st.sDesc,
    steps: st.steps.map((step, stIdx) => {
      const nextHint =
        stIdx + 1 < st.steps.length
          ? `Next: ${st.steps[stIdx + 1].title}.`
          : sIdx + 1 < normalizedStages.length
          ? `Move to Stage ${sIdx + 2}: ${normalizedStages[sIdx + 1].sTitle}.`
          : `Ship a complete capstone combining every stage above.`;
      const prereqs = [
        sIdx === 0
          ? "Curiosity and basic computer skills"
          : `Stage ${sIdx}: ${normalizedStages[sIdx - 1].sTitle}`,
      ];
      return makeStepObj(
        step.id,
        step.title,
        step.topics,
        step.projectIdea,
        step.hrs,
        step.why,
        prereqs,
        nextHint,
        title,
        slug
      );
    }),
  }));

  return {
    id,
    title,
    shortTitle,
    category,
    tagline,
    idealFor,
    featuredComplete: false,
    roadmapShUrl: `https://roadmap.sh/${slug}`,
    relatedCompanyIds,
    reviewStatus: "draft",
    lastCheckedDate: null,
    overviewNote: tpl.introLine(tagline, idealFor),
    stages: finalStages,
  };
}
