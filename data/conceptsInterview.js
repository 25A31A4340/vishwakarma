/**
 * Interview Questions Pack for Doubts & Basics (`data/conceptsInterview.js`).
 *
 * Gathers the most commonly asked HR, Managerial, Behavioral, Group Discussion,
 * CS-Core, Python, SQL, ML/DS, GenAI/RAG, System Design, and Project questions
 * asked by interviewers ("officers") and HR panels to students in India.
 *
 * Merged into CONCEPTS inside data/concepts.js under category: "Interview".
 * All entries use honest draft status (zero fabricated CTC figures, cutoffs, or URLs).
 */
export const INTERVIEW_CONCEPTS = [
  // --- HR, Behavioral & Managerial Rounds ---
  {
    id: "interview-hr-intro",
    title: "HR: Tell Me About Yourself & Resume Walkthrough",
    category: "Interview",
    difficulty: "Foundations",
    summary:
      "The opening question in almost every HR and technical interview. Officers use it to judge communication clarity, confidence, and which project or skill on your resume to probe next.",
    whyItMatters:
      "A crisp 60–90 second intro sets the direction of the entire interview—guiding questions toward your strongest projects instead of random weaknesses.",
    example:
      "Use **Present → Past → Future**: 'I'm a final-year CSE student focused on Python and backend APIs (Present). Recently I built a campus PDF Q&A tool using FastAPI and SQLite and fixed retrieval errors across a 20-question test set (Past). I'm excited about this role because your team builds reliable student/developer tools at scale (Future).'",
    faqs: [
      {
        q: "Walk me through your resume in 2 minutes.",
        a: "Skip reading dates line by line. Group it into 3 short beats: current degree/focus, 2 strongest hands-on projects (problem + your exact role + result), and why you applied to this specific role.",
      },
      {
        q: "Should I mention family background or hobbies in 'Tell me about yourself'?",
        a: "Keep it brief or skip unless HR specifically asks about personal background. Focus 85–90% on education, skills, projects, internships, and career motivation.",
      },
      {
        q: "What if I'm a fresher with zero internships?",
        a: "Lead with 2 real finished projects, hackathon experience, open-source PRs, or active coding club work—and explain honestly what you learned solving real bugs.",
      },
      {
        q: "What is the biggest mistake students make here?",
        a: "Rambling for 4+ minutes, memorizing a robotic script, or repeating everything verbatim while reading down the PDF resume.",
      },
    ],
    relatedConceptIds: ["resumes-interviews", "building-projects-portfolio"],
    relatedRoadmapIds: ["ai-engineer", "backend", "data-scientist"],
    sources: [{ label: "MDN Career & Web Learning", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", note: "General developer preparation reference." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Adapt your introduction honestly to your real resume and projects.",
  },
  {
    id: "interview-hr-strengths-weaknesses",
    title: "HR: Strengths, Weaknesses & Self-Awareness",
    category: "Interview",
    difficulty: "Foundations",
    summary:
      "HR asks about strengths and weaknesses to check humility, self-awareness, and whether you actively fix your own gaps—not to hear fake humblebrags.",
    whyItMatters:
      "Cliché answers like 'My weakness is I'm a perfectionist' or 'I work too hard' sound rehearsed and signal low honesty.",
    example:
      "**Weakness template (Real Gap + Concrete Fix):** 'Earlier I jumped straight into coding without planning edge cases, which caused rework during group projects. Now I spend 10 minutes sketching inputs, failure cases, and a quick checklist before opening my editor.'",
    faqs: [
      {
        q: "What are your top 2–3 strengths?",
        a: "Pick strengths backed by a tiny proof story—not bare adjectives. Example: 'Breaking messy problems down—during our hackathon, I split one stuck backend task into 3 testable endpoints so the team shipped on time.'",
      },
      {
        q: "What is your biggest weakness?",
        a: "Share one real, non-disqualifying skill/habit gap (public speaking, rushing code before tests, over-committing early) paired immediately with the concrete habit you're practicing to improve it.",
      },
      {
        q: "What would your friends or teammates criticize about you?",
        a: "Stay consistent with your weakness: mention a realistic collaboration habit (e.g., spending too long polishing one module before sharing early drafts) and show how you ask for earlier check-ins now.",
      },
      {
        q: "How do you handle criticism or negative feedback?",
        a: "Thank the reviewer calmly, ask for one specific example, separate feedback on the *work* from ego, and verify the fix with them next sprint.",
      },
    ],
    relatedConceptIds: ["resumes-interviews", "interview-hr-behavioral-star"],
    relatedRoadmapIds: ["product-manager", "ai-engineer"],
    sources: [{ label: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", note: "General learning portal; verify company-specific interview formats directly." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Always use real personal examples you can defend naturally.",
  },
  {
    id: "interview-hr-behavioral-star",
    title: "HR: Behavioral Questions (STAR — Failure, Conflict & Leadership)",
    category: "Interview",
    difficulty: "Beginner",
    summary:
      "Behavioral questions ask 'Tell me about a time when...' so interviewers can see how you actually acted under pressure, disagreement, or failure.",
    whyItMatters:
      "Used by Google, Amazon, Microsoft, Atlassian, Deloitte, and startups alike to evaluate teamwork, ownership, honesty, and resilience.",
    example:
      "Use **STAR**: **S**ituation (1–2 lines) → **T**ask (what you owned) → **A**ction (**'I'**, exact steps taken, 60% of answer) → **R**esult (honest outcome + what you learned).",
    faqs: [
      {
        q: "Tell me about a time you failed or made a mistake.",
        a: "Own the mistake directly (don't blame teammates or professors). Explain how you caught it, how you fixed or communicated it promptly, and the exact safeguard you built afterward.",
      },
      {
        q: "Tell me about a conflict with a teammate.",
        a: "Stay respectful—never badmouth a friend. Explain differing goals (e.g., speed vs. feature scope), how you heard their view, how you agreed on objective criteria (time limit / test result), and the calm resolution.",
      },
      {
        q: "Tell me about a time you handled a tight deadline or high pressure.",
        a: "Show prioritization: cutting non-essential extras, shipping the core working flow first, communicating risks early to the team, and verifying final quality before demo.",
      },
      {
        q: "Tell me about a time you showed leadership (even without a title).",
        a: "Leadership doesn't require being club president. Helping unblock a stuck teammate, organizing Git branches/issues, or leading documentation for a 4-person college project all count strongly.",
      },
      {
        q: "Tell me about a time you learned a new skill quickly.",
        a: "Describe a concrete deadline (hackathon, exam, mini-project), how you skipped passive 20-hour playlists to read official docs + build one tiny working example, and how you applied it.",
      },
    ],
    relatedConceptIds: ["interview-hr-intro", "open-source-contributions"],
    relatedRoadmapIds: ["product-manager", "full-stack", "ai-engineer"],
    sources: [{ label: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", note: "General developer preparation reference." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Prepare 4 real STAR stories before any placement season.",
  },
  {
    id: "interview-hr-company-fit",
    title: "HR: Why This Company, Why This Role & 5-Year Goals",
    category: "Interview",
    difficulty: "Foundations",
    summary:
      "Officers want to confirm you genuinely researched what the company builds, understand the role's daily work, and aren't blindly spamming identical applications.",
    whyItMatters:
      "A generic answer ('Because you're a big reputed MNC with good growth') wastes the easiest chance to stand out in HR rounds.",
    example:
      "Spend 10 minutes before the interview reading the company's **official site, engineering blog, or Dream Companies profile**. Mention ONE real product/team + ONE skill of yours that connects cleanly.",
    faqs: [
      {
        q: "Why do you want to join our company?",
        a: "Connect **1 specific thing about them** (product, developer platform, India engineering focus, or engineering blog topic) with **1 specific thing you enjoy building**.",
      },
      {
        q: "Why should we hire you over other students?",
        a: "Stay humble and specific: highlight your combination of solid fundamentals, evidence of finishing real projects independently, and fast honest learning under feedback.",
      },
      {
        q: "Where do you see yourself in 5 years?",
        a: "Show steady engineering growth without sounding desperate to quit in 6 months: 'Growing from a reliable individual contributor into someone who owns complete systems, mentors junior developers, and solves hard product problems well.'",
      },
      {
        q: "Are you planning for higher studies (MS / MTech / MBA) soon?",
        a: "Answer honestly and thoughtfully—if you genuinely want industry experience first, emphasize your commitment to learning deeply on the job rather than making false promises.",
      },
      {
        q: "What if you get multiple offers—how will you choose?",
        a: "Focus on role quality, real hands-on engineering mentorship, learning curve, and long-term fit—not purely the highest headline CTC.",
      },
    ],
    relatedConceptIds: ["interview-hr-intro", "resumes-interviews"],
    relatedRoadmapIds: ["product-manager", "ai-engineer", "backend"],
    sources: [{ label: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", note: "General developer preparation reference." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Always research the exact company portal before your interview.",
  },
  {
    id: "interview-hr-logistics",
    title: "HR: Salary/CTC, Relocation, Shift, Bond & Gap Year",
    category: "Interview",
    difficulty: "Foundations",
    summary:
      "Practical HR closing questions common in Indian campus and off-campus interviews covering expectations, flexibility, academic gaps, backlogs, and notice/joining timelines.",
    whyItMatters:
      "Calm, honest, well-prepared answers prevent awkward hesitation and keep you aligned with company policies early.",
    example:
      "For fresher CTC questions: 'I've checked standard market ranges for this role and I'm open to a fair package aligned with your company structure—right now learning and strong mentorship are my top priorities.'",
    faqs: [
      {
        q: "What are your salary / CTC expectations?",
        a: "For campus drives, the range is usually fixed. For off-campus/startups, research realistic market bands first, ask about the budgeted range if appropriate, and distinguish fixed base pay from ESOPs/variables honestly.",
      },
      {
        q: "Are you willing to relocate, travel, or work flexible shifts?",
        a: "Answer truthfully based on your real constraints. Saying 'yes' falsely only causes trouble right before onboarding; if flexible, state it warmly.",
      },
      {
        q: "How should I explain a gap year, low CGPA, or past backlog?",
        a: "Own it in 1–2 calm sentences (no excuses or long apologies), then pivot immediately to concrete proof of growth: cleared backlogs, consistent recent grades, and finished hands-on projects.",
      },
      {
        q: "What if HR asks about a service agreement or bond?",
        a: "Ask politely for the exact written duration, training scope, and exit clauses so you understand clearly before signing—never rush or sign blind.",
      },
      {
        q: "Are you interviewing with other companies right now?",
        a: "Stay professional and honest without bragging: 'I'm actively exploring a few relevant software/AI roles, and I'm particularly excited about this team because of [specific reason].'",
      },
    ],
    relatedConceptIds: ["interview-hr-company-fit", "interview-hr-questions-to-ask"],
    relatedRoadmapIds: ["product-manager", "backend"],
    sources: [{ label: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", note: "General learning portal; verify role terms directly on official offer letters." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Project S never fabricates company salary bands, cutoffs, or bond policies.",
  },
  {
    id: "interview-hr-questions-to-ask",
    title: "HR & Panel: Smart Questions to Ask the Interviewer",
    category: "Interview",
    difficulty: "Foundations",
    summary:
      "Nearly every officer ends with 'Do you have any questions for us?' Asking thoughtful questions turns a one-way quiz into a two-way professional conversation.",
    whyItMatters:
      "Saying 'No, nothing' looks passive; asking sharp questions shows genuine curiosity about the team, learning culture, and real work.",
    example:
      "Great starter: 'What does a strong first 90 days look like for a fresher/intern joining this team, and what kind of real problem would they work on first?'",
    faqs: [
      {
        q: "What are the best questions to ask a technical interviewer?",
        a: "'What's a technical challenge the team solved recently?' • 'How do you handle code reviews and testing?' • 'Which tools/fundamentals help new grads ramp up fastest?'",
      },
      {
        q: "What are the best questions to ask HR?",
        a: "'What does the onboarding and mentorship structure look like?' • 'How is feedback/performance reviewed during the first year?' • 'What are the next steps and timeline in this process?'",
      },
      {
        q: "What should I avoid asking in Round 1?",
        a: "Avoid things answered on the homepage (like 'What does your company do?'), demanding salary/leave perks before any mutual fit, or asking bluntly 'Did I pass?'",
      },
    ],
    relatedConceptIds: ["interview-hr-company-fit", "interview-mock-checklist"],
    relatedRoadmapIds: ["ai-engineer", "backend", "data-scientist"],
    sources: [{ label: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", note: "General developer preparation reference." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Pick 2 genuine questions relevant to the actual role.",
  },

  // --- Technical, CS Core & Role Rounds ---
  {
    id: "interview-tech-projects",
    title: "Technical: Explaining Your Projects & Resume Deep-Dive",
    category: "Interview",
    difficulty: "Beginner",
    summary:
      "Technical officers spend 30–50% of fresher interviews poking directly inside the projects listed on your resume to test whether you truly built them.",
    whyItMatters:
      "One honest project you can explain end-to-end (architecture, trade-offs, bugs, limitations) beats three copied tutorial repos you freeze on.",
    example:
      "Explain every project in **4 crisp steps**: 1) Real problem → 2) Architecture/data flow → 3) Hardest bug you hit & fixed → 4) What broke or what you'd improve next.",
    faqs: [
      {
        q: "Why did you choose Tech Stack A instead of B?",
        a: "Give honest student-level reasoning: 'I used SQLite because our demo had low write volume and zero server setup needed; for multi-user scale I'd migrate to PostgreSQL.'",
      },
      {
        q: "What was YOUR exact contribution in this team project?",
        a: "Be 100% honest. Name the exact modules, endpoints, dataset steps, or UI screens you wrote—never claim a teammate's work.",
      },
      {
        q: "What breaks if 10,000 users open your project right now?",
        a: "Think calmly: single-file database locks, missing caching, un-indexed SQL queries, API rate limits, or missing pagination—and name the first fix you'd add.",
      },
      {
        q: "How did you test that your project actually works?",
        a: "Mention unit checks, edge-case inputs (empty string, bad JSON, slow network), or—for AI/ML—a small held-out test/eval set instead of 'I tried 2 prompts once.'",
      },
    ],
    relatedConceptIds: ["building-projects-portfolio", "resumes-interviews", "testing-debugging"],
    relatedRoadmapIds: ["full-stack", "backend", "ai-engineer"],
    sources: [{ label: "Git Documentation", url: "https://git-scm.com/doc", note: "Keep clean commit histories showing your real contributions." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Re-read your own GitHub repo before every interview.",
  },
  {
    id: "interview-tech-dsa",
    title: "Technical: DSA & Coding Round Questions",
    category: "Interview",
    difficulty: "Beginner",
    summary:
      "Coding rounds evaluate clear problem decomposition, data-structure choice, edge-case discipline, and explaining time/space complexity aloud—not silent speed typing.",
    whyItMatters:
      "Even when a problem feels tricky, officers often pass candidates who communicate cleanly, start with brute force, optimize systematically, and dry-run bugs.",
    example:
      "Follow **4 steps**: 1) Repeat constraints & edge cases (empty/duplicates/negatives) → 2) State brute-force + Big-O → 3) Optimize (hash map, two pointers, heap, BFS/DFS, DP) → 4) Dry-run code line by line on a tiny sample.",
    faqs: [
      {
        q: "Which DSA patterns show up most often for freshers?",
        a: "Arrays/strings (two pointers, sliding window, prefix sums), Hash Maps/Sets, Stack/Queue, Binary Search, Linked Lists, Trees (BFS/DFS), Graphs (Dijkstra/topo sort basics), Heaps, and introductory DP.",
      },
      {
        q: "What if I get completely stuck during the coding interview?",
        a: "Think aloud! Test a tiny concrete input on paper, check if sorting or a hash map helps, and ask one crisp clarifying question—silence gives interviewers nothing to evaluate.",
      },
      {
        q: "What is the difference between Time Complexity and Space Complexity?",
        a: "Time tracks how operations grow with input size `n`; space tracks extra memory allocated (arrays, hash maps, recursion call stack) beyond the input itself.",
      },
      {
        q: "Why do hash maps (`dict`/`HashMap`) solve so many array problems?",
        a: "Trading `O(n)` extra memory turns slow `O(n)` linear rescans into `O(1)` average lookups—dropping nested `O(n²)` loops down to `O(n)`!",
      },
    ],
    relatedConceptIds: ["dsa-for-ai", "testing-debugging"],
    relatedRoadmapIds: ["computer-science", "backend", "full-stack"],
    sources: [{ label: "Python Official Docs — Data Structures", url: "https://docs.python.org/3/tutorial/datastructures.html", note: "Core reference for lists, dicts, sets, and queues." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Practice explaining your thought process out loud.",
  },
  {
    id: "interview-tech-oops-dbms-os",
    title: "Technical: CS Core (OOPs, DBMS, OS & Networks)",
    category: "Interview",
    difficulty: "Beginner",
    summary:
      "Classic campus placement and product-engineering fundamentals tested heavily by Indian IT firms, MNCs, and startups alike.",
    whyItMatters:
      "Strong core CS answers show you understand how software actually executes, stores data safely, and communicates across networks.",
    example:
      "Connect every definition to 1 tiny example—e.g., explain **ACID** using a UPI bank transfer (debit + credit must either both succeed or both roll back together!).",
    faqs: [
      {
        q: "What are the 4 pillars of OOPs?",
        a: "**Encapsulation** (bundle data + methods, hide internals), **Abstraction** (expose simple interface, hide complexity), **Inheritance** (reuse behavior cleanly), and **Polymorphism** (same interface, different concrete behavior).",
      },
      {
        q: "What are ACID properties in DBMS?",
        a: "**Atomicity** (all or nothing), **Consistency** (rules/constraints stay valid), **Isolation** (concurrent transactions don't corrupt each other), **Durability** (committed data survives crashes).",
      },
      {
        q: "Process vs. Thread — what's the difference?",
        a: "A **process** is an independent program with its own isolated memory space. **Threads** live inside a process and share memory (lighter/faster to create, though shared state requires locks to avoid race conditions).",
      },
      {
        q: "What is a deadlock and how is it prevented?",
        a: "Two or more threads wait forever for locks held by each other. Caused when Mutual Exclusion, Hold-and-Wait, No Preemption, and Circular Wait ALL hold—breaking any one (like consistent lock ordering) prevents it.",
      },
      {
        q: "TCP vs. UDP, and what happens when you type a URL?",
        a: "**TCP** is reliable/ordered (HTTP, SSH, databases). **UDP** is lightweight/faster without retransmission guarantees (video calls, gaming, DNS). Typing a URL triggers: DNS lookup → TCP/TLS handshake → HTTP request → server response → browser render.",
      },
    ],
    relatedConceptIds: ["sql-databases", "apis-rest-http", "system-design-basics"],
    relatedRoadmapIds: ["computer-science", "backend", "system-design"],
    sources: [{ label: "MDN Web Docs — HTTP Overview", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview", note: "Canonical web networking reference." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Review textbook diagrams for normalization (1NF–BCNF) and scheduling.",
  },
  {
    id: "interview-tech-python",
    title: "Technical: Python Interview Questions",
    category: "Interview",
    difficulty: "Beginner",
    summary:
      "The most frequently asked Python language questions for software, data science, ML, and AI Engineering student interviews.",
    whyItMatters:
      "Interviewers use subtle Python behavior (mutability, references, memory) to distinguish real coders from copy-pasters.",
    example:
      "Watch out for the classic trap: `def add(x, items=[]):` reuses the **same list object** across calls! Always write `items=None` and initialize `if items is None: items = []`.",
    faqs: [
      {
        q: "List vs. Tuple in Python?",
        a: "**Lists** (`[]`) are mutable (append/modify), slightly heavier in memory, and not hashable. **Tuples** (`()`) are immutable, lighter, and hashable when containing immutable items (so usable as dict keys).",
      },
      {
        q: "Shallow copy vs. Deep copy?",
        a: "**Shallow copy** creates a new outer container but keeps references to nested inner lists/dicts. **Deep copy** (`copy.deepcopy`) recursively clones nested objects too so edits stay completely isolated.",
      },
      {
        q: "`==` vs. `is` in Python?",
        a: "`==` compares **values** (equality); `is` compares **object identity** (same memory reference). Always use `is None` / `is not None`, and `==` for numbers/strings/lists.",
      },
      {
        q: "What are generators (`yield`) and why use them?",
        a: "Generators produce items lazily one at a time instead of loading millions of rows into RAM at once—great for reading huge CSVs or log streams on student laptops.",
      },
      {
        q: "What is a decorator?",
        a: "A function wrapping another function to add reusable behavior (logging, timing, auth checks) without modifying the wrapped function's core body—written with `@decorator`.",
      },
    ],
    relatedConceptIds: ["python-for-ai", "testing-debugging"],
    relatedRoadmapIds: ["python", "ai-engineer", "ml-engineer", "data-scientist"],
    sources: [{ label: "Python Official Documentation", url: "https://docs.python.org/3/", note: "Canonical language specification and standard library docs." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Test every snippet locally in Python to cement understanding.",
  },
  {
    id: "interview-tech-sql",
    title: "Technical: SQL & Data Interview Questions",
    category: "Interview",
    difficulty: "Beginner",
    summary:
      "Core SQL queries and traps tested heavily in Data Analyst, Data Scientist, Data Engineer, and Backend fresher interviews.",
    whyItMatters:
      "Most real company interview screens give a messy 2-table schema and ask for top-N per group, retention, or NULL-safe aggregations live.",
    example:
      "Remember logical execution order: `FROM/JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`. That explains why column aliases fail in `WHERE`!",
    faqs: [
      {
        q: "`WHERE` vs. `HAVING`?",
        a: "`WHERE` filters **individual rows** before grouping. `HAVING` filters **grouped results** after `GROUP BY` (e.g., `HAVING COUNT(*) > 5`).",
      },
      {
        q: "`INNER JOIN` vs. `LEFT JOIN` (and join explosion)?",
        a: "`INNER JOIN` keeps only matching rows in both tables. `LEFT JOIN` keeps ALL left rows and fills unmatched right columns with `NULL`. Watch out for duplicate keys turning 1 row into many!",
      },
      {
        q: "`RANK()` vs. `DENSE_RANK()` vs. `ROW_NUMBER()`?",
        a: "On scores `[100, 100, 90]`: `ROW_NUMBER` gives `1, 2, 3`; `RANK` gives `1, 1, 3` (skips 2); `DENSE_RANK` gives `1, 1, 2` (no gap).",
      },
      {
        q: "How do you find the 2nd highest salary safely?",
        a: "Use `DENSE_RANK()` inside a CTE (`WHERE rnk = 2`) instead of brittle `LIMIT 1 OFFSET 1`, because duplicates and empty tables are handled cleanly.",
      },
      {
        q: "Why does `WHERE col != NULL` return zero rows?",
        a: "In SQL, `NULL` means 'unknown', so equality/inequality returns `UNKNOWN` (filtered out). Always write `IS NULL` or `IS NOT NULL`.",
      },
    ],
    relatedConceptIds: ["sql-databases", "data-cleaning"],
    relatedRoadmapIds: ["sql", "data-scientist", "data-engineer", "data-analyst"],
    sources: [{ label: "PostgreSQL Official Documentation", url: "https://www.postgresql.org/docs/current/", note: "Authoritative reference for joins, window functions, and indexes." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Practice writing window functions without autocomplete.",
  },
  {
    id: "interview-tech-ml-ds",
    title: "Technical: ML & Data Science Interview Questions",
    category: "Interview",
    difficulty: "Intermediate",
    summary:
      "Key conceptual questions asked to ML Engineer and Data Scientist candidates — focusing on intuition, evaluation, and failure modes over memorizing formulas.",
    whyItMatters:
      "Interviewers care far more about whether you spot data leakage or choose the right metric than reciting textbook equations.",
    example:
      "For a rare fraud dataset (99% normal, 1% fraud), a dumb model predicting 'normal' always gets **99% accuracy** — so always ask for **Precision, Recall, F1, and PR-AUC**!",
    faqs: [
      {
        q: "Overfitting vs. Underfitting (Bias–Variance tradeoff)?",
        a: "**Overfitting** (high variance): memorizes training noise → great train score, poor test score. Fix with more data, simpler model, regularization, dropout, or cross-validation. **Underfitting** (high bias): too simple → poor on both train and test.",
      },
      {
        q: "Precision vs. Recall — when do you prioritize each?",
        a: "**Precision**: of everything predicted positive, how many were truly positive (critical for spam filters—don't hide real job emails!). **Recall**: of all actual positives, how many did we catch (critical for cancer screening/fraud!).",
      },
      {
        q: "What is data leakage and give one common example?",
        a: "When information from the test set or future leaks into training—e.g., fitting a `StandardScaler` or imputer on the ENTIRE dataset *before* `train_test_split`, inflating test scores artificially.",
      },
      {
        q: "Why do tree ensembles (XGBoost / Random Forest) often beat neural nets on tabular CSVs?",
        a: "They handle mixed numeric/categorical splits, outliers, and unscaled features naturally on medium-sized structured tables with far less tuning.",
      },
      {
        q: "How do you handle imbalanced datasets?",
        a: "Choose better metrics (PR-AUC, F1, recall@k), use class weights, tune decision thresholds carefully, or try cautious resampling strictly *inside* training folds only.",
      },
    ],
    relatedConceptIds: ["overfitting-underfitting", "metrics-confusion-f1", "feature-engineering-leakage", "cross-validation"],
    relatedRoadmapIds: ["ml-engineer", "data-scientist"],
    sources: [{ label: "scikit-learn User Guide", url: "https://scikit-learn.org/stable/user_guide.html", note: "Official reference for pipelines, splits, and metrics." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Always tie answers back to one metric or bug from your own project.",
  },
  {
    id: "interview-tech-llm-genai",
    title: "Technical: AI Engineer, LLM & RAG Interview Questions",
    category: "Interview",
    difficulty: "Intermediate",
    summary:
      "Modern interview questions covering LLMs, RAG, embeddings, agents, hallucinations, latency, cost, and evaluation for AI Engineer internships and roles.",
    whyItMatters:
      "AI interviews rapidly skip hype and test real engineering judgment: grounding, chunking trade-offs, eval sets, and prompt-injection defense.",
    example:
      "When asked 'How would you reduce hallucinations?', structure your answer cleanly: **Retrieve verified docs (RAG) → strict grounding prompt + citations → eval suite with unanswerable cases → refuse honestly when missing**.",
    faqs: [
      {
        q: "When should you use RAG vs. Fine-Tuning?",
        a: "Use **RAG** when knowledge changes frequently, comes from private docs, or needs source citations. Use **Fine-Tuning** to adapt output style, strict format, or narrow domain task patterns—often after trying prompting/RAG first.",
      },
      {
        q: "How do you debug a RAG app returning wrong answers?",
        a: "Split debugging in two! Check **retrieval first** (did the right chunk even enter top-k? Try chunk size/overlap, hybrid BM25 + vectors, reranking). Only fix prompts/generation *after* retrieval works.",
      },
      {
        q: "Workflow vs. AI Agent — when use which?",
        a: "Fixed predictable steps → **deterministic workflow** (cheaper, safer, easier to debug). Dynamic open-ended tool decisions → **agent** (with step caps, timeouts, and strict tool permissions).",
      },
      {
        q: "What is Temperature vs. Top-p?",
        a: "**Temperature** rescales next-token probabilities (`0` = deterministic/focused; higher = more varied). **Top-p** (nucleus sampling) restricts sampling to the smallest token set summing to probability `p`.",
      },
      {
        q: "What is KV-cache and why does it cut latency?",
        a: "During token-by-token decoding, KV-cache reuses previously computed attention Keys and Values so the model doesn't recompute the entire prompt on every single generated token.",
      },
    ],
    relatedConceptIds: ["llm", "rag", "fine-tuning", "agents", "model-evaluation", "kv-cache"],
    relatedRoadmapIds: ["ai-engineer", "ai-agents"],
    sources: [{ label: "Hugging Face LLM Course", url: "https://huggingface.co/learn", note: "Open foundational course on Transformers and LLMs." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Cross-check with Algorithms Library → ChatGPT / LLMs.",
  },
  {
    id: "interview-tech-system-design",
    title: "Technical: Fresher System Design & Backend Basics",
    category: "Interview",
    difficulty: "Intermediate",
    summary:
      "Entry-level architecture discussions testing whether you understand APIs, caching, databases, scaling bottlenecks, and clean trade-offs.",
    whyItMatters:
      "Freshers aren't expected to design Netflix from memory—officers simply check if you ask clarifying questions and reason cleanly step by step.",
    example:
      "Design a **URL shortener** calmly: Requirements (short link -> redirect, reads >> writes) → Base62 hash/ID key → indexed SQL/KV store → Redis cache for hot links → HTTP `301`/`302` redirect trade-off.",
    faqs: [
      {
        q: "How do I structure any system-design answer?",
        a: "1) Clarify requirements & scale → 2) High-level API endpoints & DB schema → 3) Core flow diagram → 4) 1–2 bottlenecks (caching, indexing, rate limits, queues) → 5) Honest trade-offs.",
      },
      {
        q: "SQL vs. NoSQL — how do you decide?",
        a: "Strong relations, transactions, ACID guarantees (payments, bookings) → **SQL** (Postgres). Flexible nested documents or massive key-value lookups → **NoSQL** (MongoDB/Redis/DynamoDB).",
      },
      {
        q: "What is caching and its biggest risk?",
        a: "Storing hot read results in fast memory (Redis) to cut DB load and latency. Biggest risk: **stale data** (solved with sensible TTL expiry or explicit invalidation on updates).",
      },
      {
        q: "What is idempotency in REST APIs (and why Razorpay/UPI care)?",
        a: "Sending the same request twice produces the exact same safe effect—vital for payment APIs so a flaky mobile retry never charges a student twice!",
      },
    ],
    relatedConceptIds: ["system-design-basics", "apis-rest-http", "latency-throughput"],
    relatedRoadmapIds: ["system-design", "backend", "software-architect"],
    sources: [{ label: "MDN Web Docs — HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview", note: "HTTP methods, status codes, and caching basics." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Pair with Algorithms Library (Google Search, Uber, Zomato/Swiggy).",
  },

  // --- Group Discussion & Final Day Checklist ---
  {
    id: "interview-gd-managerial",
    title: "Campus: Group Discussion (GD), Guesstimates & Managerial Round",
    category: "Interview",
    difficulty: "Beginner",
    summary:
      "Common extra rounds in Indian campus drives testing calm communication, structured thinking, listening skills, and practical ethics under ambiguity.",
    whyItMatters:
      "Loudest speakers often get eliminated—evaluators look for whoever moves the group forward with crisp structure and balanced facts.",
    example:
      "For a **guesstimate** ('How many cups of chai are sold in Bengaluru daily?'), break it cleanly top-down: Population → % adults drinking chai → avg cups/day → verify sanity of the final range aloud.",
    faqs: [
      {
        q: "How do I stand out politely in an aggressive Group Discussion?",
        a: "Don't shout. Enter once with a clear framework (2–3 angles), acknowledge a peer's valid point by name, bring 1 grounded fact/example, and help summarize neutrally near the end.",
      },
      {
        q: "What if a managerial officer asks an ambiguous scenario ('Your manager disagrees with you')?",
        a: "Clarify constraints calmly, back your idea with small data/prototype evidence, listen to their priority (deadline/cost/risk), and commit constructively once the team decides.",
      },
      {
        q: "How should I solve puzzles or guesstimates when I don't know the exact number?",
        a: "Nobody wants the exact number! State reasonable assumptions transparently, show clean arithmetic, and sanity-check whether your answer sounds absurd or realistic.",
      },
    ],
    relatedConceptIds: ["interview-hr-behavioral-star", "resumes-interviews"],
    relatedRoadmapIds: ["product-manager", "data-scientist", "data-analyst"],
    sources: [{ label: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", note: "General preparation reference." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Practice 1 timed 2-minute summary aloud before GD day.",
  },
  {
    id: "interview-mock-checklist",
    title: "Prep: Day-Before Checklist & Virtual/Offline Etiquette",
    category: "Interview",
    difficulty: "Foundations",
    summary:
      "Simple logistical checks that eliminate avoidable panic before online video interviews and in-person campus drives.",
    whyItMatters:
      "Clean audio, working demo links, honest sleep, and calm pacing protect all the weeks of study you already put in.",
    example:
      "Keep a single 1-page cheat sheet nearby for revision: 2 projects (4-step summary), 4 STAR stories, 2 questions to ask the officer, and exact live links checked the night before.",
    faqs: [
      {
        q: "What should I check the night before an online interview?",
        a: "Mic, webcam, quiet lighting, stable internet + phone hotspot backup, charged laptop, clean desktop (no messy tabs during screen share), IDE/editor ready, and a PDF copy of your resume.",
      },
      {
        q: "What if I forget a syntax line or freeze mid-answer?",
        a: "Pause calmly for 3 seconds (totally normal!), say 'Let me think through that step by step,' or honestly note 'I don't recall the exact flag name, though conceptually I would use [approach].'",
      },
      {
        q: "Should I bluff an answer I genuinely don't know?",
        a: "Never! Experienced officers catch bluffs instantly and trust plummets. Admit the gap calmly and explain how you'd reason through or verify it from official docs.",
      },
      {
        q: "Is a short thank-you note useful after the interview?",
        a: "When contact email is shared appropriately, a brief 3-line professional note thanking them for their time and referencing one specific discussion topic leaves a polished impression.",
      },
    ],
    relatedConceptIds: ["interview-hr-intro", "interview-hr-questions-to-ask", "interview-tech-projects"],
    relatedRoadmapIds: ["ai-engineer", "backend", "data-scientist"],
    sources: [{ label: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development", note: "General developer preparation reference." }],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft student interview guide. Confirm exact dress code/platform rules in your official invite email.",
  },
];
