import { ROADMAPS } from "../../data/roadmaps.js";
import { COMPANIES } from "../../data/companies.js";
import { store } from "../state/store.js";
import { ICONS, announce, escapeHtml, safeExternalUrl } from "../utils/dom.js";
import { renderTrustBadge } from "../utils/trust.js";
import { renderEmptyState, renderErrorState } from "../components/states.js";

const expandedStages = new Set(["ai-s1", "ml-s1", "ds-s1", "data-engineer-s1", "python-s1", "frontend-s1", "backend-s1"]);

let activeSubTab = "map"; // "map" | "list" | "projects"
let dirFilter = {
  search: "",
  category: "all", // "all" | "role" | "skill" | "best-practice"
};
let outlineFilter = {
  search: "",
  status: "all",
};
let activeConnectorObserver = null;

function statusIcon(status) {
  if (status === "done") return ICONS.check;
  if (status === "learning") return "●";
  if (status === "skip") return "−";
  return "";
}

function statusTitle(status) {
  if (status === "done") return "Done — click to change";
  if (status === "learning") return "Learning — click to mark Done";
  if (status === "skip") return "Skipped — click to reset";
  return "Todo — click to mark Learning";
}

const CURATED_PREREQS = {
  "data-engineer": ["python-data-analysis", "sql"],
  "ai-engineer": ["python", "git-github"],
  "ml-engineer": ["python", "sql"],
  "data-scientist": ["python-data-analysis", "sql"],
  "data-analyst": ["sql", "python-data-analysis"],
  "bi-analyst": ["sql", "power-bi"],
  mlops: ["python", "docker"],
  "inference-engineering": ["python", "ml-engineer"],
  "forward-deployed-engineer": ["python", "api-design"],
  frontend: ["html", "css", "javascript"],
  backend: ["sql", "git-github"],
  "full-stack": ["html", "javascript", "sql"],
  devops: ["linux", "git-github", "docker"],
  devsecops: ["linux", "devops"],
  "cyber-security": ["linux", "network-engineer"],
  "network-engineer": ["linux", "computer-science"],
  "software-architect": ["system-design", "backend"],
  android: ["kotlin", "git-github"],
  ios: ["swift-ui", "git-github"],
  flutter: ["git-github", "api-design"],
  "react-native": ["javascript", "react"],
  react: ["html", "javascript"],
  nextjs: ["react", "typescript"],
  vue: ["html", "javascript"],
  angular: ["typescript", "html"],
  nodejs: ["javascript", "sql"],
  django: ["python", "sql"],
  "spring-boot": ["java", "sql"],
  "postgresql-dba": ["sql", "linux"],
  kubernetes: ["docker", "linux"],
  terraform: ["cloud-computing", "linux"],
  aws: ["linux", "cloud-computing"],
  "aws-best-practices": ["aws", "system-design"],
  "ai-agents": ["python", "prompt-engineering"],
  "prompt-engineering": ["ai-engineer", "python"],
  "python-data-analysis": ["python", "sql"],
  "vibe-coding": ["html", "git-github"],
  "system-design": ["backend", "sql"],
  leetcode: ["datastructures-and-algorithms", "python"],
};

const CURATED_RELATED = {
  "data-engineer": ["data-scientist", "bi-analyst", "data-analyst"],
  "ai-engineer": ["ml-engineer", "ai-agents", "prompt-engineering"],
  "ml-engineer": ["ai-engineer", "data-scientist", "mlops"],
  "data-scientist": ["data-analyst", "data-engineer", "ml-engineer"],
  "data-analyst": ["bi-analyst", "data-scientist", "data-engineer"],
  "bi-analyst": ["data-analyst", "data-engineer", "power-bi"],
  mlops: ["ml-engineer", "devops", "kubernetes"],
  frontend: ["full-stack", "react", "ux-design"],
  backend: ["full-stack", "devops", "system-design"],
  "full-stack": ["frontend", "backend", "devops"],
  devops: ["kubernetes", "aws", "backend"],
  "cyber-security": ["devsecops", "network-engineer", "api-security-best-practices"],
  python: ["python-data-analysis", "django", "ai-engineer"],
  sql: ["data-analyst", "data-engineer", "postgresql-dba"],
  javascript: ["typescript", "react", "nodejs"],
  react: ["nextjs", "frontend", "react-native"],
  docker: ["kubernetes", "devops", "cloud-computing"],
  "vibe-coding": ["ai-product-builder", "prompt-engineering", "frontend"],
};

const CURATED_INTROS = {
  "data-engineer": {
    subLabels: [
      "What is Data Engineering?",
      "Data Eng. vs Data Science",
      "Skills & Responsibilities",
      "Data Engineering Lifecycle",
      "Choosing the Right Technologies",
    ],
    compareText:
      "**Data Engineers** design, build, and maintain the reliable pipelines, warehouses, and lakes that collect, clean, transform, and store raw data at scale. **Data Scientists** and analysts rely on that trusted data to build models, dashboards, and forecasts.\n\nIf a company's analytics team spends 80% of its week fixing broken CSVs, mismatched timestamps, or duplicate rows, it needs a stronger Data Engineering foundation first.",
    comparison: {
      title: "Data Engineer vs Data Scientist (side by side)",
      headers: ["Dimension", "Data Engineer", "Data Scientist"],
      rows: [
        ["Core Goal", "Reliable, clean, fast data pipelines", "Insights, forecasts & ML experiments"],
        ["Daily Work", "ETL/ELT jobs, schemas, orchestration, SLAs", "EDA, stats, feature testing, modeling"],
        ["Main Tools", "SQL, Python, dbt, Airflow, Spark, Cloud", "Python, Pandas, scikit-learn, SQL, BI"],
        ["Deliverable", "Trusted tables & streaming feeds", "Models, A/B tests & decision reports"],
        ["First Project", "Daily API → clean SQLite/Postgres pipeline", "Churn or demand prediction notebook + eval"],
      ],
    },
  },
  "ai-engineer": {
    subLabels: [
      "What is AI Engineering?",
      "AI Engineer vs ML Engineer",
      "Skills & Responsibilities",
      "How Modern AI Systems Work",
      "Choosing the Right Stack",
    ],
    compareText:
      "**AI Engineers** turn foundation models, embeddings, RAG pipelines, and tool-calling agents into reliable user-facing products—focusing on prompts, retrieval quality, latency, evaluation harnesses, cost, and safety guardrails. **ML Engineers** spend more time collecting training datasets, tuning classical/deep models, and optimizing feature pipelines and GPU training runs.\n\nBoth roles overlap heavily, and most student portfolios benefit from understanding both sides.",
    comparison: {
      title: "AI Engineer vs ML Engineer (side by side)",
      headers: ["Dimension", "AI Engineer", "ML Engineer"],
      rows: [
        ["Core Goal", "Ship reliable apps on foundation models", "Train, tune & deploy custom ML models"],
        ["Daily Work", "RAG, tool calling, evals, prompts, APIs", "Feature eng., training, loss curves, MLOps"],
        ["Main Tools", "APIs, vector search, eval suites, FastAPI", "PyTorch, scikit-learn, CUDA, MLflow"],
        ["Key Risk", "Hallucinations, latency, token cost", "Overfitting, data leakage, drift"],
        ["First Project", "Grounded PDF Q&A app with eval table", "Trained classifier API with Docker"],
      ],
    },
  },
  "ml-engineer": {
    subLabels: [
      "What is Machine Learning?",
      "ML Engineer vs Data Scientist",
      "Skills & Responsibilities",
      "The ML Engineering Lifecycle",
      "Choosing Frameworks & Tools",
    ],
    compareText:
      "**Data Scientists** focus primarily on exploring datasets, running statistical experiments, discovering patterns, and answering business questions. **ML Engineers** take promising models and harden them into reproducible training pipelines, low-latency APIs, automated tests, and monitored production services that survive real traffic and data drift.\n\nOn smaller Indian startups, one person often wears **both** hats — starting with notebook experimentation and then wrapping the winning model inside a FastAPI service.",
    comparison: {
      title: "ML Engineer vs Data Scientist (side by side)",
      headers: ["Dimension", "ML Engineer", "Data Scientist"],
      rows: [
        ["Primary Focus", "Production ML systems & reliability", "Analysis, stats, experiments & insights"],
        ["Daily Output", "Pipelines, APIs, model registries, monitors", "Notebooks, dashboards, A/B readouts, models"],
        ["Software Depth", "High (Git, Docker, CI/CD, APIs, latency)", "Medium (Python, SQL, visualization, stats)"],
        ["Math Emphasis", "Optimization, ML theory & evaluation", "Probability, inference, hypothesis testing"],
        ["Common Mistake", "Skipping data cleaning & baseline checks", "Stopping at Jupyter notebook without deploy"],
        ["Good First Project", "Spam/price model served via FastAPI + tests", "Clean EDA + baseline vs ML + error analysis"],
      ],
    },
  },
  "data-scientist": {
    subLabels: [
      "What is Data Science?",
      "Data Science vs Data Analytics",
      "Skills & Responsibilities",
      "The Data Science Workflow",
      "Choosing the Right Tools",
    ],
    compareText:
      "**Data Analysts** explain what already happened using SQL queries, dashboards, cohorts, and KPI tracking. **Data Scientists** combine statistics, controlled experimentation (A/B tests), Python, and machine learning to predict what might happen next and test causal hypotheses under uncertainty.",
    comparison: {
      title: "Data Scientist vs Data Analyst (side by side)",
      headers: ["Dimension", "Data Scientist", "Data Analyst"],
      rows: [
        ["Main Question", "What will happen & why? (Predictive/Causal)", "What happened & where? (Descriptive)"],
        ["Daily Work", "Stats, ML modeling, A/B tests, storytelling", "SQL joins, Excel/BI dashboards, KPI reviews"],
        ["Main Tools", "Python, SQL, scikit-learn, stats, notebooks", "SQL, Excel, Power BI / Tableau, basic Python"],
        ["Key Skill", "Experimental design & handling uncertainty", "Clean slicing, business framing, visuals"],
        ["First Project", "End-to-end churn model with business tradeoff", "Interactive KPI dashboard from messy CSV"],
      ],
    },
  },
};

