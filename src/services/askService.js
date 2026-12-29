import { SITE_CONFIG } from "../../data/siteConfig.js";
import { ROADMAPS } from "../../data/roadmaps.js";
import { AA_META, AA_MODELS, BENCHMARKS, MODEL_ENTRIES } from "../../data/models.js";
import { COMPANIES } from "../../data/companies.js";
import { CONCEPTS } from "../../data/concepts.js";
import { ALGORITHMS } from "../../data/algorithms.js";
import { VISION_JOURNEYS } from "../../data/visions.js";
import { MOVIES_AND_SERIES } from "../../data/movies.js";
import { TOPIC_EXPLANATIONS } from "../../data/topicExplanations.js";
import { lookupTopicGuide } from "../../data/topicGuides.js";
import { formatCheckDate } from "../utils/dom.js";
import { recordHealthEvent } from "./healthMonitor.js";

const isHttpOrigin = () =>
  typeof window !== "undefined" &&
  (window.location.protocol === "http:" || window.location.protocol === "https:");

const isLocalHost = () => {
  if (typeof window === "undefined") return false;
  const h = window.location.hostname;
  return h === "127.0.0.1" || h === "localhost" || h === "[::1]";
};

const ASK_MODE_PREF_KEY = `${SITE_CONFIG.storagePrefix}ask_mode_pref`;
const API_BASE_STORAGE_KEY = `${SITE_CONFIG.storagePrefix}api_base_url`;

function normalizeApiBase(raw) {
  const s = String(raw || "").trim().replace(/\/+$/, "");
  if (!s) return "";
  try {
    const u = new URL(s);
    const localHttp =
      u.protocol === "http:" &&
      (u.hostname === "127.0.0.1" || u.hostname === "localhost" || u.hostname === "[::1]");
    if (u.protocol === "https:" || localHttp) {
      return `${u.origin}${u.pathname.replace(/\/+$/, "")}`;
    }
  } catch {
    return "";
  }
  return "";
}

export function getApiBaseUrl() {
  try {
    const override = normalizeApiBase(window.localStorage?.getItem(API_BASE_STORAGE_KEY) || "");
    if (override) return override;
  } catch {
    // Ignore storage errors
  }
  return normalizeApiBase(SITE_CONFIG.ask?.apiBaseUrl || "");
}

function apiUrl(path) {
  const base = getApiBaseUrl();
  return `${base}${path}`;
}

function canReachApi() {
  return Boolean(getApiBaseUrl() || isHttpOrigin());
}

function loadUserModePref() {
  try {
    return window.localStorage?.getItem(ASK_MODE_PREF_KEY) === "offline" ? "offline" : "online";
  } catch {
    return "online";
  }
}

function saveUserModePref(pref) {
  try {
    window.localStorage?.setItem(ASK_MODE_PREF_KEY, pref === "offline" ? "offline" : "online");
  } catch {
    // Ignore storage errors (private browsing, file:// restrictions)
  }
}

let userModePref = typeof window !== "undefined" ? loadUserModePref() : "online";

let askStatus = {
  checked: false,
  checking: false,
  configured: false,
  userPref: userModePref,
  liveActive: false,
  askMode: "offline-demo",
  provider: null,
  providerLabel: null,
  model: null,
  apiBaseUrl: "",
  scopePolicy: "student-ai-data-cs-only",
  source: canReachApi() ? "server" : "file",
  lastNotice: "",
};
let statusPromise = null;
let focusListenerBound = false;
const statusListeners = new Set();

export function getAskStatus() {
  const liveActive = Boolean(canReachApi() && askStatus.configured && userModePref === "online");
  return {
    ...askStatus,
    apiBaseUrl: getApiBaseUrl(),
    userPref: userModePref,
    liveActive,
    askMode: liveActive ? "live" : "offline-demo",
  };
}

export function subscribeAskStatus(fn) {
  statusListeners.add(fn);
  return () => statusListeners.delete(fn);
}

function setAskStatus(next) {
  askStatus = { ...askStatus, ...next };
  const snapshot = getAskStatus();
  for (const fn of statusListeners) {
    try {
      fn(snapshot);
    } catch {
      // Ignore listener errors
    }
  }
}

/**
 * Checks `/api/status` (relative on Vercel / server.py, or cross-origin when `apiBaseUrl` is set).
 * Automatically re-checks on tab focus when unreachable so deployments/restarts recover seamlessly.
 */
export async function initAskStatus() {
  if (!canReachApi()) {
    setAskStatus({
      checked: true,
      checking: false,
      configured: false,
      provider: null,
      providerLabel: null,
      model: null,
      source: "file",
    });
    return getAskStatus();
  }

  if (!focusListenerBound && typeof window !== "undefined") {
    focusListenerBound = true;
    window.addEventListener("focus", () => {
      if (canReachApi() && !askStatus.configured && !askStatus.checking && userModePref === "online") {
        initAskStatus();
      }
    });
  }

  setAskStatus({ checking: true });

  statusPromise = (async () => {
    const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
    try {
      const resp = await fetch(apiUrl("/api/status"), { cache: "no-store" });
      const latencyMs = Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - t0);
      if (!resp.ok) {
        recordHealthEvent({
          endpoint: "/api/status",
          method: "GET",
          ok: false,
          status: resp.status,
          latencyMs,
          error: `HTTP ${resp.status} from /api/status`,
        });
        throw new Error(`HTTP ${resp.status}`);
      }
      const data = await resp.json();
      recordHealthEvent({
        endpoint: "/api/status",
        method: "GET",
        ok: true,
        status: resp.status,
        latencyMs,
        provider: data.providerLabel || data.provider || null,
        model: data.model || null,
        hosted: data.hosted || "local",
        error: data.configured ? "" : "API up, key not configured",
      });
      setAskStatus({
        checked: true,
        checking: false,
        configured: Boolean(data.configured),
        provider: data.provider || null,
        providerLabel: data.providerLabel || null,
        model: data.model || null,
        source: data.hosted ? "cloud" : "server",
        lastNotice: "",
      });
    } catch (err) {
      const latencyMs = Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - t0);
      if (!String(err?.message || "").startsWith("HTTP ")) {
        recordHealthEvent({
          endpoint: "/api/status",
          method: "GET",
          ok: false,
          status: 0,
          latencyMs,
          error: err?.message || "Network error or unreachable",
        });
      }
      const isStaticRemote = isHttpOrigin() && !isLocalHost() && !getApiBaseUrl();
      setAskStatus({
        checked: true,
        checking: false,
        configured: false,
        provider: null,
        providerLabel: null,
        model: null,
        source: isStaticRemote ? "static-no-backend" : "unreachable",
      });
    }
    return getAskStatus();
  })();

  return statusPromise;
}

/**
 * Clickable toggle for the user-facing Online (Live AI) / Offline switch.
 * - If Live AI is currently active -> switches cleanly to Offline Mode.
 * - Otherwise -> switches preference to Online and re-checks `/api/status` right away.
 */
export async function toggleAskOnlineMode() {
  if (getAskStatus().liveActive) {
    userModePref = "offline";
    saveUserModePref("offline");
    setAskStatus({ lastNotice: "Switched to Offline Mode. Click Go Online anytime for Live AI." });
    return {
      ok: true,
      liveActive: false,
      message: "Switched to Offline Mode (instant local answers).",
    };
  }

  userModePref = "online";
  saveUserModePref("online");

  if (!canReachApi()) {
    const msg = "Live AI is unavailable right now.";
    setAskStatus({ lastNotice: msg });
    return {
      ok: false,
      liveActive: false,
      message: msg,
    };
  }

  const st = await initAskStatus();
  if (st.liveActive) {
    setAskStatus({ lastNotice: "" });
    return {
      ok: true,
      liveActive: true,
      message: `Online! Connected to ${st.providerLabel} (${st.model}).`,
    };
  }
  const msg = "Live AI is unavailable right now.";
  setAskStatus({ lastNotice: msg });
  return { ok: false, liveActive: false, message: msg };
}

// Mirror of server.py Layer-1 student-only guardrails (also enforced on file:// offline!)
const HARD_BLOCK_PHRASES = [
  "video editing", "edit a video", "edit my video", "edit video",
  "premiere pro", "capcut", "cap cut", "davinci resolve", "after effects",
  "filmora", "kinemaster", "vn editor", "final cut", "color grading",
  "wedding video", "vlog edit", "reels edit",
];

const OFF_TOPIC_PHRASES = [
  "video edit", "edit video", "edit a video", "edit my video", "editing video",
  "editing videos", "reels edit", "reel edit", "short video edit", "youtube edit",
  "vlog edit", "wedding video", "premiere pro", "adobe premiere", "after effects",
  "davinci resolve", "capcut", "cap cut", "final cut", "filmora", "kinemaster",
  "vn editor", "alight motion", "color grading", "transition effect", "b-roll",
  "filmmaking", "cinematography", "photo edit", "edit photo", "edit my photo",
  "photoshop", "lightroom", "picsart", "snapseed", "thumbnail design",
  "canva poster", "youtube thumbnail", "cooking recipe", "how to cook",
  "biryani recipe", "pasta recipe", "cake recipe", "baking recipe",
  "cricket score", "ipl score", "match score", "live score", "who won yesterday",
  "who won the match", "football match", "fifa score", "movie review", "box office",
  "bollywood", "tollywood", "kollywood", "celebrity gossip", "horoscope",
  "astrology", "kundali", "zodiac sign", "weight loss", "gym workout",
  "muscle gain", "diet plan", "skin care", "skincare", "makeup tutorial",
  "hairstyle", "fashion tips", "outfit ideas", "crypto signal", "stock tip",
  "intraday trading", "swing trading", "options trading", "dream11",
  "fantasy team", "betting tips", "relationship advice", "breakup advice",
  "dating tips", "pick up line", "bgmi sensitivity", "free fire headshot",
  "valorant crosshair", "minecraft seed",
];

const TECH_INTERNALS_WORDS = [
  "opencv", "pytorch", "tensorflow", "neural network", "diffusion model",
  "transformer architecture", "computer vision", "object detection",
  "frame classification", "ffmpeg", "backpropagation", "convolutional",
];

