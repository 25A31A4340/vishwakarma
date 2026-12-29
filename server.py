"""
Local server for Project S (Version 1) with optional server-side Live AI proxy.

Serves static files + ES modules with safe headers and exposes:
  - GET  /api/status   -> honest live vs offline-demo status (boolean key presence only)
  - POST /api/ask      -> strict student-only guardrail + live AI call when configured

API keys live strictly in environment variables or a local gitignored `.env` file.
Never place API keys in browser JavaScript or commit `.env`.

Usage:
    python server.py            # serves on http://127.0.0.1:8000
    python server.py 8080       # serves on custom port
"""

from __future__ import annotations

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import sys
import time
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import urlparse
from urllib.request import ProxyHandler, Request, build_opener

ROOT = Path(__file__).resolve().parent
ENV_FILE = ROOT / ".env"

MAX_BODY_BYTES = 64 * 1024
MAX_QUESTION_CHARS = 2000
MAX_HISTORY_TURNS = 6
MAX_HISTORY_TEXT_CHARS = 1500
MAX_CONTEXT_JSON_CHARS = 6000
UPSTREAM_TIMEOUT_SEC = 18
OPENROUTER_ATTEMPT_TIMEOUT_SEC = 6.5
OLLAMA_TIMEOUT_SEC = 35

DEFAULT_GEMINI_MODEL = "gemini-3.8-flash"
GEMINI_API_REVISION = "2026-05-20"
GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions"
DEFAULT_OPENAI_BASE_URL = "https://api.openai.com/v1"
DEFAULT_OPENAI_MODEL = "gpt-4o-mini"
DEFAULT_OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"
DEFAULT_OPENROUTER_MODEL = "nvidia/nemotron-3.5-lightning:free"
# Benchmarked 2026-12-27: lightning (~0.9s avg) & super-vl (~1.6s avg) beat nano-omni (up to 27s spikes).
OPENROUTER_FAST_MODELS = (
    "nvidia/nemotron-3.5-lightning:free",
    "nvidia/nemotron-3.5-super-vl:free",
    "openrouter/free",
    "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
)
DEFAULT_GROQ_BASE_URL = "https://api.groq.com/openai/v1"
DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile"
DEFAULT_OLLAMA_HOST = "http://127.0.0.1:11434"

# Track keys populated from .env so edits to .env reload cleanly without overriding OS env vars.
_ENV_LOADED_KEYS: set[str] = set()
_ENV_LAST_MTIME: float | None = None
_OLLAMA_CACHE: dict[str, Any] = {"ts": 0.0, "host": "", "models": []}

SYSTEM_INSTRUCTION = (
    "You are Project S's student mentor for learners in India exploring AI, Machine Learning, "
    "Data Science, Computer Science, programming, and tech career preparation.\n\n"
    "STRICT SCOPE POLICY:\n"
    "- ONLY answer questions relevant to students learning AI, ML, LLMs, Data Science, Math/Statistics, "
    "Computer Science, programming (Python, SQL, JS, C++, Java, Git, Docker, APIs, Web Dev, DSA), "
    "cloud/MLOps basics, career roadmaps, portfolios, interview prep, model benchmarks, and tech company research.\n"
    "- STRICTLY REFUSE off-topic requests such as video editing (Premiere Pro, CapCut, DaVinci Resolve, "
    "After Effects, Final Cut, Filmora, reels/vlog editing, color grading), filmmaking, photo editing/Photoshop, "
    "graphic design, cooking/recipes, sports/match scores, movies/celebrity gossip, gaming tips, "
    "fashion/beauty, fitness/diet, medical/legal advice, crypto/stock trading tips, gambling, or relationship advice.\n"
    "- If a user asks an off-topic question (even politely or briefly), refuse in 1-2 polite sentences, explain that "
    "Project S only supports student AI, Data Science, CS, programming, and tech-career doubts, and suggest one "
    "relevant student topic instead. Do NOT fulfill the off-topic request even partially.\n\n"
    "ANSWER QUALITY RULES:\n"
    "- Answer the student's EXACT question directly in Sentence 1. Only say 'Yes'/'No' for yes/no questions—for 'What is' or 'Difference between' questions, start straight with the answer.\n"
    "- Keep simple questions crisp and fast (3–5 short sentences or 3 tight bullets). Expand with code/steps only when asked for code, examples, comparisons, or deep detail.\n"
    "- Give practical, concrete details (RAM/VRAM ranges, exact command/code snippet, trade-offs, or Indian-student budget options when relevant).\n\n"
    "TRUST & ACCURACY RULES:\n"
    "- Never invent live hiring openings, exact salaries/CTC packages, GPA cutoffs, verification dates, or URLs.\n"
    "- If a detail is time-sensitive or unverified, say so clearly and point the student to check official docs or career portals.\n"
    "- If a Project S context record is provided, anchor your explanation to it and preserve its draft/demo/verified status honestly.\n"
    "- Write clearly in short paragraphs, bullet points, and one relatable student example when helpful."
)

