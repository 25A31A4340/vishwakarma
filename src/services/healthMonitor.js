import { SITE_CONFIG } from "../../data/siteConfig.js";

/**
 * Lightweight client-side API Health & Latency telemetry collector.
 * Persists only the last 25 request metadata rows in localStorage.
 * NEVER stores API keys, secrets, auth headers, or user question text.
 */
const HEALTH_LOG_KEY = `${SITE_CONFIG.storagePrefix}health_log`;
const MAX_EVENTS = 25;

function readEvents() {
  try {
    const raw = window.localStorage?.getItem(HEALTH_LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_EVENTS) : [];
  } catch {
    return [];
  }
}

function writeEvents(list) {
  try {
    window.localStorage?.setItem(HEALTH_LOG_KEY, JSON.stringify(list.slice(0, MAX_EVENTS)));
  } catch {
    // Ignore storage errors (private mode / quota)
  }
}

export function recordHealthEvent({
  endpoint = "/api/status",
  method = "GET",
  ok = false,
  status = 0,
  latencyMs = 0,
  serverLatencyMs = null,
  provider = null,
  model = null,
  hosted = null,
  error = "",
} = {}) {
  const safeErr = String(error || "").replace(/(sk-|AIza|gh[pousr]_)[A-Za-z0-9\-_]{8,}/g, "[REDACTED]").slice(0, 180);
  const entry = {
    timestamp: new Date().toISOString(),
    endpoint: String(endpoint).slice(0, 64),
    method: String(method).toUpperCase().slice(0, 8),
    ok: Boolean(ok),
    status: Number.isFinite(Number(status)) ? Number(status) : 0,
    latencyMs: Math.max(0, Math.round(Number(latencyMs) || 0)),
    serverLatencyMs:
      serverLatencyMs !== null && Number.isFinite(Number(serverLatencyMs))
        ? Math.max(0, Math.round(Number(serverLatencyMs)))
        : null,
    provider: provider ? String(provider).slice(0, 40) : null,
    model: model ? String(model).slice(0, 80) : null,
    hosted: hosted ? String(hosted).slice(0, 32) : null,
    error: safeErr,
  };
  const next = [entry, ...readEvents()].slice(0, MAX_EVENTS);
  writeEvents(next);
  return entry;
}

export function getHealthSnapshot() {
  const events = readEvents();
  const okEvents = events.filter((e) => e.ok);
  const failedEvents = events.filter((e) => !e.ok);
  const avgLatencyMs =
    okEvents.length > 0
      ? Math.round(okEvents.reduce((sum, e) => sum + (e.latencyMs || 0), 0) / okEvents.length)
      : null;

  return {
    events,
    totalRequests: events.length,
    okCount: okEvents.length,
    failedCount: failedEvents.length,
    avgLatencyMs,
    lastEvent: events[0] || null,
    lastSuccess: okEvents[0] || null,
    lastFailure: failedEvents[0] || null,
  };
}

export function clearHealthLog() {
  try {
    window.localStorage?.removeItem(HEALTH_LOG_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function inspectLocalStorageHealth() {
  try {
    const probeKey = `${SITE_CONFIG.storagePrefix}health_probe`;
    window.localStorage.setItem(probeKey, "1");
    window.localStorage.removeItem(probeKey);
    let totalBytes = 0;
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i) || "";
      const v = window.localStorage.getItem(k) || "";
      totalBytes += (k.length + v.length) * 2;
    }
    return {
      ok: true,
      keysCount: window.localStorage.length,
      usedKb: Number((totalBytes / 1024).toFixed(1)),
    };
  } catch (err) {
    return {
      ok: false,
      keysCount: 0,
      usedKb: 0,
      error: err?.message || "localStorage unavailable",
    };
  }
}
