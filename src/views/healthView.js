import { SITE_CONFIG } from "../../data/siteConfig.js";
import { getApiBaseUrl, getAskStatus, initAskStatus } from "../services/askService.js";
import {
  clearHealthLog,
  getHealthSnapshot,
  inspectLocalStorageHealth,
  recordHealthEvent,
} from "../services/healthMonitor.js";
import { ICONS, escapeHtml } from "../utils/dom.js";
import { renderPublicVerifyNote } from "../utils/trust.js";

function formatRelative(iso) {
  if (!iso) return "Never";
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return iso;
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 5) return "Just now";
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return new Date(ts).toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

function getAvailabilityBadge(st, lastEvent) {
  if (st.checking) return { label: "Checking…", cls: "badge-neutral" };
  if (st.liveActive) return { label: "Online (Live AI Ready)", cls: "badge-verified" };
  if (st.configured && st.userPref === "offline") return { label: "Paused by User (Server Ready)", cls: "badge-demo" };
  if (st.source === "file") return { label: "Local File Mode (No API)", cls: "badge-draft" };
  if (lastEvent && lastEvent.status === 404) return { label: "Unavailable (HTTP 404)", cls: "badge-draft" };
  if (st.source === "static-no-backend") return { label: "API Missing / 404 on Host", cls: "badge-draft" };
  if (st.source === "unreachable") return { label: "Unreachable", cls: "badge-draft" };
  return { label: "API Up • Key Not Set", cls: "badge-draft" };
}

/**
 * API Health & Payment Monitoring Dashboard (#/health).
 * Strictly honest: live-probes `/api/status` & optional guardrail check on `/api/ask`,
 * reads browser-local request telemetry (zero secrets/prompts stored), and accurately
 * reflects that no payment gateway, auth, or server database is configured in v3.0.
 */
