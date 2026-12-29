/**
 * Shared serverless Live AI proxy helper for Vercel Functions (`api/status.js`, `api/ask.js`).
 * API keys live strictly in Vercel Environment Variables — NEVER inside browser JS or Git.
 *
 * Mirrors `server.py` guardrails, fast OpenRouter free-model routing, and honest status output.
 */

export const DEFAULT_OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";
export const DEFAULT_OPENROUTER_MODEL = "nvidia/nemotron-3.5-lightning:free";
export const OPENROUTER_FAST_MODELS = [
  "nvidia/nemotron-3.5-lightning:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "openrouter/free",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
];
export const DEFAULT_GROQ_BASE_URL = "https://api.groq.com/openai/v1";
export const DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile";
export const DEFAULT_OPENAI_BASE_URL = "https://api.openai.com/v1";
export const DEFAULT_OPENAI_MODEL = "gpt-4o-mini";

export const MAX_QUESTION_CHARS = 2000;
export const MAX_HISTORY_TURNS = 6;
export const MAX_HISTORY_TEXT_CHARS = 1500;
export const OPENROUTER_ATTEMPT_TIMEOUT_MS = 6500;
export const UPSTREAM_TIMEOUT_MS = 18000;

export const SYSTEM_INSTRUCTION = [
  "You are Project S's student mentor for learners in India exploring AI, Machine Learning, Data Science, Computer Science, programming, and tech career preparation.",
  "",
  "STRICT SCOPE POLICY:",
  "- ONLY answer questions relevant to students learning AI, ML, LLMs, Data Science, Math/Statistics, Computer Science, programming (Python, SQL, JS, C++, Java, Git, Docker, APIs, Web Dev, DSA), cloud/MLOps basics, career roadmaps, portfolios, interview prep, model benchmarks, and tech company research.",
  "- STRICTLY REFUSE off-topic requests such as video editing (Premiere Pro, CapCut, DaVinci Resolve, After Effects, Final Cut, Filmora, reels/vlog editing, color grading), filmmaking, photo editing/Photoshop, graphic design, cooking/recipes, sports/match scores, movies/celebrity gossip, gaming tips, fashion/beauty, fitness/diet, medical/legal advice, crypto/stock trading tips, gambling, or relationship advice.",
  "- If a user asks an off-topic question, refuse in 1-2 polite sentences, explain that Project S only supports student AI, Data Science, CS, programming, and tech-career doubts, and suggest one relevant student topic instead.",
  "",
  "ANSWER QUALITY RULES:",
  "- Answer the student's EXACT question directly in Sentence 1. Only say 'Yes'/'No' for yes/no questions.",
  "- Keep simple questions crisp and fast (3-5 short sentences or 3 tight bullets). Expand with code/steps only when asked.",
  "- Give practical, concrete details (RAM/VRAM ranges, exact command/code snippet, trade-offs, or Indian-student budget options when relevant).",
  "",
  "TRUST & ACCURACY RULES:",
  "- Never invent live hiring openings, exact salaries/CTC packages, GPA cutoffs, verification dates, or URLs.",
  "- If a detail is time-sensitive or unverified, say so clearly and point the student to official docs or career portals.",
  "- Anchor explanations to provided Project S context and preserve its draft/demo/verified status honestly.",
].join("\n");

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

export function checkQuickChat(question) {
  const qClean = String(question || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!qClean) return null;
  if (
    ["hi", "hii", "hiii", "hello", "hey", "heyy", "yo", "sup", "good morning", "good afternoon", "good evening", "namaste"].includes(qClean)
  ) {
    return {
      intent: "greeting",
      text: "Hi! I'm **Project S's student guide**. Ask me any doubt in **AI, ML, Data Science, CS, programming, or career roadmaps**.",
      followUps: ["What is an LLM?", "Can I learn HTML on a basic laptop?", "Explain RAG simply"],
    };
  }
  if (["thanks", "thank you", "thx", "ty", "thank u", "thankyou"].includes(qClean)) {
    return {
      intent: "thanks",
      text: "You're welcome! Ask anytime you have another AI, coding, or roadmap doubt.",
      followUps: ["What should I learn next?", "Cheapest model in snapshot"],
    };
  }
  if (
    [
      "am i audible", "am i audiable", "can you hear me", "is my mic working",
      "mic check", "audio check", "test", "testing", "ping", "are you there",
    ].includes(qClean)
  ) {
    return {
      intent: "quick-check",
      text: "Project S is **text-based**, so I can't hear audio—but **your message came through clearly**! I'm online and ready for any AI, Data Science, CS, or programming doubt.",
      followUps: ["What is an LLM?", "Difference between Python list and tuple", "How does RAG work?"],
    };
  }
  return null;
}

