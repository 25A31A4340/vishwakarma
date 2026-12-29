# Project S (`v3.0`) — Student AI & Data Career Hub

**Live Website:** [https://viswakarma-green.vercel.app](https://viswakarma-green.vercel.app)  
**Repository:** `25A31A4340/viswakarma`

> “Find a clear next step, understand why it matters, and see where the information came from.”

**Project S** is a free, zero-dependency student AI, ML, Data Science, and CS career hub built for learners in India. It brings structured roadmaps, model benchmark snapshots, searchable company profiles, plain-language doubts & interview prep, modern research papers, rolling 30-day industry news, dream-company internships, real-world algorithm breakdowns, founder vision journeys, and movie/biography lessons into one clean ChatGPT-style interface.

---

## Features (`v3.0`)

| Module | Route | What's Included |
| --- | --- | --- |
| **Ask AI / New Chat** | `#/` & `#/ask` | Student-only Live AI (`OpenRouter` via Vercel `/api/ask`) with pinned & recent chats + instant local study-guide fallback when unavailable |
| **Roadmaps** | `#/roadmaps` | `98` interactive flowcharts (`57` detailed flagship steps), bookmarks, and real progress tracking (`roadmap.sh` credited at bottom) |
| **Doubts & Basics** | `#/basics` | `94` plain-language concept & HR/technical interview guides with worked examples, mistakes, try-it steps & FAQs |
| **Model Rankings** | `#/rankings` | `30` models from Artificial Analysis Intelligence Index v5.1.1 (`2026-12-25` static snapshot) + **Best for students right now** picks |
| **Dream Companies** | `#/companies` | `28` India-relevant company profiles searchable by hub, tech stack, products, programs, and peers |
| **Industry News** | `#/news` | Rolling 30-day confirmed feed (`13` confirmed items) + manual Review Queue (cutoff test record labeled `Sample Data`) |
| **Research Papers** | `#/papers` | `50` modern AI & CS papers (`2020–2025`), `28` with verified official GitHub repositories |
| **Internships** | `#/internships` | `12` active Dream Company pathways linking directly to official career portals (`1` expired hidden) |
| **Algorithms Library** | `#/algorithms` | `8` handwritten-style deep breakdowns with ASCII pipeline diagrams, worked examples, comparison tables & interview questions |
| **Vision Journeys** | `#/visions` | `6` long-form founder stories × `6` expanded chapters (`36` chapters total) |
| **Movies & Biographies** | `#/movies` | `10` curated titles × `5` connected student lessons (`50` unique lessons, summaries only) |
| **API Health & Payments** | `#/health` | Live `/api/status` probe, response-time telemetry, guardrail self-test, storage check, and honest payment/auth/DB status |

---

## Project Structure (Modular)

```text
├── index.html                  # App shell, Open Graph tags, CSS links, cache-busted bundle
├── og-image.png                # 1200×630 social preview image
├── app.bundle.js               # Compiled zero-CORS browser bundle (60 modules)
├── package.json                # Node >=20 ESM config for Vercel serverless functions
├── vercel.json                 # Hardened security headers (CSP, X-Frame-Options, etc.)
├── api/
│   ├── _shared.js              # OpenRouter proxy, guardrails, CORS & Upstash rate limiting
│   ├── status.js               # GET /api/status (honest key presence & runtime status)
│   └── ask.js                  # POST /api/ask (caps, guardrails, rate limit, fast fallback)
├── cloudflare-worker/          # Optional alternative proxy for static-only hosting
├── server.py                   # Local Python stdlib HTTP server + Live AI proxy
├── Start Project S.bat         # One-click Windows local launcher
├── .env.example                # Blank template (copy to .env locally — never commit .env)
├── styles/                     # 10 modular CSS files (dark/light themes, mobile bottom nav)
├── data/                       # Pure JS data modules (roadmaps, models, companies, V2/V3)
├── src/                        # Router, views, components, store, askService, healthMonitor
└── scripts/
    ├── bundle.py               # Builds app.bundle.js from data/ and src/
    └── validate.py             # Checks imports, assets, secrets, trust dates, CSS braces
```

---

## Environment Variables

**Never commit secrets or put API keys in frontend JavaScript.** Set these only in **Vercel → Project Settings → Environment Variables** (or a local gitignored `.env` file).

### Vercel Serverless (`api/status.js`, `api/ask.js`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `OPENROUTER_API_KEY` | **Yes** *(for Live AI)* | OpenRouter API key read strictly server-side |
| `OPENROUTER_MODEL` | Optional | Default: `nvidia/nemotron-3.5-lightning:free` (auto-falls back to fast free models) |
| `UPSTASH_REDIS_REST_URL` | Optional | Free-tier Upstash Redis REST URL for **cross-instance** per-IP rate limiting on `/api/ask` |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Matching Upstash Redis REST token (without these two, falls back to best-effort per-instance memory limiting) |
| `ALLOWED_ORIGIN` | Optional | Comma-separated allowed browser origins (defaults to same-host only, e.g., `https://viswakarma-green.vercel.app`) |
| `PUBLIC_ORIGIN` | Optional | Explicit `HTTP-Referer` origin sent to OpenRouter |
| `GROQ_API_KEY` / `GROQ_MODEL` | Optional | Alternative server-side provider (`llama-3.3-70b-versatile`) |
| `OPENAI_API_KEY` / `OPENAI_BASE_URL` / `OPENAI_MODEL` | Optional | Alternative OpenAI-compatible provider (`gpt-4o-mini`) |

### Local Development Only (`server.py` / `.env`)

- `GEMINI_API_KEY`, `GEMINI_MODEL`
- `OLLAMA_HOST`, `OLLAMA_MODEL`
- `PORT` (default `8000`)

---

## Setup & Deployment

### Deploy on Vercel (Production)
1. Push the **modular repository files** (`index.html`, `og-image.png`, `app.bundle.js`, `package.json`, `vercel.json`, `api/`, `data/`, `src/`, `styles/`, `scripts/`, `README.md`, `.env.example`, `.gitignore`) to `25A31A4340/viswakarma` on branch `main`.
   - Do **not** upload `Project-S-standalone.html` (it omits `api/` serverless functions) or any `.env` file.
2. In Vercel (`viswakarma`), confirm `OPENROUTER_API_KEY` is saved under **Environment Variables** (`Production` + `Preview`).
3. *(Recommended for cross-instance rate limiting)* Add a free Upstash Redis database and set `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`.
4. After deployment, open **`https://viswakarma-green.vercel.app/#/health`** and run **Live Health Check** and **Test Guardrail (`POST /api/ask`)** to confirm `HTTP 200` responses.

### Run Locally
```bash
cp .env.example .env      # add OPENROUTER_API_KEY (or another provider)
python server.py          # opens http://127.0.0.1:8000
```
On Windows, you can also double-click **`Start Project S.bat`**.

### After Editing `data/` or `src/`
```bash
python scripts/bundle.py
python scripts/validate.py
python -m py_compile server.py scripts/bundle.py scripts/validate.py
```

---

## Security & Trust Notes

- **API protection**: `/api/ask` enforces a `2,000`-character question cap, `64 KB` payload cap, `max_tokens` output cap (`300` standard / `700` deep), student-only scope guardrails, same-host CORS by default, and per-IP rate limiting (`15 req/min/IP`, cross-instance via Upstash Redis REST when configured).
- **No payments, auth, or server DB**: Project S `v3.0` is free and anonymous; progress, bookmarks, chats, and local review leads live solely in browser `localStorage`.
- **Safe rendering**: All dynamic text is escaped before insertion, backtick code spans are protected during inline formatting, and external links are filtered via `safeExternalUrl()`.
- **Public source transparency**: Model rankings reflect a static verified snapshot (`2026-12-25`), and full papers, abstracts, and movie scripts are never hosted—only original educational summaries and official links.