export function renderHealthView(container, { showToast = null } = {}) {
  let probing = false;
  let guardrailNote = "";

  const draw = () => {
    const st = getAskStatus();
    const snap = getHealthSnapshot();
    const storage = inspectLocalStorageHealth();
    const badge = getAvailabilityBadge(st, snap.lastEvent);
    const apiBase = getApiBaseUrl();
    const failures = snap.events.filter((e) => !e.ok);

    container.innerHTML = `
      <div class="v2-wrap" style="max-width:980px;">
        <div class="page-header">
          <div class="page-header-copy">
            <p class="eyebrow">Operations &amp; Transparency • ${escapeHtml(SITE_CONFIG.version)}</p>
            <h1>API Health &amp; Payment Monitoring</h1>
            <p class="page-subtitle">
              Real-time probe status, response latency, failed request details, and honest integration state for APIs, client storage, auth, and payments.
            </p>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="health-ping-btn" ${probing ? "disabled" : ""}>
              ${probing ? "Checking…" : "Run Live Health Check"}
            </button>
            <button type="button" class="btn btn-sm" id="health-guard-btn" ${probing ? "disabled" : ""}>
              Test Guardrail (POST /api/ask)
            </button>
            <button type="button" class="btn btn-sm" id="health-clear-btn">Clear Log</button>
          </div>
        </div>

        <div class="callout callout-info" style="margin-bottom:1.15rem;">
          ${ICONS.info}
          <div>
            <strong>Session-scoped monitoring • Zero secrets stored</strong>
            <p>
              Metrics below come from live browser probes to <code>${escapeHtml(apiBase ? `${apiBase}/api/status` : "/api/status")}</code> (last 25 requests in <code>localStorage</code>). Prompt text, API keys, and headers are never recorded.
            </p>
          </div>
        </div>

        ${
          guardrailNote
            ? `<div class="callout callout-info" role="status" style="margin-bottom:1.15rem;"><div><strong>Guardrail test result:</strong> ${escapeHtml(guardrailNote)}</div></div>`
            : ""
        }

        <div class="grid-4" style="margin-bottom:1.25rem;">
          <section class="card">
            <span class="small muted">API Availability</span>
            <div style="margin:0.4rem 0 0.25rem;"><span class="badge ${badge.cls}">${escapeHtml(badge.label)}</span></div>
            <div class="small muted">
              ${st.providerLabel ? `${escapeHtml(st.providerLabel)} • ${escapeHtml(st.model || "")}` : "No live provider active"}
            </div>
          </section>

          <section class="card">
            <span class="small muted">Response Time</span>
            <div style="font-size:1.4rem; font-weight:700; margin:0.2rem 0 0.1rem;">
              ${snap.lastEvent ? `${snap.lastEvent.latencyMs} ms` : "—"}
            </div>
            <div class="small muted">
              Avg OK: ${snap.avgLatencyMs !== null ? `${snap.avgLatencyMs} ms` : "—"} • ${snap.okCount}/${snap.totalRequests} OK
            </div>
          </section>

          <section class="card">
            <span class="small muted">Last Successful API Request</span>
            <div style="font-size:1.05rem; font-weight:700; margin:0.28rem 0 0.12rem;">
              ${snap.lastSuccess ? escapeHtml(formatRelative(snap.lastSuccess.timestamp)) : "None yet"}
            </div>
            <div class="small muted mono" style="font-size:0.72rem; word-break:break-word;">
              ${snap.lastSuccess ? `${escapeHtml(snap.lastSuccess.endpoint)} • HTTP ${snap.lastSuccess.status}` : "Run a health check above"}
            </div>
          </section>

          <section class="card">
            <span class="small muted">Client Storage (No DB)</span>
            <div style="margin:0.4rem 0 0.2rem;">
              <span class="badge ${storage.ok ? "badge-verified" : "badge-draft"}">${storage.ok ? "localStorage OK" : "Unavailable"}</span>
            </div>
            <div class="small muted">
              ${storage.ok ? `${storage.usedKb} KB used • ${storage.keysCount} keys` : escapeHtml(storage.error || "Storage blocked")}
            </div>
          </section>
        </div>

        <section class="card" style="margin-bottom:1.25rem;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem;">
            <h2 style="margin:0; font-size:1.08rem;">Payment Gateway Monitoring</h2>
            <span class="badge badge-neutral">Not Configured — Free v3.0 Build</span>
          </div>
          <p class="small muted" style="margin:0 0 0.85rem;">
            Project S v3.0 is a free student hub with <strong>no payment gateway</strong> (no Stripe, Razorpay, PayPal, checkout routes, webhooks, or refund handlers) wired in this codebase. Zero real or mock transactions are generated.
          </p>

          <div class="grid-3" style="margin-bottom:0.95rem;">
            <div class="card-subtle">
              <div class="small muted">Success</div>
              <div style="font-size:1.35rem; font-weight:700;">0</div>
              <div class="small muted">N/A (no gateway wired)</div>
            </div>
            <div class="card-subtle">
              <div class="small muted">Failed</div>
              <div style="font-size:1.35rem; font-weight:700;">0</div>
              <div class="small muted">N/A (no gateway wired)</div>
            </div>
            <div class="card-subtle">
              <div class="small muted">Pending</div>
              <div style="font-size:1.35rem; font-weight:700;">0</div>
              <div class="small muted">N/A (no gateway wired)</div>
            </div>
          </div>

          <div class="card-subtle" style="margin-bottom:0.7rem;">
            <strong style="font-size:0.86rem;">Failed Transaction Details</strong>
            <p class="small muted" style="margin:0.25rem 0 0;">No failed transactions recorded because no payment processor is integrated.</p>
          </div>

          <details class="reasoning-disclosure">
            <summary><span class="reasoning-chev" aria-hidden="true">▸</span> Production payment integration readiness checklist (manual setup required before accepting real payments)</summary>
            <div class="reasoning-steps-box" style="margin-top:0.5rem;">
              <span>• Server-side order creation with exact amounts from a trusted database (never trust client prices).</span>
              <span>• Webhook signature verification (HMAC-SHA256) with raw request body and replay protection.</span>
              <span>• Idempotency keys on order/charge/refund endpoints to prevent duplicate charges on retries.</span>
              <span>• Persistent database tables for orders, payment states (pending / succeeded / failed / refunded), and audit trails.</span>
              <span>• Explicit refund workflow, reconciliation job for stuck pending payments, and test-mode sandbox verification.</span>
            </div>
          </details>
        </section>

        <section class="card" style="margin-bottom:1.25rem;">
          <h2 style="margin:0 0 0.65rem; font-size:1.08rem;">Security, Auth &amp; Runtime Posture</h2>
          <div class="grid-3">
            <div class="card-subtle">
              <strong style="font-size:0.84rem;">Authentication</strong>
              <p class="small muted" style="margin:0.25rem 0 0;">Not configured — anonymous local-first student experience (no user accounts, login, or JWT sessions).</p>
            </div>
            <div class="card-subtle">
              <strong style="font-size:0.84rem;">API Key Storage</strong>
              <p class="small muted" style="margin:0.25rem 0 0;">
                Server-side only (never in browser JS). Runtime key configured: <strong>${st.configured ? "Yes" : "No / Unreachable"}</strong>.
              </p>
            </div>
            <div class="card-subtle">
              <strong style="font-size:0.84rem;">CORS &amp; Rate Limiting</strong>
              <p class="small muted" style="margin:0.25rem 0 0;">
                Vercel proxy uses same-host default CORS (or <code>ALLOWED_ORIGIN</code>) + best-effort per-instance limit (15 req/min/IP).
              </p>
            </div>
          </div>
        </section>

        <section class="card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.65rem;">
            <h2 style="margin:0; font-size:1.08rem;">Recent API Requests &amp; Failures</h2>
            <span class="small muted">${snap.totalRequests} recorded • ${failures.length} failed</span>
          </div>
          ${
            snap.events.length === 0
              ? `<p class="small muted" style="margin:0;">No API requests logged in this browser yet. Click <strong>Run Live Health Check</strong> above.</p>`
              : `
              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Endpoint</th>
                      <th>Status</th>
                      <th>Latency</th>
                      <th>Provider / Model</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${snap.events
                      .map(
                        (ev) => `
                        <tr>
                          <td class="small mono" style="white-space:nowrap;">${escapeHtml(formatRelative(ev.timestamp))}</td>
                          <td class="small mono">${escapeHtml(ev.method)} ${escapeHtml(ev.endpoint)}</td>
                          <td><span class="badge ${ev.ok ? "badge-verified" : "badge-draft"}">${ev.status ? `HTTP ${ev.status}` : "NET ERR"}</span></td>
                          <td class="small mono">${ev.latencyMs}ms${ev.serverLatencyMs !== null ? ` (srv ${ev.serverLatencyMs}ms)` : ""}</td>
                          <td class="small">${ev.provider ? `${escapeHtml(ev.provider)}${ev.model ? ` • ${escapeHtml(ev.model)}` : ""}` : "—"}</td>
                          <td class="small muted">${ev.error ? escapeHtml(ev.error) : "OK"}</td>
                        </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>`
          }
        </section>

        ${renderPublicVerifyNote()}
      </div>
    `;

    container.querySelector("#health-ping-btn")?.addEventListener("click", async () => {
      probing = true;
      guardrailNote = "";
      draw();
      const res = await initAskStatus();
      probing = false;
      showToast?.(
        res.liveActive
          ? `Health check OK: ${res.providerLabel} (${res.model}) ready.`
          : `Health check finished: ${res.source || "not configured"}.`,
        !res.configured
      );
      draw();
    });

    container.querySelector("#health-guard-btn")?.addEventListener("click", async () => {
      probing = true;
      guardrailNote = "";
      draw();
      const base = getApiBaseUrl();
      const url = `${base}/api/ask`;
      const t0 = performance.now();
      try {
        const resp = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: "what is a biryani recipe" }),
        });
        const latencyMs = Math.round(performance.now() - t0);
        const data = await resp.json().catch(() => ({}));
        const refused = Boolean(resp.ok && data.refused === true);
        recordHealthEvent({
          endpoint: "/api/ask",
          method: "POST",
          ok: resp.ok && refused,
          status: resp.status,
          latencyMs,
          serverLatencyMs: typeof data.latencyMs === "number" ? data.latencyMs : null,
          provider: data.mode || null,
          model: refused ? "guardrail-verified" : null,
          error: resp.ok ? (refused ? "" : "Guardrail did not refuse off-topic test") : data.error || `HTTP ${resp.status}`,
        });
        guardrailNote = refused
          ? `PASS — POST /api/ask returned HTTP ${resp.status} in ${latencyMs}ms and refused the off-topic test before calling any LLM.`
          : `HTTP ${resp.status} in ${latencyMs}ms — ${data.error || "Guardrail response did not match expected refusal."}`;
        showToast?.(refused ? "Guardrail test passed (0 LLM tokens used)." : guardrailNote, !refused);
      } catch (err) {
        const latencyMs = Math.round(performance.now() - t0);
        recordHealthEvent({
          endpoint: "/api/ask",
          method: "POST",
          ok: false,
          status: 0,
          latencyMs,
          error: err?.message || "Network error or API missing",
        });
        guardrailNote = `FAIL — Could not reach ${url} (${err?.message || "network error"}).`;
        showToast?.(guardrailNote, true);
      } finally {
        probing = false;
        draw();
      }
    });

    container.querySelector("#health-clear-btn")?.addEventListener("click", () => {
      clearHealthLog();
      guardrailNote = "";
      showToast?.("Cleared session API health log.");
      draw();
    });
  };

  draw();
}
