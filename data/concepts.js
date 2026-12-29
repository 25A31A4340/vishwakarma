import { AI_CONCEPTS } from "./conceptsAi.js";
import { FOUNDATIONS_CONCEPTS } from "./conceptsFoundations.js";
import { INTERVIEW_CONCEPTS } from "./conceptsInterview.js";

/**
 * Basics & Doubts concepts library (94 concepts across 10 student categories including Interview).
 * Every entry starts as `reviewStatus: "draft"` with `lastCheckedDate: null`
 * until a student maintainer checks the linked primary source.
 */
export const CONCEPT_CATEGORIES = [
  "Core LLM",
  "Retrieval & Data",
  "Agents & Tools",
  "Evaluation & Safety",
  "ML Foundations",
  "Math & Stats",
  "Coding & Engineering",
  "Research & Academic",
  "Careers & Learning",
  "Interview",
];

export const CONCEPT_DIFFICULTIES = ["Foundations", "Beginner", "Intermediate"];

const CORE_CONCEPTS = [
  {
    id: "llm",
    title: "LLM (Large Language Model)",
    category: "Core LLM",
    difficulty: "Foundations",
    summary:
      "An LLM (Large Language Model) is a neural network trained on huge amounts of text to predict the next token—allowing it to explain concepts, summarize notes, write code, and hold conversations.",
    whyItMatters:
      "Almost every modern AI app—chat assistants, RAG tools, coding helpers, and agents—builds on top of an LLM. Understanding what an LLM actually does (and where it guesses) helps you choose the right model and avoid blindly trusting outputs.",
    example:
      "When you type 'Explain Python lists like I am a beginner', the LLM breaks your question into tokens, calculates likely continuations using patterns learned during training, and outputs a clear explanation one token at a time—without literally 'Googling' or verifying facts unless a tool or RAG step feeds them in.",
    faqs: [
      {
        q: "Does an LLM actually understand or store facts like a database?",
        a: "No. It learns statistical patterns between tokens in its weights, not a live fact database. That is why it can sound confident while getting recent or niche facts wrong unless grounded with RAG or tool outputs.",
      },
      {
        q: "What is the difference between AI, ML, and an LLM?",
        a: "AI is the broad field of building smart systems; ML trains models from data; LLMs are a specialized deep-learning family (usually Transformers) focused on understanding and generating language and code.",
      },
    ],
    relatedConceptIds: ["tokens", "context-windows", "rag", "fine-tuning", "hallucinations-grounding"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer"],
    sources: [
      {
        label: "Hugging Face LLM Course",
        url: "https://huggingface.co/learn",
        note: "Open beginner course covering Transformer language models and tokenization.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Verify details against the linked Hugging Face course.",
  },
  {
    id: "tokens",
    title: "Tokens",
    category: "Core LLM",
    difficulty: "Beginner",
    summary:
      "Tokens are the small text pieces—words, sub-words, numbers, or punctuation—that a language model reads and writes instead of reading full sentences at once.",
    whyItMatters:
      "API pricing, speed, and context limits are usually measured in tokens, not words. Knowing how tokenization works helps you estimate cost and avoid unexpected truncation, especially with Indian languages.",
    example:
      "In English, 'engineering' might be 1–2 tokens, while a sentence in Hindi, Tamil, or Telugu can often split into more tokens in some tokenizers—meaning the same idea may use more of the context window and cost slightly more per request.",
    faqs: [
      {
        q: "Is 1 token always equal to 1 word?",
        a: "No. Short common words are often 1 token, while longer words, code symbols, URLs, or non-English scripts may break into multiple tokens.",
      },
      {
        q: "Why should students care about token counts?",
        a: "If you build a project on a free or low-budget API tier, counting input and output tokens prevents sudden rate limits or cut-off responses.",
      },
    ],
    relatedConceptIds: ["context-windows", "embeddings", "training-vs-inference"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer"],
    sources: [
      {
        label: "Hugging Face LLM Course — Tokenizers",
        url: "https://huggingface.co/learn",
        note: "Official learning portal; check exact chapter URL during team review.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Verify details and exact tokenizer behavior against the provider you use.",
  },
  {
    id: "context-windows",
    title: "Context Windows",
    category: "Core LLM",
    difficulty: "Beginner",
    summary:
      "A context window is the maximum number of tokens a model can look at in a single conversation or request, covering both your input and its output.",
    whyItMatters:
      "Everything you paste—instructions, chat history, retrieved notes, and code—must fit inside this budget. Larger windows help, but they still cost more and do not guarantee perfect recall of every detail.",
    example:
      "Think of it like the desk space you have during an open-book exam. Even if you can place a whole semester's notes on a huge desk, scanning the exact formula you need is still easier when you keep only relevant pages in front of you.",
    faqs: [
      {
        q: "Does a huge context window make RAG unnecessary?",
        a: "Not always. Sending 100 pages on every question is slower and more expensive than retrieving just the 3–5 relevant paragraphs.",
      },
      {
        q: "What happens when a chat goes past the limit?",
        a: "Older messages may be trimmed or summarized, or the API may reject the request with a length error.",
      },
    ],
    relatedConceptIds: ["tokens", "rag", "hallucinations-grounding"],
    relatedRoadmapIds: ["ai-engineer"],
    sources: [
      {
        label: "Hugging Face LLM Course",
        url: "https://huggingface.co/learn",
        note: "General open learning reference; verify model-specific window sizes on each provider's docs.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Model context limits change frequently; always check provider docs.",
  },
  {
    id: "embeddings",
    title: "Embeddings",
    category: "Retrieval & Data",
    difficulty: "Beginner",
    summary:
      "An embedding converts text (or sometimes images and audio) into a list of numbers—a vector—so items with similar meaning sit closer together.",
    whyItMatters:
      "Keyword search misses synonyms, while embeddings match meaning. They power semantic search, recommendation basics, clustering, and the retrieval step in RAG apps.",
    example:
      "If a student searches 'resume tips for freshers' inside college placement notes, an embedding-based search can still surface a paragraph titled 'CV checklist for final-year graduates' even though the exact words differ.",
    faqs: [
      {
        q: "Do embeddings store exact facts or sentences?",
        a: "No. They represent semantic similarity as numeric coordinates. You still store the original text separately to display or pass to a model.",
      },
      {
        q: "Can I mix embeddings from two different models?",
        a: "No. Different embedding models place meanings in different coordinate spaces, so queries and documents must use the same embedding model.",
      },
    ],
    relatedConceptIds: ["vector-search", "rag", "tokens"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer"],
    sources: [
      {
        label: "Hugging Face — Sentence & Embedding Tutorials",
        url: "https://huggingface.co/learn",
        note: "Canonical open portal; confirm exact tutorial link during review.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Review against primary embedding documentation before citing.",
  },
  {
    id: "vector-search",
    title: "Vector Search & Similarity",
    category: "Retrieval & Data",
    difficulty: "Foundations",
    summary:
      "Vector search finds the stored embeddings that are numerically closest to your question's embedding, commonly using similarity measures such as cosine similarity.",
    whyItMatters:
      "Before picking a fancy vector database, understanding similarity scores and top-k lookup helps you debug why your search returned weak results.",
    example:
      "For a small student project with 500 notes chunks, you can compute cosine similarity right inside Python using NumPy before deciding whether you even need a dedicated vector database.",
    faqs: [
      {
        q: "Do I always need a vector database to learn RAG?",
        a: "No. Start with an in-memory NumPy array or a lightweight local index so you understand what happens under the hood.",
      },
      {
        q: "Is vector search better than keyword search?",
        a: "Neither wins always. Exact product codes, acronyms, and names often match better with keyword search (BM25), which is why many systems combine both.",
      },
    ],
    relatedConceptIds: ["embeddings", "rag"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer"],
    sources: [
      {
        label: "NumPy Documentation",
        url: "https://numpy.org/doc/stable/",
        note: "Core docs for vector math and dot products in Python.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Review math definitions against linked docs.",
  },
  {
    id: "rag",
    title: "RAG (Retrieval-Augmented Generation)",
    category: "Retrieval & Data",
    difficulty: "Intermediate",
    summary:
      "RAG looks up relevant passages from your own documents first and includes them in the model's prompt so the answer is grounded in specific, checkable sources.",
    whyItMatters:
      "Models can sound confident while guessing outdated or private facts. RAG lets you update knowledge by updating your documents instead of retraining a model, and lets your UI link back to sources.",
    example:
      "Suppose you build a helper for your university's exam handbook. When a student asks about attendance rules, RAG retrieves the exact handbook paragraph first, passes it to the model, and prints the page citation alongside the answer.",
    faqs: [
      {
        q: "Does RAG stop hallucinations completely?",
        a: "No. Poor chunking, missing passages, or vague instructions can still lead to mistakes. You still need citations and evaluation checks.",
      },
      {
        q: "When should I try RAG before fine-tuning?",
        a: "Almost always when your problem is missing facts, changing documents, or needing clear source citations.",
      },
    ],
    relatedConceptIds: ["embeddings", "vector-search", "context-windows", "hallucinations-grounding", "fine-tuning"],
    relatedRoadmapIds: ["ai-engineer"],
    sources: [
      {
        label: "Hugging Face LLM Course",
        url: "https://huggingface.co/learn",
        note: "Open educational portal; team should link a specific reviewed RAG guide when verified.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Verify architecture terminology against primary references.",
  },
  {
    id: "fine-tuning",
    title: "Fine-Tuning",
    category: "Core LLM",
    difficulty: "Intermediate",
    summary:
      "Fine-tuning continues training a pre-trained model on a focused dataset of examples so it better follows a specific style, format, domain vocabulary, or task.",
    whyItMatters:
      "Students often jump straight to fine-tuning when prompting or RAG would be faster and cheaper. Knowing the trade-off saves weeks of effort and GPU budget.",
    example:
      "If you want consistent JSON output or a model that matches a narrow classification rubric across thousands of support tickets, fine-tuning a small open model can help—once you have clean, labeled examples and an evaluation set.",
    faqs: [
      {
        q: "Is fine-tuning the best way to add new facts?",
        a: "Usually not. Adding fresh or changing facts is generally simpler and more auditable with RAG.",
      },
      {
        q: "What do I need before fine-tuning?",
        a: "A strong baseline (prompting + eval), clean example pairs, a held-out test set, and a clear metric showing whether fine-tuning actually beat the baseline.",
      },
    ],
    relatedConceptIds: ["rag", "training-vs-inference", "model-evaluation"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer"],
    sources: [
      {
        label: "Hugging Face LLM Course — Fine-tuning",
        url: "https://huggingface.co/learn",
        note: "Primary open course hub; attach specific reviewed module link later.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Not a substitute for dataset-specific experimentation.",
  },
  {
    id: "model-evaluation",
    title: "Model Evaluation",
    category: "Evaluation & Safety",
    difficulty: "Intermediate",
    summary:
      "Model evaluation systematically tests whether a model or AI app actually works on representative examples—measuring accuracy, grounding, speed, cost, and failure modes.",
    whyItMatters:
      "Demoing 2–3 cherry-picked prompts proves almost nothing. Structured evaluation separates real engineering from guesswork and prevents regressions when you swap prompts or models.",
    example:
      "For a syllabus Q&A tool, build a table of 30 real student questions (including tricky 'not in syllabus' questions), check whether the right passage was retrieved and whether the answer refused when evidence was missing.",
    faqs: [
      {
        q: "Why shouldn't different benchmarks be merged into one score?",
        a: "Benchmarks measure different tasks, grading rules, and scales. Averaging them hides strengths and weaknesses and can mislead students.",
      },
      {
        q: "Can a beginner run useful evaluations without huge compute?",
        a: "Yes. Start with a small spreadsheet or JSON test suite of 20–50 realistic cases, expected behaviors, and clear pass/fail notes.",
      },
    ],
    relatedConceptIds: ["hallucinations-grounding", "rag", "fine-tuning"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [
      {
        label: "scikit-learn — Model Selection & Evaluation",
        url: "https://scikit-learn.org/stable/model_selection.html",
        note: "Strong canonical reference for classical evaluation splits and metrics.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Pair classical metrics with task-specific LLM checks.",
  },
  {
    id: "agents",
    title: "AI Agents",
    category: "Agents & Tools",
    difficulty: "Intermediate",
    summary:
      "An AI agent uses a language model inside a loop that can decide which tool or step to run next, inspect the result, and keep going until a task finishes or hits a safety limit.",
    whyItMatters:
      "Single prompts answer once; tool-using workflows can look up data, run code, or check records. Knowing when a plain fixed workflow is safer than an open-ended agent prevents fragile builds.",
    example:
      "Instead of a single reply, a study-planner helper could (1) check your selected roadmap progress, (2) read the prerequisite fields of the next step, and (3) suggest a 3-day schedule—while stopping after a small step cap and never modifying files without permission.",
    faqs: [
      {
        q: "Should every AI app be an autonomous agent?",
        a: "No. If the steps are predictable, a plain deterministic workflow is cheaper, easier to debug, and much more reliable.",
      },
      {
        q: "What makes an agent safe to run?",
        a: "Minimal tool permissions, input validation, max step limits, timeouts, logging, and asking a human before irreversible actions.",
      },
    ],
    relatedConceptIds: ["mcp", "prompting-structured-output", "model-evaluation"],
    relatedRoadmapIds: ["ai-engineer"],
    sources: [
      {
        label: "Model Context Protocol Official Site",
        url: "https://modelcontextprotocol.io/",
        note: "Reference for standardized tool/context connections used by many agents.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Check current safety patterns in your framework docs.",
  },
  {
    id: "mcp",
    title: "MCP (Model Context Protocol)",
    category: "Agents & Tools",
    difficulty: "Intermediate",
    summary:
      "MCP is an open standard that defines a consistent way for AI applications to connect to external data sources, tools, and prompts without writing a custom glue format for every integration.",
    whyItMatters:
      "As AI tools connect to databases, docs, and developer apps, learning the idea of standardized tool schemas, permissions, and boundaries helps you build maintainable integrations.",
    example:
      "Instead of writing three separate custom adapters so three different AI apps can read a local project folder or documentation server, you expose one MCP server with clearly declared tools and let compatible clients connect.",
    faqs: [
      {
        q: "Is MCP a model or an AI agent itself?",
        a: "No. MCP is a communication protocol—like a common plug standard—between an AI host/client and external tools or context providers.",
      },
      {
        q: "Do I need MCP for my very first student chatbot?",
        a: "No. First learn plain function/tool calling with one API; explore MCP once you need reusable integrations across apps.",
      },
    ],
    relatedConceptIds: ["agents", "prompting-structured-output"],
    relatedRoadmapIds: ["ai-engineer"],
    sources: [
      {
        label: "Model Context Protocol Documentation",
        url: "https://modelcontextprotocol.io/",
        note: "Official specification and overview site.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Protocol details evolve; verify against the official spec.",
  },
  {
    id: "prompting-structured-output",
    title: "Prompting & Structured Output",
    category: "Core LLM",
    difficulty: "Beginner",
    summary:
      "Prompting writes clear instructions, context, and examples for a model; structured output asks the model to return data in a strict format like JSON matching a schema.",
    whyItMatters:
      "Real web apps rarely display raw walls of text. Validating structured outputs lets your frontend render cards, tables, and checklists safely without brittle string parsing.",
    example:
      "Instead of asking 'give me study steps', ask for JSON with fields `title`, `estimatedHours`, and `prerequisites`, then validate that JSON before rendering it in your UI.",
    faqs: [
      {
        q: "Can I blindly trust JSON returned by an LLM?",
        a: "No. Always validate required fields, types, and URL schemes in your code before saving or rendering.",
      },
    ],
    relatedConceptIds: ["tokens", "agents", "model-evaluation"],
    relatedRoadmapIds: ["ai-engineer"],
    sources: [
      {
        label: "MDN Web Docs — Working with JSON",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON",
        note: "Canonical reference for JSON structure and parsing in web apps.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Verify schema features in your chosen SDK docs.",
  },
  {
    id: "hallucinations-grounding",
    title: "Hallucinations & Grounding",
    category: "Evaluation & Safety",
    difficulty: "Beginner",
    summary:
      "A hallucination happens when a model generates a fluent, confident statement that is wrong or unsupported. Grounding ties answers back to verifiable sources or explicit tool outputs.",
    whyItMatters:
      "Students rely on career, concept, and academic info to make real choices. Surfacing uncertainty and source links protects users better than pretending every answer is guaranteed.",
    example:
      "If a company's hiring criteria haven't been checked recently, a grounded tool shows 'Draft — check official career portal' rather than inventing a GPA cutoff or interview round count.",
    faqs: [
      {
        q: "Why do language models invent citations?",
        a: "They predict plausible-looking text patterns. Without checking URLs against a real retrieved record, a model can generate realistic titles and links that do not exist.",
      },
    ],
    relatedConceptIds: ["rag", "model-evaluation", "context-windows"],
    relatedRoadmapIds: ["ai-engineer", "data-scientist"],
    sources: [
      {
        label: "NIST AI Risk Management Framework (Portal)",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
        note: "Public framework covering AI trustworthiness and risk concepts.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Review risk terminology against primary source.",
  },
  {
    id: "training-vs-inference",
    title: "Training vs. Inference",
    category: "ML Foundations",
    difficulty: "Foundations",
    summary:
      "Training teaches a model by adjusting its internal parameters using lots of data and compute. Inference uses an already-trained model to answer new inputs.",
    whyItMatters:
      "Most student AI Engineer projects start with inference (calling APIs or running pre-trained open weights), whereas ML Engineering roles often go deeper into training pipelines too.",
    example:
      "Training is like studying textbooks for a semester and practicing mock papers; inference is sitting in the actual exam hall and applying what you already learned to a brand-new question.",
    faqs: [
      {
        q: "Do I need an expensive GPU to start learning AI engineering?",
        a: "No. You can learn Python, evaluation, RAG, and API integration on a regular laptop using free tiers or small CPU-friendly open models.",
      },
    ],
    relatedConceptIds: ["fine-tuning", "tokens", "model-evaluation"],
    relatedRoadmapIds: ["ai-engineer", "ml-engineer", "data-scientist"],
    sources: [
      {
        label: "PyTorch Official Tutorials",
        url: "https://pytorch.org/tutorials/",
        note: "Canonical tutorials covering training loops and inference mode.",
      },
    ],
    reviewStatus: "draft",
    lastCheckedDate: null,
    trustNote: "Draft explanation generated for Version 1. Review terminology with linked documentation.",
  },
];

export const CONCEPTS = [...CORE_CONCEPTS, ...AI_CONCEPTS, ...FOUNDATIONS_CONCEPTS, ...INTERVIEW_CONCEPTS];