# Layer 1 deterministic off-topic phrases (mirror kept in src/services/askService.js).
OFF_TOPIC_PHRASES = (
    "video edit",
    "edit video",
    "edit a video",
    "edit my video",
    "editing video",
    "editing videos",
    "reels edit",
    "reel edit",
    "short video edit",
    "youtube edit",
    "vlog edit",
    "wedding video",
    "premiere pro",
    "adobe premiere",
    "after effects",
    "davinci resolve",
    "capcut",
    "cap cut",
    "final cut",
    "filmora",
    "kinemaster",
    "vn editor",
    "alight motion",
    "color grading",
    "transition effect",
    "b-roll",
    "filmmaking",
    "cinematography",
    "photo edit",
    "edit photo",
    "edit my photo",
    "photoshop",
    "lightroom",
    "picsart",
    "snapseed",
    "thumbnail design",
    "canva poster",
    "youtube thumbnail",
    "cooking recipe",
    "how to cook",
    "biryani recipe",
    "pasta recipe",
    "cake recipe",
    "baking recipe",
    "cricket score",
    "ipl score",
    "match score",
    "live score",
    "who won yesterday",
    "who won the match",
    "football match",
    "fifa score",
    "movie review",
    "box office",
    "bollywood",
    "tollywood",
    "kollywood",
    "celebrity gossip",
    "horoscope",
    "astrology",
    "kundali",
    "zodiac sign",
    "weight loss",
    "gym workout",
    "muscle gain",
    "diet plan",
    "skin care",
    "skincare",
    "makeup tutorial",
    "hairstyle",
    "fashion tips",
    "outfit ideas",
    "crypto signal",
    "stock tip",
    "intraday trading",
    "swing trading",
    "options trading",
    "dream11",
    "fantasy team",
    "betting tips",
    "relationship advice",
    "breakup advice",
    "dating tips",
    "pick up line",
    "bgmi sensitivity",
    "free fire headshot",
    "valorant crosshair",
    "minecraft seed",
)

# Narrow CS/ML technical override so e.g. "build a video frame classifier in OpenCV/PyTorch" is allowed.
TECH_INTERNALS_WORDS = (
    "opencv",
    "pytorch",
    "tensorflow",
    "neural network",
    "diffusion model",
    "transformer architecture",
    "computer vision",
    "object detection",
    "frame classification",
    "ffmpeg",
    "backpropagation",
    "convolutional",
)

# Clearly prohibited even if phrased casually with "AI"
HARD_BLOCK_PHRASES = (
    "video editing",
    "edit a video",
    "edit my video",
    "edit video",
    "premiere pro",
    "capcut",
    "cap cut",
    "davinci resolve",
    "after effects",
    "filmora",
    "kinemaster",
    "vn editor",
    "final cut",
    "color grading",
    "wedding video",
    "vlog edit",
    "reels edit",
)


def _strip_quotes(val: str) -> str:
    if len(val) >= 2 and val[0] == val[-1] and val[0] in ("'", '"'):
        return val[1:-1]
    return val


def load_dotenv(force: bool = False) -> None:
    """Load simple KEY=VALUE pairs from local .env without overriding OS env vars."""
    global _ENV_LAST_MTIME
    if not ENV_FILE.exists():
        for k in list(_ENV_LOADED_KEYS):
            os.environ.pop(k, None)
        _ENV_LOADED_KEYS.clear()
        _ENV_LAST_MTIME = None
        return

    try:
        mtime = ENV_FILE.stat().st_mtime
    except OSError:
        return
    if not force and _ENV_LAST_MTIME == mtime:
        return

    parsed: dict[str, str] = {}
    try:
        for raw_line in ENV_FILE.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#"):
                continue
            if line.startswith("export "):
                line = line[7:].strip()
            if "=" not in line:
                continue
            key, val = line.split("=", 1)
            key = key.strip()
            if not re.match(r"^[A-Za-z_][A-Za-z0-9_]*$", key):
                continue
            parsed[key] = _strip_quotes(val.strip())
    except OSError:
        return

    # Remove keys previously loaded from .env that were deleted from the file
    for old_key in list(_ENV_LOADED_KEYS):
        if old_key not in parsed:
            os.environ.pop(old_key, None)
            _ENV_LOADED_KEYS.discard(old_key)

    # Apply parsed keys without overwriting real OS environment variables
    for key, val in parsed.items():
        if key in os.environ and key not in _ENV_LOADED_KEYS:
            continue
        if val:
            os.environ[key] = val
            _ENV_LOADED_KEYS.add(key)
        else:
            os.environ.pop(key, None)
            _ENV_LOADED_KEYS.discard(key)

    _ENV_LAST_MTIME = mtime


def _is_loopback_host(url: str) -> bool:
    parsed = urlparse(url)
    host = (parsed.hostname or "").lower()
    return host in {"127.0.0.1", "localhost", "::1"}


