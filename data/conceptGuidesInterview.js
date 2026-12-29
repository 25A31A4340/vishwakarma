/**
 * Deep student guides for the 16 INTERVIEW_CONCEPTS (`data/conceptsInterview.js`).
 * Zero boilerplate — every entry explains the structure/rubric, a real campus/fresher
 * example showing how strong framing helps, key terms, mistakes, hands-on practice,
 * and extra FAQs.
 */
export const CONCEPT_GUIDES_INTERVIEW = {
  "interview-hr-intro": {
    howItWorks: [
      "**Start with Present (15 sec)**: Name, current degree/branch, college, and the main engineering area you focus on right now.",
      "**Bridge to Proof (35–45 sec)**: Pick 1–2 concrete projects, internships, or hackathons—highlight *what problem you solved, your exact role, and one measurable or concrete outcome*.",
      "**Close with Future / Fit (15 sec)**: Briefly connect why this specific company/role is the natural next step for what you enjoy building.",
      "**Stop cleanly at 60–90 seconds**: Let the interviewer steer where to zoom deeper instead of listing your entire resume out loud.",
    ],
    realWorldExample: {
      title: "Turning a Generic Opener into an Instant Hook",
      scenario: "Instead of *\"I am from Hyderabad, my hobbies are cricket, and I know C, Java, Python, HTML, SQL...\"*, a student opens with building a campus RAG Q&A tool that cut manual handbook lookup and cites exact pages.",
      howItHelps: "Interviewers immediately remember you as 'the student who shipped a real tool' and ask follow-up questions about *your strongest project*—letting you guide the rest of the interview!",
    },
    keyTerms: [
      "**Present–Past–Future Arc**: Clean 3-part intro flow keeping answers crisp and logical.",
      "**Anchor Project**: The single best project you casually mention so the panel invites a deep dive on it.",
      "**Signal vs. Filler**: Outcomes and technical choices (signal) vs. reciting hobbies and every school grade (filler).",
    ],
    mistakes: [
      "Monologuing for 4–5 minutes without pausing—interviewers tune out fast.",
      "Sounding robotically memorized word-for-word instead of speaking from 3 calm bullet cues.",
      "Name-dropping frameworks you cannot actually defend if asked a follow-up question.",
    ],
    tryIt: [
      "Record a 75-second voice memo of your intro on your phone, listen once, and cut every filler sentence.",
      "Write two tiny tail lines: one for a Product/AI role and one for a Software/IT Services role.",
    ],
    extraFaqs: [
      {
        q: "Should I mention my family background or hometown?",
        a: "Only briefly if the HR interviewer specifically asks for personal background. In tech/panel rounds, focus 90%+ on your skills, projects, and learning.",
      },
      {
        q: "What if I have zero internships yet?",
        a: "Totally normal for freshers! Lead with 1–2 genuine GitHub projects, hackathon work, teaching/club contributions, or open-source PRs instead.",
      },
    ],
  },
  "interview-hr-strengths-weaknesses": {
    howItWorks: [
      "**Strength = Trait + Proof**: Never stop at adjectives like 'hardworking'—immediately attach a real mini-story showing *when* that strength solved a problem.",
      "**Weakness = Real + Safe + Improving**: Choose a genuine skill gap (not a fake humblebrag like 'I work too hard' and not a fatal flaw like 'I miss deadlines'), then show the exact habit fixing it.",
      "**Verify alignment**: Make sure your strength fits the target role (e.g., structured debugging, calm communication, fast documentation) and your weakness doesn't disqualify it.",
    ],
    realWorldExample: {
      title: "Credible Weakness That Builds Trust",
      scenario: "A student says: *\"Earlier I jumped straight into coding without writing down edge cases, causing late debugging. Now I spend 10 minutes drafting test inputs before coding—which caught 4 bugs early in my last project.\"*",
      howItHelps: "HR immediately trusts your self-awareness and sees concrete growth mindset instead of rolling their eyes at rehearsed clichés.",
    },
    keyTerms: [
      "**Evidence-Backed Strength**: Claim paired with one concrete team/project moment.",
      "**Action Loop**: The measurable habit or tool you currently use to improve a weakness.",
      "**Humblebrag Trap**: Disguised boasting (*'I am too much of a perfectionist'*) that signals low self-awareness.",
    ],
    mistakes: [
      "Giving a red-flag weakness like 'I get angry in teams', 'I procrastinate', or 'I hate writing code'.",
      "Listing 5 vague adjectives with zero stories.",
      "Stopping after stating the weakness without explaining what changed.",
    ],
    tryIt: [
      "Write down 2 strengths with a 2-sentence proof story each.",
      "Pick 1 real past habit mistake (e.g., shy in demos, weak SQL joins, skipping tests) and write the exact weekly habit improving it.",
    ],
    extraFaqs: [
      {
        q: "Can I use a technical gap as my weakness?",
        a: "Yes—provided it isn't the core requirement of the job and you are actively closing it (e.g., learning Docker or system design basics with a real mini-project).",
      },
      {
        q: "What if they ask for 3 strengths on the spot?",
        a: "Pick distinct angles: one technical (debugging/fundamentals), one execution (breaking big tasks down), and one people skill (clear writing/listening).",
      },
    ],
  },
  "interview-hr-behavioral-star": {
    howItWorks: [
      "**S — Situation (10%)**: Set quick context—team size, course/hackathon, what was on the line.",
      "**T — Task (10%)**: State *your exact responsibility* inside that moment.",
      "**A — Action (60%)**: Spend most of your answer explaining the concrete steps *you* took, choices considered, and trade-offs handled ('I', not just 'we').",
      "**R — Result & Reflection (20%)**: Share the real outcome AND one habit you learned for next time.",
    ],
    realWorldExample: {
      title: "Handling a Team Conflict Right Before a Hackathon Demo",
      scenario: "A teammate pushed untested code breaking the login page 3 hours before judging. Instead of blaming them, you paired calmly, rolled back via Git, split a quick test checklist, and still delivered a working demo.",
      howItHelps: "The interviewer sees ownership, emotional maturity, calm debugging under pressure, and respect for teammates—qualities every engineering manager actively looks for.",
    },
    keyTerms: [
      "**STAR Framework**: Situation → Task → Action → Result (+ brief lesson).",
      "**Story Bank**: 5 reusable real stories (conflict, failure, deadline crunch, leadership, fast learning) mapped to dozens of HR prompts.",
      "**'I' vs. 'We' Clarity**: Crediting your team fairly while clearly stating what *you personally* executed.",
    ],
    mistakes: [
      "Spending 80% of the answer on backstory and rushing the actual action.",
      "Blaming professors, teammates, or 'bad luck' without owning your share.",
      "Using a fake-sounding story where nothing actually went wrong.",
    ],
    tryIt: [
      "Fill a 5-row STAR table using real college labs, hackathons, clubs, or group projects.",
      "Practice telling your failure story out loud without sounding defensive—end with what you now do differently.",
    ],
    extraFaqs: [
      {
        q: "Can one project story answer multiple HR questions?",
        a: "Yes! Emphasize different actions from the same real project—debugging for 'biggest challenge', Git workflow for 'conflict', or self-teaching for 'fast learning'.",
      },
      {
        q: "How long should a STAR answer be?",
        a: "Aim for ~90–120 seconds. Pause at the end so the interviewer can ask follow-up details if interested.",
      },
    ],
  },
  "interview-hr-company-fit": {
    howItWorks: [
      "**Research 3 real anchors**: Company's flagship product/business model, one engineering/AI challenge they solve, and one public engineering blog post or student program.",
      "**Connect 'You → Them'**: Show how *your* actual projects or coursework align with what *that* team genuinely builds.",
      "**Keep 5-year goals grounded**: Focus on skills, ownership, and impact (becoming reliable at production systems/ML, mentoring juniors), never rigid job titles or promising to quit for an MBA.",
    ],
    realWorldExample: {
      title: "Answering 'Why Flipkart?' With Real Product Context",
      scenario: "Instead of *\"Flipkart is a big famous company with good salary\"*, a candidate cites reading about Big Billion Days peak traffic or typo-tolerant Indian search, connecting it directly to their mini BM25 + embeddings search project.",
      howItHelps: "You instantly stand out from 95% of generic answers—proving genuine curiosity and effort! Use Project S's **Dream Companies** pages for fast, honest company facts.",
    },
    keyTerms: [
      "**Specific Anchor**: A real product, engineering challenge, or blog concept proving you actually researched the company.",
      "**Mutual Fit**: Showing both why the role fits your growth *and* what value you bring early.",
      "**Role Alignment**: Connecting what you say to the exact JD (product engineering vs. consulting vs. analytics).",
    ],
    mistakes: [
      "Copy-pasting the same generic 'reputed global leader' answer across every company.",
      "Mentioning wrong products or confusing competitors (double-check before walking in!).",
      "Sounding uncertain about engineering when asked 5-year goals (unless the role genuinely fits).",
    ],
    tryIt: [
      "Before any interview, read that company's profile in **Dream Companies** and write 3 honest bullet notes: product, engineering problem, and your matching project.",
      "Check the company's official engineering blog for 1 real article title you genuinely found interesting.",
    ],
    extraFaqs: [
      {
        q: "Is it okay to admit I'm also interviewing elsewhere?",
        a: "Yes—stay polite and honest without bragging or naming random offers unfairly. Emphasize genuine interest in the role at hand.",
      },
      {
        q: "What if they ask 'Why should we hire you over others?'",
        a: "Don't put other candidates down. Summarize 2–3 verified strengths tied to the JD—solid fundamentals, one shipped project, and calm teamwork/learning speed.",
      },
    ],
  },
  "interview-hr-logistics": {
    howItWorks: [
      "**Prepare honest baselines before the call**: Know your real location flexibility, notice/graduation date, academic gaps, and shift comfort so you never contradict your form.",
      "**Handle CTC calmly**: As a fresher on campus, pay bands are usually fixed. For off-campus roles, say you researched typical market bands for the role/city and are eager to learn the full offer structure—never invent fake competing offers.",
      "**Address gaps/backlogs plainly**: One calm factual sentence (reason + what changed + proof of current focus/projects), zero guilt or over-explaining.",
    ],
    realWorldExample: {
      title: "Answering a 1-Year Study/Prep Gap Smoothly",
      scenario: "A student says: *\"I took a break after graduation to support family responsibilities while completing two SQL/Python projects and keeping my CS fundamentals sharp. I'm fully ready to start onsite now.\"*",
      howItHelps: "HR primarily checks reliability, honesty, and readiness—not perfection. Calm clarity closes the topic in 20 seconds and moves right back to your strengths.",
    },
    keyTerms: [
      "**Fixed vs. Variable CTC**: Base in-hand pay + bonuses/PF/ESOPs—always read the official offer breakdown carefully before signing.",
      "**Service Agreement / Bond**: Legally check exact terms, duration, and exit clauses with parents/mentors—never assume verbal promises override written contracts.",
      "**Relocation Readiness**: Confirming honest willingness to move or hybrid/onsite expectations stated in the official JD.",
    ],
    mistakes: [
      "Saying 'yes' blindly to relocation/shifts during HR and backing out right at offer stage.",
      "Getting defensive about backlogs, CGPA, or gaps.",
      "Trusting anonymous rumor numbers instead of official JD/offer letters.",
    ],
    tryIt: [
      "Write a calm 2-sentence answer for each sensitive item in *your* background (if any)—gap, low sem, relocation, or CTC expectation.",
      "Read every official JD carefully for location, work mode, and graduation year *before* applying.",
    ],
    extraFaqs: [
      {
        q: "Should I ask about salary right at the start of round 1?",
        a: "Usually wait until HR/recruiter brings it up or near final confirmation—unless the listing omitted pay and you're clarifying a major dealbreaker politely.",
      },
      {
        q: "What if I truly cannot relocate right now?",
        a: "Be polite and transparent early rather than wasting multiple rounds on a strictly onsite role in another city.",
      },
    ],
  },
  "interview-hr-questions-to-ask": {
    howItWorks: [
      "**Ask about real day-to-day work**: Understanding onboarding, first-90-day expectations, or team projects shows genuine builder energy.",
      "**Match the person**: Ask **engineers** about architecture, code reviews, or tech debt; ask **HR** about team structure, training, and next steps/timeline.",
      "**Pick 2 crisp questions**: Watch the clock—never keep an interviewer 15 minutes past the slot.",
    ],
    realWorldExample: {
      title: "Strong Closer That Leaves a Memorable Impression",
      scenario: "At minute 42, you ask: *\"What does a strong fresher/intern actually ship in their first 90 days on this team?\"* — sparking a warm 3-minute conversation about real systems you'll work on.",
      howItHelps: "Turns the ending from an awkward interrogation into a peer conversation *and* gives you honest clues about whether the team actually mentors juniors!",
    },
    keyTerms: [
      "**First-90-Days Signal**: Reveals whether onboarding is structured and expectations are healthy.",
      "**Mentorship & Review Culture**: Shows how juniors receive feedback on PRs and designs.",
      "**Timeline Check**: Polite question clarifying when candidates typically hear back.",
    ],
    mistakes: [
      "Saying 'No questions, everything is clear' when given a genuine invitation.",
      "Asking things already answered right in the first paragraph of the JD or company homepage.",
      "Pressuring the interviewer for an instant pass/fail verdict on the call.",
    ],
    tryIt: [
      "Save 3 go-to questions in your notes before every interview (1 technical, 1 team/growth, 1 timeline).",
      "Listen actively during the interview and turn one interesting thing they mentioned into your closing question!",
    ],
    extraFaqs: [
      {
        q: "What if the interviewer literally has zero minutes left?",
        a: "Read the room warmly: *\"I know we're at time—thank you so much for chatting! Could I briefly ask when I might expect next-step updates?\"*",
      },
      {
        q: "Is it okay to ask what AI/tools the team uses day to day?",
        a: "Yes! Asking thoughtfully about testing, review, and AI tooling shows modern curiosity.",
      },
    ],
  },
  "interview-tech-projects": {
    howItWorks: [
      "**30-second overview first**: Problem → Users → Tech stack → Your exact role.",
      "**Draw the data/request flow**: Explain step by step how an input travels through UI → API → DB/Model → output.",
      "**Defend 2–3 real trade-offs**: Why SQL over NoSQL? Why RAG instead of fine-tuning? Why chunk size 500? Honest trade-offs impress interviewers far more than buzzwords.",
      "**Own limitations & next fix**: Mention one real bug you hit, how you debugged it, and what you'd improve next.",
    ],
    realWorldExample: {
      title: "Standing Out With One Honest Debugging Story",
      scenario: "When asked *\"What broke in your project?\"*, a student explains their chatbot initially hallucinated on missing docs—so they printed retrieved chunks, added similarity thresholds, and tested a 20-question eval sheet.",
      howItHelps: "Proves you genuinely *built* and understood the repo yourself instead of blindly copying a YouTube tutorial.",
    },
    keyTerms: [
      "**Architecture Flow**: Simple box-and-arrow mental map of components and data movement.",
      "**Trade-off Reasoning**: Choosing option A over B for concrete reasons (cost, latency, simplicity, team size).",
      "**Failure / Bug Story**: Real snag you diagnosed using logs, tests, or profiling.",
    ],
    mistakes: [
      "Listing 5 giant buzzword projects on your resume when you can't explain even the database schema of 1.",
      "Reciting library names without explaining *why* they were needed.",
      "Saying 'nothing went wrong, it worked on the first try'—sounds unconvincing or fake.",
    ],
    tryIt: [
      "Open your top GitHub repo README and write 4 lines: problem, flow diagram, 1 trade-off, 1 known limitation.",
      "Ask a friend to point at *any* line in your resume and grill you 'Why did you use that?' twice in a row.",
    ],
    extraFaqs: [
      {
        q: "Can a small well-understood project beat a huge copied AI clone?",
        a: "Every single time. Interviewers spot copy-paste clones in 60 seconds when candidates can't explain basic API errors or edge cases.",
      },
      {
        q: "What if I built the project inside a 4-person college team?",
        a: "Be 100% honest about which files/modules you owned personally, while still understanding how your part connects to the whole system.",
      },
    ],
  },
  "interview-tech-dsa": {
    howItWorks: [
      "**Clarify first (1–2 min)**: Confirm input types, empty/negative/duplicate edge cases, size limits (`n`), and expected output.",
      "**Brute force → Optimize**: Voice a simple working approach first, notice its bottleneck (e.g., nested loop `O(n²)`), then reach for the right pattern (HashMap, Two Pointers, Sliding Window, Heap, Binary Search, BFS/DFS, DP).",
      "**Dry-run before finishing**: Walk a small example + 1 edge case (empty, size 1, duplicates) variable-by-variable through your code.",
      "**State Time & Space complexity**: Explain both clearly—including recursion stack or auxiliary map memory.",
    ],
    realWorldExample: {
      title: "Staying Calm When Stuck on a Sliding-Window Problem",
      scenario: "You forget the exact optimal trick on a live coding call. Instead of going silent for 8 minutes, you say *\"Let me write the O(n²) check first, then inspect repeated work inside the inner loop\"*—immediately spotting how a HashMap drops it to O(n).",
      howItHelps: "Interviewers grade *how you think and communicate* while solving, not silent perfection. Talking clearly also invites helpful hints!",
    },
    keyTerms: [
      "**Core Pattern Toolkit**: Hashing, Two Pointers, Sliding Window, Stack/Queue, Binary Search, Trees/Graphs (BFS/DFS), Greedy, DP.",
      "**Dry Run / Trace Table**: Stepping through variables manually on concrete test inputs.",
      "**Time / Space Complexity**: Big-O growth of operations and extra memory as input size `n` increases.",
    ],
    mistakes: [
      "Typing immediately in silence before confirming constraints or edge cases.",
      "Memorizing solutions without understanding *why* the pattern triggers on similar problems.",
      "Forgetting `n = 0`, single-element arrays, integer overflow, or duplicate values during dry run.",
    ],
    tryIt: [
      "Pick 2 easy/medium array/string problems and solve them out loud on a blank doc/notepad (no autocomplete!).",
      "Keep a tiny mistake log: `problem | pattern missed | edge case missed`.",
    ],
    extraFaqs: [
      {
        q: "How much DSA is enough for fresher product vs. AI/data roles?",
        a: "Product SWE roles test arrays, strings, hashing, trees, graphs, and basic DP steadily. Data/AI roles typically lean lighter on tricky DP and heavier on Python, SQL, hashing, and stats—check live JDs!",
      },
      {
        q: "What language should I use in coding rounds?",
        a: "Whichever language you write cleanly under stress (commonly Python, Java, or C++). Just be solid on its built-in collections and sorting complexities.",
      },
    ],
  },
  "interview-tech-oops-dbms-os": {
    howItWorks: [
      "**OOPs (4 pillars + design)**: Encapsulation, Abstraction, Inheritance, Polymorphism—always pair definition with one real software example (e.g., payment gateway interface).",
      "**DBMS**: Normalization (1NF–3NF), Primary/Foreign Keys, ACID transactions, B-tree indexing trade-offs (faster reads, slower writes), and basic isolation levels.",
      "**OS**: Process vs. Thread, Deadlock (4 conditions + prevention), Scheduling, Virtual Memory / Paging, and Mutex vs. Semaphore.",
      "**Computer Networks**: OSI/TCP-IP layers, TCP vs. UDP, HTTP vs. HTTPS (TLS handshake basics), DNS lookup, and what happens when you type a URL.",
    ],
    realWorldExample: {
      title: "Answering 'What Happens When You Type a URL in Chrome?'",
      scenario: "You trace DNS lookup → TCP 3-way handshake → TLS encryption → HTTP GET → Server/DB index query → Browser HTML/CSS/JS rendering cleanly in 60 seconds.",
      howItHelps: "One classic interview question shows whether you connect textbook OS, Networks, and DBMS into real software instead of memorizing isolated exam slides!",
    },
    keyTerms: [
      "**ACID**: Atomicity, Consistency, Isolation, Durability—why bank transfers don't vanish half-way.",
      "**Deadlock Conditions**: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.",
      "**Process vs. Thread**: Isolated memory space vs. shared memory inside one process (lighter context switch, needs locking).",
      "**Index Trade-off**: Speeds `SELECT`/`WHERE` drastically using extra storage and slightly slower `INSERT`/`UPDATE`.",
    ],
    mistakes: [
      "Reciting robotic dictionary definitions without a single real-world analogy or code example.",
      "Knowing `JOIN` syntax while blanking out on primary/foreign keys or normalization.",
      "Confusing TCP (reliable, ordered) with UDP (fast, connectionless — streaming/DNS/games).",
    ],
    tryIt: [
      "Explain each of the 4 CS pillars (OOP, DBMS, OS, CN) out loud using *one* everyday app (like WhatsApp or UPI).",
      "Practice drawing the 4-step deadlock cycle and naming one way to break it.",
    ],
    extraFaqs: [
      {
        q: "Do interviewers really ask OS and CN for fresher web/AI roles?",
        a: "Yes—especially at core tech, IT services, cloud, networking, and semiconductor companies, where fundamentals predict debugging speed.",
      },
      {
        q: "Should I memorize all 7 OSI layers in order?",
        a: "Knowing them is easy (5 min), and focus even more on practical TCP/IP concepts: IP, TCP/UDP, DNS, HTTP status codes, and TLS.",
      },
    ],
  },
  "interview-tech-python": {
    howItWorks: [
      "**Data model & mutability**: Lists/dicts/sets are mutable (passed by object reference); ints/strings/tuples are immutable—explains `==` vs `is` and mutable default arg bugs.",
      "**Memory & performance**: List/dict lookups (`O(1)` avg hash table), generators (`yield`) for lazy streaming without blowing RAM, and shallow vs. deep copy.",
      "**Language idioms**: Comprehensions, context managers (`with open(...)`), decorators, `*args`/`**kwargs`, and clean `try/except` with specific exceptions.",
      "**Runtime behavior**: GIL (Global Interpreter Lock)—why threads help I/O-bound tasks while `multiprocessing` helps CPU-bound Python work.",
    ],
    realWorldExample: {
      title: "Fixing a Subtle Mutable Default Argument Bug",
      scenario: "A student explains why `def add_item(x, items=[]):` keeps leaking items across separate calls, and fixes it cleanly with `items=None`.",
      howItHelps: "Instant credibility signal in Python interviews—shows you actually understand how Python executes references in memory!",
    },
    keyTerms: [
      "**`==` vs. `is`**: Value equality vs. exact same object identity in memory.",
      "**Generator (`yield`)**: Produces items one by one lazily instead of allocating a giant list in RAM.",
      "**Decorator**: Wrapper function modifying behavior (e.g., logging, caching, timing) without editing the core function.",
      "**GIL**: CPython lock allowing one thread to execute Python bytecode at a time (use async/threads for I/O, processes for CPU).",
    ],
    mistakes: [
      "Using `except:` silently, hiding real bugs during debugging.",
      "Writing `for i in range(len(list))` when `enumerate()` or direct iteration is cleaner.",
      "Confusing shallow copy (`.copy()`) with `copy.deepcopy()` on nested lists/dicts.",
    ],
    tryIt: [
      "Predict the output of a mutable default arg, `a = [1,2]; b = a`, and a generator loop—then run them in Python to verify.",
      "Write a tiny `@timer` decorator measuring execution time of any function.",
    ],
    extraFaqs: [
      {
        q: "Why do data/AI interviews love NumPy & pandas questions alongside core Python?",
        a: "Vectorized NumPy operations run in compiled C loops and are orders of magnitude faster than plain Python `for` loops over millions of rows.",
      },
      {
        q: "Do I need to know Python internals like garbage collection?",
        a: "High-level familiarity (reference counting + cyclic GC) is plenty for fresher roles—focus most energy on clean coding and data structures.",
      },
    ],
  },
  "interview-tech-sql": {
    howItWorks: [
      "**Know logical execution order**: `FROM / JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`. This explains why aliases or aggregates fail inside `WHERE`!",
      "**Joins & NULL traps**: Master `INNER`, `LEFT`, `RIGHT`, `FULL`, and self-joins—and remember `NULL = NULL` is *unknown*, so use `IS NULL`.",
      "**Aggregations & Window Functions**: Use `GROUP BY` to collapse rows; use `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `LAG()`/`LEAD()` with `OVER (PARTITION BY ... ORDER BY ...)` to keep rows while ranking or comparing.",
      "**Performance & safety**: Use parameterized queries (never string-concat SQL!), pick selective indexes, and inspect plans with `EXPLAIN`.",
    ],
    realWorldExample: {
      title: "Classic '2nd Highest Salary per Department' Query",
      scenario: "An interviewer asks for the 2nd highest salary *inside every department*, handling ties cleanly.",
      howItHelps: "Reaching cleanly for a CTE + `DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC)` beats messy nested subqueries and passes edge cases like tied salaries immediately!",
    },
    keyTerms: [
      "**`WHERE` vs. `HAVING`**: Filters raw rows *before* grouping vs. filters grouped summaries *after* `GROUP BY`.",
      "**`RANK()` vs. `DENSE_RANK()` vs. `ROW_NUMBER()`**: Ties skip next rank (`1,1,3`), don't skip (`1,1,2`), or break arbitrarily (`1,2,3`).",
      "**CTE (`WITH ... AS`)**: Clean readable named step making complex queries easy to debug.",
      "**`UNION` vs. `UNION ALL`**: Removes duplicates (slower) vs. keeps all rows directly (faster).",
    ],
    mistakes: [
      "Using `NOT IN` when the subquery can contain `NULL` (returns 0 rows unexpectedly—prefer `NOT EXISTS`!).",
      "Forgetting `LEFT JOIN` filter placement: filtering the right table in `WHERE` accidentally turns it back into an `INNER JOIN`.",
      "Writing `COUNT(col)` when you meant `COUNT(*)` (remember `COUNT(col)` skips `NULL`s).",
    ],
    tryIt: [
      "Create 2 tiny tables in SQLite (`students`, `scores`) and solve: top-2 per branch with ties, students with zero submissions (`LEFT JOIN ... IS NULL`), and month-over-month change (`LAG`).",
      "Practice writing every query using clean CTEs so interviewers can read your logic effortlessly.",
    ],
    extraFaqs: [
      {
        q: "How often does SQL show up for AI/ML and SDE fresher rounds?",
        a: "Constantly! Almost every Data Analyst, Data Scientist, Backend, and IT Services round tests joins, grouping, NULLs, and window functions.",
      },
      {
        q: "Should I check SQL injection if asked about backend DB code?",
        a: "Yes—one sentence mentioning parameterized queries / prepared statements immediately earns security points.",
      },
    ],
  },
  "interview-tech-ml-ds": {
    howItWorks: [
      "**Frame the problem & baseline**: Classification, regression, ranking, or forecasting? Always mention a simple baseline (e.g., majority class or linear model) before fancy neural nets.",
      "**Prevent data leakage**: Split Train / Validation / Test *before* fitting scalers, imputers, or feature selection (and use time-based splits for forecasting!).",
      "**Pick business-aligned metrics**: Never blindly say 'accuracy'—imbalanced fraud/disease problems demand Precision, Recall, F1, or PR-AUC.",
      "**Diagnose bias vs. variance**: High train + low val error = underfitting; tiny train + huge val error = overfitting → add data, simplify, or regularize.",
    ],
    realWorldExample: {
      title: "Why 99% Accuracy Fails on UPI Fraud Detection",
      scenario: "Suppose only 1 in 1,000 transactions is fraud. A dumb model predicting 'NOT FRAUD' every single time hits 99.9% accuracy—yet catches **zero** actual thieves!",
      howItHelps: "Calling this out immediately shows real-world product judgment—leading straight into Recall, Precision, PR-AUC, and balancing false-alarm friction for users.",
    },
    keyTerms: [
      "**Data Leakage**: Accidentally letting test/future info peek into training, creating fake high scores that collapse live.",
      "**Precision vs. Recall**: Out of predicted positives how many are real vs. out of *all* real positives how many you caught.",
      "**L1 (Lasso) vs. L2 (Ridge)**: Sparse feature selection (shrinks some weights to 0) vs. smooth weight shrinking.",
      "**Feature Importance vs. Causation**: Correlation helps prediction, not necessarily proof that changing X *causes* Y.",
    ],
    mistakes: [
      "Scaling or filling missing values on the full dataset *before* `train_test_split`.",
      "Randomly shuffling time-series data (predicting yesterday from tomorrow!).",
      "Jumping straight to XGBoost/LLMs when simple SQL + Logistic Regression already answers the business goal.",
    ],
    tryIt: [
      "Walk one imbalanced dataset through Logistic Regression + Random Forest in scikit-learn and compare Accuracy vs. Precision/Recall/PR-AUC.",
      "Write 1 crisp bullet explaining every algorithm on your resume (assumptions, pros, cons, when NOT to use it).",
    ],
    extraFaqs: [
      {
        q: "Do I have to derive gradients from scratch on a whiteboard?",
        a: "Usually only intuition (slope, chain rule, vanishing gradients) unless applying to ML Research roles—focus first on trade-offs, leakage, and metrics.",
      },
      {
        q: "Bagging (Random Forest) vs. Boosting (XGBoost/LightGBM)?",
        a: "Bagging trains independent trees in parallel to cut variance; Boosting builds trees sequentially, each fixing previous errors to cut bias (watch overfitting!).",
      },
    ],
  },
  "interview-tech-llm-genai": {
    howItWorks: [
      "**RAG vs. Fine-tuning decision**: New/changing facts or citations → RAG first; strict output style/tone/small-model cost → fine-tuning after prompting baseline.",
      "**End-to-end RAG anatomy**: Clean chunking → hybrid search (BM25 + vector) → reranker → grounded prompt with citations → refusal rule.",
      "**Reliability & guardrails**: Strict JSON validation, prompt-injection defense (separate instructions from untrusted user docs), and least-privilege tool schemas.",
      "**Evaluation & cost**: Track faithfulness, retrieval Recall@K, latency (TTFT + tokens/sec), and token cost—not vibes.",
    ],
    realWorldExample: {
      title: "Debugging a Hallucinating Policy Bot in a System-Design Round",
      scenario: "An interviewer asks: *\"Our internal HR chatbot invents fake leave days. How would you fix it?\"* You systematically inspect retrieved chunks first, add hybrid search + citation display, enforce refusal rules, and build a 50-question eval set.",
      howItHelps: "Separates real AI Engineers from 'API wrapper' candidates—you show calm root-cause debugging across retrieval, prompts, UI trust, and evaluation!",
    },
    keyTerms: [
      "**TTFT (Time to First Token)**: How fast streaming starts responding (feels snappy to users).",
      "**Hybrid Search + Reranker**: Keyword + vector recall followed by sharper reordering.",
      "**Prompt Injection**: Untrusted document/user text trying to override system rules or exfiltrate secrets.",
      "**KV Cache / Quantization**: Core serving levers reducing latency and GPU VRAM cost.",
    ],
    mistakes: [
      "Answering 'use a bigger model' for every retrieval, latency, or security problem.",
      "Confusing RAG (runtime lookup) with fine-tuning (weight updates).",
      "Ignoring cost, rate limits, fallback timeouts, and evaluation during design answers.",
    ],
    tryIt: [
      "Practice sketching a 1-page RAG architecture box diagram from memory in 3 minutes (ingestion + query + eval + guardrails).",
      "Read **Tokens**, **RAG**, **Hallucinations & Grounding**, and **Model Evaluation** right inside Doubts & Basics.",
    ],
    extraFaqs: [
      {
        q: "Should I mention MCP or AI Agents even if the JD asks about RAG?",
        a: "Only when genuinely useful—in fact, explicitly explaining *when a simple deterministic RAG workflow beats an autonomous agent* wins huge engineering points!",
      },
      {
        q: "How do I explain Temperature and Top-p cleanly?",
        a: "Both control randomness in next-token sampling: lower temperature (0–0.2) gives focused factual/JSON replies; higher (0.7–1.0) adds variety for creative brainstorming.",
      },
    ],
  },
  "interview-tech-system-design": {
    howItWorks: [
      "**Clarify scope (3–5 min)**: Functional requirements (what users do), scale assumptions (users/sec, read vs. write heavy), and non-functional goals (latency, reliability).",
      "**Draw the simple MVP first**: Client → Load Balancer → Stateless API → Relational DB. Never jump straight to 12 microservices!",
      "**Identify bottlenecks & add building blocks**: Read-heavy? Add Redis cache or read replicas. Slow tasks? Add a message queue. Large files? Object storage + CDN. Duplicate payments? Idempotency keys.",
      "**Cover failure modes & trade-offs**: Rate limiting, retries with backoff, timeouts, monitoring logs/metrics, and *why* you chose each component.",
    ],
    realWorldExample: {
      title: "Designing a URL Shortener or College Notes Search API",
      scenario: "For a URL shortener, you clarify read-heavy traffic (100:1 reads vs. writes), sketch short-code generation + DB uniqueness, add Redis caching for viral links, and talk through 301 vs. 302 redirect trade-offs.",
      howItHelps: "Even freshers rarely need planetary Kubernetes plans—showing clear structured thinking, clean database tables, and honest bottleneck spotting immediately clears the bar!",
    },
    keyTerms: [
      "**Read-Heavy vs. Write-Heavy**: Decides caching, indexing, and replica strategy.",
      "**Cache-Aside Pattern**: Check cache first → miss fetches DB → saves in cache with TTL expiration.",
      "**Idempotency Key**: Unique request ID preventing double charges/writes when clients safely retry.",
      "**Rate Limiting**: Protecting APIs from accidental loops or abuse (e.g., per-IP / per-user token bucket).",
    ],
    mistakes: [
      "Throwing buzzwords ('Kafka + Kubernetes + Sharding!') without first asking how many users the system even has.",
      "Forgetting database schema, API endpoints, or failure handling.",
      "Not talking out loud about trade-offs (every design choice costs something!).",
    ],
    tryIt: [
      "Practice sketching 2 classic fresher designs in 15 minutes each: **URL Shortener** and **Rate-Limited Note Sharing API**.",
      "For each, force yourself to name *one* thing that breaks at 100× traffic and your simplest fix.",
    ],
    extraFaqs: [
      {
        q: "How deep does fresher system design go?",
        a: "Usually HLD basics (API, DB, cache, queues, CDN) + clean LLD/OOP classes. Start simple, stay structured, and verify exact assumptions with your interviewer.",
      },
      {
        q: "SQL vs. NoSQL—how do I choose cleanly in an interview?",
        a: "Pick SQL (Postgres/MySQL) when you have clear relations, complex joins, or strict transactions; pick NoSQL/key-value when you have huge flexible docs or simple high-speed key lookups.",
      },
    ],
  },
  "interview-gd-managerial": {
    howItWorks: [
      "**GD entry (first 2–3 points)**: Open calmly with structure (define scope + 2 clear angles) OR listen briefly and add one fresh point backed by a real example.",
      "**Build, don't shout**: Reference teammates by name (*\"Adding to Priya's point on privacy...\"*) and summarize balanced trade-offs when energy gets noisy.",
      "**Guesstimate method**: Clarify scope → break into logical top-down factors (population → urban share → smartphone share → frequency) → sanity-check the final order of magnitude out loud.",
      "**Managerial round**: Show ownership, honesty under pressure, calm prioritization, and willingness to learn quickly.",
    ],
    realWorldExample: {
      title: "Standing Out in a Noisy 10-Student Group Discussion",
      scenario: "While 4 students talk loudly over each other, you wait for a clean half-second pause, acknowledge both sides fairly, introduce one crisp Indian-student angle, and help guide the group to a balanced 30-second conclusion.",
      howItHelps: "Evaluators score listening, clarity, leadership, and respect—NOT volume! Being the calm synthesizer often gets shortlisted even when others spoke more words.",
    },
    keyTerms: [
      "**Balanced Synthesis**: Connecting pro and con arguments constructively without taking extreme ungrounded stances.",
      "**Sanity Check**: Checking if your guesstimate answer sounds physically believable (e.g., comparing against India's ~1.4B population).",
      "**Priority Framing**: Deciding what ships first vs. what waits when deadlines clash.",
    ],
    mistakes: [
      "Interrupting aggressively or repeating the exact same point louder.",
      "Staying 100% silent for the whole GD waiting for a 'perfect' moment.",
      "Guessing a random final number in guesstimates without showing step-by-step assumptions.",
    ],
    tryIt: [
      "Practice one quick guesstimate out loud in 3 minutes (e.g., *'How many cups of chai are sold daily near your campus?'*) keeping numbers round.",
      "For GD prep, practice summarizing any tech news story into: 1 fact, 1 upside, 1 risk, 1 balanced takeaway.",
    ],
    extraFaqs: [
      {
        q: "Should I pick a strict side in a controversial GD topic?",
        a: "State a thoughtful view clearly *while* acknowledging genuine trade-offs—evaluators reward nuance and reasoning over stubborn slogans.",
      },
      {
        q: "What if my guesstimate arithmetic is slightly off?",
        a: "Round cleanly (`1.4B → 1B` or `365 → 360`) and state assumptions clearly—interviewers care about logical decomposition, not exact trivia!",
      },
    ],
  },
  "interview-mock-checklist": {
    howItWorks: [
      "**Day-before tech & docs check**: Test camera, mic, lighting, backup hotspot, quiet desk, resume PDF, official JD copy, and blank notepad/water.",
      "**Resume & project refresh**: Re-read every single bullet on your resume—be ready to defend projects, trade-offs, and core SQL/Python/DSA topics without scrambling.",
      "**During the call**: Look near the camera lens when speaking, smile naturally, pause 2 seconds to think before answering, and write down interviewer tips/feedback right after.",
      "**Graceful error recovery**: Audio froze or brain blanked? Politely ask for a moment or ask them to repeat—never panic or bluff blindly.",
    ],
    realWorldExample: {
      title: "Avoiding a Last-Minute Screen-Share Panic",
      scenario: "Before joining a virtual coding round, a student closes private tabs, turns on Do Not Disturb, keeps their GitHub README open in one clean window, and verifies their IDE font is readable over screen share.",
      howItHelps: "Zero technical distractions means 100% of your calm mental energy goes into listening clearly and solving the actual problems!",
    },
    keyTerms: [
      "**Backup Plan**: Phone hotspot + headphones + charger ready in case Wi-Fi drops.",
      "**2-Second Pause**: Brief thoughtful pause before replying—stops rambling and buys clarity.",
      "**Post-Interview Retro**: Writing down every question you struggled with within 15 minutes while memory is fresh.",
    ],
    mistakes: [
      "Cramming 40 brand-new LeetCode problems at 2 AM before an interview instead of sleeping.",
      "Forgetting to check the exact timezone, meeting link, or dress code the evening before.",
      "Reading answers off a second screen while pretending to think (interviewers notice eye motion immediately and it hurts trust).",
    ],
    tryIt: [
      "Run a 5-minute dry test call with a friend the night before to verify mic volume, lighting, and screen share clarity.",
      "Write a calm post-interview note after every mock or real interview: *3 things went well + 1 gap to practice tomorrow*.",
    ],
    extraFaqs: [
      {
        q: "What should I wear for a virtual student tech interview?",
        a: "Clean, neat, distraction-free clothing (solid shirt/polo/kurta) in a well-lit quiet spot—you don't need a tuxedo for SWE roles unless the invite explicitly specifies formal attire.",
      },
      {
        q: "Should I send a brief thank-you message afterward?",
        a: "If you have the recruiter/interviewer's contact email (appropriately shared), one short polite 2-sentence thank-you referencing something you enjoyed discussing is thoughtful and professional.",
      },
    ],
  },
};