function labelForLinkedRoadmap(rm) {
  if (!rm) return "";
  if (rm.id === "sql") return "SQL Roadmap";
  if (rm.id === "python-data-analysis") return "Python for Data Analysis";
  if (rm.id === "data-scientist") return "AI & Data Scientist Roadmap";
  if (rm.category === "role") return `${rm.title} Roadmap`;
  return rm.title;
}

function buildRoadmapIntroData(roadmap) {
  const byId = new Map(ROADMAPS.map((r) => [r.id, r]));
  const totalSteps = roadmap.stages.reduce((sum, s) => sum + s.steps.length, 0);
  const allTopics = roadmap.stages.flatMap((s) => s.steps.flatMap((st) => st.topics || []));
  const uniqueTopics = [...new Set(allTopics)];

  const rawPrereqs = CURATED_PREREQS[roadmap.id] || [];
  let prereqs = rawPrereqs.map((id) => byId.get(id)).filter((r) => r && r.id !== roadmap.id);
  if (prereqs.length === 0) {
    const fallbackIds =
      roadmap.category === "role"
        ? ["git-github", "computer-science"]
        : roadmap.category === "best-practice"
        ? ["git-github", "code-review"]
        : ["git-github", "linux"];
    prereqs = fallbackIds.map((id) => byId.get(id)).filter((r) => r && r.id !== roadmap.id).slice(0, 2);
  }

  const rawRelated = CURATED_RELATED[roadmap.id] || [];
  let related = rawRelated.map((id) => byId.get(id)).filter((r) => r && r.id !== roadmap.id);
  if (related.length < 3) {
    const extras = ROADMAPS.filter(
      (r) =>
        r.id !== roadmap.id &&
        r.category === roadmap.category &&
        !related.some((x) => x.id === r.id) &&
        !prereqs.some((x) => x.id === r.id)
    ).slice(0, 3 - related.length);
    related = [...related, ...extras];
  }

  const curated = CURATED_INTROS[roadmap.id];
  const sibling = related[0];
  const short = roadmap.shortTitle || roadmap.title;
  const subLabels = curated?.subLabels || [
    `What is ${short}?`,
    sibling ? `${short} vs ${sibling.shortTitle || sibling.title}` : `Why is ${short} Needed?`,
    roadmap.category === "role" ? "Skills & Responsibilities" : "Core Concepts & Uses",
    `${short} Learning Lifecycle`,
    "Choosing the Right Tools",
  ];

  const stageWalkthrough = roadmap.stages.map(
    (s) => `**Stage ${s.order} — ${s.title}:** ${s.description} (${s.steps.length} milestone${s.steps.length === 1 ? "" : "s"}).`
  );
  const firstStepPrereqs = roadmap.stages[0]?.steps?.[0]?.prerequisites || [];
  const sampleTools = uniqueTopics.slice(0, 10);
  const sampleMilestones = roadmap.stages
    .flatMap((s) => s.steps.map((st) => st.title))
    .slice(0, 6);

  const items = [
    {
      key: "intro",
      pillLabel: "Introduction",
      title: `Introduction to ${roadmap.title}`,
      summary: `${roadmap.overviewNote}\n\nThis complete student-friendly **${roadmap.title}** map organizes **${totalSteps} core milestones across ${roadmap.stages.length} ordered stages**, so you always know *what* to learn first, *why* each stage unlocks the next, and *which* small projects prove your skill. Every guide and Q&A here is free—no paywalls or locked cards.`,
      deepDive:
        `**Why this roadmap exists:** Most students get stuck in "tutorial hell" jumping between random YouTube playlists without seeing how skills connect. This map gives you a clear dependency ladder from Stage 1 (**${roadmap.stages[0]?.title || "Foundations"}**) all the way through Stage ${roadmap.stages.length} (**${roadmap.stages[roadmap.stages.length - 1]?.title || "Production"}**).\n\n` +
        `**How to pace yourself:** Aim to finish one milestone every few days by writing code or tiny notes—not memorizing slides. Keep a single GitHub folder tracking every mini-project along the way.`,
      deepDiveHeading: "How to get the most out of this roadmap",
      keyPoints: [
        `**Who it is for:** ${roadmap.idealFor}`,
        `**Before starting:** ${firstStepPrereqs.join(" • ") || "Basic computer literacy and steady practice habits."}`,
        `**How to read the colors:** Yellow boxes are core milestones; cream boxes are specific sub-topics; solid blue lines show sequence; dotted blue lines branch into related concepts.`,
      ],
      mistakes: [
        "Trying to finish every single cream sub-topic to 100% perfection before building a small project.",
        "Jumping straight to Stage 4–5 buzzword frameworks while skipping Stage 1 fundamentals.",
        "Collecting paid course certificates instead of shipping working GitHub demos with honest READMEs.",
      ],
      practiceSteps: [
        `Read **${subLabels[0]}** and **${subLabels[1]}** using the yellow pills below to lock in the big picture.`,
        `Check the **Pre-requisites** box on the left and fill any weak spot before starting Stage 1.`,
        `Open Stage 1's first yellow box, mark it **Learning**, and finish its tiny starter exercise today.`,
      ],
      example: `Follow one stage at a time instead of jumping straight to advanced tools. Hover any yellow box to mark it **Learning**, **Done**, or **Skip**—your progress stays saved in your browser.`,
      faqs: [
        {
          q: `Why should I follow this ${roadmap.title} roadmap in order?`,
          a: `Each stage builds directly on the previous one. Starting with Stage 1 (${roadmap.stages[0]?.title || "Foundations"}) prevents getting stuck later when projects combine multiple ideas at once.`,
        },
        {
          q: "Do I need to pay for courses or finish every single cream box?",
          a: `No. Every explanation inside Project S is free, and skipping optional topics is normal—hover any box and choose Skip if you already know it or do not need it for your target role.`,
        },
        {
          q: "How do I know I actually learned a stage?",
          a: `Switch to the Projects tab or open any yellow box to read its mini-project idea. Building even one tiny working demo beats passively reading ten tutorials.`,
        },
        {
          q: "How many hours per week should a college student spend on this?",
          a: `Even 4–6 focused hours a week (coding hands-on, not just watching videos) builds real momentum across one semester without hurting exams.`,
        },
      ],
    },
    {
      key: "what-is",
      pillLabel: subLabels[0],
      title: subLabels[0],
      summary: `**${roadmap.title}** is all about this core goal: ${roadmap.tagline}\n\n${roadmap.overviewNote} In real engineering and data teams in India and globally, students who understand *why* ${short} exists make far better design decisions than those who only memorize syntax.`,
      deepDive:
        `**What practitioners actually spend time on:** Beyond typing code, real ${short} work involves framing the problem clearly, checking messy inputs/constraints, building a simple working baseline, testing edge cases, and explaining trade-offs clearly to teammates.\n\n` +
        `**Where you'll encounter it:** College capstones, hackathons, open-source repos, technical interviews, and entry-level roles across product companies, startups, and consulting teams.`,
      keyPoints: [
        `Focus area: **${roadmap.category === "role" ? "Career role track" : roadmap.category === "best-practice" ? "Engineering best practices" : "Core technical skill"}**`,
        `Key milestones covered include: ${sampleMilestones.join(", ")}.`,
        `Best suited for: ${roadmap.idealFor}`,
      ],
      mistakes: [
        `Defining ${short} only by the hottest library name instead of the core problem it solves.`,
        `Skipping small end-to-end tests and assuming code works after one happy-path run.`,
      ],
      practiceSteps: [
        `Write down a 2-sentence explanation of what problem **${short}** solves in your own words.`,
        `Browse the Stage Journey bar below the yellow box to see all ${roadmap.stages.length} stages at a glance.`,
        roadmap.stages[0]?.steps?.[0]?.projectIdea
          ? `Start your first hands-on rep: ${roadmap.stages[0].steps[0].projectIdea}`
          : `Build one tiny weekend experiment using Stage 1 basics.`,
      ],
      example: roadmap.stages[0]?.steps?.[0]?.projectIdea
        ? `First concrete way to experience ${short}: ${roadmap.stages[0].steps[0].projectIdea}`
        : `Pick one small everyday student problem and solve it using the Stage 1 fundamentals of ${roadmap.title}.`,
      faqs: [
        {
          q: `Is ${short} beginner-friendly for college students?`,
          a: `Yes—especially if you start with the Pre-requisites on the left card (${prereqs.map((p) => p.title).join(", ") || "basic programming"}) before jumping into later stages.`,
        },
        {
          q: `How does ${short} connect to real jobs in India?`,
          a: `Product companies, startups, and consulting teams evaluate whether you can explain trade-offs clearly and build working end-to-end projects, not just certificates.`,
        },
        {
          q: `Can I learn ${short} on a normal 8 GB RAM student laptop?`,
          a: `Yes for almost all Stage 1–3 fundamentals using free local tools, VS Code, Git, and free cloud notebooks (Colab/Kaggle) if heavier compute ever shows up later.`,
        },
      ],
    },
    {
      key: "compare",
      pillLabel: subLabels[1],
      title: subLabels[1],
      summary:
        curated?.compareText ||
        (sibling
          ? `Students often ask how **${roadmap.title}** differs from **${sibling.title}** because both share overlapping foundations.\n\n- **${roadmap.title}:** ${roadmap.tagline}\n- **${sibling.title}:** ${sibling.tagline}\n\nThink of them as connected tracks rather than competing choices—once you complete the first 2 stages here, switching or combining skills with ${sibling.title} becomes much easier.`
          : `${roadmap.overviewNote}\n\nUnderstanding *why* ${short} is needed helps you pick it at the right time in your degree instead of chasing every trending buzzword.`),
      deepDive:
        sibling
          ? `**Why teams need both roles/skills:** Real products rarely succeed with one isolated specialty. As companies grow, work splits cleanly between people who own **${short}** depth and people who complement it with **${sibling.shortTitle || sibling.title}**.\n\n**How to choose as a 1st/2nd year student:** Don't stress about locking your career forever. Look at the **Daily Work** row below and pick the track whose day-to-day debugging and projects feel more enjoyable to you.`
          : `Knowing where **${short}** stops—and where adjacent tools take over—saves months of wasted study and lets you speak accurately in technical interviews.`,
      deepDiveHeading: "How to choose with zero confusion",
      comparison:
        curated?.comparison ||
        (sibling
          ? {
              title: `${short} vs ${sibling.shortTitle || sibling.title} (quick comparison)`,
              headers: ["Aspect", short, sibling.shortTitle || sibling.title],
              rows: [
                ["Core Focus", roadmap.tagline, sibling.tagline],
                ["Scope", `${roadmap.stages.length} stages • ${totalSteps} milestones`, `${sibling.stages.length} stages`],
                ["Stage 1 Start", roadmap.stages[0]?.title || "Foundations", sibling.stages[0]?.title || "Foundations"],
                ["Best For", roadmap.idealFor, sibling.idealFor],
              ],
            }
          : null),
      keyPoints: [
        `Core promise of **${short}**: ${roadmap.tagline}`,
        ...(sibling ? [`Closest sibling track to compare: **${sibling.title}** (${sibling.stages.length} stages).`] : []),
        `Related pathways on the left card let you jump directly to adjacent roadmaps whenever you want to broaden your skill set.`,
      ],
      mistakes: [
        `Trying to master **${short}** AND **${sibling?.shortTitle || "two other tracks"}** simultaneously in your first month — pick one main track and keep the other as reference.`,
        "Judging roles purely by viral salary reels instead of the daily engineering work you'll actually enjoy for years.",
        "Thinking a switch is impossible later — the first 2 stages overlap heavily across modern CS/AI roles.",
      ],
      practiceSteps: [
        sibling
          ? `Spend 2 days trying one Stage 1 mini-task from **${short}** and 2 days on **${sibling.shortTitle || sibling.title}**.`
          : `Write down 2 real apps you use daily that rely heavily on **${short}**.`,
        "Pick the one whose bugs and output you enjoy fixing most, then stay focused on it for 4–6 weeks.",
      ],
      example: sibling
        ? `A student deciding between **${short}** and **${sibling.shortTitle || sibling.title}** can spend 3 days building one Stage 1 mini-project from each to discover which daily work feels more exciting.`
        : `Try explaining in two plain sentences what problem ${short} solves that simpler spreadsheets or scripts cannot.`,
      faqs: [
        {
          q: "Can I learn this alongside another roadmap?",
          a: `Focus deeply on one primary roadmap for 4–6 weeks so you finish real projects. Use sibling roadmaps as targeted references when a topic overlaps.`,
        },
        {
          q: "Which one should a complete beginner choose first?",
          a: `Start with whichever Pre-requisite on the left card you feel least confident in—strong fundamentals transfer across every role.`,
        },
        {
          q: "Do companies in India hire freshers directly into this role?",
          a: `Hiring titles vary wildly across startups and MNCs — read the actual job description skills inside **Internships** and **Dream Companies** instead of relying on the job title alone.`,
        },
        {
          q: "Is it okay to pivot after completing 2 stages here?",
          a: `100% yes. Strong fundamentals (Python/programming, Git, SQL, debugging, and project habits) never go to waste.`,
        },
      ],
    },
    {
      key: "skills",
      pillLabel: subLabels[2],
      title: subLabels[2],
      summary: `Strong **${short}** practitioners combine clear fundamentals, hands-on debugging, and readable communication—not just memorizing tool names.\n\nAcross the **${totalSteps} milestones** in this map, you build both core conceptual understanding and practical execution habits you can demonstrate in internships, hackathons, and interviews.`,
      deepDive:
        `**Hard skills vs. Engineering habits:** Tool names get you past keyword filters, yet hiring managers choose students who can reason about edge cases, write clean modular code, debug methodically, and explain *why* they made a design choice.`,
      keyPoints: [
        ...roadmap.stages.slice(0, 4).map((s) => `**${s.title}:** ${s.description}`),
        `Habit that separates top students: testing edge cases, writing honest READMEs, and explaining trade-offs clearly.`,
      ],
      mistakes: [
        "Listing 15 tools on a resume when you only watched one tutorial on each — interviewers always probe the weakest one!",
        "Ignoring Git hygiene, clear READMEs, and error handling in student projects.",
      ],
      practiceSteps: [
        "Pick 3 core Stage 1–2 skills from the bullets above and score yourself honestly (1–5).",
        "Turn your weakest 1–2 skills into this week's practice goal.",
      ],
      example: `When listing **${short}** on your resume, pair each skill with one concrete artifact—e.g. a clean GitHub repo, benchmark table, or architecture note—rather than a list of 15 buzzwords.`,
      faqs: [
        {
          q: `Do I need a powerful laptop or paid cloud plan to build ${short} skills?`,
          a: `Rarely at the start. Most Stage 1–2 fundamentals run comfortably on a normal student laptop using free local tools or browser notebooks.`,
        },
        {
          q: "What skills do interviewers usually test first?",
          a: `Fundamentals from the first two stages, clear problem decomposition, debugging instincts, and honest discussion of one project you personally built.`,
        },
        {
          q: "Are certificates necessary to prove these skills?",
          a: `No. A clean deployed demo or well-documented GitHub repo with your own experiment results carries far more credibility than completion badges.`,
        },
      ],
    },
    {
      key: "lifecycle",
      pillLabel: subLabels[3],
      title: subLabels[3],
      summary: `Here is the exact **end-to-end flow** of this roadmap and why each stage appears in this order—so nothing feels like a random pile of boxes:`,
      deepDive:
        `**How stages connect in real life:** Each stage below unlocks the vocabulary and problem-solving muscle required by the next. Think of it as building a house — foundations first, wiring/plumbing next, then polish and real-user testing.`,
      keyPoints: stageWalkthrough,
      mistakes: [
        "Jumping straight to deployment or advanced AI libraries before finishing a tiny baseline in Stage 1.",
        "Leaving every stage half-complete instead of shipping one checkpoint per stage.",
      ],
      practiceSteps: [
        `Open Stage 1 (**${roadmap.stages[0]?.title || "Basics"}**) and mark completed items **Done** or **Skip** to track progress.`,
        "Build one small artifact at the end of every stage before unlocking the next.",
      ],
      example: `Think of this as a ladder: complete a small checkpoint in **Stage 1 (${roadmap.stages[0]?.title || "Basics"})** before layering on **Stage ${Math.min(2, roadmap.stages.length)} (${roadmap.stages[1]?.title || roadmap.stages[0]?.title})**.`,
      faqs: [
        {
          q: "Why does Stage 1 feel simpler than later stages?",
          a: `Stage 1 removes surprises in later stages by giving you shared vocabulary, mental models, and basic setup before complex tools arrive.`,
        },
        {
          q: "Can I jump ahead if I already know the basics?",
          a: `Yes! Click any pill in the Stage Journey bar directly under the Introduction block to jump right to the stage you need.`,
        },
        {
          q: "What if I forget Stage 1 details when I reach Stage 4?",
          a: `That's completely normal! Professional engineers look up docs daily. Focus on remembering *concepts* and revisit details quickly whenever you need them.`,
        },
      ],
    },
    {
      key: "tools",
      pillLabel: subLabels[4],
      title: subLabels[4],
      summary: `Tools change every year, while underlying concepts last a decade. Instead of trying to learn every framework at once, pick **one reliable default** per layer, build a working project end-to-end, and only swap tools when you hit a real bottleneck.`,
      deepDive:
        `**Rule of thumb for Indian students:** Always start with **free, open-source, widely documented tools** that run smoothly on everyday hardware. Once you build one complete project on your default stack, migrating to any rival tool takes days instead of months.`,
      keyPoints: [
        ...(sampleTools.length > 0
          ? [`Core topics & technologies appearing across this map: ${sampleTools.join(", ")}.`]
          : []),
        `Use official documentation first whenever comparing versions, setup flags, or limits.`,
        `Avoid collecting half-finished tutorials—one finished project with a single clean stack teaches more than five unfinished clones.`,
      ],
      mistakes: [
        "Spending 3 weeks comparing Tool A vs Tool B on Reddit instead of building a small prototype in one afternoon.",
        "Paying for cloud GPUs or SaaS tools when free student tiers or local open-source options work fine.",
      ],
      practiceSteps: [
        "Pick one tool per layer and commit to keeping it unchanged until your mini-project works.",
        "Add a 3-line 'Why I chose this stack' section to your project's README.",
      ],
      example: `Create a short trade-off note for your project README: *"Why I chose Tool A over Tool B for this student demo"*—interviewers love seeing practical reasoning.`,
      faqs: [
        {
          q: "How do I pick between two popular tools in the same stage?",
          a: `Pick the one with stronger free docs, clearer error messages, or wider adoption in your target companies inside Dream Companies—you can always migrate concepts later.`,
        },
        {
          q: "Where can I check external resources if I want more depth?",
          a: `Scroll to the bottom of this roadmap anytime to visit roadmap.sh for the original interactive map or optional paid courses.`,
        },
        {
          q: "Will learning Tool A lock me out of companies using Tool B?",
          a: `Almost never for student/fresher roles. Companies test whether you understand the core concepts (SQL, HTTP, Git, ML evaluation) more than one vendor's button names.`,
        },
      ],
    },
  ];

  return {
    prereqs,
    related,
    subItems: items.slice(1),
    allItems: items,
    statusStepId: `${roadmap.id}-intro-anchor`,
    nextLabel: roadmap.stages[0]?.title || "Learn the Basics",
  };
}