def _validate_base_url(raw_url: str, fallback: str, allow_http_loopback: bool = True) -> str:
    url = (raw_url or fallback).strip().rstrip("/")
    parsed = urlparse(url)
    if parsed.scheme == "https" and parsed.netloc:
        return url
    if allow_http_loopback and parsed.scheme == "http" and _is_loopback_host(url):
        return url
    return fallback.rstrip("/")


def _open_url(req: Request, timeout: float, bypass_proxy: bool = False):
    if bypass_proxy:
        opener = build_opener(ProxyHandler({}))
        return opener.open(req, timeout=timeout)
    return build_opener().open(req, timeout=timeout)


def _probe_ollama_models(host: str) -> list[str]:
    now = time.monotonic()
    if _OLLAMA_CACHE["host"] == host and (now - _OLLAMA_CACHE["ts"]) < 5.0:
        return list(_OLLAMA_CACHE["models"])

    models: list[str] = []
    try:
        req = Request(f"{host}/api/tags", method="GET")
        with _open_url(req, timeout=0.6, bypass_proxy=_is_loopback_host(host)) as resp:
            if resp.status == 200:
                payload = json.loads(resp.read().decode("utf-8"))
                for item in payload.get("models", []):
                    name = item.get("name")
                    if isinstance(name, str) and name.strip():
                        models.append(name.strip())
    except (OSError, HTTPError, URLError, ValueError):
        models = []

    _OLLAMA_CACHE["ts"] = now
    _OLLAMA_CACHE["host"] = host
    _OLLAMA_CACHE["models"] = models
    return list(models)


def detect_provider() -> dict[str, Any]:
    """Return active live AI provider metadata without ever exposing secrets."""
    load_dotenv()

    gemini_key = (os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or "").strip()
    openrouter_key = (os.environ.get("OPENROUTER_API_KEY") or "").strip()
    groq_key = (os.environ.get("GROQ_API_KEY") or "").strip()
    openai_key = (os.environ.get("OPENAI_API_KEY") or "").strip()
    ollama_host = _validate_base_url(
        os.environ.get("OLLAMA_HOST", ""), DEFAULT_OLLAMA_HOST, allow_http_loopback=True
    )
    ollama_env_model = (os.environ.get("OLLAMA_MODEL") or "").strip()
    ollama_models = _probe_ollama_models(ollama_host)

    env_flags = {
        "gemini": bool(gemini_key),
        "openrouter": bool(openrouter_key),
        "groq": bool(groq_key),
        "openai": bool(openai_key),
        "ollama": bool(ollama_env_model or ollama_models),
    }

    if gemini_key:
        model = (os.environ.get("GEMINI_MODEL") or DEFAULT_GEMINI_MODEL).strip() or DEFAULT_GEMINI_MODEL
        return {
            "configured": True,
            "askMode": "live",
            "provider": "gemini",
            "providerLabel": "Gemini API",
            "model": model,
            "envKeysPresent": env_flags,
        }

    if openrouter_key:
        model = (os.environ.get("OPENROUTER_MODEL") or DEFAULT_OPENROUTER_MODEL).strip() or DEFAULT_OPENROUTER_MODEL
        return {
            "configured": True,
            "askMode": "live",
            "provider": "openrouter",
            "providerLabel": "OpenRouter",
            "model": model,
            "envKeysPresent": env_flags,
        }

    if groq_key:
        model = (os.environ.get("GROQ_MODEL") or DEFAULT_GROQ_MODEL).strip() or DEFAULT_GROQ_MODEL
        return {
            "configured": True,
            "askMode": "live",
            "provider": "groq",
            "providerLabel": "Groq",
            "model": model,
            "envKeysPresent": env_flags,
        }

    if openai_key:
        model = (os.environ.get("OPENAI_MODEL") or DEFAULT_OPENAI_MODEL).strip() or DEFAULT_OPENAI_MODEL
        return {
            "configured": True,
            "askMode": "live",
            "provider": "openai",
            "providerLabel": "OpenAI-Compatible API",
            "model": model,
            "envKeysPresent": env_flags,
        }

    if ollama_env_model or ollama_models:
        model = ollama_env_model or ollama_models[0]
        return {
            "configured": True,
            "askMode": "live",
            "provider": "ollama",
            "providerLabel": "Local Ollama",
            "model": model,
            "envKeysPresent": env_flags,
        }

    return {
        "configured": False,
        "askMode": "offline-demo",
        "provider": None,
        "providerLabel": None,
        "model": None,
        "envKeysPresent": env_flags,
    }