function checkStudentScope(question) {
  const qLow = String(question || "").toLowerCase().replace(/\s+/g, " ").trim();
  if (!qLow) return null;
  const hasTechInternal = TECH_INTERNALS_WORDS.some((w) => qLow.includes(w));
  const hardHit = HARD_BLOCK_PHRASES.find((p) => qLow.includes(p));
  if (hardHit && !hasTechInternal) {
    return {
      reason: hardHit,
      text:
        `I can't help with **video editing** or creative media editing tutorials. **${SITE_CONFIG.name}** is strictly focused on student learning in **AI, Machine Learning, Data Science, Computer Science, programming, model comparisons, and career roadmaps**.\n\n` +
        `Try asking a student doubt instead—like *"What is an LLM?"*, *"How does RAG work?"*, or *"How do I start learning Python for AI?"*`,
      followUps: ["What is an LLM?", "What is RAG?", "Top models by Intelligence Index"],
    };
  }
  const softHit = OFF_TOPIC_PHRASES.find((p) => qLow.includes(p));
  if (softHit && !hasTechInternal) {
    return {
      reason: softHit,
      text:
        `That looks outside **${SITE_CONFIG.name}'s student scope**. This website only supports topics related to **AI, Machine Learning, Data Science, Computer Science, programming, model benchmarks, and tech career preparation**—not video editing, photo editing, sports, recipes, entertainment, or unrelated lifestyle queries.\n\n` +
        `Feel free to ask any study or career doubt in AI, data, or software engineering!`,
      followUps: ["What is an LLM?", "What is embeddings?", "Cheapest model in snapshot"],
    };
  }
  return null;
}

/**
 * Fixes common glued student typing like "what isllm" -> "what is llm" or "explainrag" -> "explain rag".
 */
function normalizeStudentQuery(raw) {
  let s = String(raw || "").trim().toLowerCase();
  s = s
    .replace(/\bwhatis([a-z0-9]+)/g, "what is $1")
    .replace(/\bwhoare([a-z0-9]+)/g, "who are $1")
    .replace(/\bwhois([a-z0-9]+)/g, "who is $1")
    .replace(/\bhowdoes([a-z0-9]+)/g, "how does $1")
    .replace(/\bexplain([a-z]{3,})/g, "explain $1")
    .replace(/\bdefine([a-z]{3,})/g, "define $1")
    .replace(/\btellme\b/g, "tell me")
    .replace(/\bis(llm|llms|rag|mcp|api|apis|sql|nlp|ml|dl|ai|gpt|lora|peft|pca|dsa|git|gpu|gpus|eval|evals|vector|embeddings?|tokens?|agents?|python|docker|fastapi|pandas|numpy|pytorch|arxiv|overfitting|underfitting|quantization|chunking|reranking|transformer|transformers)\b/g, "is $1")
    .replace(/\ban(llm|api|agent|embedding|ab test)\b/g, "an $1");
  return s.replace(/\s+/g, " ").trim();
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasWord(text, phrase) {
  const rx = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(phrase)}(?:$|[^a-z0-9])`, "i");
  return rx.test(text);
}

const STOP_WORDS = new Set([
  "what", "is", "are", "was", "were", "the", "a", "an", "of", "to", "in", "on", "for",
  "with", "about", "tell", "me", "explain", "how", "does", "do", "can", "you", "give",
  "show", "please", "why", "which", "work", "works", "meaning", "mean", "simple",
  "words", "define", "definition", "and", "or", "vs", "between", "this", "that", "it",
  "my", "i", "should", "learn", "start", "from", "into", "need", "know",
]);

function tokenizeQuery(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9.\-+#\s]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[.\-]+|[.\-]+$/g, ""))
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

/**
 * Resolves a single Version 1 context reference strictly to one structured record.
 */
export function resolveContextItem(context) {
  if (!context || !context.type || context.type === "none" || !context.id) {
    return null;
  }

  if (context.type === "concept") {
    const item = CONCEPTS.find((c) => c.id === context.id);
    if (!item) return null;
    return {
      type: "concept",
      typeLabel: "Doubts & Basics",
      id: item.id,
      title: item.title,
      reviewStatus: item.reviewStatus,
      lastCheckedDate: item.lastCheckedDate,
      href: `#/basics/${item.id}`,
      data: item,
    };
  }

  if (context.type === "company") {
    const item = COMPANIES.find((c) => c.id === context.id);
    if (!item) return null;
    return {
      type: "company",
      typeLabel: "Company Profile",
      id: item.id,
      title: item.name,
      reviewStatus: item.reviewStatus,
      lastCheckedDate: item.lastCheckedDate,
      href: `#/companies/${item.id}`,
      data: item,
    };
  }

  if (context.type === "model") {
    const item = MODEL_ENTRIES.find((m) => m.id === context.id);
    if (!item) return null;
    const benchmark = BENCHMARKS.find((b) => b.id === item.benchmarkId) || null;
    return {
      type: "model",
      typeLabel: "Model Snapshot",
      id: item.id,
      title: item.model,
      reviewStatus: item.reviewStatus,
      lastCheckedDate: item.lastCheckedDate,
      href: "#/rankings",
      data: item,
      benchmark,
    };
  }

  if (context.type === "roadmap-step") {
    for (const roadmap of ROADMAPS) {
      for (const stage of roadmap.stages) {
        const step = stage.steps.find((s) => s.id === context.id);
        if (step) {
          return {
            type: "roadmap-step",
            typeLabel: `${roadmap.shortTitle} Step`,
            id: step.id,
            title: step.title,
            reviewStatus: step.reviewStatus,
            lastCheckedDate: step.lastCheckedDate,
            href: `#/roadmaps/${roadmap.id}?step=${encodeURIComponent(step.id)}`,
            data: step,
            roadmap,
            stage,
          };
        }
      }
    }
    return null;
  }

  if (context.type === "roadmap") {
    const roadmap = ROADMAPS.find((r) => r.id === context.id);
    if (!roadmap) return null;
    return {
      type: "roadmap",
      typeLabel: "Career Roadmap",
      id: roadmap.id,
      title: roadmap.title,
      reviewStatus: roadmap.reviewStatus,
      lastCheckedDate: roadmap.lastCheckedDate,
      href: `#/roadmaps/${roadmap.id}`,
      data: roadmap,
    };
  }

  if (context.type === "algorithm") {
    const algo = ALGORITHMS.find((a) => a.id === context.id);
    if (!algo) return null;
    return {
      type: "algorithm",
      typeLabel: "Algorithms Library",
      id: algo.id,
      title: context.subtopic ? `${algo.product} — ${context.subtopic}` : algo.product,
      reviewStatus: algo.reviewStatus,
      lastCheckedDate: algo.lastCheckedDate,
      href: `#/algorithms/${algo.id}`,
      data: algo,
    };
  }

  if (context.type === "vision") {
    const vision = VISION_JOURNEYS.find((v) => v.id === context.id);
    if (!vision) return null;
    return {
      type: "vision",
      typeLabel: "Vision Journey",
      id: vision.id,
      title: context.subtopic ? `${vision.person} — ${context.subtopic}` : vision.person,
      reviewStatus: vision.reviewStatus,
      lastCheckedDate: vision.lastCheckedDate,
      href: `#/visions/${vision.id}`,
      data: vision,
    };
  }

  if (context.type === "movie") {
    const movie = MOVIES_AND_SERIES.find((m) => m.id === context.id);
    if (!movie) return null;
    return {
      type: "movie",
      typeLabel: "Movies & Biographies",
      id: movie.id,
      title: context.subtopic ? `${movie.title} — ${context.subtopic}` : movie.title,
      reviewStatus: movie.reviewStatus,
      lastCheckedDate: movie.lastCheckedDate,
      href: `#/movies/${movie.id}`,
      data: movie,
    };
  }

  return null;
}

/**
 * Automatically finds the strongest matching Project S record when a student types
 * directly into the main chat bar without clicking "+" first.
 */
