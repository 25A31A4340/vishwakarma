/**
 * Deep student guides for the 13 CORE_CONCEPTS (`data/concepts.js`).
 * Zero boilerplate — every entry explains how it works, a concrete real-world
 * scenario showing how it helps, key terms, common mistakes, hands-on try steps,
 * and extra FAQs.
 */
export const CONCEPT_GUIDES_CORE = {
  llm: {
    howItWorks: [
      "**Pre-training on massive text**: During training, the model reads billions of web pages, books, and code files and practices predicting the next masked or upcoming token.",
      "**Adjusting weights**: Every time it predicts wrong, backpropagation nudges billions of numerical weights so better continuations become more likely next time.",
      "**Post-training for chat**: Supervised fine-tuning (SFT) plus preference tuning (RLHF/DPO) turns a raw text-completer into a helpful assistant that follows instructions safely.",
      "**Autoregressive generation**: At answer time, it outputs one token at a time, feeds that new token right back into its input, and repeats until it picks a stop token.",
    ],
    realWorldExample: {
      title: "Customer Support Draft Copilot & Coding Assistant",
      scenario: "A student building a campus helpdesk app sends a messy student email plus the exact hostel rulebook paragraph to an LLM API and asks for a polite 3-sentence reply.",
      howItHelps: "Instead of spending months writing brittle if-else keyword rules, the LLM understands varied phrasing (even Hinglish or typos) and drafts a clear reply in ~1 second for a human or UI to show.",
    },
    keyTerms: [
      "**Parameters / Weights**: Learned numbers inside the model's neural layers that encode language patterns.",
      "**Pre-training vs. Post-training**: First learning general language prediction, then tuning to follow user instructions.",
      "**Autoregressive**: Generating output strictly one token at a time using earlier tokens as context.",
      "**Foundation Model**: A large general-purpose model that can adapt to many tasks via prompting, RAG, or fine-tuning.",
    ],
    mistakes: [
      "Assuming an LLM queries the internet or checks truth automatically—it only predicts plausible text unless grounded by tools or search.",
      "Using a massive expensive model when a fast small model with clean instructions and good examples does the job.",
      "Pasting API keys or private personal data directly into third-party prompts.",
    ],
    tryIt: [
      "Give the same question to an LLM twice: once vague ('explain SQL') and once specific ('explain SQL JOINs in 5 bullets using a college students & marks table'). Notice the jump in quality.",
      "Ask it a niche question about your own college syllabus without pasting the syllabus—observe how confidently it may guess or refuse.",
    ],
    extraFaqs: [
      {
        q: "Why do LLMs sometimes give different answers to the exact same prompt?",
        a: "Most chat apps sample probabilistically (with temperature > 0) instead of always picking the single highest-probability token. Setting temperature to 0 makes outputs much more repeatable.",
      },
      {
        q: "Can an LLM run on my student laptop without internet?",
        a: "Yes. Small quantized open-weight models (roughly 1B–8B parameters) can run locally via tools like Ollama or llama.cpp, though larger models still need GPUs or APIs.",
      },
    ],
  },
  tokens: {
    howItWorks: [
      "**Splitting text via a vocabulary**: Before the model ever reads your sentence, a tokenizer (often BPE or SentencePiece) breaks raw text into known chunks from a fixed dictionary (commonly 32K–200K pieces).",
      "**Mapping pieces to IDs**: Each chunk becomes an integer token ID (for example, `\"hello\"` → one number; a rare word gets split into 2–4 sub-word IDs). Models do math on these IDs, never directly on letters.",
      "**Converting IDs to vectors**: Each token ID looks up a row in the embedding table so meaning can flow through Transformer attention layers.",
      "**Decoding IDs back to text**: When the model predicts the next token ID, the tokenizer decodes it back into readable characters, spaces, code symbols, or emojis.",
    ],
    realWorldExample: {
      title: "Building a Bilingual English + Hindi/Tamil Chatbot on a Free API Tier",
      scenario: "You build an exam-prep bot where English questions take ~120 tokens, but translating the same prompt into Hindi or Telugu splits into ~250–350 tokens on a tokenizer trained mostly on English.",
      howItHelps: "Knowing token counts lets you accurately predict free-tier rate limits, latency, and API bills *before* launching—and explains why choosing a multilingual tokenizer (with better Indian-language efficiency) saves both time and money.",
    },
    keyTerms: [
      "**Sub-word Tokenization (BPE)**: Algorithm that keeps frequent words whole and breaks rare words into reusable roots/syllables.",
      "**Token ID**: The integer index assigned to each token piece inside the model's vocabulary table.",
      "**Special Tokens**: Hidden markers like start-of-turn, end-of-turn, or stop tokens controlling chat formatting.",
      "**Fertility (Tokens per Word)**: Average number of tokens needed to represent one word; lower fertility means cheaper, faster generation for that language.",
    ],
    mistakes: [
      "Assuming 100 words always equals 100 tokens—English averages ~1.3 tokens/word, while code, JSON, URLs, and Indic scripts can take significantly more.",
      "Counting characters in JavaScript instead of checking the model's real tokenizer when enforcing context limits.",
      "Forgetting that *output* tokens are also counted in the context budget and often priced higher than input tokens.",
    ],
    tryIt: [
      "Test one English sentence, one Python function, and one Hindi/Tamil sentence in an open tokenizer playground (such as Hugging Face or tiktoken in Python) and compare token counts.",
      "Notice how adding extra spaces, indentation, or huge unminified JSON silently inflates token counts.",
    ],
    extraFaqs: [
      {
        q: "Why do LLMs struggle to count the exact letters inside a word (like 'r' in strawberry)?",
        a: "Because the model sees a single token ID (or 2–3 sub-word chunks) rather than an array of individual letters—unless it explicitly spells the word out letter by letter first.",
      },
      {
        q: "Why do numbers sometimes confuse LLMs in arithmetic?",
        a: "Tokenizers split long numbers into arbitrary digit chunks (like `123` + `456` or single digits), which can disrupt place-value alignment compared to human column addition.",
      },
    ],
  },
  "context-windows": {
    howItWorks: [
      "**Tracking total budget**: Input system rules + conversation history + retrieved chunks + generated output tokens must ALL fit inside one fixed ceiling `N` tokens.",
      "**Attention across tokens**: Self-attention compares tokens inside that window so earlier definitions or names can inform later sentences.",
      "**KV cache memory growth**: As the window fills, the model stores Key/Value states in GPU memory—so longer windows consume noticeably more VRAM and time-to-first-token.",
      "**Truncation or sliding window**: When total tokens exceed `N`, apps either reject the call, drop oldest messages, or summarize older turns before sending.",
    ],
    realWorldExample: {
      title: "Chatting with a 200-Page Placement Handbook or Code Repository",
      scenario: "You paste a massive multi-file codebase into an AI assistant. Important helper functions in the middle of a 60K-token prompt get overlooked, causing a subtle bug in the reply.",
      howItHelps: "Understanding context windows—and the *Lost in the Middle* effect—teaches you to pass only the 3–5 relevant files/chunks, keep instructions near the top/bottom, and summarize long chats so answers stay sharper and cheaper.",
    },
    keyTerms: [
      "**Input vs. Output Token Limit**: Some models accept 128K input tokens while capping a single reply at 4K–16K output tokens.",
      "**Lost in the Middle**: Empirical drop in accuracy when key facts are buried in the middle of a long prompt rather than near the edges.",
      "**Context Rot / Distraction**: Extra irrelevant text diluting attention and raising hallucination rates even when it technically fits.",
      "**Conversation Summarization**: Compressing older chat turns into a short memory block so long chats stay within budget.",
    ],
    mistakes: [
      "Dumping entire folders or 50-page PDFs into every turn just because the model claims a 1M context window—slow, costly, and noisier.",
      "Forgetting to reserve room for the model's answer inside the total context window.",
      "Assuming a model remembers previous separate chats unless your app explicitly passes history back in.",
    ],
    tryIt: [
      "Estimate the token length of a 10-page PDF (`~4,000–6,000 tokens`) and compare sending all of it vs. retrieving the single relevant section.",
      "Place a secret code word in the middle of a long paste and test whether a small model reliably retrieves it compared to placing it at the end.",
    ],
    extraFaqs: [
      {
        q: "Does a longer context window mean the model remembers forever like human memory?",
        a: "No. It only sees what your app sends in the current request. Once a request ends, the model forgets everything unless your app stores and re-sends it.",
      },
      {
        q: "When should I stuff a whole file into the context window instead of using RAG?",
        a: "When the document is short (a few pages), rarely changes, or you need global synthesis over the entire file once—otherwise RAG is usually faster and cheaper.",
      },
    ],
  },
  embeddings: {
    howItWorks: [
      "**Passing text into an encoder**: An embedding model reads a chunk of text (a sentence, paragraph, or query) and outputs one fixed-length array of numbers, e.g., 384 or 1,536 floats.",
      "**Training via contrast**: During training, related pairs (question + matching answer, paraphrases) are pulled close together in vector space while unrelated pairs are pushed apart.",
      "**Geometric meaning**: Topics that share intent end up pointing in similar directions—even when they use completely different vocabulary or phrasing.",
      "**Storing alongside text**: Your app saves `(vector, original_text, source_url)` together so matches return readable passages with citations.",
    ],
    realWorldExample: {
      title: "Smart Search Inside a College Notes & Placement Portal",
      scenario: "A 1st-year student types *\"how to fix null pointer crash\"*, while the senior's note is titled *\"Handling empty values safely in Java\"*.",
      howItHelps: "Classic Ctrl+F keyword search returns zero hits. Embedding search understands both phrases point to the same region of meaning space and surfaces the exact helpful note right away.",
    },
    keyTerms: [
      "**Vector / Dimension**: Fixed-length list of numbers (e.g. 384-d or 768-d) representing semantic position.",
      "**Semantic Similarity**: Measuring closeness in meaning rather than identical spelling.",
      "**Embedding Model Drift**: Switching embedding models invalidates old stored vectors—you must re-embed the whole corpus.",
      "**Bi-Encoder**: Fast architecture that embeds documents and queries separately so document vectors can be pre-computed.",
    ],
    mistakes: [
      "Re-embedding documents with Model A and querying with Model B—coordinates won't align at all.",
      "Embedding huge 10-page blobs as one vector—mixed topics average together and lose crisp search precision.",
      "Throwing away metadata (page number, title, URL) when storing vectors, leaving you unable to cite sources.",
    ],
    tryIt: [
      "Embed 5 short sentences in Python with a tiny open model (like `sentence-transformers/all-MiniLM-L6-v2`) and print the cosine similarity matrix—watch similar sentences score noticeably higher.",
      "Test two opposite sentences ('I love this course' vs 'I hate this course')—notice they can still score high because embeddings capture shared *topic* too!",
    ],
    extraFaqs: [
      {
        q: "Can embeddings ever catch exact product codes or roll numbers reliably?",
        a: "They often struggle with rare codes, acronyms, or serial IDs like `CS-204B`. Pair embeddings with keyword search (hybrid search) to handle exact matches cleanly.",
      },
      {
        q: "Do I have to pay an API for embeddings?",
        a: "No. Lightweight open embedding models run quickly on a normal CPU laptop inside Python.",
      },
    ],
  },
  "vector-search": {
    howItWorks: [
      "**Embed the incoming query**: Convert the user's question into a vector using the exact same embedding model used for your stored documents.",
      "**Score similarity**: Measure the angle or distance between the query vector and stored document vectors (usually **cosine similarity**, dot product, or Euclidean/L2 distance).",
      "**Pick Top-K**: Sort scores from highest to lowest and return the top `k` (commonly 3–10) candidate passages.",
      "**Scale with ANN (when large)**: Above ~50K–100K vectors, approximate nearest-neighbor indexes (like HNSW) skip comparing every vector one by one for millisecond lookups.",
    ],
    realWorldExample: {
      title: "Duplicate Bug Finder & E-Commerce 'Similar Items' Shelf",
      scenario: "On a campus project board with 2,000 bug reports, a developer submits *\"Login button freezes on mobile\"*.",
      howItHelps: "Vector similarity instantly checks past issues and flags an already-solved duplicate *\"Sign-in tap unresponsive on Android\"*—saving hours of repeated debugging.",
    },
    keyTerms: [
      "**Cosine Similarity**: Score from -1 to 1 measuring whether two vectors point in the same direction (ignoring vector length).",
      "**Top-K Retrieval**: Returning the `k` closest matching items instead of everything.",
      "**Exact (Brute-Force) vs. ANN**: Checking every vector (100% accurate, great for small datasets) vs. fast graph indexes like HNSW (tiny recall trade-off, huge speed gain).",
      "**Recall@K**: Percentage of queries where the truly relevant passage appears inside the top `k` results.",
    ],
    mistakes: [
      "Paying for a managed cloud vector database when your dataset has only 1,000 lines—NumPy handles that in milliseconds.",
      "Blindly using Top-K without a minimum similarity threshold, passing total garbage chunks to the LLM on unrelated queries.",
      "Forgetting to inspect the actual retrieved passages before blaming the LLM for wrong answers.",
    ],
    tryIt: [
      "Compute cosine similarity in 5 lines of NumPy (`a @ b / (norm(a) * norm(b))`) on 3 tiny hand-written arrays to demystify the math.",
      "Print your retrieval Top-3 results for 10 test questions—check whether the right answer is actually inside Top-3.",
    ],
    extraFaqs: [
      {
        q: "What cosine similarity score counts as a 'good' match?",
        a: "There is no universal cutoff! Scores depend heavily on the embedding model and domain. Calibrate your threshold using 20–30 real positive and negative test queries.",
      },
      {
        q: "Dot product vs. cosine similarity—when are they identical?",
        a: "Whenever both vectors are normalized to unit length (`norm = 1`), dot product and cosine similarity produce the exact same number and order.",
      },
    ],
  },
  rag: {
    howItWorks: [
      "**Offline indexing**: Split your source documents into clean chunks (keeping headings/page numbers), embed each chunk, and save them in a searchable index.",
      "**Retrieve on demand**: When a user asks a question, search the index (vector, keyword BM25, or both) for the top relevant chunks.",
      "**Augment the prompt**: Insert those retrieved chunks into the prompt with clear rules: *answer only from the provided context, cite sources, and say when evidence is missing*.",
      "**Generate & verify**: The LLM drafts a grounded answer with citations, and optional checks verify whether claims actually match the cited chunks.",
    ],
    realWorldExample: {
      title: "University Exam Handbook & Policy Q&A Assistant",
      scenario: "Students constantly ask *\"Can I rewrite Lab Exam 2 if I had a medical certificate?\"* — a rule updated this semester that no base LLM could possibly know.",
      howItHelps: "RAG fetches the exact current handbook paragraph, gives a grounded plain-language answer, links the page number, and updates in seconds whenever the college edits the PDF—no retraining needed.",
    },
    keyTerms: [
      "**Ingestion Pipeline**: Load → clean → chunk → embed → store documents before any user asks a question.",
      "**Grounding**: Tying every factual claim back to a specific retrieved snippet.",
      "**Citation Verification**: Ensuring links and quotes shown in the UI actually came from retrieved records.",
      "**Hybrid Retrieval + Reranking**: Combining keyword + vector search, then reordering top hits with a sharper cross-encoder model.",
    ],
    mistakes: [
      "Splitting PDFs blindly every 500 characters right through the middle of tables or code blocks, breaking meaning.",
      "Passing 15 noisy chunks hoping the LLM figures it out—irrelevant text increases hallucinations.",
      "Evaluating RAG only on questions that *are* in the docs while forgetting out-of-scope questions where the bot must honestly refuse.",
    ],
    tryIt: [
      "Build a minimal 60-line Python RAG script over 3 Markdown notes using chunking + NumPy cosine similarity + printed citations.",
      "Create a 15-question test sheet (10 answerable, 5 not in your notes) and track retrieval hits vs. honest refusals.",
    ],
    extraFaqs: [
      {
        q: "How is RAG different from uploading a file in a chat window?",
        a: "File upload for a short PDF often pastes the whole text into the prompt. RAG scales to hundreds or thousands of docs by searching and pasting *only* the matching snippets per question.",
      },
      {
        q: "Why does my RAG bot say 'I don't know' even though the answer is inside my PDF?",
        a: "Almost always a **retrieval** bug, not an LLM bug: messy PDF parsing, poor chunk size, synonym mismatch, or missing keyword search. Always print the retrieved chunks first!",
      },
    ],
  },
  "fine-tuning": {
    howItWorks: [
      "**Start with a base/instruct checkpoint**: Instead of training from random noise (millions of dollars), keep the model's general language skills.",
      "**Curate clean examples**: Prepare hundreds to thousands of high-quality `(input, ideal_output)` pairs matching the exact style, schema, or domain behavior you want.",
      "**Update weights (Full or LoRA)**: Run short training epochs with a low learning rate. With **LoRA/QLoRA**, only tiny adapter layers update while base weights stay frozen.",
      "**Evaluate against your prompt baseline**: Test on held-out examples you never trained on to confirm fine-tuning genuinely beats careful prompting + RAG.",
    ],
    realWorldExample: {
      title: "Consistent Medical/Support Ticket Triage on a Small Open Model",
      scenario: "A startup classifies 50,000 incoming tickets daily into 18 strict internal tags plus JSON priority scores. Calling a giant frontier API with long prompt rules gets slow and expensive.",
      howItHelps: "Fine-tuning a compact 3B–8B open model on 2,000 reviewed examples teaches the exact format and jargon inside its weights—cutting latency, cost, and prompt length dramatically.",
    },
    keyTerms: [
      "**Supervised Fine-Tuning (SFT)**: Teaching behavior directly from curated input→output demonstration pairs.",
      "**Catastrophic Forgetting**: Over-training on narrow data so the model degrades on general skills or instructions.",
      "**Epoch / Learning Rate**: How many passes over the dataset and how big each weight nudge is—too high causes overfitting.",
      "**Held-Out Test Set**: Separate real examples kept strictly untouched during training to measure honest gains.",
    ],
    mistakes: [
      "Jumping straight to fine-tuning before even building a simple prompt + RAG baseline and test set.",
      "Feeding noisy, AI-generated, or contradictory examples—'garbage in, garbage out' hurts faster in fine-tuning.",
      "Training for too many epochs on tiny data until the model memorizes wording instead of generalizing.",
    ],
    tryIt: [
      "Write 20 clean `(input, JSON output)` pairs for a tiny classification task and test first with 3-shot prompting—only consider LoRA if prompting clearly fails.",
      "Walk through a free Colab QLoRA notebook on a small 1B–3B model just to see loss curves and evaluation comparisons.",
    ],
    extraFaqs: [
      {
        q: "Does fine-tuning permanently inject brand-new changing facts accurately?",
        a: "Unreliably. Models memorize style and format well, while rare or frequently changing facts are far cleaner and easier to audit with RAG.",
      },
      {
        q: "How many examples do I need for a student fine-tuning experiment?",
        a: "For narrow formatting or classification tasks, 100–500 *very clean, diverse* examples can already show a clear shift using LoRA—data quality beats raw quantity.",
      },
    ],
  },
  "model-evaluation": {
    howItWorks: [
      "**Collect realistic test cases**: Gather 20–100 representative inputs—including easy cases, tricky edge cases, and questions the system *should* refuse.",
      "**Define concrete grading criteria**: Score correctness, groundedness (matches retrieved source?), format validity (valid JSON?), latency, and cost—separately, never mashed into one vague number.",
      "**Run automated + human checks**: Combine deterministic code checks (regex, JSON schema, unit tests) with quick human spot-reviews (and careful LLM-as-a-judge rubrics when large).",
      "**Track regressions**: Save test scores before and after every prompt, chunking, or model swap so improvements are proven rather than guessed.",
    ],
    realWorldExample: {
      title: "Choosing Between Two Models for Your Project Without Guessing",
      scenario: "You swap from Model A to a cheaper Model B for your campus Q&A bot. It feels 'similar' on 2 chats, yet secretly drops from 85% to 55% accuracy on citation questions.",
      howItHelps: "A simple 30-row CSV eval table catches that silent regression in 2 minutes—saving you from shipping a broken app and giving you concrete evidence to talk about in interviews.",
    },
    keyTerms: [
      "**Golden Dataset**: Fixed set of representative inputs and expected answers/behaviors used across experiments.",
      "**Regression**: A change intended to help one case that quietly breaks previously working cases.",
      "**Deterministic Check vs. LLM-as-a-Judge**: Exact code assertions (fast, 100% consistent) vs. using a model to grade open-ended clarity.",
      "**Failure Taxonomy**: Grouping wrong outputs into clear buckets (retrieval miss, hallucination, format error, refusal error).",
    ],
    mistakes: [
      "Judging an app by 'vibes' on 3 cherry-picked demo prompts right before a presentation.",
      "Changing prompt, chunk size, AND model all at once so you never learn what actually caused the improvement.",
      "Putting zero negative/unanswerable cases in your eval set—so you never test hallucination safety.",
    ],
    tryIt: [
      "Create a 20-row spreadsheet for one AI project: `question | expected_fact | passes? | latency | failure_reason`.",
      "Test two different prompts against all 20 rows and keep whichever wins honestly.",
    ],
    extraFaqs: [
      {
        q: "Can I use a bigger LLM to grade my smaller LLM automatically?",
        a: "Yes for scaling rough checks, *after* you spot-check agreement with your own human grading—LLM judges can still have verbosity or position biases.",
      },
      {
        q: "Why do recruiters love seeing an evaluation table in a student GitHub README?",
        a: "Because 90% of student AI repos only show a happy-path screenshot. Showing real failure modes and before/after eval numbers instantly signals engineering maturity.",
      },
    ],
  },
  agents: {
    howItWorks: [
      "**Plan / Think**: Given a user goal and a list of available tools (with JSON schemas), the LLM decides whether it already knows enough or needs to call a tool.",
      "**Act (Tool Execution)**: Your *application code* (not the LLM directly) validates arguments, enforces permissions, and executes the requested function—like search, SQL read, or calculator.",
      "**Observe**: The tool result is fed back into the message history so the model can read the real output.",
      "**Loop with guardrails**: Repeat Think → Act → Observe until the goal is finished or the loop hits a strict max-step or timeout limit.",
    ],
    realWorldExample: {
      title: "AI Study Planner or Coding Bug-Fixer That Verifies Its Work",
      scenario: "A student asks a coding helper to fix a failing unit test. Instead of guessing once, the agent reads the error, inspects the file, applies a patch, re-runs `pytest`, and stops once tests pass (or asks for help after 5 tries).",
      howItHelps: "Closing the feedback loop lets the system catch its own mistakes using real compiler/test/API outputs rather than leaving you to copy-paste errors back and forth.",
    },
    keyTerms: [
      "**ReAct Loop**: Interleaving Reasoning steps with tool Actions and Observations.",
      "**Tool Schema**: Strict JSON description of a tool's name, purpose, and allowed parameters.",
      "**Max Iterations / Stop Condition**: Hard limit preventing infinite loops and runaway API bills.",
      "**Human-in-the-Loop**: Requiring explicit user confirmation before destructive or external actions (sending emails, deleting data, payments).",
    ],
    mistakes: [
      "Building an open-ended autonomous agent when a fixed 3-step Python pipeline works faster, cheaper, and never loops.",
      "Giving an agent unrestricted shell or write permissions without sandboxing or confirmation prompts.",
      "Skipping step-level logging—without logs, debugging why an agent took a weird path is nearly impossible.",
    ],
    tryIt: [
      "Trace a 2-tool agent loop by hand in Python (`search_notes` + `calculator`) with `max_steps = 4` and print every step cleanly.",
      "Intentionally ask a question with missing data and check that your agent stops cleanly instead of looping forever.",
    ],
    extraFaqs: [
      {
        q: "Does an agent always need a heavy framework like LangGraph or CrewAI?",
        a: "No! Learning with a plain 40-line `while` loop + standard function calling first makes frameworks 10× easier to understand and debug later.",
      },
      {
        q: "Why do multi-agent demos often fail in real products?",
        a: "Every hand-off compounds error rates, latency, and token cost. Start with ONE well-scoped model + clear tools before splitting into multiple agents.",
      },
    ],
  },
  mcp: {
    howItWorks: [
      "**Host, Client & Server roles**: The AI app (Host) runs an MCP Client that speaks a standard JSON-RPC protocol to one or more MCP Servers wrapping tools, docs, or data.",
      "**Capability discovery**: On connect, the server lists its available **Tools** (actions), **Resources** (read-only data), and **Prompts** along with JSON input schemas.",
      "**Scoped execution**: When the LLM decides to use a tool, the Host validates permissions and forwards the call to the MCP Server, which returns structured output.",
      "**Reusable across apps**: Write one MCP server (e.g., for your college database or docs folder) and plug it into any MCP-compatible editor or assistant.",
    ],
    realWorldExample: {
      title: "Connecting a Documentation Server to Multiple AI Tools at Once",
      scenario: "A dev team maintains internal API docs and wants their code editor, terminal agent, and internal chat assistant to all search those docs reliably.",
      howItHelps: "Like **USB-C for AI tools**, MCP avoids writing 3 separate custom integrations—teams build one governed server with strict read-only access and plug every AI host into it.",
    },
    keyTerms: [
      "**JSON-RPC 2.0**: Lightweight structured message format used between MCP clients and servers.",
      "**Tools vs. Resources**: Tools execute actions/queries; Resources expose read-only files or records.",
      "**Transport (`stdio` / HTTP)**: Local process piping for desktop tools vs. networked HTTP for remote services.",
      "**Least Privilege**: Exposing only narrow, read-only, validated tools instead of raw unrestricted database access.",
    ],
    mistakes: [
      "Thinking MCP replaces REST APIs or gives the model extra intelligence—it standardizes *how* AI apps connect to tools.",
      "Installing untrusted community MCP servers blindly without checking what files, tokens, or actions they can access.",
      "Exposing 50 overlapping tools to one model—too many schemas confuse selection and waste context tokens.",
    ],
    tryIt: [
      "Draw the 3-box diagram: `User → AI Host (MCP Client) → MCP Server → Local Read-Only Data` and trace one tool call step by step.",
      "Explore official MCP quickstart examples only *after* trying plain single-API function calling first.",
    ],
    extraFaqs: [
      {
        q: "Is MCP secure automatically?",
        a: "No. MCP is a transport standard—you still need authentication, input validation, read-only scopes, and user approval prompts for risky actions.",
      },
      {
        q: "Will companies ask about MCP in fresher interviews?",
        a: "Increasingly yes for AI Engineer roles—be ready to explain the USB-C analogy, client/server roles, and tool-permission safety clearly.",
      },
    ],
  },
  "prompting-structured-output": {
    howItWorks: [
      "**Clear task structure**: Combine role/goal, exact constraints, relevant context, and 1–2 short examples (few-shot) instead of vague wishes.",
      "**Schema definition**: Declare the exact JSON keys, types, enums, and required fields you want back (e.g., via JSON Schema / Pydantic).",
      "**Constrained or guided generation**: Modern APIs either enforce valid JSON syntax directly or follow schema instructions tightly.",
      "**Code-side validation**: Always parse and validate returned JSON inside your app—catching missing keys, wrong types, or unsafe URLs before displaying anything.",
    ],
    realWorldExample: {
      title: "Turning Messy Internship Emails into Clean Tracker Cards",
      scenario: "You paste a chaotic college placement notice into your app and request `{company, role, deadline, eligibility, applyUrl}` as validated JSON.",
      howItHelps: "Your frontend renders neat filterable cards and flags missing deadlines automatically—zero brittle regex hacks, and malformed replies get safely rejected.",
    },
    keyTerms: [
      "**Zero-Shot vs. Few-Shot**: Asking directly with no examples vs. including 1–3 worked input→output examples.",
      "**JSON Schema / Pydantic**: Formal contract describing allowed field names, data types, and enum values.",
      "**Structured Decoding**: API/runtime feature constraining tokens so outputs stay valid JSON.",
      "**Fallback Handling**: What your app shows gracefully when validation fails or a field is `null`.",
    ],
    mistakes: [
      "Assuming 'Return JSON only' stops markdown code fences or prose—always strip/parse safely or use native schema mode.",
      "Asking for 15 vague fields when 4 strict, nullable fields produce much cleaner accuracy.",
      "Trusting URLs or numbers inside model JSON without validating `https://` scheme and bounds in code.",
    ],
    tryIt: [
      "Take one plain-text task and rewrite it with a strict 4-field JSON schema plus a rule: `'Use null if not explicitly stated—never guess'`.",
      "Validate the reply in Python using `json.loads()` and explicit key/type checks.",
    ],
    extraFaqs: [
      {
        q: "Does asking an LLM to 'return JSON' prevent hallucinations?",
        a: "No! It only fixes the *format*. A model can output 100% valid JSON containing completely invented facts—you still need grounding and nullable fields.",
      },
      {
        q: "Should system instructions stay separate from untrusted user text?",
        a: "Yes. Separate system rules from pasted user documents with clear delimiters to reduce confusion and prompt-injection risk.",
      },
    ],
  },
  "hallucinations-grounding": {
    howItWorks: [
      "**Why hallucinations happen**: LLMs maximize token plausibility, not factual truth—when trained mostly to *always answer*, guessing smoothly beats saying 'I don't know'.",
      "**Grounding injects evidence**: Attach real retrieved documents, database rows, or tool outputs directly into the prompt right before answering.",
      "**Refusal & uncertainty rules**: Explicitly instruct the model to cite exact evidence or respond `'Not stated in the provided sources'`, keeping draft/unverified states visible in the UI.",
      "**Verification step**: Check claims, dates, and URLs against the actual retrieved records rather than trusting generated text blindly.",
    ],
    realWorldExample: {
      title: "Project S Company Profiles & Legal/Medical Info Safety",
      scenario: "A student asks *\"What is the exact GPA cutoff and salary at Company X this year?\"* when no verified live posting is loaded.",
      howItHelps: "Grounded design surfaces an honest `'Draft — verify on official portal'` note instead of confidently inventing fake numbers that could ruin a student's application plan.",
    },
    keyTerms: [
      "**Faithfulness / Groundedness**: Whether every claim in the answer is directly supported by the provided context.",
      "**Abstention / Refusal**: Knowing when to say *'I do not have verified evidence for this'* instead of guessing.",
      "**Fabricated Citation**: A fake realistic-looking paper title, quote, or URL invented purely from text patterns.",
      "**Source-of-Truth Record**: Official primary webpage, database row, or verified document backing a claim.",
    ],
    mistakes: [
      "Expecting 'never hallucinate' written in a system prompt to solve the problem—prompts reduce risk, only evidence + checks verify facts.",
      "Displaying AI-generated links without confirming the URL actually came from your verified dataset.",
      "Hiding uncertainty badges from users just to make a demo look smarter.",
    ],
    tryIt: [
      "Ask a model to cite 3 papers on a super niche made-up topic and manually check each URL—see firsthand why ungrounded citations are risky.",
      "Add an explicit `'Answer only from the snippet; otherwise reply NOT FOUND'` rule and test with an unanswerable question.",
    ],
    extraFaqs: [
      {
        q: "Can temperature = 0 eliminate hallucinations?",
        a: "No. Temperature 0 only picks the most probable tokens deterministically—if the most probable pattern is a misconception or guess, it will repeat that same mistake consistently.",
      },
      {
        q: "Why are hallucinations harder to spot in coding vs. trivia?",
        a: "Actually code has compilers and unit tests as automatic verifiers! Text claims lack compilers, which is why citations and human checks matter even more for factual Q&A.",
      },
    ],
  },
  "training-vs-inference": {
    howItWorks: [
      "**Training (learning phase)**: Feed huge labeled or text datasets through the model, compute loss (how wrong it was), run backpropagation, and update weights across thousands of steps.",
      "**Checkpointing**: Save those learned numerical weights cleanly to disk (like `.safetensors` files) so you never have to re-learn from scratch.",
      "**Inference (serving phase)**: Freeze all weights (no gradients!), feed a new input forward once (or per token for LLMs), and read out the prediction.",
      "**Resource flip**: Training needs massive memory (gradients + optimizer states + huge batches); inference needs far less VRAM and optimizes *latency per user*.",
    ],
    realWorldExample: {
      title: "Running Speech-to-Text or Chatbot Apps on a Regular Student Laptop",
      scenario: "Training OpenAI Whisper from scratch took 680,000 hours of audio and massive GPU clusters—yet running *inference* on a saved Whisper-tiny checkpoint works smoothly on a normal laptop CPU.",
      howItHelps: "Separating training from inference helps you pick the right career projects: 90% of practical AI Engineering starts with inference, APIs, RAG, and evaluation on zero-budget hardware.",
    },
    keyTerms: [
      "**Forward Pass vs. Backward Pass**: Computing predictions (both phases) vs. computing gradients to update weights (training only).",
      "**Weights / Checkpoint**: Frozen numerical file storing everything the model learned.",
      "**`model.eval()` / `torch.no_grad()`**: PyTorch switches disabling training-only behaviors (like dropout & gradient tracking) during inference.",
      "**Training Compute vs. Test-Time Compute**: Spending compute once to build the model vs. spending compute per answer (e.g. reasoning chains).",
    ],
    mistakes: [
      "Thinking you aren't doing 'real AI' unless you train a neural network from scratch—great inference systems and evals drive huge industry value.",
      "Forgetting `torch.no_grad()` during evaluation loops in PyTorch, silently wasting huge GPU RAM.",
      "Confusing API latency spikes (inference bottlenecks) with dataset size (training factor).",
    ],
    tryIt: [
      "In PyTorch or scikit-learn, time one training `.fit()` loop against 100 `.predict()` inference calls—notice inference is orders of magnitude faster.",
      "Trace one user request through an AI web app and label which parts happen once offline vs. live at inference time.",
    ],
    extraFaqs: [
      {
        q: "Does chatting with an LLM train it in real time on your message?",
        a: "No! Your prompt only runs forward *inference* against frozen weights (though providers may optionally log conversations depending on privacy settings).",
      },
      {
        q: "Which roles focus more on training vs. inference?",
        a: "ML Researchers and some ML Engineers focus on training/fine-tuning; AI Engineers focus mostly on inference apps, RAG, agents, and evals; Inference Engineers optimize serving speed & GPU cost.",
      },
    ],
  },
};