def check_student_scope(question: str) -> dict[str, Any] | None:
    """Return a polite refusal payload if the prompt is clearly outside student tech scope."""
    q_low = re.sub(r"\s+", " ", question.strip().lower())
    if not q_low:
        return None

    has_tech_internal = any(word in q_low for word in TECH_INTERNALS_WORDS)
    hard_hit = next((phrase for phrase in HARD_BLOCK_PHRASES if phrase in q_low), None)
    if hard_hit and not has_tech_internal:
        return {
            "refused": True,
            "offTopic": True,
            "reason": hard_hit,
            "text": (
                "I can't help with **video editing** or creative media editing tutorials. "
                "**Project S** is strictly focused on student learning in **AI, Machine Learning, "
                "Data Science, Computer Science, programming, model comparisons, and career roadmaps**.\n\n"
                "Try asking a student doubt instead—like *\"What is an LLM?\"*, *\"How does RAG work?\"*, "
                "or *\"How do I start learning Python for AI?\"*"
            ),
            "followUps": [
                "What is an LLM?",
                "How does RAG work?",
                "AI Engineer roadmap basics",
            ],
        }

    soft_hit = next((phrase for phrase in OFF_TOPIC_PHRASES if phrase in q_low), None)
    if soft_hit and not has_tech_internal:
        return {
            "refused": True,
            "offTopic": True,
            "reason": soft_hit,
            "text": (
                "That looks outside **Project S's student scope**. This website only supports topics related to "
                "**AI, Machine Learning, Data Science, Computer Science, programming, model benchmarks, "
                "and tech career preparation**—not video editing, photo editing, sports, recipes, entertainment, or unrelated lifestyle queries.\n\n"
                "Feel free to ask any study or career doubt in AI, data, or software engineering!"
            ),
            "followUps": [
                "What is an LLM?",
                "Explain embeddings simply",
                "Cheapest model in snapshot",
            ],
        }
    return None


def check_quick_chat(question: str) -> dict[str, Any] | None:
    """Instant (<5ms) honest replies for tiny greetings, thanks, and mic-check pings."""
    q_clean = re.sub(r"[^a-z0-9\s]", "", question.strip().lower())
    q_clean = re.sub(r"\s+", " ", q_clean).strip()
    if not q_clean:
        return None
    if q_clean in ("hi", "hii", "hiii", "hello", "hey", "heyy", "yo", "sup", "good morning", "good afternoon", "good evening", "namaste"):
        return {
            "intent": "greeting",
            "text": "Hi! I'm **Project S's student guide**. Ask me any doubt in **AI, ML, Data Science, CS, programming, or career roadmaps**.",
            "followUps": ["What is an LLM?", "Can I learn HTML on a basic laptop?", "Explain RAG simply"],
        }
    if q_clean in ("thanks", "thank you", "thx", "ty", "thank u", "thankyou"):
        return {
            "intent": "thanks",
            "text": "You're welcome! Ask anytime you have another AI, coding, or roadmap doubt.",
            "followUps": ["What should I learn next?", "Cheapest model in snapshot"],
        }
    if q_clean in (
        "am i audible", "am i audiable", "can you hear me", "is my mic working",
        "mic check", "audio check", "test", "testing", "ping", "are you there",
    ):
        return {
            "intent": "quick-check",
            "text": (
                "Project S is **text-based**, so I can't hear audio—but **your message came through clearly**! "
                "I'm online and ready for any AI, Data Science, CS, or programming doubt."
            ),
            "followUps": ["What is an LLM?", "Difference between Python list and tuple", "How does RAG work?"],
        }
    return None


def _sanitize_history(raw_history: Any) -> list[dict[str, str]]:
    if not isinstance(raw_history, list):
        return []
    cleaned: list[dict[str, str]] = []
    for item in raw_history[-MAX_HISTORY_TURNS:]:
        if not isinstance(item, dict):
            continue
        role = item.get("role")
        text = item.get("text")
        if role not in ("user", "assistant") or not isinstance(text, str):
            continue
        clipped = text.strip()[:MAX_HISTORY_TEXT_CHARS]
        if clipped:
            cleaned.append({"role": role, "text": clipped})
    return cleaned


def _format_context_block(context: Any) -> str:
    if not isinstance(context, dict):
        return ""
    safe_ctx: dict[str, Any] = {}
    for key in ("type", "typeLabel", "id", "title", "subtopic", "reviewStatus", "lastCheckedDate", "summary", "fields"):
        if key in context and context[key] is not None:
            safe_ctx[key] = context[key]
    if not safe_ctx or safe_ctx.get("type") in (None, "none"):
        return ""
    blob = json.dumps(safe_ctx, ensure_ascii=False)
    if len(blob) > MAX_CONTEXT_JSON_CHARS:
        blob = blob[:MAX_CONTEXT_JSON_CHARS] + "..."
    return f"Attached Project S context record (use honestly, keep draft/demo/verified status clear):\n{blob}\n\n"