function autoMatchContext(question) {
  const qLower = String(question || "").toLowerCase();
  const tokens = tokenizeQuery(qLower);
  if (tokens.length === 0) return null;

  let best = null;
  const consider = (score, ctx) => {
    if (score <= 0) return;
    if (!best || score > best.score) best = { score, ctx };
  };

  // 1. Concepts (highest priority for "what is embeddings / rag / mcp / tokens / agents...")
  for (const c of CONCEPTS) {
    const titleLow = c.title.toLowerCase();
    const idWord = c.id.replace(/-/g, " ");
    let score = 0;
    if (hasWord(qLower, idWord) || hasWord(qLower, titleLow.split("(")[0].trim())) {
      score += 18;
    }
    // Strong synonym cues (word-boundary safe so short terms never match inside random words)
    const aliases = {
      llm: ["llm", "llms", "large language model", "large language models", "language model", "language models"],
      rag: ["retrieval", "retrieval augmented", "rag"],
      embeddings: ["embedding", "embeddings"],
      tokens: ["token", "tokens", "tokenizer", "tokenization"],
      "context-windows": ["context window", "context limit", "context length"],
      "fine-tuning": ["fine tuning", "fine-tuning", "finetune", "finetuning"],
      "lora-peft": ["lora", "qlora", "peft", "adapter tuning"],
      "transformers-attention": ["transformer", "transformers", "self-attention", "attention mechanism"],
      "temperature-top-p": ["temperature", "top-p", "top p", "sampling"],
      "kv-cache": ["kv cache", "kv-cache", "prompt caching"],
      quantization: ["quantization", "quantize", "int4", "int8", "fp16", "4-bit"],
      "open-weights-vs-api": ["open weight", "open weights", "open-weight", "closed model", "proprietary model"],
      "local-llms": ["local llm", "ollama", "llama.cpp", "run locally"],
      "multimodal-models": ["multimodal", "vision language", "vlm", "image understanding"],
      chunking: ["chunking", "chunk size", "chunk overlap"],
      "hybrid-search": ["hybrid search", "bm25", "rrf"],
      reranking: ["reranker", "reranking", "cross-encoder"],
      "vector-databases": ["vector database", "vector db", "hnsw", "ann search"],
      "sql-databases": ["sql", "postgresql", "sqlite", "relational database", "window functions"],
      "data-cleaning": ["data cleaning", "missing values", "outliers", "imputation"],
      "function-calling": ["function calling", "tool calling", "tools"],
      "structured-workflows": ["workflow vs agent", "autonomous agent", "workflows"],
      "memory-in-agents": ["agent memory", "long-term memory", "short-term memory"],
      "latency-throughput": ["latency", "ttft", "tokens per second", "throughput"],
      "prompt-injection-guardrails": ["prompt injection", "guardrail", "guardrails", "jailbreak"],
      "benchmarks-leaderboards": ["benchmark", "benchmarks", "leaderboard", "contamination"],
      "ai-bias-ethics": ["ai bias", "ai ethics", "responsible ai", "privacy"],
      "ai-vs-ml-vs-dl": ["ai vs ml", "deep learning", "machine learning", "difference between ai"],
      "supervised-vs-unsupervised": ["supervised", "unsupervised", "self-supervised"],
      "neural-networks": ["neural network", "neural networks", "relu", "activation function", "mlp"],
      "gradient-descent-backprop": ["gradient descent", "backpropagation", "backprop", "adamw", "learning rate"],
      "overfitting-underfitting": ["overfitting", "underfitting", "bias-variance", "bias variance", "regularization", "dropout"],
      "loss-functions": ["loss function", "cross-entropy", "mse", "mae"],
      hyperparameters: ["hyperparameter", "hyperparameters", "batch size"],
      "regression-vs-classification": ["regression", "classification", "logistic regression"],
      "trees-random-forests": ["decision tree", "random forest", "gradient boosting", "xgboost", "boosting"],
      "clustering-pca": ["clustering", "k-means", "kmeans", "pca", "dimensionality reduction"],
      "rl-and-rlhf": ["reinforcement learning", "rlhf", "dpo", "reward model"],
      "diffusion-models": ["diffusion", "image generation", "denoising"],
      "nlp-basics": ["nlp", "natural language processing", "tf-idf", "tfidf"],
      "computer-vision-basics": ["computer vision", "cnn", "vit", "object detection", "ocr"],
      "feature-engineering-leakage": ["feature engineering", "data leakage", "leakage"],
      "cross-validation": ["cross-validation", "cross validation", "k-fold", "train test split", "stratified"],
      "metrics-confusion-f1": ["confusion matrix", "precision", "recall", "f1 score", "f1"],
      "roc-auc-ab-testing": ["roc-auc", "roc auc", "pr-auc", "a/b test", "ab test", "a/b testing"],
      "time-series-basics": ["time series", "forecasting", "seasonality", "lag features"],
      "linear-algebra-basics": ["linear algebra", "matrix", "matrices", "vector", "vectors", "dot product"],
      "probability-bayes": ["probability", "bayes", "bayes rule", "distribution", "conditional probability"],
      "statistics-hypothesis-testing": ["p-value", "p value", "confidence interval", "variance", "std dev", "median vs mean", "hypothesis testing", "statistics"],
      "calculus-for-ml": ["derivative", "derivatives", "calculus", "chain rule", "partial derivative"],
      "python-for-ai": ["python", "numpy", "pandas"],
      "apis-rest-http": ["api", "apis", "rest", "http", "cors", "status code", "json"],
      "git-github": ["git", "github", "pull request", "gitignore", "branch", "branches"],
      "venv-dependencies": ["venv", "virtual environment", "pip", "requirements.txt", "conda"],
      "api-keys-env": ["api key", "api keys", ".env", "env file", "secret"],
      "docker-containers": ["docker", "container", "containers", "dockerfile"],
      "cloud-gpus": ["gpu", "gpus", "vram", "cuda", "cloud compute"],
      "dsa-for-ai": ["dsa", "big-o", "big o", "data structures", "algorithms", "leetcode"],
      "system-design-basics": ["system design", "caching", "cache", "rate limit"],
      "testing-debugging": ["unit test", "unit testing", "debugging", "logging"],
      "research-paper": ["research paper", "research papers", "paper", "technical paper", "scientific paper"],
      "arxiv-preprints": ["arxiv", "preprint", "preprints", "peer review"],
      "reading-papers": ["read a paper", "read paper", "reading papers", "how to read"],
      "citations-baselines": ["citation", "citations", "ablation", "baseline", "baselines"],
      "datasets-licenses": ["dataset license", "license", "reproducibility", "open source license", "cc by"],
      "building-projects-portfolio": ["portfolio", "student project", "projects", "readme"],
      "choosing-ai-vs-ml-vs-ds": ["ai engineer vs ml", "which roadmap", "which career", "data scientist vs"],
      "resumes-interviews": ["resume", "resumes", "interview", "interviews", "fresher resume"],
      "open-source-contributions": ["open source", "good first issue", "first pr", "contribute"],
      "reading-official-docs": ["official docs", "documentation", "read docs"],
      "hackathon-basics": ["hackathon", "hackathons", "demo day"],
      "model-evaluation": ["evaluation", "evals", "eval"],
      agents: ["agent", "agents", "agentic"],
      mcp: ["mcp", "model context protocol"],
      "vector-search": ["vector search", "cosine similarity", "semantic search"],
      "hallucinations-grounding": ["hallucination", "hallucinations", "grounding"],
      "prompting-structured-output": ["prompting", "structured output", "json schema"],
      "training-vs-inference": ["training vs inference", "inference"],
    };
    for (const a of aliases[c.id] || []) {
      if (hasWord(qLower, a)) score += 20;
    }
    for (const t of tokens) {
      if (hasWord(titleLow, t)) score += 6;
      else if (c.summary.toLowerCase().includes(t)) score += 1.5;
    }
    consider(score, { type: "concept", id: c.id, label: c.title });
  }

  // 2. Companies
  for (const co of COMPANIES) {
    const nameLow = co.name.toLowerCase();
    if (qLower.includes(nameLow)) {
      // Avoid matching "google" solely for "gemini" model queries
      if (nameLow === "google" && qLower.includes("gemini")) continue;
      if (nameLow === "amazon" && qLower.includes("ergo")) continue;
      consider(17, { type: "company", id: co.id, label: co.name });
    }
  }

  // 3. Specific Models in the 2026-12-25 snapshot
  for (const m of MODEL_ENTRIES) {
    const baseName = m.model.toLowerCase().replace(/\s*\([^)]*\)\s*/g, "").trim();
    if (qLower.includes(m.model.toLowerCase())) {
      consider(22, { type: "model", id: m.id, label: m.model });
      continue;
    }
    if (baseName.length >= 5 && qLower.includes(baseName)) {
      consider(19, { type: "model", id: m.id, label: m.model });
      continue;
    }
    let score = 0;
    for (const t of tokens) {
      if (baseName.includes(t) && t.length >= 3) score += 4.5;
    }
    if (score >= 9) {
      consider(score, { type: "model", id: m.id, label: m.model });
    }
  }

  // 4. All 164 Roadmap sub-topics & parent steps
  for (const r of ROADMAPS) {
    if (
      qLower.includes(`${r.shortTitle.toLowerCase()} roadmap`) ||
      qLower.includes(`${r.shortTitle.toLowerCase()} path`)
    ) {
      consider(16, { type: "roadmap", id: r.id, label: r.title });
    }
    for (const s of r.stages) {
      for (const step of s.steps) {
        for (const topic of step.topics) {
          const tLow = topic.toLowerCase();
          if (!TOPIC_EXPLANATIONS[topic]) continue;
          let score = 0;
          if (qLower.includes(tLow)) score += 21;
          for (const tok of tokens) {
            if (tok.length >= 3 && tLow.includes(tok)) score += 5.5;
          }
          if (score >= 10) {
            consider(score, {
              type: "roadmap-step",
              id: step.id,
              label: topic,
              subtopic: topic,
            });
          }
        }
        const stLow = step.title.toLowerCase();
        let stScore = 0;
        if (qLower.includes(stLow)) stScore += 18;
        for (const tok of tokens) {
          if (tok.length >= 3 && stLow.includes(tok)) stScore += 4.5;
        }
        if (stScore >= 9) {
          consider(stScore, { type: "roadmap-step", id: step.id, label: step.title });
        }
      }
    }
  }

  // Require meaningful match score so random unrelated questions aren't falsely guessed
  if (!best || best.score < 6) return null;
  return best.ctx;
}

/**
 * Handles leaderboard-level questions ("fastest model", "cheapest model", "top models",
 * "most open model", "largest open model") directly from the verified 2026-12-25 snapshot.
 */
