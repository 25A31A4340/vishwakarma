/**
 * Cloudflare Worker — Free 24/7 Serverless OpenRouter Proxy for Project S.
 * Free tier: up to 100,000 requests/day with zero credit card and zero sleeping.
 *
 * Ideal when hosting the frontend on GitHub Pages (`https://<user>.github.io/<repo>/`)
 * so Online Mode works 24/7 on ANY phone or laptop WITHOUT opening Antigravity.
 *
 * Deploy:
 *   cd cloudflare-worker
 *   npx wrangler login
 *   npx wrangler secret put OPENROUTER_API_KEY
 *   npx wrangler deploy
 *
 * Optional lock-down (recommended so only your site can use your free quota):
 *   npx wrangler secret put ALLOWED_ORIGIN   # e.g. https://yourname.github.io
 *
 * Then paste the deployed `https://project-s-api.<subdomain>.workers.dev` URL
 * into `SITE_CONFIG.ask.apiBaseUrl` in `data/siteConfig.js`, rebuild (`python scripts/bundle.py`),
 * and push to GitHub.
 */

const DEFAULT_OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";
const DEFAULT_OPENROUTER_MODEL = "nvidia/nemotron-3.5-lightning:free";
const OPENROUTER_FAST_MODELS = [
  "nvidia/nemotron-3.5-lightning:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "openrouter/free",
  "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
];

const MAX_QUESTION_CHARS = 2000;
const MAX_HISTORY_TURNS = 6;
const MAX_HISTORY_TEXT_CHARS = 1500;
const OPENROUTER_ATTEMPT_TIMEOUT_MS = 6500;

const SYSTEM_INSTRUCTION = [
  "You are Project S's student mentor for learners in India exploring AI, Machine Learning, Data Science, Computer Science, programming, and tech career preparation.",
  "",
  "STRICT SCOPE POLICY:",
  "- ONLY answer questions relevant to students learning AI, ML, LLMs, Data Science, Math/Statistics, Computer Science, programming (Python, SQL, JS, C++, Java, Git, Docker, APIs, Web Dev, DSA), cloud/MLOps basics, career roadmaps, portfolios, interview prep, model benchmarks, and tech company research.",
  "- STRICTLY REFUSE off-topic requests such as video editing (Premiere Pro, CapCut, DaVinci Resolve, After Effects, Final Cut, Filmora, reels/vlog editing, color grading), filmmaking, photo editing/Photoshop, graphic design, cooking/recipes, sports/match scores, movies/celebrity gossip, gaming tips, fashion/beauty, fitness/diet, medical/legal advice, crypto/stock trading tips, gambling, or relationship advice.",
  "- If off-topic, refuse in 1-2 polite sentences and suggest one relevant student topic instead.",
  "",
  "ANSWER QUALITY RULES:",
  "- Answer the student's EXACT question directly in Sentence 1. Only say 'Yes'/'No' for yes/no questions.",
  "- Keep simple questions crisp (3-5 short sentences or 3 tight bullets). Expand only when asked for code, steps, or depth.",
  "- Never invent live hiring openings, exact salaries/CTC, GPA cutoffs, verification dates, or URLs.",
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

function checkStudentScope(question) {
  const qLow = String(question || "").toLowerCase().replace(/\s+/g, " ").trim();
  const hasTech = TECH_INTERNALS_WORDS.some((w) => qLow.includes(w));
  if (HARD_BLOCK_PHRASES.some((p) => qLow.includes(p)) && !hasTech) {
    return "I can't help with **video editing** tutorials. **Project S** is strictly for student learning in **AI, ML, Data Science, CS, programming, benchmarks, and career roadmaps**.";
  }
  if (OFF_TOPIC_PHRASES.some((p) => qLow.includes(p)) && !hasTech) {
    return "That looks outside **Project S's student scope**. Ask me anything about **AI, ML, Data Science, CS, programming, interviews, or career roadmaps**!";
  }
  return null;
}

function corsHeaders(reqOrigin, env) {
  const raw = String(env.ALLOWED_ORIGIN || "*").trim();
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
  };
  if (raw === "*") {
    headers["Access-Control-Allow-Origin"] = "*";
    return headers;
  }
  const allow = raw.split(",").map((s) => s.trim().replace(/\/+$/, "")).filter(Boolean);
  const norm = String(reqOrigin || "").trim().replace(/\/+$/, "");
  headers["Vary"] = "Origin";
  if (allow.includes(norm)) headers["Access-Control-Allow-Origin"] = norm;
  return headers;
}

function jsonResponse(payload, status, headers) {
  return new Response(JSON.stringify(payload), { status, headers });
}