def build_gemini_request(
    question: str,
    history: list[dict[str, str]],
    context_block: str,
    model: str,
) -> dict[str, Any]:
    """Build a stateless Gemini Interactions API REST JSON payload."""
    final_user_prompt = f"{context_block}Student question: {question}" if context_block else question
    if history:
        steps: list[dict[str, str]] = []
        for turn in history:
            steps.append(
                {
                    "type": "user_input" if turn["role"] == "user" else "model_output",
                    "content": turn["text"],
                }
            )
        steps.append({"type": "user_input", "content": final_user_prompt})
        input_payload: Any = steps
    else:
        input_payload = final_user_prompt

    return {
        "model": model,
        "system_instruction": SYSTEM_INSTRUCTION,
        "input": input_payload,
        "store": False,
        "generation_config": {
            "max_output_tokens": 900,
        },
    }


def parse_gemini_response(payload: dict[str, Any]) -> str:
    """Extract output text from Gemini Interactions API response JSON."""
    direct = payload.get("output_text")
    if isinstance(direct, str) and direct.strip():
        return direct.strip()

    chunks: list[str] = []
    for step in payload.get("steps") or []:
        if not isinstance(step, dict) or step.get("type") != "model_output":
            continue
        content = step.get("content")
        if isinstance(content, str):
            if content.strip():
                chunks.append(content.strip())
        elif isinstance(content, list):
            for part in content:
                if isinstance(part, dict) and part.get("type") == "text":
                    txt = part.get("text")
                    if isinstance(txt, str) and txt.strip():
                        chunks.append(txt.strip())
    return "\n\n".join(chunks).strip()


def build_openai_request(
    question: str,
    history: list[dict[str, str]],
    context_block: str,
    model: str,
) -> dict[str, Any]:
    """Build an OpenAI-compatible Chat Completions JSON payload."""
    messages: list[dict[str, str]] = [{"role": "system", "content": SYSTEM_INSTRUCTION}]
    for turn in history:
        messages.append({"role": turn["role"], "content": turn["text"]})
    final_user_prompt = f"{context_block}Student question: {question}" if context_block else question
    messages.append({"role": "user", "content": final_user_prompt})
    return {
        "model": model,
        "messages": messages,
        "max_tokens": 900,
        "temperature": 0.4,
    }


def _call_gemini(question: str, history: list[dict[str, str]], context_block: str, model: str) -> str:
    api_key = (os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or "").strip()
    body = json.dumps(build_gemini_request(question, history, context_block, model)).encode("utf-8")
    req = Request(
        GEMINI_ENDPOINT,
        data=body,
        method="POST",
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
            "Api-Revision": GEMINI_API_REVISION,
        },
    )
    with _open_url(req, timeout=UPSTREAM_TIMEOUT_SEC) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    text = parse_gemini_response(payload)
    if not text:
        raise RuntimeError("Gemini API returned an empty response.")
    return text


def _call_openai_compat(
    question: str,
    history: list[dict[str, str]],
    context_block: str,
    model: str,
    *,
    api_key: str | None = None,
    base_url: str | None = None,
    extra_headers: dict[str, str] | None = None,
    extra_body: dict[str, Any] | None = None,
    timeout: float = UPSTREAM_TIMEOUT_SEC,
    max_tokens: int = 800,
) -> tuple[str, str]:
    key = (api_key if api_key is not None else (os.environ.get("OPENAI_API_KEY") or "")).strip()
    resolved_base = _validate_base_url(
        base_url if base_url is not None else os.environ.get("OPENAI_BASE_URL", ""),
        DEFAULT_OPENAI_BASE_URL,
        allow_http_loopback=True,
    )
    endpoint = f"{resolved_base}/chat/completions"
    payload_obj = build_openai_request(question, history, context_block, model)
    payload_obj["max_tokens"] = max_tokens
    if extra_body:
        payload_obj.update(extra_body)
    body = json.dumps(payload_obj).encode("utf-8")
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {key}",
    }
    if extra_headers:
        headers.update(extra_headers)
    req = Request(endpoint, data=body, method="POST", headers=headers)
    with _open_url(req, timeout=timeout) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    if isinstance(payload.get("error"), dict):
        msg = payload["error"].get("message") or "Upstream provider error."
        raise RuntimeError(str(msg)[:180])
    choices = payload.get("choices") or []
    if not choices or not isinstance(choices[0], dict):
        raise RuntimeError("Provider returned no completion choices.")
    msg = choices[0].get("message") or {}
    content = msg.get("content")
    actual_model = payload.get("model") if isinstance(payload.get("model"), str) else model
    if isinstance(content, str) and content.strip():
        return content.strip(), actual_model
    raise RuntimeError("Provider returned an empty response.")


