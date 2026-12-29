import { SITE_CONFIG } from "../../data/siteConfig.js";
import { ROADMAPS } from "../../data/roadmaps.js";
import { MODEL_ENTRIES } from "../../data/models.js";
import { COMPANIES } from "../../data/companies.js";
import { CONCEPTS } from "../../data/concepts.js";
import { NEWS_ITEMS } from "../../data/news.js";
import { RESEARCH_PAPERS } from "../../data/papers.js";
import { INTERNSHIPS } from "../../data/internships.js";
import { ALGORITHMS } from "../../data/algorithms.js";
import { VISION_JOURNEYS } from "../../data/visions.js";
import { MOVIES_AND_SERIES } from "../../data/movies.js";
import { store } from "../state/store.js";
import {
  askItemQuestion,
  getAskStatus,
  getSuggestedPrompts,
  listSelectableContexts,
  resolveContextItem,
  subscribeAskStatus,
  toggleAskOnlineMode,
} from "../services/askService.js";
import {
  ICONS,
  announce,
  escapeHtml,
  renderSafeRichText,
  safeExternalUrl,
} from "../utils/dom.js";
import { renderTrustBadge } from "../utils/trust.js";

/**
 * Calm, editorial ChatGPT / Claude / Grok-inspired workspace shared by #/ and #/ask.
 * - Borderless reading measure (~740px) with quiet avatar, honest collapsible lookup trace,
 *   Copy button, collapsible Sources pill, and contextual Follow-Up chips.
 * - Auto-growing sleek pill composer with + context attachment.
 */
let activeStatusUnsubscribe = null;
let activePlaceholderMqCleanup = null;

