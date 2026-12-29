/**
 * Industry News for Students — Rolling 30-Day Feed (Version 2 increment).
 *
 * STRICT TRUST & WINDOW RULES:
 * - Only items with `reviewStatus === "confirmed"` AND original `publishedDate`
 *   within the rolling 30 days before today appear in the main Confirmed feed.
 * - Social posts (X/Twitter — including founder tweets like Elon Musk — Reddit, Hacker News)
 *   are leads/discussion ONLY, NOT proof by themselves. They stay in the Review Queue until
 *   confirmed against an official primary source or reliable news outlet.
 * - Automatic social/API ingestion is NOT configured in this build. Manual URL leads
 *   can be added from the UI (persisted in localStorage) and require human review.
 */

export const NEWS_INGESTION_STATUS = {
  automaticEnabled: false,
  note:
    "Automatic ingestion from X/Twitter, Reddit, Hacker News, or external news APIs is not configured. Social posts are tracked as leads inside the Review Queue and confirmed only after a human checks an official primary source.",
};

export const NEWS_STATUS_META = {
  "new-lead": { label: "New lead", badgeClass: "badge-demo" },
  "needs-verification": { label: "Needs verification", badgeClass: "badge-draft" },
  confirmed: { label: "Confirmed", badgeClass: "badge-verified" },
  rejected: { label: "Rejected", badgeClass: "badge-neutral" },
};