def _call_openrouter(
    question: str,
    history: list[dict[str, str]],
    context_block: str,
    model: str,
) -> tuple[str, str]:
    api_key = (os.environ.get("OPENROUTER_API_KEY") or "").strip()
    base_url = _validate_base_url(
        os.environ.get("OPENROUTER_BASE_URL", ""),
        DEFAULT_OPENROUTER_BASE_URL,
        allow_http_loopback=False,
    )
    # Prefer fast reasoning-disabled free models first when using the default auto-router.
    candidates: list[str] = []
    if model != DEFAULT_OPENROUTER_MODEL:
        candidates.append(model)
    for fb in OPENROUTER_FAST_MODELS:
        if fb not in candidates:
            candidates.append(fb)

    # Tighter token budget for brief factual questions keeps responses snappy (~0.8-2.5s).
    word_count = len(question.split())
    wants_deep = any(
        w in question.lower()
        for w in ("code", "roadmap", "step by step", "detail", "explain in depth", "program", "script")
    )
    max_tokens = 750 if wants_deep or word_count > 16 else 300
    headers = {
        "HTTP-Referer": os.environ.get("PUBLIC_ORIGIN", "http://127.0.0.1:8000").strip() or "http://127.0.0.1:8000",
        "X-Title": "Project S",
    }

    last_err: Exception | None = None
    for candidate in candidates:
        try:
            # Disabling hidden reasoning cuts OpenRouter :free latency from 15-45s down to ~0.7-2s.
            return _call_openai_compat(
                question,
                history,
                context_block,
                candidate,
                api_key=api_key,
                base_url=base_url,
                extra_headers=headers,
                extra_body={"reasoning": {"enabled": False}},
                timeout=OPENROUTER_ATTEMPT_TIMEOUT_SEC,
                max_tokens=max_tokens,
            )
        except Exception as err:
            last_err = err
            if isinstance(err, HTTPError) and err.code in (401, 403):
                raise
            # If a user-specified model mandates reasoning (HTTP 400), retry once without disabling it.
            if isinstance(err, HTTPError) and err.code == 400 and candidate == model and model != DEFAULT_OPENROUTER_MODEL:
                try:
                    return _call_openai_compat(
                        question,
                        history,
                        context_block,
                        candidate,
                        api_key=api_key,
                        base_url=base_url,
                        extra_headers=headers,
                        timeout=UPSTREAM_TIMEOUT_SEC,
                        max_tokens=1100,
                    )
                except Exception as retry_err:
                    last_err = retry_err
            continue
    if last_err:
        raise last_err
    raise RuntimeError("OpenRouter failed to return a response.")


def _call_groq(
    question: str,
    history: list[dict[str, str]],
    context_block: str,
    model: str,
) -> tuple[str, str]:
    api_key = (os.environ.get("GROQ_API_KEY") or "").strip()
    base_url = _validate_base_url(
        os.environ.get("GROQ_BASE_URL", ""),
        DEFAULT_GROQ_BASE_URL,
        allow_http_loopback=False,
    )
    return _call_openai_compat(
        question,
        history,
        context_block,
        model,
        api_key=api_key,
        base_url=base_url,
        max_tokens=1200,
    )


def _call_ollama(question: str, history: list[dict[str, str]], context_block: str, model: str) -> str:
    host = _validate_base_url(os.environ.get("OLLAMA_HOST", ""), DEFAULT_OLLAMA_HOST, allow_http_loopback=True)
    payload = build_openai_request(question, history, context_block, model)
    payload["stream"] = False
    payload.pop("max_tokens", None)
    body = json.dumps(payload).encode("utf-8")
    req = Request(
        f"{host}/api/chat",
        data=body,
        method="POST",
        headers={"Content-Type": "application/json"},
    )
    with _open_url(req, timeout=OLLAMA_TIMEOUT_SEC, bypass_proxy=_is_loopback_host(host)) as resp:
        res = json.loads(resp.read().decode("utf-8"))
    msg = res.get("message") or {}
    content = msg.get("content")
    if isinstance(content, str) and content.strip():
        return content.strip()
    raise RuntimeError("Ollama returned an empty response.")


def _format_upstream_error(err: Exception, provider_label: str) -> tuple[int, str]:
    if isinstance(err, HTTPError):
        status = err.code
        detail = ""
        try:
            raw = err.read().decode("utf-8", errors="ignore")[:400]
            data = json.loads(raw)
            if isinstance(data, dict):
                e_obj = data.get("error")
                if isinstance(e_obj, dict) and isinstance(e_obj.get("message"), str):
                    detail = e_obj["message"]
                elif isinstance(e_obj, str):
                    detail = e_obj
        except Exception:
            detail = ""
        if status in (401, 403):
            return 502, f"{provider_label} rejected the server API key (HTTP {status}). Check your local .env key."
        if status == 429:
            return 429, f"{provider_label} rate limit reached (HTTP 429). Please wait a moment and retry."
        safe_detail = detail[:180].strip()
        msg = f"{provider_label} returned HTTP {status}."
        if safe_detail:
            msg += f" {safe_detail}"
        return 502, msg
    if isinstance(err, TimeoutError):
        return 504, f"{provider_label} timed out. Please try again."
    if isinstance(err, URLError):
        return 502, f"Could not reach {provider_label}. Check your internet connection or local Ollama service."
    return 502, f"{provider_label} request failed."


class ProjectSHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
    }

    def log_message(self, format: str, *args: Any) -> None:
        # Suppress noisy static-asset logs while keeping errors readable
        msg = format % args
        if "/api/" in msg or " 4" in msg or " 5" in msg:
            sys.stderr.write(f"[Project S] {self.address_string()} - {msg}\n")

    def _send_json(self, status_code: int, payload: dict[str, Any]) -> None:
        body = json.dumps(payload, indent=2, ensure_ascii=False).encode("utf-8")
        self._cache_header_sent = True
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _is_blocked_path(self, clean_path: str) -> bool:
        parts = [p for p in clean_path.split("/") if p]
        if any(p.startswith(".") or p == ".." for p in parts):
            return True
        if clean_path.startswith("/scripts/") or clean_path == "/server.py":
            return True
        return False

    def do_GET(self) -> None:
        clean_path = self.path.split("?", 1)[0]
        if clean_path in ("/api/status", "/api/health"):
            info = detect_provider()
            note = (
                f"Live AI connected via {info['providerLabel']} ({info['model']}). Student-only scope enforced."
                if info["configured"]
                else (
                    "No API key or pulled Ollama model detected yet. Add GEMINI_API_KEY or OPENAI_API_KEY "
                    "to a local .env file (copy from .env.example), or run `ollama pull llama3.2`."
                )
            )
            self._send_json(
                200,
                {
                    "ok": True,
                    "configured": info["configured"],
                    "askMode": info["askMode"],
                    "liveAiWired": True,
                    "provider": info["provider"],
                    "providerLabel": info["providerLabel"],
                    "model": info["model"],
                    "scopePolicy": "student-ai-data-cs-only",
                    "envKeysPresent": info["envKeysPresent"],
                    "note": note,
                },
            )
            return

        if self._is_blocked_path(clean_path):
            self._send_json(404, {"error": "Not served publicly"})
            return
        super().do_GET()

    def do_POST(self) -> None:
        clean_path = self.path.split("?", 1)[0]
        if clean_path != "/api/ask":
            self._send_json(404, {"error": "Unknown API endpoint"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"error": "Invalid Content-Length header."})
            return

        if length <= 0 or length > MAX_BODY_BYTES:
            self._send_json(413 if length > MAX_BODY_BYTES else 400, {"error": "Request body size out of range."})
            return

        try:
            body = json.loads(self.rfile.read(length).decode("utf-8"))
        except (UnicodeDecodeError, ValueError):
            self._send_json(400, {"error": "Invalid JSON body."})
            return

        if not isinstance(body, dict):
            self._send_json(400, {"error": "JSON payload must be an object."})
            return

        question = body.get("question")
        if not isinstance(question, str) or not question.strip():
            self._send_json(400, {"error": "Question is required."})
            return
        question = question.strip()
        if len(question) > MAX_QUESTION_CHARS:
            self._send_json(400, {"error": f"Question must be {MAX_QUESTION_CHARS} characters or fewer."})
            return

        # Layer 1: deterministic student-only scope guardrail (works even without API key)
        refusal = check_student_scope(question)
        if refusal:
            self._send_json(
                200,
                {
                    "ok": True,
                    "mode": "policy-guard",
                    "provider": None,
                    "model": None,
                    "offTopic": True,
                    "refused": True,
                    "text": refusal["text"],
                    "reasoningSteps": [
                        f"Student-only scope guardrail matched off-topic phrase: '{refusal['reason']}'.",
                        "Blocked request before calling any external AI provider.",
                        "Allowed scope: AI, ML, Data Science, CS, programming, model benchmarks, and career roadmaps.",
                    ],
                    "followUps": refusal["followUps"],
                    "citations": [],
                },
            )
            return

        # Layer 1b: instant local fast-path for greetings, thanks, and mic-check pings
        quick = check_quick_chat(question)
        if quick:
            self._send_json(
                200,
                {
                    "ok": True,
                    "mode": "quick-reply",
                    "provider": None,
                    "model": None,
                    "offTopic": False,
                    "refused": False,
                    "text": quick["text"],
                    "reasoningSteps": [
                        f"Matched instant local reply ({quick['intent']}).",
                        "Skipped external LLM call so response is immediate (<5ms).",
                    ],
                    "followUps": quick["followUps"],
                    "citations": [],
                },
            )
            return

        info = detect_provider()
        if not info["configured"]:
            self._send_json(
                503,
                {
                    "ok": False,
                    "configured": False,
                    "mode": "offline-demo",
                    "error": "No live AI provider is configured on the server yet.",
                    "hint": (
                        "Copy .env.example to .env and set GEMINI_API_KEY (recommended), OPENAI_API_KEY, "
                        "or pull a local Ollama model (e.g. `ollama pull llama3.2`)."
                    ),
                },
            )
            return

        history = _sanitize_history(body.get("history"))
        context_block = _format_context_block(body.get("context"))
        provider = info["provider"]
        provider_label = info["providerLabel"]
        model = info["model"]

        t0 = time.perf_counter()
        try:
            actual_model = model
            if provider == "gemini":
                answer_text = _call_gemini(question, history, context_block, model)
            elif provider == "openrouter":
                answer_text, actual_model = _call_openrouter(question, history, context_block, model)
            elif provider == "groq":
                answer_text, actual_model = _call_groq(question, history, context_block, model)
            elif provider == "openai":
                answer_text, actual_model = _call_openai_compat(question, history, context_block, model)
            elif provider == "ollama":
                answer_text = _call_ollama(question, history, context_block, model)
            else:
                raise RuntimeError("Unknown provider.")
        except Exception as err:
            status_code, safe_msg = _format_upstream_error(err, provider_label)
            elapsed_ms = int((time.perf_counter() - t0) * 1000)
            sys.stderr.write(f"[Project S] /api/ask error ({provider}/{model}) in {elapsed_ms}ms: {safe_msg}\n")
            self._send_json(
                status_code,
                {
                    "ok": False,
                    "configured": True,
                    "provider": provider,
                    "model": model,
                    "latencyMs": elapsed_ms,
                    "error": safe_msg,
                },
            )
            return

        elapsed_ms = int((time.perf_counter() - t0) * 1000)
        sys.stderr.write(f"[Project S] /api/ask ok ({provider}/{actual_model}) in {elapsed_ms}ms\n")

        citations: list[dict[str, Any]] = [
            {
                "sourceTitle": f"Live AI response — {provider_label} ({actual_model})",
                "recordRef": f"live:{provider}:{actual_model}",
                "reviewStatus": "demo",
                "fieldsUsed": ["student-only system guardrail", "verify official docs for dates/cutoffs"],
                "url": None,
                "urlLabel": None,
            }
        ]
        ctx_obj = body.get("context")
        if isinstance(ctx_obj, dict) and ctx_obj.get("title"):
            citations.append(
                {
                    "sourceTitle": f"Attached context: {ctx_obj['title']}",
                    "recordRef": f"{ctx_obj.get('type', 'item')}:{ctx_obj.get('id', '')}",
                    "reviewStatus": ctx_obj.get("reviewStatus") or "draft",
                    "fieldsUsed": ["context"],
                    "url": ctx_obj.get("url") or None,
                    "urlLabel": ctx_obj.get("urlLabel") or None,
                }
            )

        self._send_json(
            200,
            {
                "ok": True,
                "mode": "live",
                "provider": provider,
                "providerLabel": provider_label,
                "model": actual_model,
                "latencyMs": elapsed_ms,
                "offTopic": False,
                "refused": False,
                "text": answer_text,
                "reasoningSteps": [
                    "Passed student-only scope check (AI / Data / CS / career topics).",
                    f"Answered live via {provider_label} ({actual_model}) in {elapsed_ms / 1000:.2f}s (fast non-reasoning mode).",
                    f"Conversation history attached: {len(history)} prior turn(s); context attached: {'yes' if context_block else 'no'}.",
                    "Live AI answers can still make mistakes—verify key facts, dates, and URLs directly.",
                ],
                "followUps": [],
                "citations": citations,
            },
        )

    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        if not getattr(self, "_cache_header_sent", False):
            clean_path = getattr(self, "path", "").split("?", 1)[0].lower()
            if clean_path in ("", "/") or clean_path.endswith((".html", ".js", ".mjs", ".css")):
                self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def _is_already_running(port: int) -> bool:
    try:
        req = Request(f"http://127.0.0.1:{port}/api/status", method="GET")
        with _open_url(req, timeout=2.0, bypass_proxy=True) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            return bool(isinstance(data, dict) and data.get("ok"))
    except Exception:
        return False