function drawCurvedConnectors(diagramEl) {
  const svg = diagramEl?.querySelector(".rm-svg-links");
  if (!svg) return;
  if (window.innerWidth <= 860) {
    svg.innerHTML = "";
    return;
  }

  const base = diagramEl.getBoundingClientRect();
  if (!base.width || !base.height) return;

  svg.setAttribute("viewBox", `0 0 ${base.width} ${base.height}`);
  svg.setAttribute("width", String(Math.ceil(base.width)));
  svg.setAttribute("height", String(Math.ceil(base.height)));

  const solidPaths = [];
  const dottedPaths = [];
  const mid = (r) => ({
    cx: r.left - base.left + r.width / 2,
    cy: r.top - base.top + r.height / 2,
    left: r.left - base.left,
    right: r.right - base.left,
    top: r.top - base.top,
    bottom: r.bottom - base.top,
  });

  // 0) Iconic roadmap.sh sweeping dotted-blue Bezier fan: yellow "Introduction" -> 5 right-side cream boxes
  const anchorIntro = diagramEl.querySelector(".rm-anchor-intro-btn");
  const anchorSubs = Array.from(diagramEl.querySelectorAll(".rm-anchor-sub-btn"));
  if (anchorIntro && anchorSubs.length > 0) {
    const src = mid(anchorIntro.getBoundingClientRect());
    const x1 = src.right;
    const y1 = src.cy;
    anchorSubs.forEach((subBtn) => {
      const dst = mid(subBtn.getBoundingClientRect());
      const x2 = dst.left;
      const y2 = dst.cy;
      const dx = Math.max(24, x2 - x1);
      const c1x = x1 + dx * 0.44;
      const c2x = x2 - dx * 0.36;
      dottedPaths.push(
        `<path class="rm-link-dotted" d="M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${y1.toFixed(1)}, ${c2x.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}" />`
      );
    });
  }

  // Connect anchor "next label" smoothly down into Stage Journey strip
  const anchorNext = diagramEl.querySelector(".rm-anchor-next-label");
  const journey = diagramEl.querySelector(".rm-journey-strip");
  const stages = Array.from(diagramEl.querySelectorAll(".rm-stage-band"));

  if (anchorNext && journey) {
    const an = mid(anchorNext.getBoundingClientRect());
    const jr = mid(journey.getBoundingClientRect());
    solidPaths.push(
      `<path class="rm-link-solid" d="M ${an.cx.toFixed(1)} ${an.bottom.toFixed(1)} L ${an.cx.toFixed(1)} ${jr.top.toFixed(1)}" />`
    );
  }

  // Connect Journey strip cleanly down into Stage 1 heading
  if (journey && stages[0]) {
    const s = mid(journey.getBoundingClientRect());
    const h = stages[0].querySelector(".rm-stage-inline-head");
    if (h) {
      const hr = mid(h.getBoundingClientRect());
      solidPaths.push(`<path class="rm-link-solid" d="M ${s.cx.toFixed(1)} ${s.bottom.toFixed(1)} L ${s.cx.toFixed(1)} ${hr.top.toFixed(1)}" />`);
    }
  }

  stages.forEach((stageEl, stageIdx) => {
    const stageNodes = Array.from(stageEl.querySelectorAll(".rm-yellow-box")).sort(
      (a, b) => Number(a.dataset.stageOrder || 0) - Number(b.dataset.stageOrder || 0)
    );
    const head = stageEl.querySelector(".rm-stage-inline-head");

    // Stage heading drop line -> first node of stage
    if (head && stageNodes[0]) {
      const h = mid(head.getBoundingClientRect());
      const f = mid(stageNodes[0].getBoundingClientRect());
      const dropY = h.bottom + 14;
      solidPaths.push(
        `<path class="rm-link-solid" d="M ${h.cx.toFixed(1)} ${h.bottom.toFixed(1)} L ${h.cx.toFixed(1)} ${dropY.toFixed(1)} L ${f.cx.toFixed(1)} ${dropY.toFixed(1)} L ${f.cx.toFixed(1)} ${f.top.toFixed(1)}" />`
      );
    }

    // Sequential connections across yellow nodes within this stage
    for (let i = 0; i < stageNodes.length - 1; i++) {
      const aEl = stageNodes[i];
      const bEl = stageNodes[i + 1];
      const a = mid(aEl.getBoundingClientRect());
      const b = mid(bEl.getBoundingClientRect());
      const sameRow = aEl.dataset.rowIdx === bEl.dataset.rowIdx;

      if (sameRow) {
        const y = ((a.cy + b.cy) / 2).toFixed(1);
        if (b.cx > a.cx) {
          solidPaths.push(`<path class="rm-link-solid" d="M ${a.right.toFixed(1)} ${y} L ${b.left.toFixed(1)} ${y}" />`);
        } else {
          solidPaths.push(`<path class="rm-link-solid" d="M ${a.left.toFixed(1)} ${y} L ${b.right.toFixed(1)} ${y}" />`);
        }
      } else {
        // Clean orthogonal serpentine drop in the open gap below Row r's tallest cell
        const rowA = aEl.closest(".rm-map-row");
        const rowBottom = rowA ? mid(rowA.getBoundingClientRect()).bottom : a.bottom;
        const elbowY = rowBottom + 18;
        const cellA = aEl.closest(".rm-map-cell");
        const startY = cellA ? mid(cellA.getBoundingClientRect()).bottom + 4 : a.bottom;
        solidPaths.push(
          `<path class="rm-link-solid" d="M ${a.cx.toFixed(1)} ${startY.toFixed(1)} L ${a.cx.toFixed(1)} ${elbowY.toFixed(1)} L ${b.cx.toFixed(1)} ${elbowY.toFixed(1)} L ${b.cx.toFixed(1)} ${b.top.toFixed(1)}" />`
        );
      }
    }

    // End of stage -> next stage heading cleanly via center vertical spine
    if (stageNodes.length > 0 && stageIdx + 1 < stages.length) {
      const nextHead = stages[stageIdx + 1].querySelector(".rm-stage-inline-head");
      const allRows = stageEl.querySelectorAll(".rm-map-row");
      const lastRow = allRows[allRows.length - 1];
      if (nextHead && lastRow) {
        const lastRowBottom = mid(lastRow.getBoundingClientRect()).bottom;
        const nh = mid(nextHead.getBoundingClientRect());
        solidPaths.push(
          `<path class="rm-link-solid" d="M ${nh.cx.toFixed(1)} ${(lastRowBottom + 4).toFixed(1)} L ${nh.cx.toFixed(1)} ${nh.top.toFixed(1)}" />`
        );
      }
    }
  });

  // 2) Dotted blue vertical stem inside every milestone cell linking yellow node -> cream sub-topics
  diagramEl.querySelectorAll(".rm-map-cell").forEach((cell) => {
    const yBtn = cell.querySelector(".rm-yellow-box");
    const stack = cell.querySelector(".rm-cream-stack");
    if (!yBtn || !stack) return;
    const yr = mid(yBtn.getBoundingClientRect());
    const sr = mid(stack.getBoundingClientRect());
    dottedPaths.push(
      `<path class="rm-link-dotted" d="M ${yr.cx.toFixed(1)} ${yr.bottom.toFixed(1)} L ${yr.cx.toFixed(1)} ${sr.top.toFixed(1)}" />`
    );
  });

  // 3) Connect last stage down to the free bottom roadmap.sh card
  const bottomCard = diagramEl.querySelector(".rm-bottom-ref-card");
  if (bottomCard && stages.length > 0) {
    const lastRows = stages[stages.length - 1].querySelectorAll(".rm-map-row");
    const lastRow = lastRows[lastRows.length - 1];
    const startY = lastRow
      ? mid(lastRow.getBoundingClientRect()).bottom + 4
      : mid(stages[stages.length - 1].getBoundingClientRect()).bottom - 4;
    const bc = mid(bottomCard.getBoundingClientRect());
    solidPaths.push(
      `<path class="rm-link-solid" d="M ${bc.cx.toFixed(1)} ${startY.toFixed(1)} L ${bc.cx.toFixed(1)} ${bc.top.toFixed(1)}" />`
    );
  }

  svg.innerHTML = dottedPaths.join("") + solidPaths.join("");
}

