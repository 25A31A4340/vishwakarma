/**
 * Version 3 — Distinct, Interconnected Student Lessons for Movies & Biographies (`data/movieLessons.js`).
 *
 * Each title has first 3 of 5 genuinely unique lessons per title (combined with movieExtraLessons.js for a full 5-part arc):
 *   Lesson 1 -> Core Product / Technical Insight
 *   Lesson 2 -> Team / Scaling / Human Reality that complicates Lesson 1
 *   Lesson 3 -> Judgment / Ethics / Critical Thinking uniting Lessons 1 & 2
 *
 * Zero repeated boilerplate across lessons. Original educational summaries only —
 * zero scripts, quotes, or copyrighted full content.
 */

export const MOVIE_LESSONS = {
  "the-social-network": [
    {
      title: "1. Ship a Clean Campus MVP Fast",
      pillLabel: "1. Ship MVP Fast",
      connection: "Part 1 of 5 — Starts the arc: how a tiny working site sparked adoption before any grand business plan existed.",
      summary: "The early campus launch succeeded because it solved one simple social question cleanly — 'who is in my college right now?' — instead of waiting months to build every feature imaginable.",
      deepDive: "**Why speed + simplicity beat perfection early:** Students didn't adopt the site for flashy graphics or AI features; they opened it because real classmates were already on it and onboarding took seconds. Notice the viral loop: **one university domain -> instant trust -> friends inviting friends**.\n\n**Next connection (→ Lesson 2):** Shipping fast solves *product adoption*, yet rapid growth instantly puts pressure on friendships, roles, and ownership agreements.",
      keyPoints: [
        "**Solve one narrow group first:** Launching inside one campus created dense activity immediately instead of spreading thin worldwide.",
        "**Working prototype > slide deck:** Real users give honest feedback in hours once they can click a live URL.",
        "**Keep version 1 minimal:** Profile, college email check, and basic connections were enough to trigger organic growth.",
      ],
      example: "Suppose you build a hostel textbook-exchange app. Launch it only for your own college batch first (with campus email verification and 1 working listing form) before adding chat, payments, or 50 cities.",
      mistakes: [
        "Spending 6 months designing a giant logo and backend microservices before 10 classmates even test your idea.",
        "Launching to 'everyone in India' on day 1 when empty feeds feel dead to new visitors.",
      ],
      practiceSteps: [
        "Pick one small problem faced by your hostel, department, or coding club.",
        "Trim your idea down to the ONE core screen that proves value in under 2 minutes.",
        "Share the working prototype with 5 real classmates and watch silently where they get confused.",
      ],
      faqs: [
        { q: "Does 'ship fast' mean writing sloppy, insecure code?", a: "No. Keep scope tiny, not quality terrible — clean basics (password hashing, input checks, simple schema) still matter even in a weekend MVP." },
        { q: "How does Lesson 1 lead into Lesson 2?", a: "Once real users show up fast (Lesson 1), decisions about who owns what, who writes code, and who handles money suddenly become high-stakes (Lesson 2)." },
      ],
    },
    {
      title: "2. Lock Co-Founder Trust & Equity Early",
      pillLabel: "2. Trust & Equity",
      connection: "Part 2 of 5 — Builds on Lesson 1: once fast growth hits, unwritten promises crack friendships and stall teams.",
      summary: "Rapid adoption magnifies tiny misunderstandings. When roles, decision authority, and equity aren't written down honestly at the start, money and pressure turn minor tension into legal wars.",
      deepDive: "**Why founders fall out during success, not failure:** In Lesson 1, building fast feels exciting and everyone assumes 'we're friends, we'll figure it out later.' The moment investors, users, or cash enter, people remember verbal promises differently — creating resentment that can derail an entire company.\n\n**Next connection (→ Lesson 3):** Because real disputes involve multiple viewpoints, smart viewers step back and examine *both* sides instead of swallowing cinema villains or heroes blindly.",
      keyPoints: [
        "**Write roles down early:** Clarify who owns code, design, sales/marketing, and tie-breaking decisions before launching publicly.",
        "**Vesting protects everyone:** Even among best friends, equity earned gradually over time avoids someone quitting in month 2 with half the project.",
        "**Talk honestly about exits & expectations:** One teammate wanting a hackathon trophy vs. another wanting a full-time startup causes conflict fast.",
      ],
      example: "In a 4-person college hackathon or final-year capstone, write a 6-line README agreement on day 1: who builds backend, frontend, ML, and slides — and commit all code inside one shared GitHub org.",
      mistakes: [
        "Avoiding awkward money/role conversations with close friends 'because we trust each other.'",
        "Keeping all cloud keys, domain logins, and repo admin access in only one person's private account.",
      ],
      practiceSteps: [
        "Before your next group project, hold a 10-minute kickoff naming clear owners for every module.",
        "Use shared GitHub Issues/branches so contributions stay visible and respectful to everyone.",
      ],
      faqs: [
        { q: "Isn't writing agreements down disrespectful to friends?", a: "It's the exact opposite — clear written expectations *protect* friendships so nobody feels quietly under-credited or blindsided later." },
        { q: "How does Lesson 2 connect back to Lesson 1?", a: "Lesson 1 gets users fast; Lesson 2 decides whether your founding team actually survives that growth intact." },
      ],
    },
    {
      title: "3. Separate Cinema Drama from Real History",
      pillLabel: "3. Fact vs Drama",
      connection: "Part 3 of 5 — Unites Lessons 1 & 2: extract real product & team lessons while thinking critically about dramatized storytelling.",
      summary: "Hollywood heightens conflict, compresses months into dramatic nights, and invents sharp dialogue to entertain. Strong engineers love the story while verifying actual timelines from primary records.",
      deepDive: "**Why critical thinking is an AI-era superpower:** Watching Lesson 1 (fast shipping) and Lesson 2 (team breakups) in a gripping film can leave you with extreme myths — like 'real geniuses have to be arrogant loners to succeed.' In reality, modern software and AI products are built by collaborative, emotionally steady teams.\n\n**Putting all 3 lessons together:** Ship focused MVPs fast (**Lesson 1**), protect trust with written fairness (**Lesson 2**), and verify stories against real primary sources (**Lesson 3**).",
      keyPoints: [
        "**Check primary records:** Court filings, engineering blogs, and multi-source biographies differ heavily from movie screenplays.",
        "**Watch out for the 'lone jerk genius' myth:** Great engineering orgs reward clear communication and reliability, not hostility.",
        "**Same rule applies to tech media & AI hype:** Always separate viral tweets from verified primary benchmarks and official docs.",
      ],
      example: "When reading a dramatic viral thread on X/Twitter about a startup founder or AI launch, treat it like a movie trailer first — verify the official blog, release notes, or filing before believing or repeating it.",
      mistakes: [
        "Repeating cinematic lines or exaggerated biopic motives as historical fact inside interviews or essays.",
        "Copying toxic interpersonal behavior from fictionalized characters thinking it causes innovation.",
      ],
      practiceSteps: [
        "After reading any tech drama or film summary, skim the linked Wikipedia/official record to note 2 real-world nuances.",
        "Notice this exact habit inside Project S's **Industry News**: social posts stay leads until confirmed by official sources.",
      ],
      faqs: [
        { q: "Why study movies at all if parts are dramatized?", a: "Because stories make abstract lessons (MVPs, co-founder equity, platform shifts) unforgettable — as long as you pair inspiration with fact-checking." },
        { q: "What's the 1-line summary connecting all 3 lessons?", a: "Build small & fast (Lesson 1), align your team fairly (Lesson 2), and think critically about every narrative (Lesson 3)." },
      ],
    },
  ],
  blackberry: [
    {
      title: "1. Engineering Alone Doesn't Win Markets",
      pillLabel: "1. Eng + Distribution",
      connection: "Part 1 of 5 — Starts the arc: brilliant engineers invented mobile email, yet needed sharp sales & carrier deals to survive.",
      summary: "BlackBerry's early engineering solved a genuine enterprise headache (reliable wireless email with tiny battery use), yet the product nearly died until business strategy opened carrier distribution.",
      deepDive: "**Two halves of every winning tech product:** Students often assume 'if I write the smartest algorithm, users will magically arrive.' Early RIM proved clever radio engineering still needed enterprise buyers, clear pricing, and telco partnerships to reach millions of pockets.\n\n**Next connection (→ Lesson 2):** Aggressive distribution worked brilliantly until the underlying **platform** changed beneath their feet.",
      keyPoints: [
        "**Real pain point first:** Secure, push-delivered email on a physical keyboard saved busy professionals hours daily.",
        "**Technical elegance needs distribution:** Great code sitting in an empty GitHub repo creates zero real-world impact.",
        "**Complement your blind spots:** Strong builders benefit deeply from partners who understand users, pricing, and communication.",
      ],
      example: "If you build a great exam-prep tool in college, writing clean React code is half the job — visiting 3 student clubs to explain why it saves revision time is the other half.",
      mistakes: [
        "Dismissing product, UX, or marketing teammates as 'less important' than backend coders.",
        "Building features nobody asked for just because the tech sounds impressive.",
      ],
      practiceSteps: [
        "Take one project you built and explain its value to a non-CS friend in 1 sentence with zero jargon.",
        "List 2 real ways target users would actually discover and try it.",
      ],
      faqs: [
        { q: "Should CS students learn product & communication skills too?", a: "Yes! Engineers who understand *why* users buy or adopt a tool rise much faster in both startups and big tech." },
        { q: "How does Lesson 1 lead into Lesson 2?", a: "Distribution made BlackBerry dominant — and dominance created the arrogance that blinded them to the touchscreen shift (Lesson 2)." },
      ],
    },
    {
      title: "2. Never Mock a Disruptive Platform Shift",
      pillLabel: "2. Platform Shifts",
      connection: "Part 2 of 5 — Builds on Lesson 1: the exact strengths that built BlackBerry's moat trapped it during the smartphone revolution.",
      summary: "When full-screen glass phones and app ecosystems arrived, BlackBerry dismissed them for lacking physical keyboards and efficient carrier bandwidth — missing how rapidly users chose software apps over buttons.",
      deepDive: "**The Innovator's Dilemma in one movie:** First-generation iPhones had shorter battery life and weaker enterprise keyboards than BlackBerry — so mocking them felt *logically smart* on paper! Yet software ecosystems (App Store, maps, browsers, cameras) improved every single year and wiped out hardware-only moats.\n\n**Next connection (→ Lesson 3):** Spotting shifts early requires teams where engineers feel **safe** telling leaders uncomfortable truths.",
      keyPoints: [
        "**Judge where tech is going, not just day 1:** Early prototypes look clunky (early phones, early LLMs) right before they reshape whole industries.",
        "**Ecosystems beat isolated specs:** Developers building apps made smartphones exponentially more useful every quarter.",
        "**Direct AI-era parallel:** Engineers dismissing AI coding tools or foundation models today risk repeating the exact keyboard defense.",
      ],
      example: "Early EVs and early UPI QR apps looked slower or buggy to skeptics too — within a few years, rapid iteration turned 'toys' into India's daily default.",
      mistakes: [
        "Evaluating a new technology strictly by its weakest version-1 flaws instead of its yearly improvement rate.",
        "Staying emotionally attached to one tool or language just because you spent years mastering it.",
      ],
      practiceSteps: [
        "Pick one emerging tool in your field and test it honestly for 1 hour before forming an opinion.",
        "Ask: 'What new user experience does this enable that old systems simply cannot?'",
      ],
      faqs: [
        { q: "Why do smart leaders still miss obvious shifts?", a: "Because their current best customers keep asking for better *old* features (better buttons, faster email), hiding the new wave forming below." },
        { q: "What connects Lesson 2 to Lesson 3?", a: "Even when junior engineers notice a shift early (Lesson 2), leadership only hears them if the culture rewards honest bad news (Lesson 3)." },
      ],
    },
    {
      title: "3. Protect Honest Engineering Culture",
      pillLabel: "3. Team Culture",
      connection: "Part 3 of 5 — Unites Lessons 1 & 2: pressure and aggressive targets destroy quality unless leaders protect psychological safety and truth.",
      summary: "When market share slipped, fear replaced curiosity: unrealistic deadlines rushed buggy devices out the door, and top engineers grew burned out or left while leaders stopped listening.",
      deepDive: "**Why culture shows up in the code you ship:** Notice the arc across the whole film — combining engineering + sales built a rocket (**Lesson 1**), mocking a platform shift stalled growth (**Lesson 2**), and panic-driven culture silenced honest engineering feedback right when quality mattered most (**Lesson 3**).\n\n**Student takeaway:** You can tell a healthy engineering team instantly by how calmly it discusses bugs, delays, and failed experiments.",
      keyPoints: [
        "**Reward honest early warnings:** Knowing a release will fail 6 weeks early saves companies; hiding it until launch ruins trust.",
        "**Quality collapses under fear:** Rushing hardware or un-tested AI releases creates defects that destroy loyal customers.",
        "**Healthy pressure ≠ chaos:** Clear goals with respectful debate outperform shouting and blame.",
      ],
      example: "During a college fest or capstone, a teammate who calmly says 'my API endpoint is failing edge cases — let's cut one extra feature to fix it properly' saves the entire demo day.",
      mistakes: [
        "Staying silent when you spot a flaw just to avoid slowing down a senior teammate.",
        "Shipping broken features blindly to hit an arbitrary showcase date.",
      ],
      practiceSteps: [
        "In your next project retro, write 3 honest lines: What worked, What broke, What we'll fix next sprint.",
        "When evaluating internship offers later, ask how teams handle production outages and missed estimates.",
      ],
      faqs: [
        { q: "What connects all 3 BlackBerry lessons into one formula?", a: "Build with both engineering & distribution (1), stay humble during platform shifts (2), and protect honest communication inside the team (3)." },
        { q: "Is this film useful for students going into AI careers?", a: "Extremely — AI is a live platform shift right now, making adaptability and honest evaluation more valuable than ever." },
      ],
    },
  ],
  "the-imitation-game": [
    {
      title: "1. Replace Brute Force with Algorithms",
      pillLabel: "1. Smarter Search",
      connection: "Part 1 of 5 — Starts the arc: human hands couldn't test astronomical key combinations, so Turing reframed the problem into a machine.",
      summary: "Enigma's daily cipher combinations were so huge that manual checking couldn't finish before midnight reset. Turing's breakthrough was shrinking the search space using known patterns ('cribs') and automated electrical logic.",
      deepDive: "**The heart of Computer Science:** Every time a naive loop feels impossibly slow (`O(2^n)` or `O(n²)`), CS asks: *what structure or pattern lets us eliminate 99.9% of useless guesses automatically?*\n\n**Next connection (→ Lesson 2):** Designing the algorithm was only half the battle — keeping it fed with real intelligence, parts, and human intuition took an entire multidisciplinary team.",
      keyPoints: [
        "**Automate repetition:** Machines check candidate states tirelessly while humans design clever pruning rules.",
        "**Exploit structure ('cribs'):** Repeated predictable phrases (like weather reports) dramatically narrowed the puzzle.",
        "**Direct DSA parallel:** Pruning search trees (backtracking, branch-and-bound, dynamic programming) saves exponential work.",
      ],
      example: "Checking a 10-digit PIN takes forever; realizing binary search cuts sorted lookups in half each step turns 1,000,000 checks into just 20!",
      mistakes: [
        "Buying faster hardware or bigger GPUs before checking if your underlying algorithm is doing wasted brute-force work.",
        "Starting to code immediately without analyzing time complexity on paper first.",
      ],
      practiceSteps: [
        "Pick one easy DSA problem (like Two Sum) and write both the slow nested loop AND the hash-map shortcut.",
        "Measure how much faster pruning gets as input size jumps from 100 to 10,000.",
      ],
      faqs: [
        { q: "Does Turing's work connect to modern AI?", a: "Yes — both theoretical computability (Turing machines) and asking 'can machines think?' (the Imitation Game / Turing Test) trace directly to him." },
        { q: "How does Lesson 1 flow into Lesson 2?", a: "Even the cleverest machine fails in isolation — it needed teammates bringing linguistics, engineering, and real intercepted patterns (Lesson 2)." },
      ],
    },
    {
      title: "2. Breakthroughs Are Team Sports",
      pillLabel: "2. Collaboration",
      connection: "Part 2 of 5 — Builds on Lesson 1: the movie highlights how raw solo intellect stalled until Turing built trust with diverse teammates.",
      summary: "Real progress at Bletchley Park accelerated once mathematicians, linguists, crossword solvers, and electrical builders stopped working as rivals and pooled clues together.",
      deepDive: "**Why diverse skills unlock hard problems:** One person sees matrix math; another spots a repeated German greeting; a third knows how to solder physical relays reliably. Combined, they achieved what zero solitary geniuses could accomplish.\n\n**Next connection (→ Lesson 3):** Notice how cinema shrinks huge teams (and Polish cipher breakthroughs!) down to a single hero — reminding us to verify history directly.",
      keyPoints: [
        "**Cross-domain clues matter:** Combining math + language patterns + hardware engineering cracked the bottleneck.",
        "**Communication unlocks speed:** Explaining your model clearly lets teammates catch blind spots you missed.",
        "**Share credit genuinely:** Sustainable teams grow when people feel respected for their piece of the puzzle.",
      ],
      example: "In hackathons, teams combining one clean UI designer, one backend coder, and one ML/data builder routinely outperform 4 people fighting over the same script.",
      mistakes: [
        "Trying to hoard every difficult task yourself instead of documenting interfaces so teammates can move in parallel.",
        "Dismissing teammates from non-CS backgrounds who bring domain intuition.",
      ],
      practiceSteps: [
        "During your next group project, agree on simple API input/output formats so everyone can build independently.",
        "Spend 15 minutes walking a teammate through a tricky bug — explaining it aloud often reveals the fix!",
      ],
      faqs: [
        { q: "Why didn't the machine work well before collaboration improved?", a: "Without consistent intercepted pattern clues and cross-checks from teammates, clever theory lacked clean real-world inputs." },
        { q: "What links Lesson 2 to Lesson 3?", a: "Just as the film's *team* matters more than one hero, real history included huge Polish and Bletchley contributions often trimmed out for drama (Lesson 3)." },
      ],
    },
    {
      title: "3. Read Primary Papers Beyond Dramatization",
      pillLabel: "3. Real History",
      connection: "Part 3 of 5 — Unites Lessons 1 & 2: celebrate the algorithmic inspiration while checking who actually contributed in primary records.",
      summary: "Films compress complex multi-year scientific work (including earlier Polish cryptanalysts like Marian Rejewski and thousands of Bletchley Park staff, mostly women) into tight drama focused on a few actors.",
      deepDive: "**Honoring real computer science properly:** Watching Lessons 1 & 2 sparks admiration for algorithmic thinking and teamwork — taking 10 minutes afterward to check real archives teaches intellectual honesty.\n\n**Arc so far (Parts 1–3 of 5):** Prune brute force smartly (**Lesson 1**), collaborate across disciplines (**Lesson 2**), and credit verified historical sources accurately (**Lesson 3**).",
      keyPoints: [
        "**Check foundational origins:** Earlier Polish mathematicians first broke early Enigma versions and shared breakthroughs with Allies.",
        "**Read Turing's actual writing:** His 1950 paper *Computing Machinery and Intelligence* is surprisingly readable for college students.",
        "**Separate fact from artistic license:** Real teams were larger, calmer, and less adversarial than thriller scenes depict.",
      ],
      example: "In Project S's **Research Papers** tab, reading original papers directly prevents parroting distorted YouTube summaries.",
      mistakes: [
        "Quoting dramatized movie scenes as factual CS history in college presentations.",
        "Overlooking unsung engineers and earlier researchers whose groundwork made a famous milestone possible.",
      ],
      practiceSteps: [
        "Open the linked Wikipedia article and notice 2 real facts the film changed or omitted.",
        "Read the first 2 pages of one classic paper in Project S's **Research Papers** section.",
      ],
      faqs: [
        { q: "What single habit unites all 3 lessons here?", a: "Think mathematically (1), collaborate widely (2), and verify primary sources (3)." },
      ],
    },
  ],
  "hidden-figures": [
    {
      title: "1. Adapt Early When Computing Shifts",
      pillLabel: "1. Adapt to New Tools",
      connection: "Part 1 of 5 — Starts the arc: Dorothy Vaughan saw the IBM mainframe coming before anyone else — and taught herself Fortran ahead of the wave.",
      summary: "Rather than ignoring or resisting the huge IBM computer arriving to automate manual calculations, Vaughan checked out a Fortran book, learned to program it herself, and trained her entire team to run it.",
      deepDive: "**The single sharpest lesson for Indian students watching AI today:** Manual 'human computers' were about to be replaced — yet the people who mastered programming the new machine became *irreplaceable* leaders.\n\n**Next connection (→ Lesson 2):** Adopting new tools builds momentum, while deep math fundamentals let you verify whether the computer's output is actually RIGHT.",
      keyPoints: [
        "**Watch automation early:** Spot repetitive tasks new tools are absorbing instead of pretending nothing will change.",
        "**Learn by reading docs first:** Borrowing one Fortran manual ahead of formal training gave Vaughan's team a huge lead.",
        "**AI parallel:** Learn Python, Git, APIs, evaluation, and AI workflows actively instead of fearing AI coding assistants.",
      ],
      example: "When a class or internship shifts to a new tool (Docker, Git, PyTorch, or LLM evals), spending one weekend building a tiny working demo puts you ahead of most peers.",
      mistakes: [
        "Waiting for a professor or manager to force you to learn a modern tool.",
        "Complaining about disruption without building hands-on skill in the incoming stack.",
      ],
      practiceSteps: [
        "List 1 manual task in your study routine and automate a small piece with a Python script.",
        "Pick 1 modern tool from your Roadmap's next stage and run its official 'Quickstart' today.",
      ],
      faqs: [
        { q: "Does learning new tools mean abandoning fundamentals?", a: "Never! Lesson 1 gets you fluent in modern machines, and Lesson 2 shows why strong fundamentals let you catch machine mistakes." },
      ],
    },
    {
      title: "2. Math Fundamentals Build Undeniable Proof",
      pillLabel: "2. Math Proof",
      connection: "Part 2 of 5 — Builds on Lesson 1: even astronauts insisted Katherine Johnson hand-verify the IBM computer's orbital numbers before launch.",
      summary: "When John Glenn didn't fully trust the brand-new IBM's trajectory printout, he asked Katherine Johnson to double-check the math manually — showing why deep fundamentals earn ultimate trust.",
      deepDive: "**Why LLMs and computers never replace core understanding:** Computers calculate blazingly fast, yet garbage assumptions or subtle sign bugs still crash rockets (and production ML models!). Someone who understands geometry, calculus, probability, and sanity checks can spot a weird output in seconds.\n\n**Next connection (→ Lesson 3):** Personal mastery shines brightest when you lift peers and open doors for the team behind you.",
      keyPoints: [
        "**Trust, then verify:** Always sanity-check automated outputs, model metrics, and AI-generated code.",
        "**Clear math speaks louder than titles:** Undeniable precision won respect inside rooms full of skepticism.",
        "**Direct ML parallel:** Knowing confusion matrices, data leakage, and units prevents blindly shipping a '99% accurate' broken model.",
      ],
      example: "If an AI assistant writes SQL or Python showing revenue jumped 10× overnight, strong fundamentals make you pause immediately and check for duplicate JOIN rows!",
      mistakes: [
        "Copy-pasting model predictions or LLM code without verifying units, edge cases, or test cases.",
        "Skipping basic stats/probability thinking calculators handle everything.",
      ],
      practiceSteps: [
        "Next time you use AI for code, trace one tricky input by hand before trusting the output.",
        "Add at least 3 simple edge-case tests (`empty input`, `zero`, `unexpected text`) to your next script.",
      ],
      faqs: [
        { q: "How does Lesson 2 balance Lesson 1?", a: "Lesson 1 says adopt new machines early; Lesson 2 says keep your fundamentals razor-sharp so you verify — never blindly obey — those machines." },
      ],
    },
    {
      title: "3. Teach Peers to Multiply Impact",
      pillLabel: "3. Lift Your Team",
      connection: "Part 3 of 5 — Unites Lessons 1 & 2: true leadership trains the whole group on the new stack instead of guarding knowledge secretly.",
      summary: "Dorothy Vaughan refused promotion alone without her team being brought along as programmers — turning one person's upskilling into an entire department's breakthrough.",
      deepDive: "**Knowledge hoarding shrinks teams; teaching multiplies them:** Every student fears sharing notes before exams, yet in real engineering teams, the person who writes clear guides and helps juniors debug quickly becomes the trusted lead everyone wants to work with.\n\n**Arc so far (Parts 1–3 of 5):** Adapt early (**Lesson 1**), verify with rock-solid fundamentals (**Lesson 2**), and pull your peers forward with you (**Lesson 3**).",
      keyPoints: [
        "**Teaching cements mastery:** Explaining Fortran, Git, or SQL to a classmate exposes gaps in your own logic fast.",
        "**Build together:** Shared team capability achieves far bigger launches than solo gatekeeping.",
        "**Great portfolio signal:** Open-source docs, study notes, and mentoring stand out strongly in interviews.",
      ],
      example: "Host a 30-minute hostel/club walkthrough teaching 5 juniors how to push their very first GitHub Pull Request.",
      mistakes: [
        "Hiding helpful tips or setup fixes so others stay behind.",
        "Assuming helping peers wastes time you could spend grinding solo.",
      ],
      practiceSteps: [
        "Document one tricky bug you solved this week in a short post or README so classmates save an hour.",
        "Explain one concept from your current Roadmap stage to a friend out loud.",
      ],
      faqs: [
        { q: "Why is this lesson especially valuable in college?", a: "Building a strong peer circle now means learning twice as fast and carrying real engineering friendships throughout your career." },
      ],
    },
  ],
  "alphago-documentary": [
    {
      title: "1. AI Can Discover Non-Human Strategies",
      pillLabel: "1. Beyond Habits",
      connection: "Part 1 of 5 — Starts the arc: AlphaGo's famous 'Move 37' shocked experts because self-play explored ideas centuries of human habit skipped.",
      summary: "By combining neural networks with tree search and playing millions of games against itself, AlphaGo uncovered creative moves humans considered bizarre — yet mathematically stronger.",
      deepDive: "**Why learning from scratch unlocks fresh creativity:** Pure imitation learning stops at human habits. Pairing **imitation (human games) + reinforcement learning (self-play rewards)** let AlphaGo test unconventional paths and discover stronger long-term trade-offs.\n\n**Next connection (→ Lesson 2):** Creative moves only matter if you have an **unbiased benchmark** to prove they actually win!",
      keyPoints: [
        "**Imitation vs. exploration:** Copying experts gets you close quickly; trial-and-error self-play pushes beyond existing playbooks.",
        "**Probabilistic intuition:** Value and policy networks narrowed Go's astronomical branching factor efficiently.",
        "**Later evolution:** This same spirit carried into AlphaFold predicting novel protein structures for biology.",
      ],
      example: "Notice how Move 37 looked 'wrong' to commentators immediately, yet changed the entire game 50 moves later — good evaluations reward long-term outcome, not short-term familiarity.",
      mistakes: [
        "Assuming AI only memorizes training examples word-for-word without discovering novel combinations.",
        "Equating unfamiliar model behavior with automatically 'broken' without measuring outcomes.",
      ],
      practiceSteps: [
        "Explore Project S's **Research Papers** section to read how AlphaGo pairs search + neural networks.",
        "Experiment with a tiny reinforcement-learning grid world in Python (or Tic-Tac-Toe minimax).",
      ],
      faqs: [
        { q: "Was Move 37 luck or calculation?", a: "It was estimated low-probability for a *human* player, yet AlphaGo's self-play value network ranked its long-term win chances highly." },
      ],
    },
    {
      title: "2. Clean Benchmarks Drive Real Breakthroughs",
      pillLabel: "2. Honest Benchmarks",
      connection: "Part 2 of 5 — Builds on Lesson 1: you can't declare creativity a breakthrough without a fair, unforgiving test (a 5-game match vs. a world champion).",
      summary: "DeepMind didn't cherry-pick easy demos or release hype videos — they faced 18-time world champion Lee Sedol live under tournament rules, losing Game 4 openly and learning immediately from it.",
      deepDive: "**Why Game 4 matters as much as Games 1–3:** When Lee Sedol played the brilliant 'Move 78', AlphaGo's value estimate collapsed because it hadn't properly modeled rare counter-play. Exposing a real failure mode publicly taught researchers far more than a staged demo.\n\n**Next connection (→ Lesson 3):** Honesty about both wins AND losses respects the human experts whose lifetime craft advances science.",
      keyPoints: [
        "**Test against hard baselines:** Fair external matches beat internal vanity scores every time.",
        "**Publish failures openly:** Game 4 uncovered blind spots in tree-search exploration and out-of-distribution states.",
        "**Direct LLM parallel:** Modern models need adversarial evals & contamination checks — not just cherry-picked screenshots.",
      ],
      example: "For a student RAG project, build a 20-question eval sheet including 5 tricky questions the docs do NOT answer — testing whether your app refuses honestly instead of hallucinating.",
      mistakes: [
        "Showing only the 2 best screenshots of your ML model while hiding the 8 cases where it fails.",
        "Evaluating a model on the exact same easy samples you tuned prompts on.",
      ],
      practiceSteps: [
        "Add a tiny 'Known Failure Cases' section to your next GitHub project README.",
        "Compare your ML project against one dumb simple baseline first.",
      ],
      faqs: [
        { q: "Why did Game 4 surprise DeepMind?", a: "Lee Sedol found a rare tactical sequence outside AlphaGo's explored tree states, proving even superhuman AI has fragile blind spots." },
      ],
    },
    {
      title: "3. Respect Human Domain Experts",
      pillLabel: "3. Human + AI",
      connection: "Part 3 of 5 — Unites Lessons 1 & 2: even when AI wins a game, its real purpose is amplifying human curiosity, science, and craft.",
      summary: "Rather than mocking human champions, watching Lee Sedol fight fiercely and study AlphaGo's moves afterward showed how AI becomes a teacher helping humans discover deeper beauty in their own craft.",
      deepDive: "**The best AI products partner WITH experts:** Notice how after AlphaGo, human Go players improved dramatically by studying new lines. Similarly, AlphaFold didn't replace biologists — it accelerated their lab experiments worldwide.\n\n**Arc so far (Parts 1–3 of 5):** Explore boldly beyond habits (**Lesson 1**), measure honestly including failures (**Lesson 2**), and build AI that empowers human domain experts (**Lesson 3**).",
      keyPoints: [
        "**Empathy in engineering:** Technology touches human pride, livelihoods, and scientific curiosity — communicate responsibly.",
        "**AI as force multiplier:** Medicine, climate, agriculture, and education need domain experts guiding AI models.",
        "**Connect with Vision Journeys:** Read **Demis Hassabis**'s full story to see how AlphaGo led directly to the 2024 Nobel Prize in Chemistry.",
      ],
      example: "Building an agriculture disease detector in India works far better when you talk to real farmers and agronomists than guessing symptoms purely from Kaggle folders.",
      mistakes: [
        "Treating domain experts (doctors, teachers, farmers) as obstacles instead of essential collaborators.",
      ],
      practiceSteps: [
        "Before starting your next AI project, interview 1 real person who experiences that problem.",
        "Jump to **Vision Journeys → Demis Hassabis** to connect this documentary to AlphaFold.",
      ],
      faqs: [
        { q: "What comes after watching AlphaGo?", a: "Study **Demis Hassabis** in Vision Journeys and explore reinforcement learning fundamentals inside Doubts & Basics." },
      ],
    },
  ],
  "rocket-boys": [
    {
      title: "1. Ambition Beats Scarcity via Fundamentals",
      pillLabel: "1. First Principles",
      connection: "Part 1 of 5 — Starts the arc: building world-class science inside a newly independent, resource-constrained India started with deep physics mastery.",
      summary: "Without massive existing labs or foreign budgets, Bhabha and Sarabhai tackled atomic energy and space science by grounding every decision in solid fundamentals and resourceful Indian engineering.",
      deepDive: "**Direct encouragement for Indian college students:** You don't need an Ivy League lab or an ₹2 lakh GPU rig to start meaningful engineering work. Deep clarity in math, physics, CS, and creative constraint-solving beats expensive equipment sitting idle.\n\n**Next connection (→ Lesson 2):** Solo brilliance starts sparks, yet only **institutions and mentoring** keep India's science running decades later.",
      keyPoints: [
        "**Start before conditions are 'perfect':** Early Indian rockets famously moved by bicycle and bullock cart in real history — frugal creativity unlocked launch progress.",
        "**Fundamentals travel anywhere:** Strong theory let Indian scientists design original solutions instead of only buying imported kits.",
        "**AI-era parallel:** Open-weight models, free cloud notebooks, and clean data let Indian students compete globally today.",
      ],
      example: "Building a clean, well-evaluated Indian-language RAG prototype on free Colab GPUs teaches far more real engineering than waiting years for an expensive workstation.",
      mistakes: [
        "Blaming lack of fancy hardware or tier-1 college tags for not building anything yet.",
        "Waiting until 'everything is ready' before starting version 0.1.",
      ],
      practiceSteps: [
        "List 1 constraint you're facing (8 GB laptop, limited time) and write down the free workaround available today.",
        "Start a tiny portfolio repo using only free open-source tools.",
      ],
      faqs: [
        { q: "Does India really have a strong track record of frugal deep tech?", a: "Yes — ISRO's low-cost planetary missions and modern UPI digital public infrastructure are global benchmarks in constraint-driven engineering." },
      ],
    },
    {
      title: "2. Build Institutions & Mentor Juniors",
      pillLabel: "2. Build Teams",
      connection: "Part 2 of 5 — Builds on Lesson 1: one scientist can spark a vision, yet only training the next generation keeps it alive.",
      summary: "The lasting legacy wasn't one experiment — it was establishing enduring institutes (TIFR, BARC, PRL, and the roots of ISRO) and trusting young engineers with real responsibility early.",
      deepDive: "**Think bigger than personal resume bullets:** Notice how Bhabha and Sarabhai actively scouted sharp young talent across India, built supportive labs, and empowered juniors to lead ambitious launches.\n\n**Next connection (→ Lesson 3):** Inspiring stories make us proud — and verifying history keeps our respect grounded in truth.",
      keyPoints: [
        "**Mentorship compounds:** Teaching one junior engineer who then teaches five more builds lasting impact.",
        "**Systems outlive individuals:** Strong processes and labs keep delivering breakthroughs across generations.",
        "**Student takeaway:** Running an active college coding club or open-source repo practices institution-building early.",
      ],
      example: "Writing clean onboarding docs (`CONTRIBUTING.md`) for your college tech club lets next year's 1st-year students contribute instead of starting from zero every August.",
      mistakes: [
        "Letting club code or capstone knowledge vanish every time seniors graduate.",
      ],
      practiceSteps: [
        "Mentor one junior student this month on setting up Git, Python, or reading official docs.",
        "Write clear setup instructions inside one project repo so a stranger can run it in 2 minutes.",
      ],
      faqs: [
        { q: "How does Lesson 2 build on Lesson 1?", a: "Lesson 1 gets your first breakthrough off the ground under scarcity; Lesson 2 turns it into an enduring team and ecosystem." },
      ],
    },
    {
      title: "3. Pair Inspiration with Real Archives",
      pillLabel: "3. Check Archives",
      connection: "Part 3 of 5 — Unites Lessons 1 & 2: enjoy the emotional spark of Indian STEM history while separating TV drama from documented history.",
      summary: "Biographical drama series invent interpersonal scenes, merge characters, and heighten rivalries for television pacing — treat Rocket Boys as a spark to go read real ISRO, TIFR, and historical records.",
      deepDive: "**Honoring real scientists accurately:** Being proud of Bhabha and Sarabhai also means respecting *documented truth* over fictional subplots.\n\n**Arc so far (Parts 1–3 of 5):** Tackle scarcity with strong fundamentals (**Lesson 1**), grow teams & institutions (**Lesson 2**), and stay faithful to real primary archives (**Lesson 3**).",
      keyPoints: [
        "**Read original biographies & archives:** Separate scripted TV dialogue from actual historical papers and speeches.",
        "**Credit broad teams:** Thousands of unnamed Indian technicians and engineers made nuclear & space programs possible.",
      ],
      example: "Pair watching a historical episode with 5 minutes reading the Wikipedia / ISRO official history page.",
      mistakes: [
        "Treating fictional TV rivalries as exact historical fact.",
      ],
      practiceSteps: [
        "Look up one real historical milestone of TIFR or ISRO mentioned in the series and verify the year.",
      ],
      faqs: [
        { q: "What makes Rocket Boys unique in this library?", a: "It grounds scientific ambition directly in India's own engineering history rather than only Silicon Valley stories." },
      ],
    },
  ],
  "silicon-valley": [
    {
      title: "1. Spot Real Startup Traps Behind Satire",
      pillLabel: "1. Startup Traps",
      connection: "Part 1 of 5 — Starts the arc: the comedy works precisely because every awkward disaster mirrors real startup mistakes.",
      summary: "From premature scaling and reckless pivots to burning cash on flashy offices before product-market fit, Pied Piper packs years of startup anti-patterns into hilarious episodes.",
      deepDive: "**Learn cheaply from fictional failures:** Laughing at a startup deleting production data, chasing fake metrics, or fighting petty ego wars sticks in memory far better than dry business textbooks.\n\n**Next connection (→ Lesson 2):** Even when Pied Piper finally built a genuinely genius algorithm, *ordinary users couldn't figure out how to use it!*",
      keyPoints: [
        "**Premature scaling hurts:** Hiring fast and spending on hype before retention kills runaway budgets.",
        "**Demo theater ≠ product quality:** Fancy stage slides hide fragile code until real traffic hits.",
        "**Protect backups & deploys:** One reckless push without backups can wipe everything overnight.",
      ],
      example: "Spending weeks setting up Kubernetes for a student app with 3 users is classic 'Silicon Valley' premature optimization!",
      mistakes: [
        "Over-engineering cloud architecture before validating whether even 10 people use the core app.",
      ],
      practiceSteps: [
        "Simplify your current project setup — keep deployments boring and reliable first.",
        "Always test backups and environment configs before a live demo.",
      ],
      faqs: [
        { q: "Do real Silicon Valley engineers actually find this show accurate?", a: "Yes — its writers consulted real founders and engineers so closely that many jokes sting because real teams lived them." },
      ],
    },
    {
      title: "2. Clever Algorithms Need Usable UX",
      pillLabel: "2. UX Matters",
      connection: "Part 2 of 5 — Builds on Lesson 1: even a 'genius' compression engine failed until normal non-engineer users could understand it.",
      summary: "One of the funniest — and truest — arcs shows coders celebrating a groundbreaking backend score while everyday beta testers stare blankly at confusing screens and uninstall immediately.",
      deepDive: "**Why usability determines adoption:** Remember the exact same pattern from Google Search and ChatGPT — a simple input box wrapped complex algorithms so *anyone* could benefit immediately. Complex tech only changes lives when UX hides the complexity.\n\n**Next connection (→ Lesson 3):** Once you value real user simplicity over jargon, you start spotting *empty buzzwords* instantly in pitches and interviews.",
      keyPoints: [
        "**Test with non-technical users:** Your coding friends aren't representative of normal customers.",
        "**Hide complexity behind clean defaults:** Users care about saved time/clarity, not your math score.",
        "**Benchmark scores ≠ happy users:** An extra 2% accuracy means little if setup takes 20 confusing steps.",
      ],
      example: "Adding one clear sample prompt button to your AI app often doubles first-time completion vs. leaving a blank terrifying text box.",
      mistakes: [
        "Calling users 'too dumb' when they get stuck — unclear UI is always a design bug, never a user flaw.",
      ],
      practiceSteps: [
        "Watch 1 friend try your app WITHOUT giving them verbal hints and note the first spot they hesitate.",
        "Simplify onboarding down to 1 obvious primary button.",
      ],
      faqs: [
        { q: "How does Lesson 2 build directly on Lesson 1?", a: "Lesson 1 avoids hype/scaling traps; Lesson 2 guarantees even genuinely smart tech actually reaches everyday humans." },
      ],
    },
    {
      title: "3. Decode Empty Tech Buzzwords Early",
      pillLabel: "3. Spot Buzzwords",
      connection: "Part 3 of 5 — Unites Lessons 1 & 2: sharp engineers detect fluffy claims instantly and demand clear metrics, users, and real demos.",
      summary: "The show mercilessly mocks vague pitches ('making the world a better place through decentralized synergistic paradigms'). Learning to translate buzzwords into plain English protects your career and interview prep.",
      deepDive: "**Practical BS detector for AI hype:** Especially right now, thousands of posts hide shallow API wrappers behind giant buzzwords. Pair healthy skepticism from **Lesson 1** (fake scaling) and **Lesson 2** (UX reality) with sharp plain-language questions.\n\n**Arc so far (Parts 1–3 of 5):** Dodge scaling traps (**Lesson 1**), make smart tech simple to use (**Lesson 2**), and cut straight through empty hype (**Lesson 3**).",
      keyPoints: [
        "**Ask 3 concrete questions:** What does it actually do? Who pays or uses it daily? Where does it fail?",
        "**Plain English signals real mastery:** People who understand systems deeply explain them simply.",
      ],
      example: "If a startup pitch says 'Revolutionary Autonomous AI OS', translate it plainly: 'It automates sending follow-up emails using an LLM API.'",
      mistakes: [
        "Stuffing buzzwords onto your student resume that you can't defend cleanly for 2 minutes.",
      ],
      practiceSteps: [
        "Audit your own resume/LinkedIn and replace vague buzzwords with concrete numbers, tech used, and real outputs.",
      ],
      faqs: [
        { q: "Is skepticism good for engineering careers?", a: "Yes — curious, evidence-first skepticism (not cynicism) keeps you learning real craft instead of chasing every fad." },
      ],
    },
  ],
  "the-founder": [
    {
      title: "1. Design Repeatable Systems (Speedee Effect)",
      pillLabel: "1. System Design",
      connection: "Part 1 of 5 — Starts the arc: the McDonald brothers didn't win by inventing burgers — they engineered a repeatable 30-second assembly system.",
      summary: "Drawing chalk outlines on a tennis court to choreograph every kitchen step turned chaotic waiting times into reliable, predictable speed — the physical equivalent of great software pipeline engineering.",
      deepDive: "**Why process beats random heroics:** Notice how the brothers measured bottlenecks visually, removed wasted motion, trimmed menu bloat, and tested layouts repeatedly until quality became consistent every single time.\n\n**Next connection (→ Lesson 2):** Yet building the best kitchen system in one town didn't make them a global brand — **distribution and business-model leverage** did.",
      keyPoints: [
        "**Measure bottlenecks physically:** Spot the slowest step before speeding up everything else.",
        "**Standardize core flows:** Consistency builds customer trust across every visit (or API call).",
        "**Cut unnecessary complexity:** Doing 3 core things extraordinarily well beat 30 mediocre menu items.",
      ],
      example: "Automating testing, linting, and bundling inside one script (`python scripts/validate.py`) gives your codebase the exact same repeatability!",
      mistakes: [
        "Relying on last-minute heroic effort instead of building repeatable checklists and scripts.",
      ],
      practiceSteps: [
        "Map the steps of one repetitive dev workflow you do daily and automate or script one bottleneck.",
      ],
      faqs: [
        { q: "What does a burger movie have to do with CS?", a: "Everything! Software system design, CI/CD, and data pipelines apply the exact same bottleneck-removal and standardization principles." },
      ],
    },
    {
      title: "2. Distribution & Business Models Decide Scale",
      pillLabel: "2. Business Leverage",
      connection: "Part 2 of 5 — Builds on Lesson 1: a better product alone runs out of cash unless the underlying business model compounds.",
      summary: "Ray Kroc struggled on tiny franchise-fee commissions until a financial advisor showed him the real engine: owning the land under every restaurant and leasing it back — funding explosive global expansion.",
      deepDive: "**Understanding the economics behind tech:** Just like great free apps rely on smart unit economics (ads, cloud subscriptions, API pricing, SaaS retention), engineers who understand *how the business actually makes money* build smarter products.\n\n**Next connection (→ Lesson 3):** Powerful leverage makes partnerships high-stakes — reminding us why contracts and ethics matter.",
      keyPoints: [
        "**Invention ≠ scale:** The brothers invented the system; real-estate leverage funded worldwide expansion.",
        "**Know the unit economics:** Profit per unit/user/API call decides whether growth helps or bankrupts a company.",
        "**AI parallel:** Know token costs vs. subscription pricing before promising 'unlimited free AI'!",
      ],
      example: "When designing an AI student app, check cost per 1,000 requests early so viral traffic doesn't bankrupt your API bill overnight.",
      mistakes: [
        "Ignoring cost, pricing, or who pays while building ambitious startup projects.",
      ],
      practiceSteps: [
        "For one favorite app (Zomato, Spotify, ChatGPT), write 2 sentences on *how it actually earns money*.",
      ],
      faqs: [
        { q: "Why should engineers care about business models?", a: "Because architecture choices (caching, batching, free vs. paid tiers) directly control whether a product stays alive." },
      ],
    },
    {
      title: "3. Read Contracts & Guard Ethics Early",
      pillLabel: "3. Contracts & Ethics",
      connection: "Part 3 of 5 — Unites Lessons 1 & 2: clever systems and scaling leverage mean little if careless handshake deals strip away your ownership and fairness.",
      summary: "The brothers lost their own name and billions in royalties by trusting handshake deals and missing ruthless legal leverage — showing why clarity, contracts, and ethical boundaries matter in every partnership.",
      deepDive: "**Balancing ambition with integrity:** This film isn't a cheerleader for ruthless behavior — it's a sharp mirror! Admire the systems thinking (**Lesson 1**) and business-model insight (**Lesson 2**), while protecting your integrity, credit, and written agreements (**Lesson 3**).",
      keyPoints: [
        "**Always read what you sign:** Offer letters, IP clauses, internship terms, and co-founder agreements deserve calm attention.",
        "**Handshake promises fade under big money:** Written terms protect the quieter/builder partner.",
        "**Win sustainably:** Long-term reputation compounds over decades — short-term shortcuts burn bridges permanently.",
      ],
      example: "Even in freelancing or paid internships, confirm scope, stipend, timelines, and IP ownership cleanly in email before starting work.",
      mistakes: [
        "Signing offer letters, NDAs, or partnership terms hastily without reading IP and non-compete lines.",
      ],
      practiceSteps: [
        "Save a simple mental checklist before agreeing to any paid freelance/startup gig: Role, Pay, Ownership, Exit terms.",
      ],
      faqs: [
        { q: "Who is the 'good guy' in The Founder?", a: "That's why it's great to study: it deliberately shows brilliance AND ethical flaws side by side so you choose your own standards consciously." },
      ],
    },
  ],
  "steve-jobs-2015": [
    {
      title: "1. End-to-End Taste Beats Spec Sheets",
      pillLabel: "1. Product Taste",
      connection: "Part 1 of 5 — Starts the arc: obsessing over how hardware, software, and typography feel together builds tools people actually love.",
      summary: "Across three backstage launches (Macintosh, NeXT, iMac), Jobs cared fiercely about simplicity, fonts, responsiveness, and unified user experience — not just raw RAM or clock speed numbers.",
      deepDive: "**Why students benefit from developing 'product taste':** Two apps using the exact same backend API can feel wildly different. Clean spacing, fast load times, clear copy, and thoughtful defaults win users long before a competitor reads your spec list.\n\n**Next connection (→ Lesson 2):** Yet taste without deep engineering craft is just an empty sketch — enter Wozniak and the builders.",
      keyPoints: [
        "**Simplicity takes work:** Removing cluttered options is harder than dumping 20 buttons onto a screen.",
        "**Details communicate care:** Clear error messages, crisp alignment, and smooth flows build instant trust.",
        "**End-to-end thinking:** View the entire user journey from landing page to edge-case error.",
      ],
      example: "Notice how a clean `README.md` with clear screenshots and 1-command install immediately elevates a student GitHub repo above 90% of peers.",
      mistakes: [
        "Thinking UI polish is 'just cosmetics' while shipping messy, frustrating interfaces.",
      ],
      practiceSteps: [
        "Open one project you built and remove 2 distracting elements that confuse first-time users.",
        "Fix 1 awkward error message so it tells users cleanly what to do next.",
      ],
      faqs: [
        { q: "Can backend/ML engineers develop good product taste?", a: "100%! Good taste includes clean API names, clear docs, honest error messages, and sensible defaults — not just colors." },
      ],
    },
    {
      title: "2. Vision Needs Engineering Craft",
      pillLabel: "2. Respect Builders",
      connection: "Part 2 of 5 — Builds on Lesson 1: bold speeches don't write compilers, circuit boards, or operating systems — real engineers do.",
      summary: "The sharpest emotional clashes backstage involve Steve Wozniak and the engineers reminding Jobs that breakthrough launches only existed because skilled craftspeople solved brutal technical problems behind the curtain.",
      deepDive: "**Both roles deserve deep respect:** Product taste (**Lesson 1**) steers *what* to build and *why*; engineering craft (**Lesson 2**) makes it fast, safe, reliable, and actually real. Dismissing builders breaks trust and kills innovation.\n\n**Next connection (→ Lesson 3):** Brutal perfectionism creates a hidden human bill — both on colleagues and loved ones.",
      keyPoints: [
        "**Give credit visibly:** Celebrating only the speaker on stage erases the team who shipped the code.",
        "**Respect technical reality:** Ambitious vision must listen to hardware/physics/timeline constraints honestly.",
        "**Great duos win:** Product judgment + engineering depth outperform either skill alone.",
      ],
      example: "When demoing a hackathon win, explicitly name what each teammate engineered instead of speaking only in 'I'.",
      mistakes: [
        "Acting like pitching ideas matters more than doing the gritty debugging and engineering.",
      ],
      practiceSteps: [
        "Thank a teammate specifically for one tricky technical problem they solved this week.",
      ],
      faqs: [
        { q: "Does a leader need to code personally?", a: "Not always every line — yet understanding real engineering difficulty earns genuine trust from builders." },
      ],
    },
    {
      title: "3. Ambition Without Empathy Burns Teams",
      pillLabel: "3. Empathy & Cost",
      connection: "Part 3 of 5 — Unites Lessons 1 & 2: the film asks honestly whether greatness really requires hurting the people closest to you.",
      summary: "The three-act backstage structure exposes how relentless perfectionism alienated friends, partners, and family — showing that high standards are far healthier when paired with empathy and emotional clarity.",
      deepDive: "**Separate craft from cruelty:** You can love crisp design (**Lesson 1**) and deeply respect engineering craft (**Lesson 2**) WITHOUT treating teammates poorly. Modern high-performing teams prove psychological safety and excellence reinforce each other.\n\n**Arc so far (Parts 1–3 of 5):** Obsess over user experience (**Lesson 1**), honor real builders (**Lesson 2**), and pursue excellence with humanity (**Lesson 3**).",
      keyPoints: [
        "**Attack problems, not people:** Direct feedback works best when calm, specific, and respectful.",
        "**Success isn't just revenue:** Relationships, health, and integrity outlast any product launch.",
      ],
      example: "In code reviews, write 'This loop crashes on an empty array — let's add a guard' instead of 'Why did you write this lazily?'",
      mistakes: [
        "Romanticizing burnout or harshness as proof that you 'care more' about quality.",
      ],
      practiceSteps: [
        "Practice giving one kind, specific, actionable suggestion during your next peer code review.",
      ],
      faqs: [
        { q: "What's the healthiest takeaway from Steve Jobs (2015)?", a: "Borrow the passion for simplicity and user taste — leave behind the ego and harshness." },
      ],
    },
  ],
  air: [
    {
      title: "1. Focused Conviction Beats Ten Shallow Bets",
      pillLabel: "1. Focused Bets",
      connection: "Part 1 of 5 — Starts the arc: instead of splitting a small budget thinly across several average players, Nike bet deeply on one extraordinary talent.",
      summary: "Struggling in basketball with a fraction of its rivals' budgets, Nike risked its entire division allowance on a single rookie it deeply believed in — turning focused conviction into a category-defining hit.",
      deepDive: "**Why students spread themselves too thin:** Trying to learn 6 languages, 4 frameworks, and start 10 half-baked tutorial repos leaves nothing memorable on your resume. Going **deep** on 1–2 flagship projects creates unmistakable proof of skill.\n\n**Next connection (→ Lesson 2):** Bold bets only land when you truly understand the **real decision-maker** in the room.",
      keyPoints: [
        "**Depth creates gravity:** One astonishing shipped project beats ten shallow to-do-app clones.",
        "**Smart asymmetry:** Small teams can't out-spend giants everywhere — they win by picking one battle to care about more deeply.",
        "**Take calculated risks:** Sonny didn't gamble blindly; he watched tape obsessively to build real conviction.",
      ],
      example: "Instead of 8 tiny Kaggle copies, spend 4 weeks building ONE end-to-end Indian-context AI tool with clean evals, docs, and a live link.",
      mistakes: [
        "Chasing every new weekly framework trend and finishing nothing end-to-end.",
      ],
      practiceSteps: [
        "Pick ONE flagship portfolio project for this semester and freeze side distractions until v1 ships.",
      ],
      faqs: [
        { q: "Isn't putting effort into one project risky?", a: "Calculated focus isn't blind risk — building real working software teaches deep transferable skills even if the project doesn't go viral." },
      ],
    },
    {
      title: "2. Understand the Real Decision-Maker",
      pillLabel: "2. Listen First",
      connection: "Part 2 of 5 — Builds on Lesson 1: conviction works only when you listen deeply to what matters most to the person deciding.",
      summary: "Everyone else pitched flashy contracts to agents; Nike realized Michael Jordan's mother, Deloris, cared about long-term legacy and fairness — and designed the deal around respect and shared upside.",
      deepDive: "**Crucial lesson for interviews, sales, and teamwork:** Most people talk loudly about what *they* want to brag about. Listening carefully to what *the user or reviewer actually fears and values* unlocks trust immediately.\n\n**Next connection (→ Lesson 3):** Once you understand their values, **storytelling** brings the idea to life.",
      keyPoints: [
        "**Ask better questions first:** Discover the user's real goal before pitching your solution.",
        "**Align incentives fairly:** Long-term shared success (revenue share!) beat short-term transactional cash.",
        "**Interview parallel:** Recruiters care whether you solve *their* team's real problems reliably, not just list buzzwords.",
      ],
      example: "Before emailing a professor for research internships, read 1 of their actual papers and write 2 thoughtful lines connecting your skills to *their* active lab work.",
      mistakes: [
        "Sending identical copy-paste pitches or resumes to 100 companies without tailoring to what they actually build.",
      ],
      practiceSteps: [
        "Before your next application or pitch, write down the #1 problem the reader cares about solving.",
      ],
      faqs: [
        { q: "How does Lesson 2 build on Lesson 1?", a: "Lesson 1 gives you focused conviction; Lesson 2 points that conviction accurately at what truly matters to the decision-maker." },
      ],
    },
    {
      title: "3. Storytelling Turns Specs into Identity",
      pillLabel: "3. Storytelling",
      connection: "Part 3 of 5 — Unites Lessons 1 & 2: the shoe wasn't just rubber and leather — clear storytelling turned it into an unforgettable identity.",
      summary: "With the exact same materials competitors used, building a signature identity centered on one athlete's belief transformed a struggling sneaker into cultural history.",
      deepDive: "**Why storytelling matters for engineers:** Whether presenting a hackathon demo in 3 minutes, writing a README, or answering 'Tell me about a project you built,' people remember a crisp **Problem → Insight → Result → Lesson** story far longer than raw library lists.\n\n**Arc so far (Parts 1–3 of 5):** Focus deeply (**Lesson 1**), listen to what truly matters (**Lesson 2**), and tell a clear honest story (**Lesson 3**).",
      keyPoints: [
        "**Structure beats hype:** State the real problem, what you tried, what broke, and how your fix helped.",
        "**Visual clarity wins:** One crisp flow diagram (just like our Algorithms Library!) communicates faster than 5 dense paragraphs.",
      ],
      example: "Compare: *'Used Python, FastAPI, LangChain'* vs. *'Built a PDF Q&A tool that cites exact textbook pages and reduced wrong answers on my 20-question eval set from 40% to 10%.'*",
      mistakes: [
        "Assuming good code speaks for itself without taking 15 minutes to explain it clearly.",
      ],
      practiceSteps: [
        "Rewrite your top resume project bullet using: **Problem + Approach + Honest Result**.",
      ],
      faqs: [
        { q: "Is storytelling just exaggeration?", a: "No — great engineering storytelling makes *honest, verified facts* crystal clear and memorable." },
      ],
    },
  ],
};
