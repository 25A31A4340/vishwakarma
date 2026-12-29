import {
  MAX_BODY_BYTES,
  MAX_HISTORY_TURNS,
  MAX_QUESTION_CHARS,
  checkQuickChat,
  checkRateLimitDistributed,
  checkStudentScope,
  generateLiveAnswer,
  getCorsHeaders,
} from "./_shared.js";

export default async function handler(req, res) {
  const cors = getCorsHeaders(req.headers.origin, process.env, req.headers.host);
  for (const [k, v] of Object.entries(cors)) res.setHeader(k, v);

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  const clientIp =
    String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";
  const rl = await checkRateLimitDistributed(clientIp, process.env);
  res.setHeader("X-RateLimit-Mode", rl.mode);
  if (!rl.allowed) {
    res.setHeader("Retry-After", String(rl.retryAfterSec));
    res.status(429).json({
      ok: false,
      error: `Too many requests. Please wait ${rl.retryAfterSec}s before asking again.`,
    });
    return;
  }

  let body = req.body;
  if (typeof body === "string") {
    if (body.length > MAX_BODY_BYTES) {
      res.status(413).json({ ok: false, error: "Request body exceeds 64 KB limit." });
      return;
    }
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).json({ ok: false, error: "Invalid JSON body." });
      return;
    }
  } else if (body && typeof body === "object") {
    try {
      if (JSON.stringify(body).length > MAX_BODY_BYTES) {
        res.status(413).json({ ok: false, error: "Request body exceeds 64 KB limit." });
        return;
      }
    } catch {
      res.status(400).json({ ok: false, error: "Invalid request body." });
      return;
    }
  }
  if (!body || typeof body !== "object") {
    res.status(400).json({ ok: false, error: "Missing JSON request body." });
    return;
  }

  const question = String(body.question || "").trim();
  if (!question) {
    res.status(400).json({ ok: false, error: "Question cannot be empty." });
    return;
  }
  if (question.length > MAX_QUESTION_CHARS) {
    res.status(400).json({ ok: false, error: `Question exceeds ${MAX_QUESTION_CHARS} characters.` });
    return;
  }

  const t0 = Date.now();
  const blocked = checkStudentScope(question);
  if (blocked) {
    res.status(200).json({
      ok: true,
      mode: "policy-guard",
      provider: null,
      model: null,
      latencyMs: Date.now() - t0,
      offTopic: true,
      refused: true,
      text: blocked.text,
      reasoningSteps: [
        `Student-only scope guardrail matched off-topic phrase: '${blocked.reason || "policy"}'.`,
        "Blocked request before calling any external AI provider.",
        "Allowed scope: AI, ML, Data Science, CS, programming, model benchmarks, and career roadmaps.",
      ],
      followUps: blocked.followUps,
      citations: [],
    });
    return;
  }

  const quick = checkQuickChat(question);
  if (quick) {
    res.status(200).json({
      ok: true,
      mode: "quick-reply",
      provider: null,
      model: null,
      latencyMs: Date.now() - t0,
      offTopic: false,
      refused: false,
      text: quick.text,
      reasoningSteps: [
        `Matched instant local reply (${quick.intent}).`,
        "Skipped external LLM call so response is immediate (<5ms).",
      ],
      followUps: quick.followUps,
      citations: [],
    });
    return;
  }

  const history = Array.isArray(body.history) ? body.history.slice(-MAX_HISTORY_TURNS) : [];
  let contextBlock = "";
  const ctxObj = body.context && typeof body.context === "object" ? body.context : null;
  if (ctxObj) {
    try {
      contextBlock = JSON.stringify(ctxObj).slice(0, 6000);
    } catch {
      contextBlock = "";
    }
  }

  try {
    const out = await generateLiveAnswer({
      question,
      history,
      contextBlock,
      env: process.env,
      reqOrigin: req.headers.origin,
    });
    const latencyMs = Date.now() - t0;
    const citations = [
      {
        sourceTitle: `Live AI response — ${out.providerLabel} (${out.actualModel})`,
        recordRef: `live:${out.provider}:${out.actualModel}`,
        reviewStatus: "demo",
        fieldsUsed: ["student-only system guardrail", "verify official docs for dates/cutoffs"],
        url: null,
        urlLabel: null,
      },
    ];
    if (ctxObj && ctxObj.title) {
      citations.push({
        sourceTitle: `Attached context: ${String(ctxObj.title).slice(0, 120)}`,
        recordRef: `${String(ctxObj.type || "item").slice(0, 32)}:${String(ctxObj.id || "").slice(0, 80)}`,
        reviewStatus: ctxObj.reviewStatus || "draft",
        fieldsUsed: ["context"],
        url: typeof ctxObj.url === "string" && /^https?:\/\//i.test(ctxObj.url) ? ctxObj.url : null,
        urlLabel: typeof ctxObj.urlLabel === "string" ? ctxObj.urlLabel.slice(0, 80) : null,
      });
    }
    res.status(200).json({
      ok: true,
      mode: "live",
      provider: out.provider,
      providerLabel: out.providerLabel,
      model: out.actualModel,
      latencyMs,
      offTopic: false,
      refused: false,
      text: out.text,
      reasoningSteps: [
        "Passed student-only scope check (AI / Data / CS / career topics).",
        `Answered live via ${out.providerLabel} (${out.actualModel}) in ${(latencyMs / 1000).toFixed(2)}s.`,
        `Conversation history attached: ${history.length} prior turn(s); context attached: ${contextBlock ? "yes" : "no"}.`,
        "Live AI answers can still make mistakes—verify key facts, dates, and URLs directly.",
      ],
      followUps: [],
      citations,
    });
  } catch (err) {
    const latencyMs = Date.now() - t0;
    const code = err?.status === 503 ? 503 : err?.status === 429 ? 429 : 502;
    if (code === 429) res.setHeader("Retry-After", "15");
    res.status(code).json({
      ok: false,
      configured: code !== 503,
      mode: code === 503 ? "offline-demo" : "live-error",
      latencyMs,
      error:
        code === 503
          ? "Live AI is unavailable right now."
          : code === 429
          ? "Too many requests right now. Please try again in a few seconds."
          : "Live AI is unavailable right now. Please try again shortly.",
      ...(code === 503
        ? { hint: "Set OPENROUTER_API_KEY in Vercel Environment Variables and redeploy." }
        : {}),
    });
  }
}