export function checkStudentScope(question) {
  const qLow = String(question || "").toLowerCase().replace(/\s+/g, " ").trim();
  if (!qLow) return null;
  const hasTech = TECH_INTERNALS_WORDS.some((w) => qLow.includes(w));
  const hard = HARD_BLOCK_PHRASES.find((p) => qLow.includes(p));
  if (hard && !hasTech) {
    return {
      reason: hard,
      text: "I can't help with **video editing** or creative media tutorials. **Project S** is strictly focused on student learning in **AI, Machine Learning, Data Science, Computer Science, programming, model comparisons, and career roadmaps**.\n\nTry asking a student doubt instead—like *\"What is an LLM?\"* or *\"How does RAG work?\"*",
      followUps: ["What is an LLM?", "What is RAG?", "Top models by Intelligence Index"],
    };
  }
  const soft = OFF_TOPIC_PHRASES.find((p) => qLow.includes(p));
  if (soft && !hasTech) {
    return {
      reason: soft,
      text: "That looks outside **Project S's student scope**. This assistant only supports **AI, Machine Learning, Data Science, Computer Science, programming, benchmarks, and tech career prep**.\n\nFeel free to ask any study or career doubt in AI, data, or software engineering!",
      followUps: ["What is an LLM?", "What are embeddings?", "Cheapest model in snapshot"],
    };
  }
  return null;
}

export const MAX_BODY_BYTES = 64 * 1024;
export const MAX_OUTPUT_TOKENS_DEFAULT = 300;
export const MAX_OUTPUT_TOKENS_DEEP = 700;
export const RATE_LIMIT_MAX_REQ = 15;
export const RATE_LIMIT_WINDOW_MS = 60_000;
export const RATE_LIMIT_WINDOW_SEC = 60;
const RATE_LIMIT_BUCKETS = new Map();

export function hasDistributedRateLimit(env) {
  return Boolean(
    String(env?.UPSTASH_REDIS_REST_URL || "").trim() &&
      String(env?.UPSTASH_REDIS_REST_TOKEN || "").trim()
  );
}

/**
 * Cross-instance per-IP rate limiter via Upstash Redis REST API (zero npm dependencies, free tier supported).
 * Uses atomic INCR + EXPIRE(NX) pipeline. Falls back safely to best-effort in-memory limiting when unconfigured.
 */
export async function checkRateLimitDistributed(ipKey, env = {}) {
  const redisUrl = String(env.UPSTASH_REDIS_REST_URL || "").trim().replace(/\/+$/, "");
  const redisToken = String(env.UPSTASH_REDIS_REST_TOKEN || "").trim();
  if (!redisUrl || !redisToken || !redisUrl.startsWith("https://")) {
    return { ...checkRateLimit(ipKey), mode: "in-memory-best-effort" };
  }

  const safeIp = String(ipKey || "unknown").replace(/[^a-zA-Z0-9.:_-]/g, "").slice(0, 64) || "unknown";
  const bucketSlot = Math.floor(Date.now() / RATE_LIMIT_WINDOW_MS);
  const key = `projects:rl:${safeIp}:${bucketSlot}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1800);
  try {
    const resp = await fetch(`${redisUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, RATE_LIMIT_WINDOW_SEC + 5, "NX"],
      ]),
      signal: controller.signal,
    });
    if (!resp.ok) throw new Error(`Redis HTTP ${resp.status}`);
    const out = await resp.json();
    const count = Number(out?.[0]?.result ?? 0);
    if (count > RATE_LIMIT_MAX_REQ) {
      const remSec = Math.max(1, RATE_LIMIT_WINDOW_SEC - (Math.floor(Date.now() / 1000) % RATE_LIMIT_WINDOW_SEC));
      return { allowed: false, retryAfterSec: remSec, mode: "upstash-redis" };
    }
    return { allowed: true, retryAfterSec: 0, mode: "upstash-redis" };
  } catch {
    return { ...checkRateLimit(ipKey), mode: "in-memory-fallback" };
  } finally {
    clearTimeout(timer);
  }
}