export function renderRoadmapsView(
  container,
  { roadmapId = null, focusStepId = null, openAskDrawer, openTopicDrawer, openSearch, showToast, rerender }
) {
  if (activeConnectorObserver) {
    activeConnectorObserver.disconnect();
    activeConnectorObserver = null;
  }

  if (!roadmapId) {
    renderRoadmapsDirectory(container, { openSearch, rerender });
    return;
  }
  const roadmap = ROADMAPS.find((r) => r.id === roadmapId);
  if (!roadmap) {
    container.innerHTML = renderErrorState({
      title: "Roadmap not found",
      message: `No roadmap matches "${roadmapId}". Browse all ${ROADMAPS.length} available roadmaps.`,
      backHref: "#/roadmaps",
      backLabel: "Back to Roadmaps",
    });
    return;
  }
  renderRoadmapDetail(container, roadmap, {
    focusStepId,
    openAskDrawer,
    openTopicDrawer,
    showToast,
  });
}

function renderRoadmapsDirectory(container, { openSearch, rerender }) {
  const activeId = store.getState().activeRoadmapId;
  const roleCount = ROADMAPS.filter((r) => r.category === "role").length;
  const skillCount = ROADMAPS.filter((r) => r.category === "skill").length;
  const bpCount = ROADMAPS.filter((r) => r.category === "best-practice").length;

  const renderCard = (r) => {
    const p = store.getRoadmapProgress(r.id);
    const isGoal = r.id === activeId;
    const saved = store.isRoadmapBookmarked(r.id);
    const progressLabel =
      p.percent > 0
        ? `${p.percent}% done`
        : `${r.stages.length} stage${r.stages.length === 1 ? "" : "s"} • Start`;
    return `
      <div
        class="rm-dir-tile ${isGoal ? "is-goal" : ""}"
        role="link"
        tabindex="0"
        data-rm-href="#/roadmaps/${escapeHtml(r.id)}"
        aria-label="Open ${escapeHtml(r.title)} roadmap"
      >
        <div class="rm-dir-tile-top">
          <a href="#/roadmaps/${escapeHtml(r.id)}" class="rm-dir-tile-title" style="color:inherit; text-decoration:none;">${escapeHtml(r.title)}</a>
          <button
            type="button"
            class="rm-dir-bm ${saved ? "is-saved" : ""}"
            data-bookmark="${escapeHtml(r.id)}"
            aria-label="${saved ? "Remove bookmark for" : "Bookmark"} ${escapeHtml(r.title)}"
            aria-pressed="${saved}"
          >${saved ? ICONS.bookmarkFilled : ICONS.bookmark}</button>
        </div>
        <div class="rm-dir-tile-meta">
          ${r.featuredComplete ? `<span class="rm-tile-tag is-flagship">Fullest</span>` : ""}
          ${isGoal ? `<span class="rm-tile-tag is-active">Active</span>` : ""}
          <span>${escapeHtml(progressLabel)}</span>
        </div>
        ${
          p.percent > 0
            ? `<div class="rm-tile-mini-bar" aria-hidden="true"><span style="width:${p.percent}%"></span></div>`
            : ""
        }
      </div>
    `;
  };

  const drawDir = () => {
    const q = dirFilter.search.trim().toLowerCase();
    const match = (r) => {
      if (dirFilter.category !== "all" && r.category !== dirFilter.category) return false;
      if (!q) return true;
      return `${r.title} ${r.tagline} ${r.idealFor}`.toLowerCase().includes(q);
    };

    const roles = ROADMAPS.filter((r) => r.category === "role" && match(r));
    const skills = ROADMAPS.filter((r) => r.category === "skill" && match(r));
    const bps = ROADMAPS.filter((r) => r.category === "best-practice" && match(r));
    const totalShown = roles.length + skills.length + bps.length;

    const countEl = container.querySelector("#rm-dir-count");
    if (countEl) countEl.textContent = `${totalShown} of ${ROADMAPS.length} roadmaps`;

    container.querySelectorAll("[data-rm-cat]").forEach((btn) => {
      const active = btn.getAttribute("data-rm-cat") === dirFilter.category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const mount = container.querySelector("#rm-dir-sections");
    if (!mount) return;
    if (totalShown === 0) {
      mount.innerHTML = renderEmptyState({
        title: "No roadmaps match",
        message: "Try searching AI Engineer, Data Engineer, Python, Frontend, Backend, Docker, or SQL.",
        actionLabel: "Reset filters",
        actionAttr: `id="rm-dir-clear-btn"`,
      });
      mount.querySelector("#rm-dir-clear-btn")?.addEventListener("click", () => {
        dirFilter = { search: "", category: "all" };
        container.querySelector("#rm-dir-search").value = "";
        drawDir();
      });
      return;
    }

    const secHtml = (title, items) =>
      items.length
        ? `<section class="rm-dir-section">
             <div class="rm-dir-divider"><span>${escapeHtml(title)} (${items.length})</span></div>
             <div class="rm-dir-grid">${items.map(renderCard).join("")}</div>
           </section>`
        : "";

    mount.innerHTML =
      secHtml("Role-based Roadmaps", roles) +
      secHtml("Skill-based Roadmaps", skills) +
      secHtml("Best Practices", bps);

    mount.querySelectorAll("[data-rm-href]").forEach((card) => {
      const go = () => {
        const href = card.getAttribute("data-rm-href");
        if (href) window.location.hash = href;
      };
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-bookmark]") || e.target.closest("a")) return;
        go();
      });
      card.addEventListener("keydown", (e) => {
        if (e.target.closest("[data-bookmark]")) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
    });

    mount.querySelectorAll("[data-bookmark]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        store.toggleBookmarkRoadmap(btn.getAttribute("data-bookmark"));
        drawDir();
      });
    });
  };

  container.innerHTML = `
    <div style="max-width:1080px; margin:0 auto;">
      <div class="page-header">
        <div class="page-header-copy">
          <p class="eyebrow">Step-by-step Visual Guides • 100% Free</p>
          <h1>Developer &amp; AI Roadmaps</h1>
          <p class="page-subtitle">
            All ${ROADMAPS.length} Role-based, Skill-based, and Best Practice tracks in crisp yellow-and-blue interactive flowcharts. Click any box for a complete plain-English guide &amp; Q&amp;As—no paywalls.
          </p>
        </div>
        <button type="button" class="btn btn-sm" id="dir-search-btn">${ICONS.search} Search (Ctrl+K)</button>
      </div>

      <div class="toolbar">
        <div class="search-field">
          ${ICONS.search}
          <label class="sr-only" for="rm-dir-search">Search roadmaps</label>
          <input id="rm-dir-search" class="input" type="search" placeholder="Search AI, Data Engineer, Python, Frontend, DevOps, SQL, Java, DSA…" value="${escapeHtml(dirFilter.search)}" />
        </div>
      </div>

      <div class="category-pill-bar" role="group" aria-label="Roadmap category filter">
        <button type="button" class="cat-filter-pill" data-rm-cat="all">All <span>${ROADMAPS.length}</span></button>
        <button type="button" class="cat-filter-pill" data-rm-cat="role">Role-based <span>${roleCount}</span></button>
        <button type="button" class="cat-filter-pill" data-rm-cat="skill">Skill-based <span>${skillCount}</span></button>
        <button type="button" class="cat-filter-pill" data-rm-cat="best-practice">Best Practices <span>${bpCount}</span></button>
      </div>

      <p class="result-count" id="rm-dir-count"></p>
      <div id="rm-dir-sections"></div>
    </div>
  `;

  container.querySelector("#dir-search-btn")?.addEventListener("click", () => openSearch?.());
  container.querySelector("#rm-dir-search")?.addEventListener("input", (e) => {
    dirFilter.search = e.target.value;
    drawDir();
  });
  container.querySelectorAll("[data-rm-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      dirFilter.category = btn.getAttribute("data-rm-cat");
      drawDir();
    });
  });

  drawDir();
}