async function callOpenRouter(env, question, history, contextBlock, reqOrigin) {
  const apiKey = String(env.OPENROUTER_API_KEY || "").trim();
  const model = String(env.OPENROUTER_MODEL || DEFAULT_OPENROUTER_MODEL).trim() || DEFAULT_OPENROUTER_MODEL;
  const candidates = [];
  if (model !== DEFAULT_OPENROUTER_MODEL) candidates.push(model);
  for (const m of OPENROUTER_FAST_MODELS) {
    if (!candidates.includes(m)) candidates.push(m);
  }

  const messages = [{ role: "system", content: SYSTEM_INSTRUCTION }];
  if (contextBlock) messages.push({ role: "system", content: `Attached Project S context:\n${contextBlock}` });
  for (const h of history) {
    if (!h || (h.role !== "user" && h.role !== "assistant") || typeof h.text !== "string") continue;
    const t = h.text.trim().slice(0, MAX_HISTORY_TEXT_CHARS);
    if (t) messages.push({ role: h.role, content: t });
  }
  messages.push({ role: "user", content: question });

  const wantsDeep = /(code|roadmap|step by step|detail|explain in depth|program|script)/i.test(question);
  const maxTokens = wantsDeep || question.split(/\s+/).length > 16 ? 750 : 300;
  let lastErr = null;

  for (const candidate of candidates) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), OPENROUTER_ATTEMPT_TIMEOUT_MS);
    try {
      const resp = await fetch(`${DEFAULT_OPENROUTER_BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": String(env.PUBLIC_ORIGIN || reqOrigin || "https://projects-hub.local").trim(),
          "X-Title": "Project S",
        },
        body: JSON.stringify({
          model: candidate,
          messages,
          temperature: 0.3,
          max_tokens: maxTokens,
          reasoning: { enabled: false },
        }),
        signal: controller.signal,
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        const err = new Error(data?.error?.message || `HTTP ${resp.status}`);
        err.status = resp.status;
        throw err;
      }
      const content = data?.choices?.[0]?.message?.content;
      if (typeof content === "string" && content.trim()) {
        return { text: content.trim(), actualModel: typeof data.model === "string" ? data.model : candidate };
      }
      throw new Error("Empty completion");
    } catch (err) {
      lastErr = err;
      if (err.status === 401 || err.status === 403) throw err;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr || new Error("OpenRouter failed");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const reqOrigin = request.headers.get("Origin") || "";
    const headers = corsHeaders(reqOrigin, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (url.pathname === "/api/status" && request.method === "GET") {
      const configured = Boolean(String(env.OPENROUTER_API_KEY || "").trim());
      const model = String(env.OPENROUTER_MODEL || DEFAULT_OPENROUTER_MODEL).trim() || DEFAULT_OPENROUTER_MODEL;
      return jsonResponse(
        {
          ok: true,
          configured,
          askMode: configured ? "live" : "offline-demo",
          liveAiWired: true,
          hosted: "cloudflare-worker",
          provider: configured ? "openrouter" : null,
          providerLabel: configured ? "OpenRouter" : null,
          model: configured ? model : null,
          scopePolicy: "student-ai-data-cs-only",
          envKeysPresent: { gemini: false, openrouter: configured, groq: false, openai: false, ollama: false },
          note: configured
            ? `Live AI connected 24/7 via OpenRouter (${model}). Student-only scope enforced.`
            : "Run `npx wrangler secret put OPENROUTER_API_KEY` to enable Online Mode.",
        },
        200,
        headers
      );
    }

    if (url.pathname === "/api/ask" && request.method === "POST") {
      if (!String(env.OPENROUTER_API_KEY || "").trim()) {
        return jsonResponse({ ok: false, error: "OPENROUTER_API_KEY secret is not configured." }, 503, headers);
      }
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ ok: false, error: "Invalid JSON body." }, 400, headers);
      }
      const question = String(body?.question || "").trim();
      if (!question || question.length > MAX_QUESTION_CHARS) {
        return jsonResponse({ ok: false, error: `Question must be 1–${MAX_QUESTION_CHARS} characters.` }, 400, headers);
      }
      const refusal = checkStudentScope(question);
      if (refusal) {
        return jsonResponse(
          {
            ok: true,
            mode: "guardrail",
            offTopic: true,
            refused: true,
            text: refusal,
            reasoningSteps: ["Blocked before calling external AI provider (student-only policy)."],
            followUps: ["What is an LLM?", "What is RAG?"],
            citations: [],
          },
          200,
          headers
        );
      }
      const history = Array.isArray(body.history) ? body.history.slice(-MAX_HISTORY_TURNS) : [];
      const contextBlock = body.context && typeof body.context === "object" ? JSON.stringify(body.context).slice(0, 6000) : "";
      try {
        const out = await callOpenRouter(env, question, history, contextBlock, reqOrigin);
        return jsonResponse(
          {
            ok: true,
            mode: "live",
            providerLabel: "OpenRouter",
            model: out.actualModel,
            text: out.text,
            reasoningSteps: [`Answered 24/7 via OpenRouter (${out.actualModel}) on Cloudflare Worker.`],
            followUps: [],
            citations: [],
          },
          200,
          headers
        );
      } catch {
        return jsonResponse({ ok: false, error: "Live AI provider is temporarily busy. Please retry." }, 502, headers);
      }
    }

    return jsonResponse({ ok: false, error: "Not found" }, 404, headers);
  },
};