export function checkRateLimit(ipKey) {
  const now = Date.now();
  const key = String(ipKey || "unknown").slice(0, 80);
  const existing = RATE_LIMIT_BUCKETS.get(key) || [];
  const fresh = existing.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (fresh.length >= RATE_LIMIT_MAX_REQ) {
    RATE_LIMIT_BUCKETS.set(key, fresh);
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - fresh[0])) / 1000)) };
  }
  fresh.push(now);
  RATE_LIMIT_BUCKETS.set(key, fresh);
  // Prevent unbounded memory growth on warm serverless instances
  if (RATE_LIMIT_BUCKETS.size > 2000) {
    for (const [k, list] of RATE_LIMIT_BUCKETS.entries()) {
      if (!list.length || now - list[list.length - 1] >= RATE_LIMIT_WINDOW_MS) {
        RATE_LIMIT_BUCKETS.delete(k);
      }
    }
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function getCorsHeaders(reqOrigin, env, reqHost = "") {
  const base = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  const allowedRaw = String(env.ALLOWED_ORIGIN || "").trim();
  const normOrigin = String(reqOrigin || "").trim().replace(/\/+$/, "");

  if (allowedRaw === "*") {
    return { ...base, "Access-Control-Allow-Origin": "*" };
  }

  const allowedList = allowedRaw
    ? allowedRaw.split(",").map((s) => s.trim().replace(/\/+$/, "")).filter(Boolean)
    : [];

  // Always allow same-host origin (production, preview, custom domains, localhost)
  let sameHost = false;
  if (normOrigin && reqHost) {
    try {
      const originHost = new URL(normOrigin).host.toLowerCase();
      const targetHost = String(reqHost).toLowerCase().trim();
      if (originHost === targetHost) sameHost = true;
    } catch {
      sameHost = false;
    }
  }
  if (!sameHost && normOrigin && (env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL)) {
    try {
      const originHost = new URL(normOrigin).host.toLowerCase();
      const prodHost = String(env.VERCEL_PROJECT_PRODUCTION_URL || "").toLowerCase().trim();
      const depHost = String(env.VERCEL_URL || "").toLowerCase().trim();
      if ((prodHost && originHost === prodHost) || (depHost && originHost === depHost)) {
        sameHost = true;
      }
    } catch {
      sameHost = false;
    }
  }

  const headers = { ...base, Vary: "Origin" };
  if (normOrigin && (sameHost || allowedList.includes(normOrigin))) {
    headers["Access-Control-Allow-Origin"] = normOrigin;
  }
  return headers;
}

export function detectProvider(env) {
  const hasOR = Boolean(String(env.OPENROUTER_API_KEY || "").trim());
  const hasGroq = Boolean(String(env.GROQ_API_KEY || "").trim());
  const hasOAI = Boolean(String(env.OPENAI_API_KEY || "").trim());
  const envKeysPresent = {
    gemini: false,
    openrouter: hasOR,
    groq: hasGroq,
    openai: hasOAI,
    ollama: false,
  };
  if (hasOR) {
    const model = String(env.OPENROUTER_MODEL || DEFAULT_OPENROUTER_MODEL).trim() || DEFAULT_OPENROUTER_MODEL;
    return { configured: true, provider: "openrouter", providerLabel: "OpenRouter", model, envKeysPresent };
  }
  if (hasGroq) {
    const model = String(env.GROQ_MODEL || DEFAULT_GROQ_MODEL).trim() || DEFAULT_GROQ_MODEL;
    return { configured: true, provider: "groq", providerLabel: "Groq", model, envKeysPresent };
  }
  if (hasOAI) {
    const model = String(env.OPENAI_MODEL || DEFAULT_OPENAI_MODEL).trim() || DEFAULT_OPENAI_MODEL;
    return { configured: true, provider: "openai", providerLabel: "OpenAI-compatible", model, envKeysPresent };
  }
  return { configured: false, provider: null, providerLabel: null, model: null, envKeysPresent };
}

function buildMessages(question, history, contextBlock) {
  const messages = [{ role: "system", content: SYSTEM_INSTRUCTION }];
  if (contextBlock) {
    messages.push({ role: "system", content: `Attached Project S context:\n${contextBlock}` });
  }
  for (const h of history || []) {
    if (!h || (h.role !== "user" && h.role !== "assistant") || typeof h.text !== "string") continue;
    const t = h.text.trim().slice(0, MAX_HISTORY_TEXT_CHARS);
    if (t) messages.push({ role: h.role, content: t });
  }
  messages.push({ role: "user", content: question });
  return messages;
}

async function callOpenAICompat({ baseUrl, apiKey, model, messages, extraHeaders, extraBody, timeoutMs, maxTokens }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const body = {
      model,
      messages,
      temperature: 0.3,
      max_tokens: maxTokens,
      ...(extraBody || {}),
    };
    const resp = await fetch(`${baseUrl.replace(/\/+$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        ...(extraHeaders || {}),
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      const err = new Error(data?.error?.message || `Upstream HTTP ${resp.status}`);
      err.status = resp.status;
      throw err;
    }
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content === "string" && content.trim()) {
      return { text: content.trim(), actualModel: typeof data.model === "string" ? data.model : model };
    }
    throw new Error("Upstream returned empty response.");
  } finally {
    clearTimeout(timer);
  }
}

export async function generateLiveAnswer({ question, history, contextBlock, env, reqOrigin }) {
  const status = detectProvider(env);
  if (!status.configured) {
    const err = new Error("No API key configured on the cloud proxy yet.");
    err.status = 503;
    throw err;
  }

  const messages = buildMessages(question, history, contextBlock);
  const wordCount = question.split(/\s+/).filter(Boolean).length;
  const wantsDeep = /(code|roadmap|step by step|detail|explain in depth|program|script)/i.test(question);
  const maxTokens = Math.min(
    MAX_OUTPUT_TOKENS_DEEP,
    wantsDeep || wordCount > 16 ? MAX_OUTPUT_TOKENS_DEEP : MAX_OUTPUT_TOKENS_DEFAULT
  );

  if (status.provider === "openrouter") {
    const apiKey = String(env.OPENROUTER_API_KEY).trim();
    const baseUrl = String(env.OPENROUTER_BASE_URL || DEFAULT_OPENROUTER_BASE_URL).trim();
    const candidates = [];
    if (status.model !== DEFAULT_OPENROUTER_MODEL) candidates.push(status.model);
    for (const m of OPENROUTER_FAST_MODELS) {
      if (!candidates.includes(m)) candidates.push(m);
    }
    const defaultRefererHost = String(
      env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL || "viswakarma-green.vercel.app"
    ).trim();
    const extraHeaders = {
      "HTTP-Referer": String(env.PUBLIC_ORIGIN || reqOrigin || `https://${defaultRefererHost}`).trim(),
      "X-Title": "Project S",
    };

    let lastErr = null;
    for (const candidate of candidates) {
      try {
        const out = await callOpenAICompat({
          baseUrl,
          apiKey,
          model: candidate,
          messages,
          extraHeaders,
          extraBody: { reasoning: { enabled: false } },
          timeoutMs: OPENROUTER_ATTEMPT_TIMEOUT_MS,
          maxTokens,
        });
        return { ...out, provider: "openrouter", providerLabel: "OpenRouter" };
      } catch (err) {
        lastErr = err;
        if (err.status === 401 || err.status === 403) throw err;
        if (err.status === 400 && candidate === status.model && status.model !== DEFAULT_OPENROUTER_MODEL) {
          try {
            const retry = await callOpenAICompat({
              baseUrl,
              apiKey,
              model: candidate,
              messages,
              extraHeaders,
              extraBody: null,
              timeoutMs: UPSTREAM_TIMEOUT_MS,
              maxTokens,
            });
            return { ...retry, provider: "openrouter", providerLabel: "OpenRouter" };
          } catch (retryErr) {
            lastErr = retryErr;
          }
        }
      }
    }
    throw lastErr || new Error("OpenRouter failed to respond.");
  }

  if (status.provider === "groq") {
    const out = await callOpenAICompat({
      baseUrl: String(env.GROQ_BASE_URL || DEFAULT_GROQ_BASE_URL).trim(),
      apiKey: String(env.GROQ_API_KEY).trim(),
      model: status.model,
      messages,
      timeoutMs: UPSTREAM_TIMEOUT_MS,
      maxTokens,
    });
    return { ...out, provider: "groq", providerLabel: "Groq" };
  }

  const out = await callOpenAICompat({
    baseUrl: String(env.OPENAI_BASE_URL || DEFAULT_OPENAI_BASE_URL).trim(),
    apiKey: String(env.OPENAI_API_KEY).trim(),
    model: status.model,
    messages,
    timeoutMs: UPSTREAM_TIMEOUT_MS,
    maxTokens,
  });
  return { ...out, provider: "openai", providerLabel: "OpenAI-compatible" };
}