function renderRoadmapDetail(
  container,
  roadmap,
  { focusStepId, openAskDrawer, openTopicDrawer, showToast }
) {
  const relatedCompanies = (roadmap.relatedCompanyIds || [])
    .map((id) => COMPANIES.find((c) => c.id === id))
    .filter(Boolean);
  const rmExternalUrl = safeExternalUrl(roadmap.roadmapShUrl || "https://roadmap.sh");
  const relatedRoadmaps = ROADMAPS.filter(
    (r) => r.id !== roadmap.id && r.category === roadmap.category
  ).slice(0, 6);

  const renderProgressHeader = () => {
    const p = store.getRoadmapProgress(roadmap.id);
    const trackBtn = container.querySelector("#rm-track-btn");
    if (trackBtn) {
      trackBtn.textContent = p.percent > 0 ? `Track progress (${p.percent}%)` : "Start tracking";
    }
    const strip = container.querySelector("#rm-progress-inline");
    if (!strip) return;
    strip.innerHTML = `
      <span class="rm-pct-badge">${p.percent > 0 ? `${p.percent}% DONE` : "NOT STARTED"}</span>
      <div class="rm-sheet-progress-track" role="progressbar" aria-valuenow="${p.percent}" aria-valuemin="0" aria-valuemax="100">
        <div class="rm-sheet-progress-fill" style="width:${p.percent}%"></div>
      </div>
      <span class="rm-counter-chip"><span class="rm-dot-done"></span>${p.done}</span>
      <span class="rm-counter-chip"><span class="rm-dot-learning"></span>${p.learning}</span>
      <span class="rm-counter-chip"><span class="rm-dot-skip"></span>${p.skip}</span>
      <span class="rm-progress-tip">Click any yellow or cream box to read full guide &amp; Q&amp;As</span>
    `;
  };

  const renderFlowchartMap = (mount) => {
    const introData = buildRoadmapIntroData(roadmap);
    const introStatus = store.getStepStatus(introData.statusStepId);
    let seqIdx = 0;

    mount.innerHTML = `
      <div class="rm-diagram is-serpentine" id="rm-diagram-canvas" aria-label="${escapeHtml(roadmap.title)} visual flowchart">
        <svg class="rm-svg-links" aria-hidden="true"></svg>

        <!-- Iconic roadmap.sh 3-Column Introduction Anchor Block (no top-right roadmap.sh box; kept at bottom!) -->
        <section class="rm-anchor-grid" aria-label="Roadmap introduction and prerequisites">
          <div class="rm-anchor-left">
            <div class="rm-anchor-box is-prereqs">
              <div class="rm-anchor-box-title">Pre-requisites</div>
              <div class="rm-anchor-prereq-list">
                ${
                  introData.prereqs.length > 0
                    ? introData.prereqs
                        .map(
                          (pr) =>
                            `<a href="#/roadmaps/${escapeHtml(pr.id)}" class="rm-anchor-prereq-btn">${escapeHtml(labelForLinkedRoadmap(pr))}</a>`
                        )
                        .join("")
                    : `<p class="rm-anchor-prereq-note">No strict prerequisite — start directly below with Stage 1.</p>`
                }
              </div>
            </div>

            <div class="rm-anchor-box is-related">
              <div class="rm-anchor-box-title">Related Roadmaps</div>
              <div class="rm-anchor-related-list">
                ${introData.related
                  .map(
                    (rl) =>
                      `<a href="#/roadmaps/${escapeHtml(rl.id)}" class="rm-anchor-related-link">
                         <span class="rm-anchor-check" aria-hidden="true">✓</span>
                         <span>${escapeHtml(labelForLinkedRoadmap(rl))}</span>
                       </a>`
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <div class="rm-anchor-center">
            <div class="rm-anchor-dot-lead" aria-hidden="true"></div>
            <div class="rm-anchor-title">${escapeHtml(roadmap.title)}</div>
            <div class="rm-anchor-solid-stem" aria-hidden="true"></div>

            <div class="rm-node-wrap rm-anchor-node-wrap" id="node-${escapeHtml(introData.statusStepId)}">
              <button
                type="button"
                class="rm-yellow-box rm-anchor-intro-btn status-${introStatus}"
                data-open-intro="intro"
              >
                <span class="rm-node-title">Introduction</span>
                ${introStatus !== "pending" ? `<span class="rm-status-chip is-${introStatus}" aria-hidden="true">${statusIcon(introStatus)}</span>` : ""}
              </button>
              <div class="rm-hover-actions" role="group" aria-label="Quick status for Introduction">
                <button type="button" data-quick-set="${escapeHtml(introData.statusStepId)}" data-val="learning" class="${introStatus === "learning" ? "is-on" : ""}">● Learning</button>
                <button type="button" data-quick-set="${escapeHtml(introData.statusStepId)}" data-val="done" class="${introStatus === "done" ? "is-on" : ""}">✓ Done</button>
                <button type="button" data-quick-set="${escapeHtml(introData.statusStepId)}" data-val="skip" class="${introStatus === "skip" ? "is-on" : ""}">× Skip</button>
              </div>
            </div>

            <div class="rm-anchor-solid-stem is-short" aria-hidden="true"></div>
            <div class="rm-anchor-next-label">${escapeHtml(introData.nextLabel)}</div>
          </div>

          <div class="rm-anchor-right" aria-label="Introduction sub-topics">
            ${introData.subItems
              .map(
                (entry) => `
                  <button
                    type="button"
                    class="rm-cream-box rm-anchor-sub-btn"
                    data-open-intro="${escapeHtml(entry.key)}"
                  >${escapeHtml(entry.pillLabel)}</button>`
              )
              .join("")}
          </div>
        </section>

        <!-- Compact Legend + Clickable Stage Journey Bar showing exact sequence & flow -->
        <nav class="rm-journey-strip" aria-label="Jump to roadmap stage">
          ${roadmap.stages
            .map(
              (s, idx) => `
              <button type="button" class="rm-journey-pill" data-jump-stage="stage-${escapeHtml(s.id)}">
                <span class="rm-jnum">${s.order}</span>
                <span>${escapeHtml(s.title)}</span>
              </button>
              ${idx < roadmap.stages.length - 1 ? `<span class="rm-jarrow" aria-hidden="true">→</span>` : ""}`
            )
            .join("")}
        </nav>

        <div class="rm-stage-lead-gap" aria-hidden="true"></div>

        ${roadmap.stages
          .map((stage) => {
            // Chunk steps into balanced rows of max 3 (serpentine left→right, right→left!)
            const rows = [];
            for (let i = 0; i < stage.steps.length; i += 3) {
              rows.push(stage.steps.slice(i, i + 3));
            }
            const rowsHtml = rows
              .map((chunk, rIdx) => {
                const reverse = rIdx % 2 === 1 && chunk.length > 1;
                const displayChunk = reverse ? [...chunk].reverse() : chunk;
                const colsClass = chunk.length === 1 ? "is-cols-1" : chunk.length === 2 ? "is-cols-2" : "is-cols-3";

                return `
                  <div class="rm-map-row ${colsClass} ${reverse ? "is-reversed" : ""}">
                    ${displayChunk
                      .map((step) => {
                        const mySeq = seqIdx++;
                        const myStageOrd = chunk.indexOf(step) + rIdx * 3;
                        const st = store.getStepStatus(step.id);
                        const isHighlighted = focusStepId === step.id;
                        const chipsHtml = step.topics
                          .map(
                            (topic) => `
                            <button
                              type="button"
                              class="rm-cream-box"
                              data-open-topic="${escapeHtml(step.id)}"
                              data-open-subtopic="${escapeHtml(topic)}"
                            >${escapeHtml(topic)}</button>`
                          )
                          .join("");

                        return `
                          <div class="rm-map-cell" id="node-${escapeHtml(step.id)}">
                            <div class="rm-node-wrap is-wide">
                              <button
                                type="button"
                                class="rm-yellow-box status-${st} ${isHighlighted ? "is-highlighted" : ""}"
                                data-open-topic="${escapeHtml(step.id)}"
                                data-seq-idx="${mySeq}"
                                data-stage-order="${myStageOrd}"
                                data-row-idx="${rIdx}"
                              >
                                <span class="rm-node-title">${escapeHtml(step.title)}</span>
                                ${st !== "pending" ? `<span class="rm-status-chip is-${st}" aria-hidden="true">${statusIcon(st)}</span>` : ""}
                              </button>
                              <div class="rm-hover-actions" role="group" aria-label="Quick status for ${escapeHtml(step.title)}">
                                <button type="button" data-quick-set="${escapeHtml(step.id)}" data-val="learning" class="${st === "learning" ? "is-on" : ""}">● Learning</button>
                                <button type="button" data-quick-set="${escapeHtml(step.id)}" data-val="done" class="${st === "done" ? "is-on" : ""}">✓ Done</button>
                                <button type="button" data-quick-set="${escapeHtml(step.id)}" data-val="skip" class="${st === "skip" ? "is-on" : ""}">× Skip</button>
                              </div>
                            </div>

                            ${
                              step.topics.length > 0
                                ? `<div class="rm-cream-stack ${step.topics.length >= 4 ? "is-two-col" : ""}">${chipsHtml}</div>`
                                : ""
                            }

                            <p class="rm-cell-why" title="${escapeHtml(step.whyItMatters)}">
                              <span>${escapeHtml(step.estimatedHours)}</span> • ${escapeHtml(step.nextStepHint)}
                            </p>
                          </div>
                        `;
                      })
                      .join("")}
                  </div>
                `;
              })
              .join("");

            return `
              <section class="rm-stage-band is-multi" id="stage-${escapeHtml(stage.id)}" aria-label="${escapeHtml(stage.title)}">
                <div class="rm-stage-inline-head">
                  <span class="rm-stage-kicker">Stage ${stage.order}</span>
                  <h3>${escapeHtml(stage.title)}</h3>
                  <p>${escapeHtml(stage.description)}</p>
                </div>
                ${rowsHtml}
              </section>
            `;
          })
          .join("")}

        <div class="rm-bottom-ref-card">
          <div class="rm-bottom-ref-title">Completed this free roadmap?</div>
          <p>Every guide, diagram, and Q&amp;A inside Project S is free. If you want optional paid courses or to explore the original interactive version, visit:</p>
          <a href="${escapeHtml(rmExternalUrl)}" target="_blank" rel="noopener noreferrer" class="rm-ref-btn is-bottom">roadmap.sh ${ICONS.external}</a>
        </div>
      </div>
    `;

    const diagramEl = mount.querySelector("#rm-diagram-canvas");
    const scheduleDraw = () => window.requestAnimationFrame(() => drawCurvedConnectors(diagramEl));
    scheduleDraw();

    if (activeConnectorObserver) activeConnectorObserver.disconnect();
    if (typeof ResizeObserver === "function" && diagramEl) {
      activeConnectorObserver = new ResizeObserver(scheduleDraw);
      activeConnectorObserver.observe(diagramEl);
    }

    mount.querySelectorAll("[data-jump-stage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = mount.querySelector(`#${btn.getAttribute("data-jump-stage")}`);
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    mount.querySelectorAll("[data-quick-set]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const sid = btn.getAttribute("data-quick-set");
        const val = btn.getAttribute("data-val");
        const cur = store.getStepStatus(sid);
        store.setStepStatus(sid, cur === val ? "pending" : val);
        renderProgressHeader();
        renderFlowchartMap(mount);
      });
    });

    mount.querySelectorAll("[data-open-intro]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-open-intro") || "intro";
        const active = introData.allItems.find((x) => x.key === key) || introData.allItems[0];
        openTopicDrawer(introData.statusStepId, {
          customGuide: {
            roadmap,
            statusStepId: introData.statusStepId,
            activeKey: key,
            title: active?.title || `Introduction to ${roadmap.title}`,
            items: introData.allItems,
          },
          onStatusChange: () => {
            renderProgressHeader();
            renderFlowchartMap(mount);
          },
        });
      });
    });

    mount.querySelectorAll("[data-open-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-open-topic");
        const subtopic = btn.getAttribute("data-open-subtopic") || null;
        if (!sid) return;
        openTopicDrawer(sid, {
          subtopic,
          onStatusChange: () => {
            renderProgressHeader();
            renderFlowchartMap(mount);
          },
        });
      });
    });
  };

  const renderOutline = (mount) => {
    mount.innerHTML = `
      <div class="rm-sheet-inner-pad">
        <div class="toolbar">
          <div class="search-field">
            ${ICONS.search}
            <label class="sr-only" for="outline-search">Search steps</label>
            <input id="outline-search" class="input" type="search" placeholder="Search steps, topics, or project ideas..." value="${escapeHtml(outlineFilter.search)}" />
          </div>
          <label class="sr-only" for="outline-status">Filter by status</label>
          <select id="outline-status" class="select">
            <option value="all" ${outlineFilter.status === "all" ? "selected" : ""}>All statuses</option>
            <option value="pending" ${outlineFilter.status === "pending" ? "selected" : ""}>Todo</option>
            <option value="learning" ${outlineFilter.status === "learning" ? "selected" : ""}>Learning</option>
            <option value="done" ${outlineFilter.status === "done" ? "selected" : ""}>Done</option>
            <option value="skip" ${outlineFilter.status === "skip" ? "selected" : ""}>Skip</option>
          </select>
        </div>
        <div id="outline-list-inner"></div>
      </div>
    `;

    const drawInner = () => {
      const q = outlineFilter.search.trim().toLowerCase();
      const filteredStages = roadmap.stages
        .map((stage) => ({
          stage,
          steps: stage.steps.filter((step) => {
            const st = store.getStepStatus(step.id);
            if (outlineFilter.status !== "all" && st !== outlineFilter.status) return false;
            if (!q) return true;
            return `${step.title} ${step.whyItMatters} ${step.topics.join(" ")}`.toLowerCase().includes(q);
          }),
        }))
        .filter((x) => x.steps.length > 0);

      const inner = mount.querySelector("#outline-list-inner");
      if (filteredStages.length === 0) {
        inner.innerHTML = renderEmptyState({
          title: "No steps match your filter",
          message: "Clear filters to view all stages.",
          actionLabel: "Clear filters",
          actionAttr: `id="outline-clear-btn"`,
        });
        inner.querySelector("#outline-clear-btn")?.addEventListener("click", () => {
          outlineFilter = { search: "", status: "all" };
          mount.querySelector("#outline-search").value = "";
          mount.querySelector("#outline-status").value = "all";
          drawInner();
        });
        return;
      }

      inner.innerHTML = `<div class="stage-list">${filteredStages
        .map(({ stage, steps }) => {
          const isOpen = Boolean(q) || expandedStages.has(stage.id);
          const stageDone = stage.steps.filter((s) => store.getStepStatus(s.id) === "done").length;
          return `
            <section class="stage-card ${isOpen ? "is-open" : ""}">
              <button type="button" class="stage-header-btn" data-stage-toggle="${escapeHtml(stage.id)}" aria-expanded="${isOpen}">
                <span class="stage-num">${stage.order}</span>
                <span class="stage-heading">
                  <h3>${escapeHtml(stage.title)}</h3>
                  <p>${escapeHtml(stage.description)}</p>
                </span>
                <span class="stage-stats">${stageDone}/${stage.steps.length} done</span>
              </button>
              <div class="stage-body" ${isOpen ? "" : "hidden"}>
                ${steps
                  .map((step) => {
                    const st = store.getStepStatus(step.id);
                    return `
                      <article class="step-card">
                        <div class="step-top">
                          <button type="button" class="rm-node-status-dot status-${st}" data-outline-cycle="${escapeHtml(step.id)}" title="${escapeHtml(statusTitle(st))}">${statusIcon(st)}</button>
                          <div class="step-content">
                            <div class="step-title-row">
                              <h4 class="step-title" style="color:#111827;">${escapeHtml(step.title)}</h4>
                              <button type="button" class="btn btn-sm btn-primary" data-outline-open="${escapeHtml(step.id)}">Read guide</button>
                            </div>
                            <p class="step-why">${escapeHtml(step.whyItMatters)}</p>
                            <div class="small muted">${escapeHtml(step.topics.join(" • "))}</div>
                          </div>
                        </div>
                      </article>`;
                  })
                  .join("")}
              </div>
            </section>`;
        })
        .join("")}</div>`;

      inner.querySelectorAll("[data-stage-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-stage-toggle");
          if (expandedStages.has(id)) expandedStages.delete(id);
          else expandedStages.add(id);
          drawInner();
        });
      });

      inner.querySelectorAll("[data-outline-cycle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          store.cycleStepStatus(btn.getAttribute("data-outline-cycle"));
          renderProgressHeader();
          drawInner();
        });
      });

      inner.querySelectorAll("[data-outline-open]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openTopicDrawer(btn.getAttribute("data-outline-open"), {
            onStatusChange: () => {
              renderProgressHeader();
              drawInner();
            },
          });
        });
      });
    };

    mount.querySelector("#outline-search")?.addEventListener("input", (e) => {
      outlineFilter.search = e.target.value;
      drawInner();
    });
    mount.querySelector("#outline-status")?.addEventListener("change", (e) => {
      outlineFilter.status = e.target.value;
      drawInner();
    });
    drawInner();
  };

  const renderProjects = (mount) => {
    const allSteps = roadmap.stages.flatMap((s) => s.steps.map((step) => ({ stage: s, step })));
    mount.innerHTML = `
      <div class="rm-sheet-inner-pad">
        <div class="grid-2">
          ${allSteps
            .map(({ stage, step }) => {
              const st = store.getStepStatus(step.id);
              return `
                <article class="card item-card">
                  <div class="item-card-body">
                    <div class="badge-row" style="margin-bottom:0.35rem;">
                      <span class="badge badge-accent">Stage ${stage.order}</span>
                      <span class="badge badge-neutral">${escapeHtml(st.toUpperCase())}</span>
                      <span class="small muted">~${escapeHtml(step.estimatedHours)}</span>
                    </div>
                    <h3 style="color:#111827;">${escapeHtml(step.title)}</h3>
                    <p style="color:#374151;">${escapeHtml(step.projectIdea)}</p>
                  </div>
                  <div class="item-card-footer">
                    <button type="button" class="btn btn-primary btn-sm" data-proj-open="${escapeHtml(step.id)}">Read guide</button>
                    <button type="button" class="btn btn-sm" data-proj-done="${escapeHtml(step.id)}">${st === "done" ? "Mark Todo" : "Mark Done"}</button>
                  </div>
                </article>`;
            })
            .join("")}
        </div>
      </div>
    `;

    mount.querySelectorAll("[data-proj-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openTopicDrawer(btn.getAttribute("data-proj-open"), {
          onStatusChange: () => {
            renderProgressHeader();
            renderProjects(mount);
          },
        });
      });
    });
    mount.querySelectorAll("[data-proj-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        store.toggleStepComplete(btn.getAttribute("data-proj-done"));
        renderProgressHeader();
        renderProjects(mount);
      });
    });
  };

  const renderActiveTab = () => {
    container.querySelectorAll("[data-rm-subtab]").forEach((btn) => {
      const active = btn.getAttribute("data-rm-subtab") === activeSubTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const mount = container.querySelector("#rm-body-mount");
    if (!mount) return;
    if (activeSubTab === "map") renderFlowchartMap(mount);
    else if (activeSubTab === "list") renderOutline(mount);
    else renderProjects(mount);
  };

  const saved = store.isRoadmapBookmarked(roadmap.id);
  const progress = store.getRoadmapProgress(roadmap.id);

  container.innerHTML = `
    <div class="rm-sheet is-roadmap-sh">
      <div class="rm-hero-band">
        <div class="rm-hero-top-actions">
          <a href="#/roadmaps" class="rm-back-link">${ICONS.arrowLeft} All Roadmaps</a>
          <div class="rm-sheet-right">
            <button type="button" class="rm-sheet-util-btn ${saved ? "is-saved" : ""}" id="rm-bookmark-btn" title="Bookmark" aria-label="Bookmark roadmap">
              ${saved ? ICONS.bookmarkFilled : ICONS.bookmark}
            </button>
            <button type="button" class="rm-sheet-util-btn" id="rm-share-btn">${ICONS.share} Share</button>
            <button type="button" class="rm-track-pill" id="rm-track-btn">${progress.percent > 0 ? `Track progress (${progress.percent}%)` : "Start tracking"}</button>
          </div>
        </div>

        <h1 class="rm-hero-title">${escapeHtml(roadmap.title)}</h1>
        <p class="rm-hero-sub">${escapeHtml(roadmap.tagline)}</p>

        <div class="rm-underline-tabs" role="tablist" aria-label="Roadmap view">
          <button type="button" class="rm-ul-tab" role="tab" data-rm-subtab="map">Roadmap</button>
          <button type="button" class="rm-ul-tab" role="tab" data-rm-subtab="list">Outline</button>
          <button type="button" class="rm-ul-tab" role="tab" data-rm-subtab="projects">Projects</button>
        </div>
      </div>

      <div class="rm-progress-bar-row" id="rm-progress-inline"></div>

      <div id="rm-body-mount"></div>

      <button type="button" class="rm-floating-ask" id="rm-floating-ask-btn" aria-label="Ask about this roadmap">
        <span class="rm-floating-badge">✦ Ask Guide</span>
        <span class="rm-floating-prompt">Have a question about ${escapeHtml(roadmap.shortTitle)}? Type here</span>
      </button>
    </div>

    <section class="rm-related-grid">
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <h3>More Roadmaps</h3>
          <a href="#/roadmaps" class="small">View all ${ROADMAPS.length} →</a>
        </div>
        <div class="rm-related-pills">
          ${relatedRoadmaps
            .map(
              (r) => `<a href="#/roadmaps/${escapeHtml(r.id)}" class="btn btn-sm">${escapeHtml(r.title)}</a>`
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <h3>Connected Dream Companies</h3>
        <p class="small muted" style="margin:0.2rem 0 0.65rem;">Draft connections — verify live roles on each official portal.</p>
        <div class="badge-row">
          ${relatedCompanies
            .map(
              (c) => `<a href="#/companies/${escapeHtml(c.id)}" class="btn btn-sm">${escapeHtml(c.name)} ${ICONS.arrowRight}</a>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;

  container.querySelector("#rm-what-strip")?.addEventListener("toggle", () => {
    const diagram = container.querySelector("#rm-diagram-canvas");
    if (diagram) window.requestAnimationFrame(() => drawCurvedConnectors(diagram));
  });

  container.querySelectorAll("[data-rm-subtab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSubTab = btn.getAttribute("data-rm-subtab");
      renderActiveTab();
    });
  });

  container.querySelector("#rm-bookmark-btn")?.addEventListener("click", (e) => {
    const nowSaved = store.toggleBookmarkRoadmap(roadmap.id);
    const b = e.currentTarget;
    b.classList.toggle("is-saved", nowSaved);
    b.innerHTML = nowSaved ? ICONS.bookmarkFilled : ICONS.bookmark;
    showToast?.(nowSaved ? "Roadmap bookmarked." : "Bookmark removed.");
  });

  container.querySelector("#rm-share-btn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast?.("Copied roadmap link.");
    } catch {
      showToast?.("Copy URL from address bar to share.");
    }
  });

  container.querySelector("#rm-track-btn")?.addEventListener("click", () => {
    store.setActiveRoadmap(roadmap.id);
    const nextStep = store.getRoadmapProgress(roadmap.id).nextStep;
    if (nextStep) {
      openTopicDrawer(nextStep.id, {
        onStatusChange: () => {
          renderProgressHeader();
          renderActiveTab();
        },
      });
    } else {
      showToast?.("All steps in this roadmap are marked complete!");
    }
  });

  container.querySelector("#rm-floating-ask-btn")?.addEventListener("click", () => {
    openAskDrawer({ type: "roadmap", id: roadmap.id, label: roadmap.title });
  });

  renderProgressHeader();
  renderActiveTab();

  if (focusStepId) {
    activeSubTab = "map";
    renderActiveTab();
    window.requestAnimationFrame(() => {
      container
        .querySelector(`#node-${CSS.escape(focusStepId)}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      openTopicDrawer(focusStepId, {
        onStatusChange: () => {
          renderProgressHeader();
          renderActiveTab();
        },
      });
    });
  }
}