export function renderChatWorkspace(
  container,
  { initialMode = "ask", showModeToggle = true, forceBlank = false, openAskDrawer = null, onModeChange = null, showToast = null } = {}
) {
  let mode = initialMode;
  let popoverOpen = false;
  let isSending = false;
  let inlineError = "";
  let blankDraftContext = { type: "none", id: null, label: "No specific item" };
  let activeBlankThreadId = null;

  const ensureThread = () => {
    if (forceBlank && !activeBlankThreadId) {
      return {
        id: null,
        title: "New chat",
        pinned: false,
        isDemoSeed: false,
        context: blankDraftContext,
        messages: [],
      };
    }
    const targetId = activeBlankThreadId || store.getState().activeThreadId;
    let t = targetId ? store.getThread(targetId) : null;
    if (!t) {
      t = store.createThread({ context: { type: "none", id: null, label: "No specific item" } });
    }
    return t;
  };

  const renderContextOptions = (selectedContext) => {
    const all = listSelectableContexts();
    const grouped = new Map();
    for (const opt of all) {
      if (!grouped.has(opt.group)) grouped.set(opt.group, []);
      grouped.get(opt.group).push(opt);
    }
    const selectedKey =
      selectedContext && selectedContext.type !== "none" && selectedContext.id
        ? `${selectedContext.type}::${selectedContext.id}`
        : "none::";

    let html = "";
    for (const [group, items] of grouped.entries()) {
      html += `<optgroup label="${escapeHtml(group)}">`;
      for (const item of items) {
        const value = item.id ? `${item.type}::${item.id}` : "none::";
        html += `<option value="${escapeHtml(value)}" ${value === selectedKey ? "selected" : ""}>${escapeHtml(item.label)}</option>`;
      }
      html += `</optgroup>`;
    }
    return html;
  };

  const describeModePill = (st) => {
    if (st.checking) {
      return { label: "Checking…", cls: "pill-mode-tag", pressed: "false", title: "Checking Live AI server…" };
    }
    if (st.liveActive) {
      return {
        label: "Online",
        cls: "pill-mode-tag is-live",
        pressed: "true",
        title: `${st.providerLabel} (${st.model}) active — click to switch to Offline Mode`,
      };
    }
    if (st.configured) {
      return {
        label: "Go Online",
        cls: "pill-mode-tag is-offline-switch",
        pressed: "false",
        title: "Switched to Offline Mode — click to switch back to Online (Live AI)",
      };
    }
    return {
      label: "Go Online",
      cls: "pill-mode-tag is-offline-switch",
      pressed: "false",
      title: "Live AI is unavailable right now — click to retry",
    };
  };

  const getPlaceholder = (resolved) => {
    const isPhone = typeof window !== "undefined" && window.matchMedia?.("(max-width: 640px)")?.matches;
    if (resolved) return isPhone ? "Ask anything" : `Ask about ${resolved.title}…`;
    return isPhone ? "Ask anything" : "Ask a student doubt…";
  };

  const renderComposer = (thread, resolved, isEmpty) => {
    const st = getAskStatus();
    const pill = describeModePill(st);
    return `
    <div class="pill-composer-wrap">
      ${
        popoverOpen
          ? `
          <div class="context-popover ${isEmpty ? "is-down" : ""}" role="dialog" aria-label="Attach context item">
            <div class="context-popover-title">
              <span>Attach one ${escapeHtml(SITE_CONFIG.name)} item</span>
              <button type="button" class="icon-btn" id="ctx-pop-close" style="width:24px;height:24px;" aria-label="Close attach menu">${ICONS.close}</button>
            </div>
            <select class="select" id="pill-context-select" style="width:100%;">
              ${renderContextOptions(thread.context)}
            </select>
            <span class="small muted">Scopes replies cleanly to this single attached record.</span>
          </div>`
          : ""
      }

      <form class="pill-composer" id="pill-composer-form">
        <button
          type="button"
          class="pill-plus-btn"
          id="pill-plus-btn"
          aria-label="Attach a roadmap step, concept, company, or model"
          aria-expanded="${popoverOpen}"
          title="Attach topic context"
        >${ICONS.plus}</button>
        <label class="sr-only" for="pill-ask-input">Ask a question</label>
        <textarea
          id="pill-ask-input"
          class="pill-textarea"
          rows="1"
          placeholder="${escapeHtml(getPlaceholder(resolved))}"
          ${isSending ? "disabled" : ""}
        ></textarea>
        <button
          type="button"
          class="${pill.cls}"
          id="pill-mode-tag"
          aria-pressed="${pill.pressed}"
          title="${escapeHtml(pill.title)}"
          ${st.checking ? "disabled" : ""}
        ><span class="pill-mode-dot" aria-hidden="true"></span><span>${pill.label}</span></button>
        <button type="submit" class="pill-send-btn" aria-label="Send message" ${isSending ? "disabled" : ""}>
          ${ICONS.arrowUp}
        </button>
      </form>
    </div>
  `;
  };

  const getWhisperCopy = (isEmpty) => {
    const st = getAskStatus();
    if (st.checking) {
      return `Checking Live AI connection…`;
    }
    if (st.liveActive) {
      return `Live AI active (${escapeHtml(st.providerLabel)} • ${escapeHtml(st.model)}) • Student topics only`;
    }
    if (st.lastNotice) {
      return escapeHtml(st.lastNotice);
    }
    if (st.configured) {
      return `Instant local study guide active • Click <strong>Go Online</strong> inside the bar for Live AI`;
    }
    if (st.source === "file" || st.source === "static-no-backend" || st.source === "unreachable") {
      return `Live AI is unavailable right now • Instant local study guide is active`;
    }
    return isEmpty
      ? `Live AI is unavailable right now • Instant local study guide is active`
      : `Instant local study guide active • Student topics only • Cross-check official sources`;
  };

  const renderStreamMessage = (msg, idx, total) => {
    if (msg.role === "user") {
      return `<div class="stream-msg-user"><p>${escapeHtml(msg.text)}</p></div>`;
    }
    const citations = Array.isArray(msg.citations) ? msg.citations : [];
    const trace = Array.isArray(msg.reasoningSteps) ? msg.reasoningSteps : [];
    const followUps = idx === total - 1 && Array.isArray(msg.followUps) ? msg.followUps : [];

    const traceHtml =
      trace.length > 0
        ? `
        <details class="reasoning-disclosure">
          <summary><span class="reasoning-chev" aria-hidden="true">▸</span> How this answer was built</summary>
          <div class="reasoning-steps-box">
            ${trace.map((step) => `<span>• ${escapeHtml(step)}</span>`).join("")}
          </div>
        </details>`
        : "";

    const sourcesHtml =
      citations.length > 0
        ? `
        <details class="msg-sources-details">
          <summary>Sources (${citations.length})</summary>
          <div class="msg-sources-panel">
            ${citations
              .map((c) => {
                const url = safeExternalUrl(c.url);
                const fields = Array.isArray(c.fieldsUsed) ? c.fieldsUsed.join(", ") : "";
                return `
                  <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.4rem;">
                    ${renderTrustBadge(c.reviewStatus || "draft")}
                    <span>${escapeHtml(c.sourceTitle || c.recordRef || `${SITE_CONFIG.name} entry`)}</span>
                    ${fields ? `<span class="mono" style="font-size:0.72rem; opacity:0.85;">[${escapeHtml(fields)}]</span>` : ""}
                    ${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.urlLabel || "Source")} ${ICONS.external}</a>` : ""}
                  </div>`;
              })
              .join("")}
          </div>
        </details>`
        : "";

    const followUpHtml =
      followUps.length > 0
        ? `
        <div class="followup-row" aria-label="Suggested follow-ups">
          ${followUps
            .map(
              (q) =>
                `<button type="button" class="followup-chip" data-quick-prompt="${escapeHtml(q)}">${escapeHtml(q)} <span aria-hidden="true">→</span></button>`
            )
            .join("")}
        </div>`
        : "";

    return `
      <article class="assistant-turn" aria-label="Guide reply">
        <span class="assistant-avatar" aria-hidden="true">${escapeHtml(SITE_CONFIG.shortMark)}</span>
        <div class="assistant-body-col">
          ${traceHtml}
          <div class="assistant-prose">${renderSafeRichText(msg.text)}</div>
          <div class="msg-action-bar">
            <button type="button" class="msg-act-btn" data-copy-msg="${escapeHtml(msg.id)}" title="Copy response">
              Copy
            </button>
            ${sourcesHtml}
          </div>
          ${followUpHtml}
        </div>
      </article>
    `;
  };

  const renderExploreBody = () => {
    const state = store.getState();
    const activeRoadmap =
      ROADMAPS.find((r) => r.id === state.activeRoadmapId) || ROADMAPS[0];
    const progress = store.getRoadmapProgress(activeRoadmap.id);

    return `
      <div class="explore-container">
        <div class="page-header">
          <div class="page-header-copy">
            <p class="eyebrow">${escapeHtml(SITE_CONFIG.tagline)}</p>
            <h1>${escapeHtml(SITE_CONFIG.name)} Hub</h1>
            <p class="page-subtitle">“${escapeHtml(SITE_CONFIG.promise)}”</p>
          </div>
          <a href="#/roadmaps/${escapeHtml(activeRoadmap.id)}" class="btn btn-primary btn-sm">
            Continue ${escapeHtml(activeRoadmap.shortTitle)} ${ICONS.arrowRight}
          </a>
        </div>

        <section class="card continue-card" style="margin-bottom:1.25rem;">
          <div>
            <div class="badge-row" style="margin-bottom:0.4rem;">
              <span class="badge badge-accent">Active Goal</span>
              ${renderTrustBadge(activeRoadmap.reviewStatus)}
              <span class="small muted">${progress.done} of ${progress.total} done</span>
            </div>
            <h2 style="margin-bottom:0.2rem;">${escapeHtml(activeRoadmap.title)}</h2>
            <p class="small muted" style="margin:0 0 0.7rem;">${escapeHtml(activeRoadmap.tagline)}</p>
            <div class="progress-meta"><span>Progress</span><strong>${progress.percent}%</strong></div>
            <div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div>
          </div>

          <div class="continue-step-box">
            ${
              progress.nextStep
                ? `
                <div class="meta-label">Next Step • Stage ${progress.nextStage.order}</div>
                <h3 style="font-size:0.95rem; margin:0 0 0.25rem;">${escapeHtml(progress.nextStep.title)}</h3>
                <p class="small muted" style="margin:0 0 0.65rem;">${escapeHtml(progress.nextStep.prerequisites[0] || "Ready")} <span style="white-space:nowrap;">• ~${escapeHtml(progress.nextStep.estimatedHours)}</span></p>
                <div class="btn-row">
                  <a href="#/roadmaps/${escapeHtml(activeRoadmap.id)}?step=${encodeURIComponent(progress.nextStep.id)}" class="btn btn-primary btn-sm">Open on map</a>
                  ${
                    openAskDrawer
                      ? `<button type="button" class="btn btn-sm" data-explore-ask="${escapeHtml(progress.nextStep.id)}" data-explore-label="${escapeHtml(progress.nextStep.title)}">Ask</button>`
                      : ""
                  }
                </div>`
                : `<p class="small" style="margin:0; font-weight:600;">All steps complete!</p>`
            }
          </div>
        </section>

        <div class="grid-4" style="margin-bottom:1.15rem;">
          <a href="#/roadmaps" class="card card-interactive item-card" style="text-decoration:none; color:inherit;">
            <div class="badge-row">${renderTrustBadge("draft")}</div>
            <h3>Roadmaps</h3>
            <p>${ROADMAPS.length} visual flowchart maps with explained sub-topics &amp; inline doubts.</p>
          </a>
          <a href="#/basics" class="card card-interactive item-card" style="text-decoration:none; color:inherit;">
            <div class="badge-row">${renderTrustBadge("draft")}</div>
            <h3>Doubts &amp; Basics</h3>
            <p>${CONCEPTS.length} deep study guides including HR &amp; interview prep.</p>
          </a>
          <a href="#/rankings" class="card card-interactive item-card" style="text-decoration:none; color:inherit;">
            <div class="badge-row">${renderTrustBadge("verified")}</div>
            <h3>Model Rankings</h3>
            <p>All 9 Artificial Analysis sections (${MODEL_ENTRIES.length}-model static snapshot).</p>
          </a>
          <a href="#/companies" class="card card-interactive item-card" style="text-decoration:none; color:inherit;">
            <div class="badge-row">${renderTrustBadge("draft")}</div>
            <h3>Dream Companies</h3>
            <p>${COMPANIES.length} India-relevant profiles with official portal links.</p>
          </a>
        </div>

        <p class="eyebrow" style="margin:0.15rem 0 0.65rem;">Explore more modules</p>
        <div class="grid-3" style="margin-bottom:1.25rem;">
          <a href="#/news" class="card card-interactive item-card" style="text-decoration:none; color:inherit;">
            <div class="badge-row">${renderTrustBadge("verified")}</div>
            <h3>Industry News</h3>
            <p>${NEWS_ITEMS.filter((n) => n.reviewStatus === "confirmed").length} confirmed updates in the rolling 30-day window.</p>
          </a>
          <a href="#/papers" class="card card-interactive item-card" style="text-decoration:none; color:inherit;">
            <div class="badge-row">${renderTrustBadge("verified")}</div>
            <h3>Research Papers</h3>
            <p>${RESEARCH_PAPERS.length} modern AI &amp; CS papers (2020–2025) with verified repos.</p>
          </a>
          <a href="#/internships" class="card card-interactive item-card" style="text-decoration:none; color:inherit;">
            <div class="badge-row">${renderTrustBadge("draft")}</div>
            <h3>Internships</h3>
            <p>${INTERNSHIPS.filter((i) => i.listingStatus !== "expired").length} active dream-company listings linking to official portals.</p>
          </a>
          <a href="#/algorithms" class="card card-interactive item-card" style="text-decoration:none; color:inherit;">
            <div class="badge-row">${renderTrustBadge("verified")}</div>
            <h3>Algorithms Library</h3>
            <p>${ALGORITHMS.length} handwritten-style deep breakdowns of real-world products.</p>
          </a>
          <a href="#/visions" class="card card-interactive item-card" style="text-decoration:none; color:inherit;">
            <div class="badge-row">${renderTrustBadge("verified")}</div>
            <h3>Vision Journeys</h3>
            <p>${VISION_JOURNEYS.length} long-form 6-chapter founder stories &amp; timelines.</p>
          </a>
          <a href="#/movies" class="card card-interactive item-card" style="text-decoration:none; color:inherit;">
            <div class="badge-row">${renderTrustBadge("verified")}</div>
            <h3>Movies &amp; Biographies</h3>
            <p>${MOVIES_AND_SERIES.length} curated titles with 50 connected student lessons.</p>
          </a>
        </div>

        <div class="callout callout-info">
          ${ICONS.info}
          <div>
            <strong>${escapeHtml(SITE_CONFIG.name)} ${escapeHtml(SITE_CONFIG.version)} — Trust labels • Last updated ${escapeHtml(SITE_CONFIG.lastUpdated)}</strong>
            <p>We verify information from public sources. Always cross-check official pages. ${escapeHtml(SITE_CONFIG.trustNote)} <a href="#/health" style="font-weight:600;">API Health &amp; Payments Monitor →</a></p>
          </div>
        </div>
      </div>
    `;
  };

  const draw = () => {
    const thread = ensureThread();
    const resolved = resolveContextItem(thread.context);
    const hasMessages = thread.messages.length > 0;
    const prompts = getSuggestedPrompts(resolved);

    const topBarHtml = showModeToggle
      ? `
      <div class="chat-top-bar">
        <div class="mode-pill-switch" role="tablist" aria-label="Workspace mode">
          <button
            type="button"
            class="mode-pill-btn ${mode === "ask" ? "is-active" : ""}"
            role="tab"
            aria-selected="${mode === "ask"}"
            data-mode="ask"
          >Ask</button>
          <button
            type="button"
            class="mode-pill-btn ${mode === "explore" ? "is-active" : ""}"
            role="tab"
            aria-selected="${mode === "explore"}"
            data-mode="explore"
          >Explore</button>
        </div>
      </div>`
      : "";

    if (mode === "explore") {
      container.innerHTML = `<div class="chat-home-shell">${topBarHtml}${renderExploreBody()}</div>`;
    } else if (!hasMessages) {
      container.innerHTML = `
        <div class="chat-home-shell">
          ${topBarHtml}
          <div class="chat-empty-center">
            <h1 class="chat-hero-title">What's on your agenda today?</h1>
            ${renderComposer(thread, resolved, true)}
            ${
              resolved
                ? `
                <div class="attached-context-row">
                  <span class="attached-chip">
                    <span class="status-tiny-dot is-${escapeHtml(resolved.reviewStatus)}" aria-hidden="true"></span>
                    <span>${escapeHtml(resolved.title)}</span>
                    <button type="button" id="detach-ctx-btn" aria-label="Detach context">${ICONS.close}</button>
                  </span>
                  <a href="${escapeHtml(resolved.href)}" class="small">Open item →</a>
                </div>`
                : ""
            }
            <div class="chat-quiet-prompts">
              ${prompts
                .map(
                  (p) =>
                    `<button type="button" class="quiet-pill" data-quick-prompt="${escapeHtml(p)}">${escapeHtml(p)}</button>`
                )
                .join("")}
            </div>
            <p class="chat-whisper" id="chat-whisper-line">${getWhisperCopy(true)}</p>

            <nav class="home-module-strip" aria-label="Explore Project S modules">
              <span class="home-module-label">Explore modules</span>
              <div class="home-module-grid">
                <a href="#/roadmaps" class="home-module-pill">Roadmaps <span>${ROADMAPS.length}</span></a>
                <a href="#/basics" class="home-module-pill">Doubts &amp; Interview <span>${CONCEPTS.length}</span></a>
                <a href="#/rankings" class="home-module-pill">Model Rankings</a>
                <a href="#/algorithms" class="home-module-pill">Algorithms Library</a>
                <a href="#/companies" class="home-module-pill">Dream Companies <span>${COMPANIES.length}</span></a>
                <a href="#/internships" class="home-module-pill">Internships</a>
                <a href="#/news" class="home-module-pill">Industry News</a>
                <a href="#/papers" class="home-module-pill">Research Papers</a>
                <a href="#/visions" class="home-module-pill">Vision Journeys</a>
                <a href="#/movies" class="home-module-pill">Movies &amp; Bios</a>
              </div>
              <p class="home-updated-note">Last updated: ${escapeHtml(SITE_CONFIG.lastUpdated)} • We verify information from public sources. Always cross-check official pages.</p>
            </nav>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="chat-home-shell">
          ${topBarHtml}
          <div class="chat-thread-stream" id="chat-stream-scroll">
            <div class="chat-thread-head">
              <div class="chat-head-meta">
                <h2 class="chat-head-title">${escapeHtml(thread.title)}</h2>
                ${
                  resolved
                    ? `<span class="chat-head-ctx">
                        <span>·</span>
                        <span class="status-tiny-dot is-${escapeHtml(resolved.reviewStatus)}" aria-hidden="true"></span>
                        <a href="${escapeHtml(resolved.href)}">${escapeHtml(resolved.title)}</a>
                      </span>`
                    : ""
                }
              </div>
              <div class="btn-row">
                <button type="button" class="msg-act-btn" id="chat-pin-btn">${ICONS.pin} ${thread.pinned ? "Pinned" : "Pin"}</button>
              </div>
            </div>

            ${thread.messages
              .map((m, idx) => renderStreamMessage(m, idx, thread.messages.length))
              .join("")}

            ${
              isSending
                ? `<div class="assistant-turn" role="status" aria-live="polite">
                     <span class="assistant-avatar" aria-hidden="true">${escapeHtml(SITE_CONFIG.shortMark)}</span>
                     <div class="assistant-body-col"><p class="small muted" style="margin:4px 0 0;">Thinking…</p></div>
                   </div>`
                : ""
            }

            ${
              inlineError
                ? `<div class="callout callout-draft" role="alert"><strong>Error:</strong><p>${escapeHtml(inlineError)}</p></div>`
                : ""
            }
          </div>

          <div class="chat-docked-footer">
            ${renderComposer(thread, resolved, false)}
            <div class="chat-whisper" id="chat-whisper-line" style="margin-top:0.42rem;">${getWhisperCopy(false)}</div>
          </div>
        </div>
      `;
    }

    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-mode");
        popoverOpen = false;
        onModeChange?.(mode);
        draw();
      });
    });

    container.querySelectorAll("[data-explore-ask]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openAskDrawer?.({
          type: "roadmap-step",
          id: btn.getAttribute("data-explore-ask"),
          label: btn.getAttribute("data-explore-label"),
        });
      });
    });

    container.querySelector("#chat-pin-btn")?.addEventListener("click", () => {
      store.togglePinThread(thread.id);
      announce(thread.pinned ? "Unpinned chat." : "Pinned chat.");
      draw();
    });

    container.querySelectorAll("[data-copy-msg]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const mid = btn.getAttribute("data-copy-msg");
        const found = thread.messages.find((m) => m.id === mid);
        if (!found) return;
        try {
          await navigator.clipboard.writeText(found.text);
          btn.textContent = "✓ Copied";
          btn.classList.add("is-copied");
          window.setTimeout(() => {
            btn.textContent = "Copy";
            btn.classList.remove("is-copied");
          }, 1600);
        } catch {
          announce("Could not access clipboard.");
        }
      });
    });

    container.querySelector("#pill-plus-btn")?.addEventListener("click", () => {
      popoverOpen = !popoverOpen;
      draw();
    });
    container.querySelector("#ctx-pop-close")?.addEventListener("click", () => {
      popoverOpen = false;
      draw();
    });
    container.querySelector("#pill-context-select")?.addEventListener("change", (e) => {
      const [type, id] = e.target.value.split("::");
      const opt = listSelectableContexts().find(
        (o) => o.type === type && (o.id || "") === (id || "")
      );
      const nextCtx = {
        type: type || "none",
        id: id || null,
        label: opt ? opt.label : "No specific item",
      };
      if (!thread.id) blankDraftContext = nextCtx;
      else store.updateThreadContext(thread.id, nextCtx);
      popoverOpen = false;
      draw();
      container.querySelector("#pill-ask-input")?.focus();
    });
    container.querySelector("#detach-ctx-btn")?.addEventListener("click", () => {
      const emptyCtx = { type: "none", id: null, label: "No specific item" };
      if (!thread.id) blankDraftContext = emptyCtx;
      else store.updateThreadContext(thread.id, emptyCtx);
      draw();
    });

    const inputEl = container.querySelector("#pill-ask-input");
    activePlaceholderMqCleanup?.();
    activePlaceholderMqCleanup = null;
    if (inputEl && typeof window !== "undefined" && window.matchMedia) {
      const mq = window.matchMedia("(max-width: 640px)");
      const syncPlaceholder = () => {
        if (inputEl.isConnected) inputEl.placeholder = getPlaceholder(resolved);
      };
      mq.addEventListener?.("change", syncPlaceholder);
      activePlaceholderMqCleanup = () => mq.removeEventListener?.("change", syncPlaceholder);
    }
    const autoResize = () => {
      if (!inputEl) return;
      inputEl.style.height = "auto";
      inputEl.style.height = `${Math.min(160, inputEl.scrollHeight)}px`;
      inputEl.style.overflowY = inputEl.scrollHeight > 160 ? "auto" : "hidden";
    };
    inputEl?.addEventListener("input", autoResize);
    inputEl?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        submit(inputEl.value);
      }
    });

    const submit = async (rawText) => {
      const text = String(rawText || "").trim();
      if (!text || isSending) return;
      popoverOpen = false;
      inlineError = "";
      isSending = true;

      let targetThreadId = thread.id;
      if (!targetThreadId) {
        const created = store.createThread({ context: blankDraftContext });
        targetThreadId = created.id;
        activeBlankThreadId = created.id;
      }

      const priorHistory = (store.getThread(targetThreadId)?.messages || []).slice(-6);
      store.appendMessage(targetThreadId, { role: "user", text });
      draw();
      try {
        const res = await askItemQuestion(text, store.getThread(targetThreadId)?.context, {
          history: priorHistory,
        });
        if (res.matchedContext) {
          store.updateThreadContext(targetThreadId, res.matchedContext);
        }
        store.appendMessage(targetThreadId, {
          role: "assistant",
          text: res.text,
          citations: res.citations,
          reasoningSteps: res.reasoningSteps || [],
          followUps: res.followUps || [],
        });
      } catch (err) {
        inlineError = err?.message || "Could not answer question.";
      } finally {
        isSending = false;
        draw();
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
        container.querySelector("#pill-ask-input")?.focus();
      }
    };

    container.querySelector("#pill-mode-tag")?.addEventListener("click", async () => {
      const res = await toggleAskOnlineMode();
      announce(res.message);
      showToast?.(res.message, !res.ok);
    });

    container.querySelector("#pill-composer-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      submit(inputEl?.value || "");
    });

    container.querySelectorAll("[data-quick-prompt]").forEach((btn) => {
      btn.addEventListener("click", () => submit(btn.getAttribute("data-quick-prompt")));
    });
  };

  draw();

  // Patch live/offline pill in place when /api/status resolves so typed text is never lost.
  activeStatusUnsubscribe?.();
  activeStatusUnsubscribe = subscribeAskStatus((st) => {
    const tag = container.querySelector("#pill-mode-tag");
    const whisper = container.querySelector("#chat-whisper-line");
    if (!container.isConnected || (!tag && !whisper && mode !== "explore")) {
      activeStatusUnsubscribe?.();
      activeStatusUnsubscribe = null;
      return;
    }
    if (tag) {
      const pill = describeModePill(st);
      tag.className = pill.cls;
      tag.setAttribute("aria-pressed", pill.pressed);
      tag.disabled = Boolean(st.checking);
      tag.title = pill.title;
      tag.innerHTML = `<span class="pill-mode-dot" aria-hidden="true"></span><span>${pill.label}</span>`;
    }
    if (whisper) {
      whisper.innerHTML = getWhisperCopy(ensureThread().messages.length === 0);
    }
  });
}

export function renderHomeView(container, { openAskDrawer, showToast = null }) {
  renderChatWorkspace(container, {
    initialMode: "ask",
    showModeToggle: true,
    forceBlank: true,
    openAskDrawer,
    showToast,
  });
}
