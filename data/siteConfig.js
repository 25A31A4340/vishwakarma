/**
 * Single source of truth for Project S branding and Version 1 configuration.
 * To rename the product, update `name`, `shortMark`, and `storagePrefix` here.
 */
export const SITE_CONFIG = {
  name: "Project S",
  shortMark: "S",
  tagline: "Trusted AI & Data Connector Hub for Students in India",
  promise:
    "Find a clear next step, understand why it matters, and see where the information came from.",
  version: "v3.0",
  editionLabel: "Version 3 • V1 + V2 + V3",
  lastUpdated: "2026-12-28",
  storagePrefix: "project_s_v1_",
  defaultRoadmapId: "ai-engineer",
  trustNote:
    "Project S organizes and connects public learning resources. It does not own original rankings, roadmaps, or company hiring standards. Items marked Draft or Demo have not been verified against live sources yet.",
  ask: {
    mode: "offline-demo",
    assistantName: "Context Guide",
    // Optional HTTPS proxy URL (e.g. a Cloudflare Worker) when not using Vercel same-origin `/api/*`
    // or local `server.py`. Leave "" for Vercel same-origin deployments and local `server.py`.
    apiBaseUrl: "",
    offlineLabel: "Local guide",
    offlineDescription: "Live AI is unavailable right now.",
    liveDescription:
      "Live AI connected securely. Strictly limited to student AI, Data Science, CS, programming, and career topics.",
    scopeSummary:
      "Student-only scope: AI, ML, Data Science, CS, programming, roadmaps, model rankings, and career prep. Off-topic requests (like video editing, recipes, or sports) are refused.",
    futureHookNote:
      "Store OPENROUTER_API_KEY securely as a server/cloud secret (Vercel Env Vars, Cloudflare Worker Secret, or local .env). Never put API keys in browser code.",
  },
  maintainerNotes: [
    "No internships, news feeds, research paper library, social algorithms, movies/biographies, founder stories, teacher mode, mobile apps, or paid plans are included in Version 1.",
    "Update reviewStatus to 'verified' and set lastCheckedDate (YYYY-MM-DD) only after a human reviews the linked primary source.",
  ],
};