function tryAnswerRankingLeaderboard(qLower) {
  if (
    !includesAny(qLower, [
      "fastest model", "speed model", "highest speed", "quickest model",
      "cheapest model", "lowest cost", "budget model", "most affordable model",
      "best model", "top model", "top models", "highest intelligence", "smartest model", "rank 1", "#1 model",
      "most open model", "openness",
      "largest model", "biggest model", "model size",
    ])
  ) {
    return null;
  }

  if (includesAny(qLower, ["fastest", "quickest", "speed"])) {
    const bySpeed = [...AA_MODELS]
      .filter((m) => m.outputSpeed !== null)
      .sort((a, b) => b.outputSpeed - a.outputSpeed)
      .slice(0, 5);
    const byTime = [...AA_MODELS]
      .filter((m) => m.timePerTaskMin !== null)
      .sort((a, b) => a.timePerTaskMin - b.timePerTaskMin)
      .slice(0, 3);
    return {
      text:
        `**Fastest models** in the **Artificial Analysis snapshot (${AA_META.snapshotDate})**:\n\n` +
        `**By Output Speed (tokens/sec — higher is faster)**\n` +
        bySpeed.map((m, i) => `- ${i + 1}. **${m.model}** (${m.creator}) — **${m.outputSpeed} tok/s**`).join("\n") +
        `\n\n**By Time per Task (minutes — lower is faster)**\n` +
        byTime.map((m, i) => `- ${i + 1}. **${m.model}** (${m.creator}) — **${m.timePerTaskMin} min**`).join("\n") +
        `\n\n*Static snapshot — check Model Rankings or artificialanalysis.ai/models for live updates.*`,
      reasoningSteps: [
        `Matched leaderboard intent: fastest / speed.`,
        `Sorted verified 2026-12-25 Artificial Analysis snapshot by outputSpeed desc & timePerTaskMin asc.`,
        "Mode: deterministic offline lookup — no live AI API calls.",
      ],
      followUps: ["Cheapest model in snapshot", "Top models by Intelligence Index"],
      citations: [
        {
          sourceTitle: "Artificial Analysis Snapshot (Performance)",
          recordRef: "models:performance",
          reviewStatus: "verified",
          fieldsUsed: ["outputSpeed", "timePerTaskMin", "snapshotDate"],
          url: AA_META.sourceUrl,
          urlLabel: "artificialanalysis.ai/models",
        },
      ],
    };
  }

  if (includesAny(qLower, ["cheapest", "lowest cost", "budget", "affordable"])) {
    const byCost = [...AA_MODELS]
      .filter((m) => m.costPerTaskUsd !== null)
      .sort((a, b) => a.costPerTaskUsd - b.costPerTaskUsd)
      .slice(0, 5);
    return {
      text:
        `**Lowest Cost per Task models** (${AA_META.snapshotDate} snapshot):\n\n` +
        byCost
          .map(
            (m, i) =>
              `- ${i + 1}. **${m.model}** (${m.creator}) — **$${m.costPerTaskUsd.toFixed(2)}** / task *(Intel: ${m.intelligence ?? "N/A"})*`
          )
          .join("\n") +
        `\n\n*Always compare cost alongside Intelligence Index score—not price alone.*`,
      reasoningSteps: [
        `Matched leaderboard intent: lowest cost / cheapest.`,
        `Sorted verified 2026-12-25 snapshot by costPerTaskUsd asc.`,
        "Mode: deterministic offline lookup — no live AI API calls.",
      ],
      followUps: ["Top models by Intelligence Index", "Fastest models in snapshot"],
      citations: [
        {
          sourceTitle: "Artificial Analysis Snapshot (Cost)",
          recordRef: "models:cost",
          reviewStatus: "verified",
          fieldsUsed: ["costPerTaskUsd", "intelligence", "snapshotDate"],
          url: AA_META.sourceUrl,
          urlLabel: "artificialanalysis.ai/models",
        },
      ],
    };
  }

  if (includesAny(qLower, ["openness", "most open"])) {
    const byOpen = [...AA_MODELS]
      .filter((m) => m.openness !== null)
      .sort((a, b) => b.openness - a.openness)
      .slice(0, 5);
    return {
      text:
        `**Highest Openness Index scores** (${AA_META.snapshotDate} snapshot):\n\n` +
        byOpen.map((m, i) => `- ${i + 1}. **${m.model}** (${m.creator}) — **${m.openness} / 100**`).join("\n"),
      reasoningSteps: [
        "Matched leaderboard intent: Openness Index.",
        "Sorted verified 2026-12-25 snapshot by openness desc.",
      ],
      followUps: ["Largest open-weight models", "Top models by Intelligence Index"],
      citations: [
        {
          sourceTitle: "Artificial Analysis Snapshot (Openness Index)",
          recordRef: "models:openness",
          reviewStatus: "verified",
          fieldsUsed: ["openness", "snapshotDate"],
          url: AA_META.sourceUrl,
          urlLabel: "artificialanalysis.ai/models",
        },
      ],
    };
  }

  if (includesAny(qLower, ["largest", "biggest", "model size"])) {
    const bySize = [...AA_MODELS]
      .filter((m) => m.totalParamsB !== null)
      .sort((a, b) => b.totalParamsB - a.totalParamsB)
      .slice(0, 5);
    return {
      text:
        `**Largest open-weight models** by total parameters (${AA_META.snapshotDate} snapshot):\n\n` +
        bySize
          .map(
            (m, i) =>
              `- ${i + 1}. **${m.model}** (${m.creator}) — **${m.totalParamsB.toLocaleString()}B** total` +
              (m.activeParamsB ? ` *(${m.activeParamsB}B active)*` : "")
          )
          .join("\n"),
      reasoningSteps: [
        "Matched leaderboard intent: Model Size (open weights).",
        "Sorted verified 2026-12-25 snapshot by totalParamsB desc.",
      ],
      followUps: ["Highest Openness Index scores", "Fastest models in snapshot"],
      citations: [
        {
          sourceTitle: "Artificial Analysis Snapshot (Model Size)",
          recordRef: "models:size",
          reviewStatus: "verified",
          fieldsUsed: ["totalParamsB", "activeParamsB", "snapshotDate"],
          url: AA_META.sourceUrl,
          urlLabel: "artificialanalysis.ai/models",
        },
      ],
    };
  }

  // Default: top Intelligence Index leaders
  const top = [...AA_MODELS]
    .filter((m) => m.intelligence !== null)
    .sort((a, b) => b.intelligence - a.intelligence)
    .slice(0, 5);
  return {
    text:
      `**Top models on ${AA_META.indexVersion}** (${AA_META.snapshotDate} snapshot):\n\n` +
      top
        .map(
          (m, i) =>
            `- ${i + 1}. **${m.model}** (${m.creator}) — **${m.intelligence}** *(Time: ${m.timePerTaskMin ?? "N/A"}m • Cost: ${m.costPerTaskUsd !== null ? `$${m.costPerTaskUsd.toFixed(2)}` : "N/A"})*`
        )
        .join("\n") +
      `\n\n*No single model wins on quality, speed, and cost at once—compare all 30 snapshot models in Model Rankings.*`,
    reasoningSteps: [
      "Matched leaderboard intent: top Intelligence Index models.",
      "Sorted verified 2026-12-25 snapshot by intelligence desc.",
      "Mode: deterministic offline lookup — no live AI API calls.",
    ],
    followUps: ["Fastest models in snapshot", "Cheapest model in snapshot"],
    citations: [
      {
        sourceTitle: AA_META.indexVersion,
        recordRef: "models:intelligence",
        reviewStatus: "verified",
        fieldsUsed: ["intelligence", "timePerTaskMin", "costPerTaskUsd", "snapshotDate"],
        url: AA_META.sourceUrl,
        urlLabel: "artificialanalysis.ai/models",
      },
    ],
  };
}

export function listSelectableContexts() {
  const options = [{ group: "General", type: "none", id: null, label: "Auto-detect from my question" }];

  // Keep the + popover fast & clean by listing all 98 roadmap names + steps for the 3 flagship paths only.
  for (const r of ROADMAPS) {
    options.push({ group: "Roadmaps", type: "roadmap", id: r.id, label: r.title });
    if (["ai-engineer", "ml-engineer", "data-scientist"].includes(r.id)) {
      for (const s of r.stages) {
        for (const step of s.steps) {
          options.push({
            group: `${r.shortTitle} Steps`,
            type: "roadmap-step",
            id: step.id,
            label: `${s.order}. ${step.title}`,
          });
        }
      }
    }
  }
  for (const c of CONCEPTS) {
    options.push({ group: "Doubts & Basics", type: "concept", id: c.id, label: c.title });
  }
  for (const co of COMPANIES) {
    options.push({ group: "Companies", type: "company", id: co.id, label: co.name });
  }
  for (const m of MODEL_ENTRIES) {
    options.push({
      group: "Model Snapshot (2026-12-25)",
      type: "model",
      id: m.id,
      label: `${m.model} — ${m.provider}`,
    });
  }
  return options;
}

export function getSuggestedPrompts(resolved) {
  if (!resolved) {
    return [
      "What is an LLM?",
      "What is RAG?",
      "Fastest model in snapshot",
      "Cheapest model in snapshot",
    ];
  }
  if (resolved.type === "roadmap-step") {
    return [
      "Why does this step matter?",
      "What prerequisites do I need?",
      "What project should I build?",
    ];
  }
  if (resolved.type === "roadmap") {
    return [
      "Who is this roadmap for?",
      "What stages are included?",
      "Where should I verify these sources?",
    ];
  }
  if (resolved.type === "concept") {
    return [
      "Explain this in simple words",
      "Give me a relatable example",
      "What is a common student doubt?",
    ];
  }
  if (resolved.type === "company") {
    return [
      "Are these skills official requirements?",
      "Which roadmaps connect here?",
      "How do I verify current roles?",
    ];
  }
  if (resolved.type === "model") {
    return [
      "What is the speed and cost trade-off?",
      "Is this benchmark score live?",
    ];
  }
  return ["What is embeddings?"];
}

function includesAny(text, words) {
  return words.some((w) => text.includes(w));
}

function buildTrace({ resolved, intent, fieldsUsed, autoMatched = false }) {
  if (!resolved) {
    return [
      "Mode: deterministic offline lookup (no live LLM API configured).",
      `Intent: ${intent}.`,
    ];
  }
  return [
    `${autoMatched ? "Auto-matched" : "Scoped strictly to"} ${resolved.typeLabel}: ${resolved.title} (${resolved.type}:${resolved.id}).`,
    `Matched question focus: ${intent}.`,
    `Read structured fields: ${fieldsUsed.join(", ")}.`,
    "Mode: deterministic offline lookup — no live AI API calls or web guessing.",
  ];
}

function serializeContextForServer(resolved, rawContext) {
  if (!resolved) return null;
  const fields = {};
  const d = resolved.data || {};
  if (resolved.type === "concept") {
    fields.summary = d.summary;
    fields.whyItMatters = d.whyItMatters;
    fields.example = d.example;
    fields.category = d.category;
    fields.difficulty = d.difficulty;
  } else if (resolved.type === "roadmap-step") {
    fields.whyItMatters = d.whyItMatters;
    fields.topics = d.topics;
    fields.prerequisites = d.prerequisites;
    fields.projectIdea = d.projectIdea;
    fields.nextStepHint = d.nextStepHint;
    if (rawContext?.subtopic && TOPIC_EXPLANATIONS[rawContext.subtopic]) {
      fields.subtopicExplanation = TOPIC_EXPLANATIONS[rawContext.subtopic];
    }
  } else if (resolved.type === "roadmap") {
    fields.tagline = d.tagline;
    fields.idealFor = d.idealFor;
    fields.stages = (d.stages || []).map((s) => `Stage ${s.order}: ${s.title}`);
  } else if (resolved.type === "company") {
    fields.focusArea = d.focusArea;
    fields.summary = d.summary;
    fields.roleTypes = d.roleTypes;
    fields.indiaPresenceNote = d.indiaPresenceNote;
    fields.trustNote = d.trustNote;
  } else if (resolved.type === "model") {
    fields.provider = d.provider;
    fields.intelligence = d.score;
    fields.timePerTaskMin = d.timePerTaskMin;
    fields.costPerTaskUsd = d.costPerTaskUsd;
    fields.outputSpeed = d.outputSpeed;
    fields.contextLabel = d.contextLabel;
    fields.weightsType = d.weightsType;
  } else if (resolved.type === "algorithm") {
    fields.product = d.product;
    fields.category = d.category;
    fields.tagline = d.tagline;
    fields.flowSummary = d.flowSummary;
    fields.coreAlgorithms = d.coreAlgorithms;
    fields.focusedSection = rawContext?.subtopic || null;
    fields.focusedSummary = rawContext?.focusSummary || null;
    fields.howCompanyGrew = d.howCompanyGrew;
    fields.whyItMattersForStudents = d.whyItMattersForStudents;
  } else if (resolved.type === "vision") {
    fields.person = d.person;
    fields.companies = d.companies;
    fields.headline = d.headline;
    fields.focusedSection = rawContext?.subtopic || null;
    fields.focusedSummary = rawContext?.focusSummary || null;
    fields.studentTakeaways = d.studentTakeaways;
  } else if (resolved.type === "movie") {
    fields.title = d.title;
    fields.format = d.type;
    fields.year = d.year;
    fields.shortSummary = d.shortSummary;
    fields.focusedSection = rawContext?.subtopic || null;
    fields.focusedSummary = rawContext?.focusSummary || null;
    fields.lessons = d.lessons;
  }
  const url = d.careerUrl || d.sources?.[0]?.url || d.sourceUrl || null;
  const urlLabel = d.careerUrl ? `${resolved.title} Official Portal` : d.sources?.[0]?.label || d.sourceLabel || null;
  return {
    type: resolved.type,
    typeLabel: resolved.typeLabel,
    id: resolved.id,
    title: resolved.title,
    subtopic: rawContext?.subtopic || null,
    reviewStatus: resolved.reviewStatus,
    lastCheckedDate: resolved.lastCheckedDate,
    url,
    urlLabel,
    fields,
  };
}

/**
 * Hybrid Student-Only Q&A:
 * 1. Enforces strict student-only guardrails (refuses video editing, recipes, sports, etc.)
 * 2. When served by server.py AND a live AI provider is configured, calls POST /api/ask
 *    with multi-turn history and optional attached context.
 * 3. Otherwise runs deterministic offline lookup with glued-typo normalization + LLM concept +
 *    164 roadmap topics + 30 model snapshots + 10 companies. Never fabricates live AI replies.
 */