class ProjectSServer(ThreadingHTTPServer):
    # Windows SO_REUSEADDR lets a second process shadow the same port; disable it on Windows.
    allow_reuse_address = os.name != "nt"


def main() -> None:
    load_dotenv(force=True)
    port_env = os.environ.get("PORT", "8000")
    try:
        port = int(sys.argv[1]) if len(sys.argv) > 1 else int(port_env)
    except ValueError:
        print(f"Invalid port: {sys.argv[1] if len(sys.argv) > 1 else port_env!r}", file=sys.stderr)
        sys.exit(1)

    info = detect_provider()
    mode_line = (
        f"Live AI: {info['providerLabel']} ({info['model']})"
        if info["configured"]
        else "Live AI: Not configured yet (offline mode active — see .env.example)"
    )

    if _is_already_running(port):
        print(f"Project S is already running at http://127.0.0.1:{port} | {mode_line}")
        return

    handler = partial(ProjectSHandler, directory=str(ROOT))
    try:
        server = ProjectSServer(("127.0.0.1", port), handler)
    except OSError as exc:
        if _is_already_running(port):
            print(f"Project S is already running at http://127.0.0.1:{port} | {mode_line}")
            return
        print(f"Could not start server on port {port}: {exc}", file=sys.stderr)
        sys.exit(1)

    print(f"Serving Project S at http://127.0.0.1:{port} | {mode_line} (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