export const NEWS_ITEMS = [
  {
    id: "google-gemini-helium-2026",
    headline: "Google Launches Gemini Helium for High-Efficiency Coding & Agent Workflows",
    organization: "Google DeepMind",
    companyId: "google",
    topic: "AI & ML",
    leadSourceType: "Official announcement",
    publishedDate: "2026-12-18",
    lastVerifiedDate: "2026-12-27",
    reviewStatus: "confirmed",
    summary:
      "Google announced Gemini Helium (`gemini-helium`), succeeding Gemini Hydrogen with a 1M-token context window, configurable thinking levels (`minimal`, `low`, `medium`, `high`, `xhigh`), over 40% fewer output tokens at default settings, and $1.50 / $7.50 per 1M input/output token API pricing.",
    whyItMatters:
      "Token efficiency and configurable thinking levels let students cut latency and free-tier usage while still handling coding and subagent tasks accurately.",
    nextStep: "Compare Gemini Helium (xhigh) against peer models inside Model Rankings and explore Google's profile.",
    relatedHref: "#/rankings",
    relatedLabel: "Model Rankings",
    sources: [
      { label: "Google Blog — Introducing Gemini Helium", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/" },
    ],
  },
  {
    id: "meta-muse-glimmer-1-5-2026",
    headline: "Meta Releases Open-Weight Muse Glimmer 1.5 (30B, Apache 2.0) for Local Coding & Vision",
    organization: "Meta",
    companyId: "meta",
    topic: "Open Weights",
    leadSourceType: "Official model repository",
    publishedDate: "2026-12-18",
    lastVerifiedDate: "2026-12-27",
    reviewStatus: "confirmed",
    summary:
      "Meta released Muse Glimmer 1.5 (~29.6B dense parameters plus ~1.8B vision encoder) under Apache 2.0 on Hugging Face, featuring a 1M+ token context window, text/image/video inputs, shorter reasoning traces, quantized INT4/NVFP4 builds, and DFlash-2 speculative decoding drafters.",
    whyItMatters:
      "Permissive Apache 2.0 open-weight multimodal models with quantized builds show how fast local agent and coding models are becoming on consumer hardware.",
    nextStep: "Compare Muse Glimmer 1.5 inside Model Rankings and review quantization concepts in Doubts & Basics.",
    relatedHref: "#/basics/quantization",
    relatedLabel: "Quantization guide",
    sources: [
      { label: "Hugging Face — meta-models/Muse-Glimmer-1.5-30B", url: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B" },
    ],
  },
  {
    id: "openai-gpt-live-1-2-2026",
    headline: "OpenAI Introduces GPT-Live-1.2 With Full-Duplex Video & Screen Understanding",
    organization: "OpenAI",
    companyId: null,
    topic: "AI & ML",
    leadSourceType: "Official announcement",
    publishedDate: "2026-12-18",
    lastVerifiedDate: "2026-12-27",
    reviewStatus: "confirmed",
    summary:
      "OpenAI launched GPT-Live-1.2 extending full-duplex voice to live video and shared screens so apps can listen, speak, and see concurrently—plus a lighter voice-only GPT-Live-1.2 Quip tier and API support for real-time audio-visual agents.",
    whyItMatters:
      "Low-latency voice and vision pipelines are rapidly moving from text-only chatbots into tutoring, debugging, and accessibility apps.",
    nextStep: "Review multimodal architecture basics inside Doubts & Basics.",
    relatedHref: "#/basics/multimodal-models",
    relatedLabel: "Multimodal Models",
    sources: [
      { label: "OpenAI — Introducing GPT-Live-1.2", url: "https://openai.com/index/introducing-gpt-live-1-2-with-full-duplex-video/" },
    ],
  },
  {
    id: "openai-gpt-6-2-cyber-2026",
    headline: "OpenAI Announces GPT-6.2 Cyber for Vetted Defensive Security Teams",
    organization: "OpenAI",
    companyId: null,
    topic: "AI & ML",
    leadSourceType: "Official announcement",
    publishedDate: "2026-12-21",
    lastVerifiedDate: "2026-12-27",
    reviewStatus: "confirmed",
    summary:
      "OpenAI introduced GPT-6.2 Cyber for authorized vulnerability analysis, binary/firmware inspection, and patch verification, gated to vetted defenders through the Daybreak Red trusted-access program.",
    whyItMatters:
      "Shows both rising AI demand in cybersecurity engineering and why high-capability security models use gated access and strict defense guardrails.",
    nextStep: "Explore security fundamentals inside the Cyber Security roadmap.",
    relatedHref: "#/roadmaps/cyber-security",
    relatedLabel: "Cyber Security roadmap",
    sources: [
      { label: "OpenAI — GPT-6.2 Cyber & Daybreak", url: "https://openai.com/index/introducing-gpt-6-2-cyber-and-cyber-critical-models-in-daybreak/" },
    ],
  },
  {
    id: "pytorch-2-16-release",
    headline: "PyTorch 2.16 Released with Mooncake Transport, TLS & Native Apple Silicon Kernels",
    organization: "PyTorch",
    companyId: null,
    topic: "AI & ML",
    leadSourceType: "Official release blog",
    publishedDate: "2026-12-17",
    lastVerifiedDate: "2026-12-25",
    reviewStatus: "confirmed",
    summary:
      "PyTorch 2.16 adds Mooncake transport backend support in `torch.distributed`, opt-in TLS encryption for TCPStore and NCCL TCP, faster native Metal kernels on Apple Silicon (attention, LSTM, FFT), FSDP2 updates for MoE training, and CUDA 13.5 / ROCm 10.2 wheel coverage.",
    whyItMatters:
      "If you learn or train neural networks on a MacBook, native Metal kernels and MPS matmuls speed up local experiments—and FSDP2 + TLS distributed basics show up in real ML infrastructure roles.",
    nextStep: "Read the official release highlights and practice training loops inside the ML Engineer roadmap.",
    relatedHref: "#/roadmaps/ml-engineer",
    relatedLabel: "ML Engineer roadmap",
    sources: [
      { label: "PyTorch 2.16 Release Blog", url: "https://pytorch.org/blog/pytorch-2-16-release/" },
      { label: "PyTorch GitHub Releases", url: "https://github.com/pytorch/pytorch/releases" },
    ],
  },
  {
    id: "git-2-98-highlights",
    headline: "Git 2.98 Ships Faster Large-Repo Pushes Ahead of Git 3.0",
    organization: "Git / GitHub",
    companyId: null,
    topic: "Software Engineering",
    leadSourceType: "Official engineering blog",
    publishedDate: "2026-12-21",
    lastVerifiedDate: "2026-12-25",
    reviewStatus: "confirmed",
    summary:
      "Git jumped from 2.56 to 2.98 to signal that Git 3.0 is approaching. Highlights include incremental connectivity checks for faster pushes in massive repositories, alternate object performance fixes, automatic `.git-blame-ignore-revs` support, and a new `git history squash` subcommand.",
    whyItMatters:
      "Git is a daily tool on every internship and student team project. Knowing about SHA-256 migrations, clean history squashing, and blame-ignore files keeps your repos readable.",
    nextStep: "Review Git branching and PR hygiene inside the Git and GitHub roadmap.",
    relatedHref: "#/roadmaps/git-github",
    relatedLabel: "Git & GitHub roadmap",
    sources: [
      { label: "GitHub Blog — Highlights from Git 2.98", url: "https://github.blog/open-source/git/highlights-from-git-2-98/" },
    ],
  },
  {
    id: "openai-gpt-6-3-astra",
    headline: "OpenAI Introduces GPT-6.3 Astra for Agentic Coding & Native Multimodal Tasks",
    organization: "OpenAI",
    companyId: null,
    topic: "AI & ML",
    leadSourceType: "Official announcement",
    publishedDate: "2026-12-11",
    lastVerifiedDate: "2026-12-25",
    reviewStatus: "confirmed",
    summary:
      "OpenAI announced GPT-6.3 Astra, combining native audio and video understanding with stronger multi-step software engineering and reasoning capabilities across developer workflows.",
    whyItMatters:
      "Frontier model releases shift cost, latency, and quality trade-offs—always compare task-level benchmarks rather than relying on announcement headlines alone.",
    nextStep: "Compare GPT-6.3 Astra's snapshot score, speed, and cost against peer models in Model Rankings.",
    relatedHref: "#/rankings",
    relatedLabel: "Model Rankings",
    sources: [
      { label: "OpenAI — Introducing GPT-6.3 Astra", url: "https://openai.com/index/introducing-gpt-6-3-astra/" },
    ],
  },
  {
    id: "openai-voyager-2026",
    headline: "OpenAI Unveils Voyager Program for Enterprise & Research Integration",
    organization: "OpenAI",
    companyId: null,
    topic: "Research",
    leadSourceType: "Official announcement",
    publishedDate: "2026-12-21",
    lastVerifiedDate: "2026-12-25",
    reviewStatus: "confirmed",
    summary:
      "OpenAI launched Voyager, extending frontier lab access and integration support to selected enterprise partners and research organizations building complex real-world deployments.",
    whyItMatters:
      "Shows where industry labs are shifting attention—from standalone chat demos toward reliable, evaluated, domain-specific deployments.",
    nextStep: "Strengthen evaluation and grounding fundamentals inside the AI Engineer roadmap.",
    relatedHref: "#/roadmaps/ai-engineer",
    relatedLabel: "AI Engineer roadmap",
    sources: [
      { label: "OpenAI — Introducing OpenAI Voyager", url: "https://openai.com/index/introducing-openai-voyager/" },
    ],
  },
  {
    id: "anthropic-claude-5-6",
    headline: "Anthropic Releases Claude Opus 5.6 and Sonnet 5.6",
    organization: "Anthropic",
    companyId: null,
    topic: "AI & ML",
    leadSourceType: "Official announcement",
    publishedDate: "2026-12-21",
    lastVerifiedDate: "2026-12-25",
    reviewStatus: "confirmed",
    summary:
      "Anthropic announced Claude Opus 5.6 and Claude Sonnet 5.6 with stronger vision, spatial awareness, interactive artifact workflows, and long-running coding and knowledge-work capabilities.",
    whyItMatters:
      "Understanding differences between heavier flagship tiers (Opus) and faster balanced tiers (Sonnet) helps students pick cost-effective models when building portfolio apps.",
    nextStep: "Inspect Claude Opus 5.6 and Sonnet 5.6 side-by-side inside Model Rankings.",
    relatedHref: "#/rankings",
    relatedLabel: "Model Rankings",
    sources: [
      { label: "Anthropic — Claude Opus 5.6 & Sonnet 5.6", url: "https://www.anthropic.com/news/claude-opus-5-6-and-sonnet-5-6" },
    ],
  },
  {
    id: "anthropic-nasdaq-100-2026",
    headline: "Anthropic (ANT) Joins the Nasdaq-100 Index Under Fast-Entry Rules",
    organization: "Anthropic",
    companyId: null,
    topic: "Industry & Markets",
    leadSourceType: "Reliable news / index announcement",
    publishedDate: "2026-12-21",
    lastVerifiedDate: "2026-12-25",
    reviewStatus: "confirmed",
    summary:
      "Following its November 2026 Nasdaq debut under ticker `ANT`, Anthropic officially joined the Nasdaq-100 index on December 21, 2026 under fast-entry rules.",
    whyItMatters:
      "Reflects how quickly AI-native software labs have matured into major public employers with structured engineering, safety, and policy teams.",
    nextStep: "Review Dream Companies and check live official career portals rather than relying on rumors.",
    relatedHref: "#/companies",
    relatedLabel: "Dream Companies",
    sources: [
      { label: "Forbes — Anthropic Joins Nasdaq-100", url: "https://www.forbes.com/sites/maryroeloffs/2026/12/21/anthropic-slides-over-7-after-joining-nasdaq-100/" },
      { label: "Nasdaq News", url: "https://www.nasdaq.com" },
    ],
  },
  {
    id: "mistral-5-nano-flash-2026",
    headline: "Mistral AI Launches Open-Weight Mistral 5 Nano and Mistral 5 Flash",
    organization: "Mistral AI",
    companyId: null,
    topic: "Open Weights",
    leadSourceType: "Official release blog",
    publishedDate: "2026-12-17",
    lastVerifiedDate: "2026-12-25",
    reviewStatus: "confirmed",
    summary:
      "Mistral AI previewed Mistral 5 Nano and Flash—open-weight mixture-of-experts (MoE) models built with NVIDIA's Nemotron Coalition featuring a 1M-token context window and strong coding/agentic capability.",
    whyItMatters:
      "Open-weight MoE models let students inspect model trade-offs, run smaller checkpoints cheaply, and benchmark active vs total parameters.",
    nextStep: "Check Mistral 5 Flash's speed, cost, openness, and parameter bars inside Model Rankings.",
    relatedHref: "#/rankings",
    relatedLabel: "Model Rankings",
    sources: [
      { label: "Mistral AI — Mistral 5 Nano & Flash", url: "https://mistral.ai/news/mistral-5-nano-and-flash/" },
    ],
  },
  {
    id: "nvidia-nemotron-3-5-decision",
    headline: "NVIDIA Releases Open-Weight Nemotron 3.5 Decision (8.49B) for Agent Routing",
    organization: "NVIDIA",
    companyId: "nvidia",
    topic: "Open Weights",
    leadSourceType: "Official model release",
    publishedDate: "2026-12-15",
    lastVerifiedDate: "2026-12-25",
    reviewStatus: "confirmed",
    summary:
      "NVIDIA released `Nemotron 3.5 Decision`, a compact 8.49B open-weight model built specifically to score predefined routing and tool-selection choices with structured probabilities instead of long generative replies.",
    whyItMatters:
      "Real agent apps often use tiny specialized routing models to cut latency and API cost dramatically compared to calling a giant model for every decision.",
    nextStep: "Explore NVIDIA's profile and study tool-calling inside the AI Agents roadmap.",
    relatedHref: "#/roadmaps/ai-agents",
    relatedLabel: "AI Agents roadmap",
    sources: [
      { label: "Hugging Face — NVIDIA-Nemotron-3.5-Decision-8B", url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16" },
      { label: "NVIDIA NeMo AutoModel Docs", url: "https://docs.nvidia.com/nemo/automodel/api/fern-docs/slug/nemo%2Fautomodel%2Frecipes-e2e-examples%2Fnemotron-3-5-decision" },
    ],
  },
  {
    id: "deepseek-v4-1-flash-1214",
    headline: "DeepSeek Releases Open-Weight DeepSeek-V4.1-Flash-1214 (MIT License)",
    organization: "DeepSeek",
    companyId: null,
    topic: "Open Weights",
    leadSourceType: "Official model repository",
    publishedDate: "2026-12-14",
    lastVerifiedDate: "2026-12-25",
    reviewStatus: "confirmed",
    summary:
      "DeepSeek published `DeepSeek-V4.1-Flash-1214`, an MIT-licensed open-weight MoE update with native multimodal support, a 1M-token context window, and stronger agentic/computer-use benchmark scores.",
    whyItMatters:
      "MIT-licensed open-weight releases give students low-cost, inspectable alternatives for RAG, coding experiments, and evaluation comparisons.",
    nextStep: "Compare DeepSeek V4.1 Flash 1214's blended price, output speed, and Openness score in Model Rankings.",
    relatedHref: "#/rankings",
    relatedLabel: "Model Rankings",
    sources: [
      { label: "Hugging Face — DeepSeek-V4.1-Flash-1214", url: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214" },
    ],
  },
  // --- Review Queue items (Social leads & unverified posts — NEVER shown in main Confirmed feed!) ---
  {
    id: "lead-x-musk-grok-4-8",
    headline: "Elon Musk Posts on X About Grok 4.8 (1.8T Looped) & 3.6T Training Run",
    organization: "xAI / SpaceXAI",
    companyId: null,
    topic: "AI & ML",
    leadSourceType: "X / Twitter post lead (needs official release)",
    publishedDate: "2026-12-25",
    lastVerifiedDate: null,
    reviewStatus: "needs-verification",
    summary:
      "Reports cite Elon Musk posts stating xAI shifted Grok 4.8 to a 1.8T-parameter looped architecture entering RL for a post-Christmas beta and started training a 3.6T-parameter looped teacher model. Kept in Review Queue until an official xAI technical post or release card confirms specs and availability.",
    whyItMatters:
      "Demonstrates how founder posts on X/Twitter are tracked cleanly as leads—never presented as confirmed benchmarks before primary documentation ships.",
    nextStep: "Verify when xAI publishes official Grok 4.8 release notes or model card benchmarks.",
    relatedHref: "#/rankings",
    relatedLabel: "Model Rankings",
    sources: [
      { label: "Economic Times coverage (secondary)", url: "https://economictimes.indiatimes.com/" },
    ],
  },
  {
    id: "lead-aws-waf-console-2026",
    headline: "AWS WAF Rule Management Console & Ops Agent FinOps Preview",
    organization: "Amazon (AWS)",
    companyId: "amazon",
    topic: "Cloud & Infra",
    leadSourceType: "Discussion lead (needs permalink)",
    publishedDate: "2026-12-21",
    lastVerifiedDate: null,
    reviewStatus: "needs-verification",
    summary:
      "Lead noted a new full-page visual/JSON rule editor for AWS WAF and a natural-language AWS Ops Agent preview for FinOps. Exact canonical blog permalink and announcement details still need direct human confirmation before moving to Confirmed.",
    whyItMatters:
      "Cloud cost control and web firewall hygiene are core practical skills for student backends.",
    nextStep: "Check the official AWS News Blog to verify the exact announcement URL and date.",
    relatedHref: "#/roadmaps/aws-best-practices",
    relatedLabel: "AWS Best Practices",
    sources: [
      { label: "AWS News Blog (portal)", url: "https://aws.amazon.com/blogs/aws/" },
    ],
  },
  {
    id: "lead-spotify-dev-refresh-2026",
    headline: "Spotify for Developers Platform Tiering & Docs Refresh",
    organization: "Spotify",
    companyId: null,
    topic: "Developer Tools",
    leadSourceType: "New lead",
    publishedDate: "2026-12-08",
    lastVerifiedDate: null,
    reviewStatus: "new-lead",
    summary:
      "Lead reports updated Personal vs Business developer tiers and KYB verification rules on Spotify's developer portal. Confirm directly on the official changelog before displaying as confirmed news.",
    whyItMatters:
      "API quota and verification rules affect student hackathon and portfolio apps built on third-party APIs.",
    nextStep: "Open the official Spotify developer portal to confirm exact effective dates and tier limits.",
    relatedHref: "#/roadmaps/api-design",
    relatedLabel: "API Design roadmap",
    sources: [
      { label: "Spotify for Developers (portal)", url: "https://developer.spotify.com/" },
    ],
  },
  {
    id: "rejected-older-window-check",
    isSampleData: true,
    headline: "Sample Older Announcement (Excluded by 30-Day Cutoff — e.g. Nov 18 Gemini 4 Neon / Nov 19 IPO)",
    organization: "Archive Check",
    companyId: null,
    topic: "Research",
    leadSourceType: "Sample Data — 30-day cutoff test",
    publishedDate: "2026-11-18",
    lastVerifiedDate: null,
    reviewStatus: "rejected",
    summary:
      "Announcements published before 2026-11-25 (such as Gemini 4 Neon on Nov 18, Anthropic's IPO on Nov 19, and GPT-6.2 on Nov 17) are older than 30 days on 2026-12-25 and are strictly excluded from the rolling Confirmed feed.",
    whyItMatters: "Keeps the main Industry News feed focused strictly on what happened inside the last 30 days.",
    nextStep: "No action needed — older items never enter the main Confirmed feed.",
    relatedHref: null,
    relatedLabel: null,
    sources: [],
  },
];