export async function askItemQuestion(question, context, { history = [], _fromCrossMatch = false } = {}) {
  const q = String(question || "").trim();
  const qNormalized = normalizeStudentQuery(q);
  const qLower = qNormalized;

  // Layer 1: deterministic student-only scope check (works online AND offline/file://)
  const refusal = checkStudentScope(q);
  if (refusal) {
    return {
      text: refusal.text,
      offTopic: true,
      refused: true,
      reasoningSteps: [
        `Student-only scope guardrail matched off-topic phrase: "${refusal.reason}".`,
        "Allowed scope: AI, ML, Data Science, CS, programming, model comparisons, and career roadmaps.",
        "Blocked before calling any external AI provider.",
      ],
      followUps: refusal.followUps,
      citations: [],
    };
  }

  // Instant local fast-path for tiny greetings, thanks, and mic-check pings (online & offline!)
  const qPing = q.toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
  if (["am i audible", "am i audiable", "can you hear me", "is my mic working", "mic check", "audio check", "test", "testing", "ping", "are you there"].includes(qPing)) {
    return {
      text: `Project S is **text-based**, so I can't hear audio—but **your message came through clearly**! Ask me any student doubt in **AI, Data Science, CS, or programming**.`,
      mode: "quick-reply",
      reasoningSteps: ["Instant local reply for mic/connection check (<5ms, no LLM round-trip)."],
      followUps: ["What is an LLM?", "Difference between Python list and tuple", "How does RAG work?"],
      citations: [],
    };
  }
  if (["thanks", "thank you", "thx", "ty", "thank u", "thankyou"].includes(qPing)) {
    return {
      text: `You're welcome! Ask anytime you have another AI, coding, or roadmap doubt.`,
      mode: "quick-reply",
      reasoningSteps: ["Instant local reply for thanks (<5ms, no LLM round-trip)."],
      followUps: ["What is RAG?", "Cheapest model in snapshot"],
      citations: [],
    };
  }

  // Ensure /api/status has finished resolving before routing (prevents fast-Enter offline race!)
  if (canReachApi() && !askStatus.checked) {
    await (statusPromise || initAskStatus());
  }

  let effectiveContext = context;
  let resolved = resolveContextItem(context);
  let autoMatched = false;

  // If live AI is configured through local server.py OR cloud proxy AND user has Online enabled, route to POST /api/ask
  if (canReachApi() && askStatus.configured && userModePref === "online") {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 30000) : null;
    try {
      const compactHistory = Array.isArray(history)
        ? history
            .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string")
            .slice(-6)
            .map((m) => ({ role: m.role, text: m.text.slice(0, 1500) }))
        : [];
      const tAsk0 = typeof performance !== "undefined" ? performance.now() : Date.now();
      const resp = await fetch(apiUrl("/api/ask"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller?.signal,
        body: JSON.stringify({
          question: q,
          context: serializeContextForServer(resolved, effectiveContext),
          history: compactHistory,
        }),
      });
      const askLatencyMs = Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - tAsk0);
      if (timeoutId) clearTimeout(timeoutId);
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.ok && typeof data.text === "string") {
        recordHealthEvent({
          endpoint: "/api/ask",
          method: "POST",
          ok: true,
          status: resp.status,
          latencyMs: askLatencyMs,
          serverLatencyMs: typeof data.latencyMs === "number" ? data.latencyMs : null,
          provider: data.providerLabel || data.mode || null,
          model: data.model || null,
        });
        return {
          text: data.text,
          mode: data.mode || "live",
          offTopic: Boolean(data.offTopic),
          refused: Boolean(data.refused),
          reasoningSteps: Array.isArray(data.reasoningSteps) ? data.reasoningSteps : [],
          followUps: Array.isArray(data.followUps) ? data.followUps : [],
          citations: Array.isArray(data.citations) ? data.citations : [],
        };
      }
      recordHealthEvent({
        endpoint: "/api/ask",
        method: "POST",
        ok: false,
        status: resp.status,
        latencyMs: askLatencyMs,
        serverLatencyMs: typeof data?.latencyMs === "number" ? data.latencyMs : null,
        provider: askStatus.providerLabel || null,
        model: askStatus.model || null,
        error: data?.error || `HTTP ${resp.status}`,
      });
      if (resp.status === 503) {
        // Key was removed from .env — refresh honest status and fall back offline
        await initAskStatus();
      } else {
        const errMsg = data?.error || `Live AI server returned HTTP ${resp.status}.`;
        return {
          text: `**Live AI error:** ${errMsg}\n\nRetry in a moment, or check **API Health** for live diagnostics. You can still ask about curated concepts, roadmap skills, models, or companies offline.`,
          mode: "live-error",
          reasoningSteps: [
            `Attempted live call (${askStatus.providerLabel || "provider"}).`,
            `Server returned HTTP ${resp.status}.`,
          ],
          followUps: ["What is an LLM?", "What is RAG?"],
          citations: [],
        };
      }
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId);
      recordHealthEvent({
        endpoint: "/api/ask",
        method: "POST",
        ok: false,
        status: 0,
        latencyMs: err?.name === "AbortError" ? 30000 : 0,
        provider: askStatus.providerLabel || null,
        model: askStatus.model || null,
        error: err?.name === "AbortError" ? "Client timeout after 30s" : err?.message || "Network error",
      });
      if (err?.name === "AbortError") {
        return {
          text: `**Live AI timed out after 30s.** The free upstream model was slow or busy—please tap **Send** again to retry on the fastest fallback model.`,
          mode: "live-error",
          reasoningSteps: [
            `Aborted waiting on /api/ask after 30s so the UI never hangs on "Thinking…".`,
          ],
          followUps: ["What is an LLM?", "Explain RAG simply"],
          citations: [],
        };
      }
      const stAfter = await initAskStatus();
      if (stAfter.source === "unreachable") {
        return {
          text: `**Live AI is unavailable right now.** You can continue using the instant local study guide below.`,
          mode: "live-error",
          reasoningSteps: [
            "Live AI endpoint is currently unreachable.",
          ],
          followUps: ["What is an LLM?", "Explain RAG simply"],
          citations: [],
        };
      }
    }
  }

  // Handle explicit meta/greeting questions gracefully when no context is attached
  if (!resolved) {
    if (includesAny(qLower, ["draft", "demo", "verified", "trust label"])) {
      return {
        text:
          `Here is what the three trust labels in **${SITE_CONFIG.name}** mean:\n\n` +
          `- **Verified** — Manually checked against a primary source with an explicit check date (for example, the 2026-12-25 Artificial Analysis model snapshot).\n` +
          `- **Draft** — Curated starter explanations, roadmaps, and company links waiting for human review against live URLs.\n` +
          `- **Demo** — Placeholder or offline-demo functionality (like this local Q&A engine when no live LLM API key is configured).`,
        reasoningSteps: buildTrace({ resolved: null, intent: "trust-label explanation", fieldsUsed: ["siteConfig.trustNote"] }),
        followUps: ["What is an LLM?", "Top models by Intelligence Index"],
        citations: [
          {
            sourceTitle: `${SITE_CONFIG.name} Trust Policy`,
            recordRef: "config:trust",
            reviewStatus: "demo",
            fieldsUsed: ["trustNote"],
            url: null,
            urlLabel: null,
          },
        ],
      };
    }

    if (includesAny(qLower, ["what can", "how does this", "help", "offline", "live ai", "connect api"]) || ["hi", "hello", "hey"].includes(qLower.replace(/[!?.]/g, ""))) {
      const liveHint = "Live AI is unavailable right now — the instant local study guide is ready for your questions.";
      return {
        text:
          `I'm **${SITE_CONFIG.name}'s student guide** *(currently in Offline Mode — student topics only)*.\n\n` +
          `Ask directly about:\n` +
          `- **Concepts (${CONCEPTS.length}):** *"What is an LLM?"*, *"What is embeddings?"*, *"Explain RAG"*, *"What is MCP?"*\n` +
          `- **Roadmap topics (164):** *"What is cosine similarity?"*, *"Branches & pull requests"*, *"Dockerfiles"*\n` +
          `- **Model Rankings (30):** *"Fastest model"*, *"Cheapest model"*, *"Top models"*, *"DeepSeek V4.1"*\n` +
          `- **Companies (10):** *"Tell me about Razorpay"*, *"Sarvam AI"*\n\n` +
          `**Enable Live AI:** ${liveHint}`,
        reasoningSteps: buildTrace({ resolved: null, intent: "student guide capabilities", fieldsUsed: ["local knowledge index"] }),
        followUps: ["What is an LLM?", "Fastest model in snapshot", "Tell me about Sarvam AI"],
        citations: [],
      };
    }

    // Try leaderboard queries ("fastest model", "cheapest model", "top models", etc.)
    const rankingReply = tryAnswerRankingLeaderboard(qLower);
    if (rankingReply) return rankingReply;

    // Otherwise auto-match the single best Project S record (using typo-normalized text!)
    const matched = autoMatchContext(qNormalized);
    if (matched) {
      effectiveContext = matched;
      resolved = resolveContextItem(matched);
      autoMatched = true;
    }
  }

  if (!resolved) {
    const setupNote = "Live AI is unavailable right now — try one of the curated offline topics below.";
    return {
      text:
        `I couldn't find **"${q}"** inside ${SITE_CONFIG.name}'s offline knowledge base.\n\n` +
        `${setupNote}\n\n` +
        `Offline topics ready right now:\n` +
        `- **Concepts:** *"What is an LLM?"*, *"What is embeddings?"*, *"Explain RAG"*, *"Fine-tuning"*, *"MCP"*\n` +
        `- **Roadmap skills:** *"Branches & pull requests"*, *"Cosine similarity"*, *"JSON Schema"*\n` +
        `- **Models & Companies:** *"Cheapest model"*, *"Fastest model"*, *"Sarvam AI"*, *"Razorpay"*`,
      reasoningSteps: buildTrace({
        resolved: null,
        intent: "no matching local record",
        fieldsUsed: ["concepts", "topicExplanations", "models", "companies"],
      }),
      followUps: ["What is an LLM?", "What is embeddings?", "Top models by Intelligence Index"],
      citations: [],
    };
  }

  const statusText = `${resolved.reviewStatus.toUpperCase()} (${formatCheckDate(resolved.lastCheckedDate, resolved.reviewStatus)})`;

  if (
    includesAny(qLower, [
      "today's news", "live price", "salary", "ctc", "package", "cutoff",
      "cgpa", "gpa", "hiring right now", "openings today", "weather", "stock",
    ])
  ) {
    return {
      text:
        `I don't have live data for salaries, cutoffs, active job openings, or breaking news.\n\n` +
        `This **${resolved.typeLabel}** (**${resolved.title}**) is currently **${statusText}**. Please check the official link directly.`,
      matchedContext: autoMatched ? effectiveContext : undefined,
      reasoningSteps: buildTrace({ resolved, intent: "out-of-scope live fact refusal", fieldsUsed: ["reviewStatus", "lastCheckedDate"], autoMatched }),
      followUps: ["Where does this information come from?"],
      citations: [
        {
          sourceTitle: `${resolved.typeLabel}: ${resolved.title}`,
          recordRef: `${resolved.type}:${resolved.id}`,
          reviewStatus: resolved.reviewStatus,
          fieldsUsed: ["reviewStatus", "lastCheckedDate"],
          url: resolved.data.careerUrl || resolved.data.sources?.[0]?.url || resolved.data.sourceUrl || null,
          urlLabel: resolved.data.careerUrl ? "Official Portal" : resolved.data.sources?.[0]?.label || resolved.data.sourceLabel || null,
        },
      ],
    };
  }

  if (resolved.type === "roadmap-step") {
    const step = resolved.data;
    const firstSource = step.sources?.[0] || null;
    const activeSubtopic =
      effectiveContext?.subtopic ||
      step.topics.find((t) => qLower.includes(t.toLowerCase())) ||
      null;
    const guide = lookupTopicGuide(activeSubtopic || step.title);
    const subInfo = activeSubtopic ? TOPIC_EXPLANATIONS[activeSubtopic] : null;
    const cite = (fieldsUsed) => [
      {
        sourceTitle: activeSubtopic
          ? `${activeSubtopic} (${step.title})`
          : `${resolved.roadmap.shortTitle} • Stage ${resolved.stage.order}: ${step.title}`,
        recordRef: `roadmap-step:${step.id}`,
        reviewStatus: step.reviewStatus,
        fieldsUsed,
        url: firstSource?.url || null,
        urlLabel: firstSource?.label || null,
      },
    ];

    // Direct intent handlers ALWAYS run BEFORE generic topicGuides / subInfo summaries!
    if (includesAny(qLower, ["source", "verify", "verified", "draft", "trust", "where", "come from", "date"])) {
      const fields = ["reviewStatus", "lastCheckedDate", "sources"];
      return {
        text:
          `Trust status for **${activeSubtopic || step.title}**:\n\n` +
          `- **Status:** ${statusText}\n` +
          `- **Source(s):** ${(step.sources || []).map((s) => s.label).join(", ") || "None attached"}`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: buildTrace({ resolved, intent: "source & verification check", fieldsUsed: fields, autoMatched }),
        followUps: ["What project should I build?", "What prerequisites do I need?"],
        citations: cite(fields),
      };
    }

    if (includesAny(qLower, ["prereq", "before", "need first", "ready"])) {
      const fields = ["prerequisites", "estimatedHours"];
      return {
        text:
          `Before starting **${step.title}**, it helps to have:\n\n` +
          step.prerequisites.map((p) => `- ${p}`).join("\n") +
          `\n\n**Rough time budget:** ${step.estimatedHours} (self-paced estimate).`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: buildTrace({ resolved, intent: "prerequisites", fieldsUsed: fields, autoMatched }),
        followUps: ["What project should I build?", "Where does this information come from?"],
        citations: cite(fields),
      };
    }

    if (includesAny(qLower, ["project", "build", "practice", "portfolio", "make"])) {
      const fields = ["projectIdea", "nextStepHint"];
      return {
        text:
          `Focused mini-project for **${step.title}**:\n\n` +
          `- **What to build:** ${step.projectIdea}\n` +
          `- **What comes next:** ${step.nextStepHint}`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: buildTrace({ resolved, intent: "mini-project suggestion", fieldsUsed: fields, autoMatched }),
        followUps: ["What prerequisites do I need?", "Where does this information come from?"],
        citations: cite(fields),
      };
    }

    // Direct hardware / laptop / phone / free / time answers instead of repeating step or guide summary!
    const topicLabel = activeSubtopic || step.title;
    const topicLow = `${topicLabel} ${step.title} ${resolved.roadmap.title}`.toLowerCase();
    if (includesAny(qLower, ["laptop", "pc", "computer", "phone", "mobile", "hardware", "without gpu", "4gb", "8gb", "16gb", "ram", "vram"])) {
      let hwAnswer;
      if (includesAny(topicLow, ["ios", "swift", "xcode"])) {
        hwAnswer = `**Partially — Swift basics run anywhere, but full iOS/SwiftUI app building requires a Mac (Xcode).**\n\n- **Windows/Linux laptop:** You can learn Swift syntax on Swift online sandboxes or Linux.\n- **MacBook (8–16 GB RAM):** Runs Xcode and the iOS Simulator smoothly (16 GB RAM feels much faster).`;
      } else if (includesAny(topicLow, ["android", "flutter", "react native", "kotlin"])) {
        hwAnswer = `**Yes — any 8 GB+ RAM laptop works, and plugging in your own Android phone makes it much smoother.**\n\n- **8 GB RAM:** Skip heavy emulators; run apps directly on a physical Android phone via USB.\n- **16 GB RAM:** Handles Android Studio + emulator comfortably.`;
      } else if (includesAny(topicLow, ["llm", "deep learning", "pytorch", "neural", "diffusion", "fine-tun", "lora", "quantiz", "multimodal", "gpu", "cuda", "inference"])) {
        hwAnswer = `**Yes for learning & small models — use free cloud GPUs for heavy training.**\n\n- **8 GB RAM (CPU-only):** Run small 1B–4B quantized models (via Ollama / \`llama.cpp\`) or call hosted APIs.\n- **16 GB RAM or 6–8 GB NVIDIA VRAM:** Runs 7B–8B 4-bit models comfortably.\n- **Large models (13B–70B+):** Use free cloud notebooks (Colab/Kaggle) or APIs instead of buying an expensive GPU.`;
      } else if (includesAny(topicLow, ["docker", "kubernetes"])) {
        hwAnswer = `**Yes — any modern 8–16 GB RAM laptop with virtualization enabled can run Docker locally.**\n\n- Enable WSL 2 on Windows for fast container performance.\n- Keep images small and stop unused containers when RAM gets tight.`;
      } else {
        hwAnswer = `**Yes — you can easily learn ${topicLabel} on any basic laptop (even 4–8 GB RAM, no GPU needed).**\n\n- **What you need:** Any modern browser + a free editor like VS Code.\n- **Tip for ${topicLabel}:** Practice hands-on right away with: *${step.projectIdea}*`;
      }
      return {
        text: hwAnswer,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: [
          `Detected hardware/laptop question ("${q}") for ${topicLabel}.`,
          "Answered directly with practical student hardware guidance instead of repeating generic step topics.",
        ],
        followUps: ["What prerequisites do I need?", "What project should I build?"],
        citations: cite(["title", "projectIdea"]),
      };
    }

    if (includesAny(qLower, ["free", "paid", "cost", "money", "price", "course"])) {
      return {
        text:
          `**You can learn ${topicLabel} completely for free.**\n\n` +
          `- All explanations, roadmaps, and Q&As inside Project S are free—no paid course is required to start.\n` +
          `- Practice directly using free official docs and build: *${step.projectIdea}*`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: [
          `Detected cost/free-learning question for ${topicLabel}.`,
          "Answered directly without repeating unrelated step summary.",
        ],
        followUps: ["What prerequisites do I need?", "What project should I build?"],
        citations: cite(["sources", "projectIdea"]),
      };
    }

    if (includesAny(qLower, ["how long", "duration", "days", "hours", "time"])) {
      return {
        text:
          `**Estimated time for ${step.title}:** roughly **${step.estimatedHours}** (self-paced).\n\n` +
          `Focus on finishing the mini-project—*${step.projectIdea}*—instead of rushing through videos.`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: buildTrace({ resolved, intent: "time estimate", fieldsUsed: ["estimatedHours", "projectIdea"], autoMatched }),
        followUps: ["What prerequisites do I need?"],
        citations: cite(["estimatedHours", "projectIdea"]),
      };
    }

    if (guide) {
      // Match specific FAQ inside the topic guide first (e.g. "list vs dict", "indentation", "joins")
      const qTokens = tokenizeQuery(qLower);
      let bestFaq = null;
      let bestFaqScore = 0;
      for (const f of guide.faqs || []) {
        const hay = `${f.q} ${f.a}`.toLowerCase();
        const sc = qTokens.reduce((acc, tok) => acc + (tok.length >= 3 && hay.includes(tok) ? 1 : 0), 0);
        if (sc > bestFaqScore) {
          bestFaqScore = sc;
          bestFaq = f;
        }
      }
      if (bestFaq && bestFaqScore >= 2) {
        const fields = ["topicGuides.faqs"];
        return {
          text: `**${bestFaq.q}**\n\n${bestFaq.a}`,
          matchedContext: autoMatched ? effectiveContext : undefined,
          reasoningSteps: buildTrace({ resolved, intent: "topic FAQ match", fieldsUsed: fields, autoMatched }),
          followUps: ["Give me a practical example", "What prerequisites do I need?"],
          citations: cite(fields),
        };
      }
      if (includesAny(qLower, ["example", "analogy", "real life"]) && guide.example) {
        const fields = ["topicGuides.example"];
        return {
          text: `**Example — ${activeSubtopic || step.title}**\n\n${guide.example}`,
          matchedContext: autoMatched ? effectiveContext : undefined,
          reasoningSteps: buildTrace({ resolved, intent: "concrete guide example", fieldsUsed: fields, autoMatched }),
          followUps: ["What prerequisites do I need?", "What project should I build?"],
          citations: cite(fields),
        };
      }
      const guideTokens = tokenizeQuery(qLower).filter((t) => !topicLow.includes(t));
      const isGuideOverview =
        guideTokens.length <= 1 ||
        includesAny(qLower, [
          "what is", "explain", "summary", "overview", "why does", "why it matters",
          "topics", "tell me about", "simple", "simply", "define", "meaning", "intro", "basics",
        ]);
      if (isGuideOverview) {
        const fields = ["topicGuides.summary", "topicGuides.keyPoints"];
        return {
          text:
            `**${activeSubtopic || step.title}**\n\n${guide.summary}\n\n` +
            (guide.keyPoints?.length ? guide.keyPoints.map((k) => `- ${k}`).join("\n") : "") +
            (guide.example ? `\n\n**Example:** ${guide.example}` : ""),
          matchedContext: autoMatched ? effectiveContext : undefined,
          reasoningSteps: buildTrace({ resolved, intent: "complete topic guide explanation", fieldsUsed: fields, autoMatched }),
          followUps: guide.faqs?.slice(0, 2).map((f) => f.q) || ["What project should I build?"],
          citations: cite(fields),
        };
      }
    }

    if (subInfo && includesAny(qLower, ["example", "analogy", "real life"])) {
      const fields = ["topicExplanations.example"];
      return {
        text:
          `**Simple example — ${activeSubtopic}**\n\n` +
          `${subInfo.example}\n\n` +
          `Pair it with the mini-project inside **${step.title}** to practice hands-on.`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: buildTrace({ resolved, intent: "concrete sub-topic example", fieldsUsed: fields, autoMatched }),
        followUps: ["Why does this step matter?", "What project should I build?"],
        citations: cite(fields),
      };
    }

    if (subInfo) {
      const subTokens = tokenizeQuery(qLower).filter((t) => !topicLow.includes(t));
      const isSubOverview =
        subTokens.length <= 1 ||
        includesAny(qLower, [
          "what is", "explain", "summary", "overview", "why does", "why it matters",
          "topics", "tell me about", "simple", "simply", "define", "meaning", "intro", "basics",
        ]);
      if (isSubOverview) {
        const fields = ["topicExplanations.what", "topicExplanations.example", "whyItMatters"];
        return {
          text:
            `**${activeSubtopic}** *(part of ${step.title})*\n\n` +
            `${subInfo.what}\n\n` +
            `- **Example:** ${subInfo.example}\n` +
            `- **Why this step matters:** ${step.whyItMatters}`,
          matchedContext: autoMatched ? effectiveContext : undefined,
          reasoningSteps: buildTrace({ resolved, intent: "plain-language explanation", fieldsUsed: fields, autoMatched }),
          followUps: ["What prerequisites do I need?", "What project should I build?"],
          citations: cite(fields),
        };
      }
    }

    // Only dump the generic step overview when the user actually asked for an overview/summary!
    const stepTokens = tokenizeQuery(qLower).filter((t) => !topicLow.includes(t));
    const isStepOverview =
      stepTokens.length <= 1 ||
      includesAny(qLower, [
        "what is", "explain", "summary", "overview", "why does", "why it matters",
        "topics", "tell me about", "simple", "simply", "define", "meaning", "intro", "basics",
      ]);

    if (!isStepOverview) {
      if (!_fromCrossMatch) {
        const otherMatch = autoMatchContext(qNormalized);
        if (otherMatch && !(otherMatch.type === "roadmap-step" && otherMatch.id === step.id)) {
          return askItemQuestion(q, otherMatch, { history, _fromCrossMatch: true });
        }
      }
      const liveUrlNote = "Live AI is unavailable right now.";
      return {
        text:
          `I don't have a specific offline answer for **"${q}"** inside **${topicLabel}** yet—and I won't repeat an unrelated step summary.\n\n` +
          `${liveUrlNote}`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: [
          `Detected specific question outside ${topicLabel}'s saved offline fields.`,
          "Refused to dump unrelated 'Why it matters / Topics covered' boilerplate.",
          "Live AI is unavailable right now.",
        ],
        followUps: ["What prerequisites do I need?", "What project should I build?"],
        citations: [],
      };
    }

    const fields = ["whyItMatters", "topics", "projectIdea", "nextStepHint"];
    return {
      text:
        `**Why ${step.title} matters**\n\n${step.whyItMatters}\n\n` +
        `**Topics covered**\n` +
        step.topics.map((t) => `- ${t}`).join("\n") +
        `\n\n**Next step:** ${step.nextStepHint}`,
      matchedContext: autoMatched ? effectiveContext : undefined,
      reasoningSteps: buildTrace({ resolved, intent: "structured overview", fieldsUsed: fields, autoMatched }),
      followUps: ["What project should I build?", "What prerequisites do I need?"],
      citations: cite(fields),
    };
  }

  if (resolved.type === "roadmap") {
    const r = resolved.data;
    const fields = ["tagline", "idealFor", "stages", "overviewNote"];
    if (includesAny(qLower, ["laptop", "pc", "gpu", "ram", "hardware"])) {
      const needsGpu = ["ml-engineer", "inference-engineering"].includes(r.id);
      return {
        text: needsGpu
          ? `**Yes—you can start ${r.title} on a normal 8–16 GB RAM laptop**, using free cloud notebooks (Colab/Kaggle) when you reach GPU-heavy training or quantization steps.`
          : `**Yes—you can learn ${r.title} on a standard laptop (8 GB RAM, no dedicated GPU needed).** Use free browser tools, VS Code, and Git, and only use cloud GPUs/APIs if a later step asks for it.`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: [`Answered laptop/hardware question directly for ${r.title}.`],
        followUps: ["Who is this roadmap for?", "What stages are included?"],
        citations: [{ sourceTitle: `Roadmap: ${r.title}`, recordRef: `roadmap:${r.id}`, reviewStatus: r.reviewStatus, fieldsUsed: ["title"], url: null, urlLabel: null }],
      };
    }
    return {
      text:
        `**${r.title}** — ${r.tagline}\n\n` +
        `**Best suited for:** ${r.idealFor}\n\n` +
        `**Stages (${r.stages.length})**\n` +
        r.stages.map((s) => `- Stage ${s.order}: **${s.title}** (${s.steps.length} steps)`).join("\n"),
      matchedContext: autoMatched ? effectiveContext : undefined,
      reasoningSteps: buildTrace({ resolved, intent: "roadmap overview", fieldsUsed: fields, autoMatched }),
      followUps: ["Where should I verify these sources?"],
      citations: [
        {
          sourceTitle: `Roadmap: ${r.title}`,
          recordRef: `roadmap:${r.id}`,
          reviewStatus: r.reviewStatus,
          fieldsUsed: fields,
          url: null,
          urlLabel: null,
        },
      ],
    };
  }

  if (resolved.type === "concept") {
    const c = resolved.data;
    const firstSource = c.sources?.[0] || null;
    const cite = (fieldsUsed) => [
      {
        sourceTitle: `Doubts & Basics: ${c.title}`,
        recordRef: `concept:${c.id}`,
        reviewStatus: c.reviewStatus,
        fieldsUsed,
        url: firstSource?.url || null,
        urlLabel: firstSource?.label || null,
      },
    ];

    if (includesAny(qLower, ["example", "analogy", "real life", "india"])) {
      const fields = ["example", "trustNote"];
      return {
        text: `**Relatable example — ${c.title}**\n\n${c.example}\n\n*Status note:* ${c.trustNote}`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: buildTrace({ resolved, intent: "concept example", fieldsUsed: fields, autoMatched }),
        followUps: ["What is a common student doubt?", "Is this verified or draft?"],
        citations: cite(fields),
      };
    }

    if (includesAny(qLower, ["doubt", "faq", "confus", "myth", "vs", "better"])) {
      const fields = ["faqs"];
      const faqText =
        c.faqs.length > 0
          ? c.faqs.map((f) => `- **${f.q}** ${f.a}`).join("\n")
          : "- No saved FAQs yet for this concept.";
      return {
        text: `**Common student doubts — ${c.title}**\n\n${faqText}`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: buildTrace({ resolved, intent: "student FAQ doubts", fieldsUsed: fields, autoMatched }),
        followUps: ["Give me a relatable example", "Is this verified or draft?"],
        citations: cite(fields),
      };
    }

    if (includesAny(qLower, ["source", "verify", "verified", "draft", "trust", "cite"])) {
      const fields = ["reviewStatus", "lastCheckedDate", "trustNote", "sources"];
      return {
        text:
          `**Trust & source status — ${c.title}**\n\n` +
          `- **Status:** ${statusText}\n` +
          `- **Note:** ${c.trustNote}\n` +
          `- **Primary reference:** ${firstSource ? firstSource.label : "None attached"}`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: buildTrace({ resolved, intent: "verification status", fieldsUsed: fields, autoMatched }),
        followUps: ["Give me a relatable example", "What is a common student doubt?"],
        citations: cite(fields),
      };
    }

    // 1. Direct laptop / local-running answer for LLM, Multimodal, ML, or AI questions
    if (
      includesAny(qLower, ["laptop", "run locally", "local machine", "on cpu", "on my pc", "without gpu", "how much ram", "8gb ram", "8 gb ram", "16gb ram", "16 gb ram", "vram"]) &&
      ["llm", "multimodal-models", "open-weights-vs-api", "local-llms", "quantization", "diffusion-models", "computer-vision-basics", "fine-tuning", "lora-peft"].includes(c.id)
    ) {
      const isFineTune = includesAny(qLower, ["fine tune", "fine-tune", "train"]);
      const localConcept = CONCEPTS.find((x) => x.id === "local-llms");
      const quantConcept = CONCEPTS.find((x) => x.id === "quantization");
      const text = isFineTune
        ? `**Yes—for small models with LoRA/QLoRA, though regular CPU-only laptops are very slow.**\n\n` +
          `- **8–16 GB RAM, no NVIDIA GPU:** Full fine-tuning is impractical. Use free cloud notebook GPUs (e.g., Colab/Kaggle) for training experiments.\n` +
          `- **NVIDIA GPU (6–12 GB VRAM):** Small 1B–8B models can be fine-tuned using **4-bit QLoRA**.\n` +
          `- **Tip:** Try prompting or **RAG** first—both run smoothly on any student laptop before you ever fine-tune.`
        : `**Yes—you can run small quantized ${c.id === "multimodal-models" ? "multimodal " : ""}models on a normal laptop, depending on RAM and VRAM:**\n\n` +
          `- **8 GB RAM (CPU-only laptop):** Stick to small **1B–4B quantized (4-bit)** models via **Ollama** or \`llama.cpp\`. Great for learning & testing, though slower than cloud APIs.\n` +
          `- **16 GB RAM or 6–8 GB NVIDIA VRAM:** Can run **7B–8B 4-bit quantized** models comfortably for local chat, coding, or basic vision/audio experiments.\n` +
          `- **Large models (13B–70B+):** Exceed normal laptop memory—use an API or free-tier cloud GPUs instead.`;
      return {
        text,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: [
          `Detected hardware/local-run question ("${q}") inside ${c.title}.`,
          "Answered directly using Project S's Local LLMs, Quantization, and Cloud GPUs guidance—instead of repeating the generic concept intro.",
        ],
        followUps: ["What is Quantization (FP16, INT8, INT4)?", "Open-Weight vs. Closed API Models"],
        citations: [
          {
            sourceTitle: localConcept ? `Doubts & Basics: ${localConcept.title}` : `Doubts & Basics: ${c.title}`,
            recordRef: "concept:local-llms",
            reviewStatus: localConcept?.reviewStatus || "draft",
            fieldsUsed: ["summary", "faqs"],
            url: localConcept?.sources?.[0]?.url || null,
            urlLabel: localConcept?.sources?.[0]?.label || null,
          },
          ...(quantConcept
            ? [
                {
                  sourceTitle: `Doubts & Basics: ${quantConcept.title}`,
                  recordRef: "concept:quantization",
                  reviewStatus: quantConcept.reviewStatus,
                  fieldsUsed: ["faqs"],
                  url: quantConcept.sources?.[0]?.url || null,
                  urlLabel: quantConcept.sources?.[0]?.label || null,
                },
              ]
            : []),
        ],
      };
    }

    // 2. Match a specific FAQ inside the attached concept before falling back
    const qTokens = tokenizeQuery(qLower).filter((t) => !c.title.toLowerCase().includes(t));
    if (qTokens.length > 0 && Array.isArray(c.faqs) && c.faqs.length > 0) {
      let bestFaq = null;
      let bestFaqScore = 0;
      for (const f of c.faqs) {
        const hay = `${f.q} ${f.a}`.toLowerCase();
        const sc = qTokens.reduce((acc, tok) => acc + (tok.length >= 3 && hay.includes(tok) ? 1 : 0), 0);
        if (sc > bestFaqScore) {
          bestFaqScore = sc;
          bestFaq = f;
        }
      }
      if (bestFaq && bestFaqScore >= 2) {
        const fields = ["faqs"];
        return {
          text: `**${bestFaq.q}**\n\n${bestFaq.a}`,
          matchedContext: autoMatched ? effectiveContext : undefined,
          reasoningSteps: buildTrace({ resolved, intent: "matched concept FAQ", fieldsUsed: fields, autoMatched }),
          followUps: ["Give me a relatable example", "Is this verified or draft?"],
          citations: cite(fields),
        };
      }
    }

    // 3. Only return the generic summary if the user actually asked for a definition/overview!
    const isOverviewQuery =
      qTokens.length <= 1 ||
      includesAny(qLower, [
        "what is", "explain", "summary", "overview", "simple word", "simply",
        "why does it matter", "why it matters", "tell me about", "define", "meaning",
        "how does it work", "intro", "basics",
      ]);

    if (!isOverviewQuery) {
      // Cross-check if the question directly matches a DIFFERENT concept/guide (one hop max to prevent loops!)
      if (!_fromCrossMatch) {
        const otherMatch = autoMatchContext(qNormalized);
        if (otherMatch && !(otherMatch.type === "concept" && otherMatch.id === c.id)) {
          return askItemQuestion(q, otherMatch, { history, _fromCrossMatch: true });
        }
      }
      const liveUrlNote = "Live AI is unavailable right now.";
      return {
        text:
          `I can't give a verified offline answer specifically for **"${q}"** from the **${c.title}** card alone—and I won't repeat an unrelated summary.\n\n` +
          `${liveUrlNote}`,
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: [
          `Detected specific question outside ${c.title}'s saved overview/FAQs.`,
          "Refused to dump an unrelated concept summary.",
          "Live AI is unavailable right now.",
        ],
        followUps: ["Explain this in simple words", "What is a common student doubt?"],
        citations: [],
      };
    }

    const fields = ["summary", "whyItMatters", "example"];
    return {
      text:
        `**${c.title}** *(${c.category} • ${c.difficulty})*\n\n` +
        `${c.summary}\n\n` +
        `- **Why it matters:** ${c.whyItMatters}\n` +
        `- **Example:** ${c.example}`,
      matchedContext: autoMatched ? effectiveContext : undefined,
      reasoningSteps: buildTrace({ resolved, intent: "plain-language explanation", fieldsUsed: fields, autoMatched }),
      followUps: ["What is a common student doubt?", "Is this verified or draft?"],
      citations: cite(fields),
    };
  }

  if (resolved.type === "company") {
    const co = resolved.data;
    const roadmapNames = co.relatedRoadmapIds
      .map((id) => ROADMAPS.find((r) => r.id === id)?.title || id)
      .join(", ");

    if (includesAny(qLower, ["official", "require", "skill", "verify", "draft", "live", "trust"])) {
      const fields = ["trustNote", "exploreSkills", "careerUrl"];
      return {
        text:
          `**Are these skills official requirements for ${co.name}? No.**\n\n` +
          `${co.trustNote}\n\n` +
          `**General areas to explore while reading live listings**\n` +
          co.exploreSkills.map((s) => `- ${s}`).join("\n"),
        matchedContext: autoMatched ? effectiveContext : undefined,
        reasoningSteps: buildTrace({ resolved, intent: "hiring-requirement honesty check", fieldsUsed: fields, autoMatched }),
        followUps: ["Which roadmaps connect here?"],
        citations: [
          {
            sourceTitle: `Company Profile: ${co.name}`,
            recordRef: `company:${co.id}`,
            reviewStatus: co.reviewStatus,
            fieldsUsed: fields,
            url: co.careerUrl,
            urlLabel: `${co.name} Official Portal`,
          },
        ],
      };
    }

    const fields = ["summary", "roleTypes", "relatedRoadmapIds", "indiaPresenceNote"];
    return {
      text:
        `**${co.name}** *(${co.focusArea})*\n\n` +
        `${co.summary}\n\n` +
        `- **Example role tracks:** ${co.roleTypes.join(", ")}\n` +
        `- **Related roadmaps:** ${roadmapNames}\n` +
        `- **India note:** ${co.indiaPresenceNote}`,
      matchedContext: autoMatched ? effectiveContext : undefined,
      reasoningSteps: buildTrace({ resolved, intent: "company overview", fieldsUsed: fields, autoMatched }),
      followUps: ["Are these skills official requirements?"],
      citations: [
        {
          sourceTitle: `Company Profile: ${co.name}`,
          recordRef: `company:${co.id}`,
          reviewStatus: co.reviewStatus,
          fieldsUsed: fields,
          url: co.careerUrl,
          urlLabel: `${co.name} Official Portal`,
        },
      ],
    };
  }

  if (resolved.type === "model") {
    const m = resolved.data;
    const b = resolved.benchmark;
    const timeLabel = m.timePerTaskMin !== null && m.timePerTaskMin !== undefined ? `${m.timePerTaskMin} min` : "N/A";
    const costLabel = m.costPerTaskUsd !== null && m.costPerTaskUsd !== undefined ? `$${m.costPerTaskUsd.toFixed(2)}` : "N/A";
    const speedLabel = m.outputSpeed !== null && m.outputSpeed !== undefined ? `${m.outputSpeed} tok/s` : "N/A";
    const extras = [];
    if (m.contextLabel) extras.push(`Context: **${m.contextLabel}**`);
    if (m.openness !== null && m.openness !== undefined) extras.push(`Openness: **${m.openness}/100**`);
    if (m.totalParamsB !== null && m.totalParamsB !== undefined) extras.push(`Size: **${m.totalParamsB.toLocaleString()}B**`);
    const fields = ["intelligence", "timePerTaskMin", "costPerTaskUsd", "outputSpeed", "contextLabel", "lastCheckedDate"];

    return {
      text:
        `**${m.model}** *(${m.provider} • ${m.weightsType})*\n\n` +
        `- **Intelligence Index:** ${m.score ?? "N/A"} ${b ? `(${b.name})` : ""}\n` +
        `- **Time / Task:** ${timeLabel} • **Cost / Task:** ${costLabel} • **Speed:** ${speedLabel}\n` +
        (extras.length ? `- ${extras.join(" • ")}\n` : "") +
        `\n**Snapshot status:** ${statusText}. Visit Artificial Analysis directly for real-time updates.`,
      matchedContext: autoMatched ? effectiveContext : undefined,
      reasoningSteps: buildTrace({ resolved, intent: "model snapshot lookup", fieldsUsed: fields, autoMatched }),
      followUps: ["Fastest models in snapshot", "Cheapest model in snapshot"],
      citations: [
        {
          sourceTitle: `Model Snapshot: ${m.model}`,
          recordRef: `model:${m.id}`,
          reviewStatus: m.reviewStatus,
          fieldsUsed: fields,
          url: m.sourceUrl || null,
          urlLabel: m.sourceUrl ? m.sourceLabel : null,
        },
      ],
    };
  }

  if (resolved.type === "algorithm") {
    const a = resolved.data;
    const focus = effectiveContext?.subtopic || a.product;
    const focusSummary = effectiveContext?.focusSummary || a.tagline;
    return {
      text:
        `**${focus}**\n\n${focusSummary}\n\n` +
        `- **Flow:** ${a.flowSummary.join(" → ")}\n` +
        `- **Why it matters:** ${a.whyItMattersForStudents}`,
      reasoningSteps: buildTrace({
        resolved,
        intent: "algorithm study-note lookup",
        fieldsUsed: ["flowSummary", "phases", "keyTerms", "whyItMattersForStudents"],
      }),
      followUps: ["How did the company grow using it?", "What mini-project can I build?"],
      citations: (a.sources || []).slice(0, 2).map((s) => ({
        sourceTitle: s.label,
        recordRef: `algorithm:${a.id}`,
        reviewStatus: a.reviewStatus,
        fieldsUsed: ["phases", "keyTerms"],
        url: s.url,
        urlLabel: s.label,
      })),
    };
  }

  if (resolved.type === "vision") {
    const v = resolved.data;
    const focus = effectiveContext?.subtopic || v.person;
    const focusSummary = effectiveContext?.focusSummary || v.summary;
    return {
      text:
        `**${focus}**\n\n${focusSummary}\n\n` +
        `**Key takeaways for students:**\n` +
        v.studentTakeaways.map((t) => `- ${t}`).join("\n"),
      reasoningSteps: buildTrace({
        resolved,
        intent: "vision journey lookup",
        fieldsUsed: ["chapters", "milestones", "studentTakeaways"],
      }),
      followUps: ["Key milestones?", "Lessons for Indian students?"],
      citations: (v.sources || []).slice(0, 2).map((s) => ({
        sourceTitle: s.label,
        recordRef: `vision:${v.id}`,
        reviewStatus: v.reviewStatus,
        fieldsUsed: ["chapters", "milestones"],
        url: s.url,
        urlLabel: s.label,
      })),
    };
  }

  if (resolved.type === "movie") {
    const mv = resolved.data;
    const focus = effectiveContext?.subtopic || mv.title;
    const focusSummary = effectiveContext?.focusSummary || mv.shortSummary;
    return {
      text:
        `**${focus}** *(${mv.type} • ${mv.year})*\n\n${focusSummary}\n\n` +
        `**Key student lessons:**\n` +
        mv.lessons.map((l) => `- ${l}`).join("\n"),
      reasoningSteps: buildTrace({
        resolved,
        intent: "educational movie summary lookup",
        fieldsUsed: ["shortSummary", "lessons", "whyStudentsShouldWatch"],
      }),
      followUps: ["Why should students watch it?"],
      citations: (mv.sources || []).slice(0, 2).map((s) => ({
        sourceTitle: s.label,
        recordRef: `movie:${mv.id}`,
        reviewStatus: mv.reviewStatus,
        fieldsUsed: ["shortSummary", "lessons"],
        url: s.url,
        urlLabel: s.label,
      })),
    };
  }

  return {
    text: "Could not locate fields for this item.",
    reasoningSteps: buildTrace({ resolved, intent: "fallback", fieldsUsed: [] }),
    followUps: [],
    citations: [],
  };
}
