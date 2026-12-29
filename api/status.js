import { detectProvider, getCorsHeaders, hasDistributedRateLimit } from "./_shared.js";

export default function handler(req, res) {
  const cors = getCorsHeaders(req.headers.origin, process.env, req.headers.host);
  for (const [k, v] of Object.entries(cors)) res.setHeader(k, v);

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "GET") {
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  const st = detectProvider(process.env);
  res.status(200).json({
    ok: true,
    configured: st.configured,
    askMode: st.configured ? "live" : "offline-demo",
    liveAiWired: true,
    hosted: "vercel",
    serverTimeIso: new Date().toISOString(),
    rateLimitMode: hasDistributedRateLimit(process.env)
      ? "upstash-redis-cross-instance"
      : "in-memory-best-effort",
    corsMode: process.env.ALLOWED_ORIGIN ? "explicit-allowlist" : "same-host-default",
    provider: st.provider,
    providerLabel: st.providerLabel,
    model: st.model,
    scopePolicy: "student-ai-data-cs-only",
    envKeysPresent: st.envKeysPresent,
    note: st.configured
      ? `Live AI connected via ${st.providerLabel} (${st.model}). Student-only scope enforced.`
      : "Set OPENROUTER_API_KEY (or GROQ_API_KEY / OPENAI_API_KEY) in Vercel Environment Variables to enable Online Mode.",
  });
}
